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
(()=>{var Rf=0,Oh=1,If=2;var sa=1,Pf=2,Oi=3,Qi=0,_n=1,ui=2,ts=0,Gs=1,Bh=2,zh=3,kh=4,Lf=5,gs=100,Df=101,Uf=102,Nf=103,Ff=104,Of=200,Bf=201,zf=202,kf=203,hl=204,ul=205,Vf=206,Hf=207,Gf=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,Jf=214,Ll=0,Dl=1,Ul=2,Ws=3,Nl=4,Fl=5,Ol=6,Bl=7,zl=0,$f=1,Kf=2,es=0,Qf=1,jf=2,td=3,ed=4,nd=5,id=6,sd=7;var Vh=300,Js=301,$s=302,kl=303,Vl=304,ra=306,Or=1e3,Ni=1001,Br=1002,hi=1003,rd=1004;var oa=1005;var bi=1006,Hl=1007;var Ss=1008;var wi=1009,Hh=1010,Gh=1011,Qr=1012,Gl=1013,bs=1014,Bi=1015,jr=1016,Wl=1017,Xl=1018,to=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,fi=1023,zr=1026,eo=1027,Zh=1028,ql=1029,Jh=1030,Yl=1031;var Zl=1033,aa=33776,la=33777,ca=33778,ha=33779,Jl=35840,$l=35841,Kl=35842,Ql=35843,jl=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,yc=36283,vc=36284,Mc=36285,Sc=36286;var Po=2300,fl=2301,ll=2302,Rh=2400,Ih=2401,Ph=2402;var od=3200,ad=3201;var bc=0,ld=1,ns="",bn="srgb",Xs="srgb-linear",Lo="linear",xe="srgb";var Hs=7680;var Lh=519,cd=512,hd=513,ud=514,$h=515,fd=516,dd=517,pd=518,md=519,dl=35044;var Kh="300 es",Si=2e3,Do=2001;var ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,pl=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Wp(n,t){return(n%t+t)%t}function rh(n,t,e){return(1-e)*n+e*t}function Ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-a,d=l*p+c*u+h*g+f*x,_=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let E=Math.sqrt(T),w=Math.atan2(E,d*_);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let v=a*_;if(l=l*m+p*v,c=c*m+u*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-a*u,t[e+2]=c*g+h*u+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new z,of=new Ge,$t=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],T=s[4],v=s[7],E=s[2],w=s[5],C=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*m+a*T+l*w,r[6]=o*d+a*v+l*C,r[1]=c*x+h*_+f*E,r[4]=c*m+h*T+f*w,r[7]=c*d+h*v+f*C,r[2]=p*x+u*_+g*E,r[5]=p*m+u*T+g*w,r[8]=p*d+u*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ah.makeScale(t,e)),this}rotate(t){return this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new $t;function Qh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){let n=kr("canvas");return n.style.display="block",n}var af={};function Vr(n){n in af||(af[n]=!0,console.warn(n))}function xd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lf=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var le=Xp();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yr===void 0&&(yr=kr("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lh(s[o].image)):r.push(lh(s[o]))}else r=lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,ch=new z,In=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=bi,o=Ss,a=fi,l=wi,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ms(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Vh;In.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(u+1)/2,E=(d+1)/2,w=(h+p)/4,C=(f+x)/4,P=(g+m)/4;return T>v&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=C/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=P/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new In(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Uo=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Ha.subVectors(this.max,To),vr.subVectors(t.a,To),Mr.subVectors(t.b,To),Sr.subVectors(t.c,To),cs.subVectors(Mr,vr),hs.subVectors(Sr,Mr),Bs.subVectors(vr,Sr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Bs.y,Bs.x,0];return!hh(e,vr,Mr,Sr,Ha)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,vr,Mr,Sr,Ha))?!1:(Ga.crossVectors(cs,hs),e=[Ga.x,Ga.y,Ga.z],hh(e,vr,Mr,Sr,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new z,new z,new z,new z,new z,new z,new z,new z],yi=new z,Va=new xs,vr=new z,Mr=new z,Sr=new z,cs=new z,hs=new z,Bs=new z,To=new z,Ha=new z,Ga=new z,zs=new z;function hh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zp=new xs,wo=new z,uh=new z,Gr=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(uh)),this.expandByPoint(wo.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new z,fh=new z,Wa=new z,us=new z,dh=new z,Xa=new z,ph=new z,No=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fh.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),us.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),a=us.dot(this.direction),l=-us.dot(Wa),c=us.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fh).addScaledVector(Wa,p),u}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,r){dh.subVectors(e,t),Xa.subVectors(i,t),ph.crossVectors(dh,Xa);let o=this.direction.dot(ph),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,t);let l=a*this.direction.dot(Xa.crossVectors(us,Xa));if(l<0)return null;let c=a*this.direction.dot(dh.cross(us));if(c<0||l+c>o)return null;let h=-a*us.dot(ph);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,$p)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),fs.crossVectors(i,$n),fs.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),fs.crossVectors(i,$n)),fs.normalize(),qa.crossVectors($n,fs),s[0]=fs.x,s[4]=qa.x,s[8]=$n.x,s[1]=fs.y,s[5]=qa.y,s[9]=$n.y,s[2]=fs.z,s[6]=qa.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],T=i[7],v=i[11],E=i[15],w=s[0],C=s[4],P=s[8],b=s[12],M=s[1],L=s[5],F=s[9],H=s[13],B=s[2],q=s[6],G=s[10],et=s[14],k=s[3],tt=s[7],rt=s[11],ft=s[15];return r[0]=o*w+a*M+l*B+c*k,r[4]=o*C+a*L+l*q+c*tt,r[8]=o*P+a*F+l*G+c*rt,r[12]=o*b+a*H+l*et+c*ft,r[1]=h*w+f*M+p*B+u*k,r[5]=h*C+f*L+p*q+u*tt,r[9]=h*P+f*F+p*G+u*rt,r[13]=h*b+f*H+p*et+u*ft,r[2]=g*w+x*M+m*B+d*k,r[6]=g*C+x*L+m*q+d*tt,r[10]=g*P+x*F+m*G+d*rt,r[14]=g*b+x*H+m*et+d*ft,r[3]=_*w+T*M+v*B+E*k,r[7]=_*C+T*L+v*q+E*tt,r[11]=_*P+T*F+v*G+E*rt,r[15]=_*b+T*H+v*et+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*u-i*l*u)+x*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+d*(-s*a*h-e*l*f+e*a*p+s*o*f-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=f*m*c-x*p*c+x*l*u-a*m*u-f*l*d+a*p*d,T=g*p*c-h*m*c-g*l*u+o*m*u+h*l*d-o*p*d,v=h*x*c-g*f*c+g*a*u-o*x*u-h*a*d+o*f*d,E=g*f*l-h*x*l-g*a*p+o*x*p+h*a*m-o*f*m,w=e*_+i*T+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=_*C,t[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*C,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*C,t[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*u-i*l*u)*C,t[4]=T*C,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*d+e*p*d)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*C,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*C,t[8]=v*C,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*d-e*f*d)*C,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*C,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*C,t[12]=E*C,t[13]=(h*x*s-g*f*s+g*i*p-e*x*p-h*i*m+e*f*m)*C,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*p+e*a*p)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,x=o*h,m=o*f,d=a*f,_=l*c,T=l*h,v=l*f,E=i.x,w=i.y,C=i.z;return s[0]=(1-(x+d))*E,s[1]=(u+v)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+T)*C,s[9]=(m-_)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);let c=1/r,h=1/o,f=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Do)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Do)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},br=new z,vi=new Fe,Jp=new z(0,0,0),$p=new z(1,1,1),fs=new z,qa=new z,$n=new z,hf=new Fe,uf=new Ge,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,ff=new z,Tr=new Ge,qi=new Fe,Ya=new z,Eo=new z,Qp=new z,jp=new Ge,df=new z(1,0,0),pf=new z(0,1,0),mf=new z(0,0,1),gf={type:"added"},tm={type:"removed"},wr={type:"childadded",child:null},mh={type:"childremoved",child:null},xn=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Pn,i=new Ge,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new $t}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Eo,Ya,this.up):qi.lookAt(Ya,Eo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(qi),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),wr.child=t,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new z(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new z,Yi=new z,gh=new z,Zi=new z,Er=new z,Ar=new z,xf=new z,xh=new z,_h=new z,yh=new z,vh=new Be,Mh=new Be,Sh=new Be,Ji=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),Yi.subVectors(i,e),gh.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Yi),l=Mi.dot(gh),c=Yi.dot(Yi),h=Yi.dot(gh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return vh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),vh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),Yi.subVectors(t,e),Mi.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Mi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Ar.subVectors(r,i),xh.subVectors(t,i);let l=Er.dot(xh),c=Ar.dot(xh);if(l<=0&&c<=0)return e.copy(i);_h.subVectors(t,s);let h=Er.dot(_h),f=Ar.dot(_h);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Er,o);yh.subVectors(t,r);let u=Er.dot(yh),g=Ar.dot(yh);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ar,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return xf.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(xf,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Za={h:0,s:0,l:0};function bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Wp(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bh(o,r,t+1/3),this.g=bh(o,r,t),this.b=bh(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return le.workingToColorSpace(Sn.copy(this),t),Math.round(se(Sn.r*255,0,255))*65536+Math.round(se(Sn.g*255,0,255))*256+Math.round(se(Sn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=bn){le.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Za);let i=rh(ds.h,Za.h,e),s=rh(ds.s,Za.s,e),r=rh(ds.l,Za.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ht;Ht.NAMES=_d;var em=0,Ti=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Gs,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hl&&(i.blendSrc=this.blendSrc),this.blendDst!==ul&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new z,Ja=new Bt,nm=0,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dl,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var Fo=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},im=0,li=new Fe,Th=new xn,Cr=new z,Kn=new xs,Ao=new xs,hn=new z,Ln=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Kn.min,Ao.min),Kn.expandByPoint(hn),hn.addVectors(Kn.max,Ao.max),Kn.expandByPoint(hn)):(Kn.expandByPoint(Ao.min),Kn.expandByPoint(Ao.max))}Kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(t,c),hn.add(Cr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new z,l[P]=new z;let c=new z,h=new z,f=new z,p=new Bt,u=new Bt,g=new Bt,x=new z,m=new z;function d(P,b,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(L),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(x),a[b].add(x),a[M].add(x),l[P].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let M=_[P],L=M.start,F=M.count;for(let H=L,B=L+F;H<B;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new z,v=new z,E=new z,w=new z;function C(P){E.fromBufferAttribute(s,P),w.copy(E);let b=a[P];T.copy(b),T.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(w,b);let L=v.dot(l[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,L)}for(let P=0,b=_.length;P<b;++P){let M=_[P],L=M.start,F=M.count;for(let H=L,B=L+F;H<B;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new un(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new Fe,ks=new No,$a=new Gr,yf=new z,Ka=new z,Qa=new z,ja=new z,wh=new z,tl=new z,vf=new z,el=new z,Bn=class extends xn{constructor(t=new Ln,e=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(wh.fromBufferAttribute(f,t),o?tl.addScaledVector(wh,h):tl.addScaledVector(wh.sub(e),h))}e.add(tl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!($a.containsPoint(ks.origin)===!1&&(ks.intersectSphere($a,yf)===null||ks.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),ks.copy(t.ray).applyMatrix4(_f),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,E=T;v<E;v+=3){let w=a.getX(v),C=a.getX(v+1),P=a.getX(v+2);s=nl(this,d,t,i,c,h,f,w,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=nl(this,o,t,i,c,h,f,_,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,E=T;v<E;v+=3){let w=v,C=v+1,P=v+2;s=nl(this,d,t,i,c,h,f,w,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=m,T=m+1,v=m+2;s=nl(this,o,t,i,c,h,f,_,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sm(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:n}}function nl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ka),n.getVertexPosition(l,Qa),n.getVertexPosition(c,ja);let h=sm(n,t,e,i,Ka,Qa,ja,vf);if(h){let f=new z;Ji.getBarycoord(vf,Ka,Qa,ja,f),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,f,new Bt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,f,new Bt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new z,materialIndex:0};Ji.getNormal(Ka,Qa,ja,p.normal),h.face=p,h.barycoord=f}return h}var ys=class n extends Ln{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function g(x,m,d,_,T,v,E,w,C,P,b){let M=v/C,L=E/P,F=v/2,H=E/2,B=w/2,q=C+1,G=P+1,et=0,k=0,tt=new z;for(let rt=0;rt<G;rt++){let ft=rt*L-H;for(let Wt=0;Wt<q;Wt++){let fe=Wt*M-F;tt[x]=fe*_,tt[m]=ft*T,tt[d]=B,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[d]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(Wt/C),f.push(1-rt/P),et+=1}}for(let rt=0;rt<P;rt++)for(let ft=0;ft<C;ft++){let Wt=p+ft+q*rt,fe=p+ft+q*(rt+1),pe=p+(ft+1)+q*(rt+1),oe=p+(ft+1)+q*rt;l.push(Wt,fe,oe),l.push(fe,pe,oe),k+=6}a.addGroup(u,k,b),u+=k,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function rm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var yd={clone:Ks,merge:Tn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new z,Mf=new Bt,Sf=new Bt,gn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Ir=1,_l=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Rr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new gn(Rr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new gn(Rr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new gn(Rr,Ir,t,e);a.layers=this.layers,this.add(a);let l=new gn(Rr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new gn(Rr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zo=class extends In{constructor(t=[],e=Js,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ts});r.uniforms.tEquirect.value=e;let o=new Bn(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=bi),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$i=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ko=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vo=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new z,qr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pr,Co=new z,Lr=new z,Dr=new z,Ur=new Bt,Ro=new Bt,vd=new Fe,il=new z,Io=new z,sl=new z,bf=new Bt,Eh=new Bt,Tf=new Bt,Go=class extends xn{constructor(t=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Ln;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ho(e,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new qr(i,3,0,!1)),Pr.setAttribute("uv",new qr(i,2,3,!1))}this.geometry=Pr,this.material=t,this.center=new Bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;rl(il.set(-.5,-.5,0),Dr,o,Lr,s,r),rl(Io.set(.5,-.5,0),Dr,o,Lr,s,r),rl(sl.set(.5,.5,0),Dr,o,Lr,s,r),bf.set(0,0),Eh.set(1,0),Tf.set(1,1);let a=t.ray.intersectTriangle(il,Io,sl,!1,Co);if(a===null&&(rl(Io.set(-.5,.5,0),Dr,o,Lr,s,r),Eh.set(0,1),a=t.ray.intersectTriangle(il,sl,Io,!1,Co),a===null))return;let l=t.ray.origin.distanceTo(Co);l<t.near||l>t.far||e.push({distance:l,point:Co.clone(),uv:Ji.getInterpolation(Co,il,Io,sl,bf,Eh,Tf,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function rl(n,t,e,i,s,r){Ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ro.x=r*Ur.x-s*Ur.y,Ro.y=s*Ur.x+r*Ur.y):Ro.copy(Ur),n.copy(t),n.x+=Ro.x,n.y+=Ro.y,n.applyMatrix4(vd)}var Ah=new z,cm=new z,hm=new $t,ci=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ah.subVectors(i,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ah),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hm.getNormalMatrix(t),s=this.coplanarPoint(Ah).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Gr,um=new Bt(.5,.5),ol=new z,Zr=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],T=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,d-g,E-_).normalize(),s[1].setComponents(c+o,u+h,d+g,E+_).normalize(),s[2].setComponents(c+a,u+f,d+x,E+T).normalize(),s[3].setComponents(c-a,u-f,d-x,E-T).normalize(),i)s[4].setComponents(l,p,m,v).normalize(),s[5].setComponents(c-l,u-p,d-m,E-v).normalize();else if(s[4].setComponents(c-l,u-p,d-m,E-v).normalize(),e===Si)s[5].setComponents(c+l,u+p,d+m,E+v).normalize();else if(e===Do)s[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=um.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wo=class extends In{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends In{constructor(t,e,i=bs,s,r,o,a=hi,l=hi,c,h=zr,f=1){if(h!==zr&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Yo=class n extends Ln{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(u,2));function _(){let v=new z,E=new z,w=0,C=(e-t)/i;for(let P=0;P<=r;P++){let b=[],M=P/r,L=M*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,B=H*l+a,q=Math.sin(B),G=Math.cos(B);E.x=L*q,E.y=-M*i+m,E.z=L*G,f.push(E.x,E.y,E.z),v.set(q,C,G).normalize(),p.push(v.x,v.y,v.z),u.push(H,1-M),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=x[b][P],L=x[b+1][P],F=x[b+1][P+1],H=x[b][P+1];(t>0||b!==0)&&(h.push(M,L,H),w+=3),(e>0||b!==r-1)&&(h.push(L,F,H),w+=3)}c.addGroup(d,w,0),d+=w}function T(v){let E=g,w=new Bt,C=new z,P=0,b=v===!0?t:e,M=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let B=F/s*l+a,q=Math.cos(B),G=Math.sin(B);C.x=b*G,C.y=m*M,C.z=b*q,f.push(C.x,C.y,C.z),p.push(0,M,0),w.x=q*.5+.5,w.y=G*.5*M+.5,u.push(w.x,w.y),g++}for(let F=0;F<s;F++){let H=E+F,B=L+F;v===!0?h.push(B,B+1,H):h.push(B+1,B,H),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zo=class n extends Ln{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new z,p=new Bt,u=new z,g=new z,x=new z,m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){let T=i+_*h*s,v=Math.sin(T),E=Math.cos(T);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*v,f.y=t[w].y,f.z=t[w].x*E,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let C=l[3*w+0]*v,P=l[3*w+1],b=l[3*w+0]*E;c.push(C,P,b)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let v=T+_*t.length,E=v,w=v+t.length,C=v+t.length+1,P=v+1;r.push(E,w,P),r.push(C,P,w)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qs=class n extends Ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*p-o;for(let T=0;T<c;T++){let v=T*f-r;g.push(v,-_,0),x.push(0,0,1),m.push(T/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let T=_+c*d,v=_+c*(d+1),E=_+1+c*(d+1),w=_+1+c*d;u.push(T,v,w),u.push(v,E,w)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class n extends Ln{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new z,g=new Bt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let _=d+m,T=_,v=_+i+1,E=_+i+2,w=_+1;a.push(T,v,w),a.push(v,E,w)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Jr=class n extends Ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,p=new z,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],T=d/i,v=0;d===0&&o===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let w=E/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+T*a),f.y=t*Math.cos(o+T*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(w+v,1-T),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<e;_++){let T=h[d][_+1],v=h[d][_],E=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&u.push(T,v,w),(d!==i-1||l<Math.PI)&&u.push(v,E,w)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $o=class extends Ti{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ko=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ys=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function al(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-i;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*i-e;break;case Ph:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,T=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+_*o[c+E]+T*o[l+E]+v*o[f+E];return r}},bl=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Tl=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=al(e,this.TimeBufferType),this.values=al(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:al(t.times,Array),values:al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=fl;var vs=class extends jn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Po;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="color";var El=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Al=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qo=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends jn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Po;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="vector";var cl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Md=new Rl,$r=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Il=class extends $r{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=cl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Nr.get(o);f===void 0&&(f=[],Nr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=kr("img");function l(){h(),e&&e(this);let f=Nr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),cl.remove(`image:${t}`);let p=Nr.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(f)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),cl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var jo=class extends $r{constructor(t){super(t)}load(t,e,i,s){let r=new In,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ta=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ch=new Fe,wf=new z,Ef=new z,Dh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var na=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends Dh{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var tu="\\[\\]\\.:\\/",dm=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",pm="[^"+tu.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",eu),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),ym=new RegExp("^"+mm+gm+xm+_m+"$"),vm=["material","materials","bones","map"],Nh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Nh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rv=new Float32Array(1);var Af=new Fe,ia=class{constructor(t,e,i=0,s=1/0){this.ray=new No(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(t,e=!0,i=[]){return Fh(t,this,i,e),i.sort(Cf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Fh(t[s],this,i,e);return i.sort(Cf),i}};function Cf(n,t){return n.distance-t.distance}function Fh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Fh(r[o],t,e,!0)}}function nu(n,t,e,i){let s=Mm(i);switch(e){case qh:return n*t;case Zh:return n*t/s.components*s.byteLength;case ql:return n*t/s.components*s.byteLength;case Jh:return n*t*2/s.components*s.byteLength;case Yl:return n*t*2/s.components*s.byteLength;case Yh:return n*t*3/s.components*s.byteLength;case fi:return n*t*4/s.components*s.byteLength;case Zl:return n*t*4/s.components*s.byteLength;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case Kl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(n){switch(n){case wi:case Hh:return{byteLength:1,components:1};case Qr:case Gh:case jr:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case bs:case Gl:case Bi:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Am(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,E0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Cm,alphahash_pars_fragment:Rm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Um,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:km,iridescence_fragment:Vm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:$m,common:Km,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:jm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:T0,lights_physical_fragment:w0,lights_physical_pars_fragment:E0,lights_fragment_begin:A0,lights_fragment_maps:C0,lights_fragment_end:R0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphinstance_vertex:k0,morphcolor_vertex:V0,morphnormal_vertex:H0,morphtarget_pars_vertex:G0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Tg,uv_vertex:wg,worldpos_vertex:Eg,background_vert:Ag,background_frag:Cg,backgroundCube_vert:Rg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ug,distanceRGBA_vert:Ng,distanceRGBA_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:kg,meshbasic_vert:Vg,meshbasic_frag:Hg,meshlambert_vert:Gg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:Kg,meshphysical_frag:Qg,meshtoon_vert:jg,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},zi={basic:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Tn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Tn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Tn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Tn([dt.points,dt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Tn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Tn([dt.common,dt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Tn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Tn([dt.sprite,dt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Tn([dt.common,dt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Tn([dt.lights,dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};zi.physical={uniforms:Tn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Tc={r:0,b:0,g:0},Qs=new Pn,ax=new Fe;function lx(n,t,e,i,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?e:t).get(v)),v}function x(T){let v=!1,E=g(T);E===null?d(a,l):E&&E.isColor&&(d(E,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===ra)?(h===void 0&&(h=new Bn(new ys(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ks(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(v.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Qs)),h.material.toneMapped=le.getTransfer(E.colorSpace)!==xe,(f!==E||p!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Bn(new qs(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ks(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(E.colorSpace)!==xe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||p!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,v){T.getRGB(Tc,jh(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:x,addToRenderList:m,dispose:_}}function cx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(M,L,F,H,B){let q=!1,G=f(H,F,L);r!==G&&(r=G,c(r.object)),q=u(M,H,F,B),q&&g(M,H,F,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,L,F,H),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,L,F){let H=F.wireframe===!0,B=i[M.id];B===void 0&&(B={},i[M.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let G=q[H];return G===void 0&&(G=p(l()),q[H]=G),G}function p(M){let L=[],F=[],H=[];for(let B=0;B<e;B++)L[B]=0,F[B]=0,H[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:H,object:M,attributes:{},index:null}}function u(M,L,F,H){let B=r.attributes,q=L.attributes,G=0,et=F.getAttributes();for(let k in et)if(et[k].location>=0){let rt=B[k],ft=q[k];if(ft===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),rt===void 0||rt.attribute!==ft||ft&&rt.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function g(M,L,F,H){let B={},q=L.attributes,G=0,et=F.getAttributes();for(let k in et)if(et[k].location>=0){let rt=q[k];rt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let ft={};ft.attribute=rt,rt&&rt.data&&(ft.data=rt.data),B[k]=ft,G++}r.attributes=B,r.attributesNum=G,r.index=H}function x(){let M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function m(M){d(M,0)}function d(M,L){let F=r.newAttributes,H=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),B[M]!==L&&(n.vertexAttribDivisor(M,L),B[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let F=0,H=L.length;F<H;F++)L[F]!==M[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function T(M,L,F,H,B,q,G){G===!0?n.vertexAttribIPointer(M,L,F,B,q):n.vertexAttribPointer(M,L,F,H,B,q)}function v(M,L,F,H){x();let B=H.attributes,q=F.getAttributes(),G=L.defaultAttributeValues;for(let et in q){let k=q[et];if(k.location>=0){let tt=B[et];if(tt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){let rt=tt.normalized,ft=tt.itemSize,Wt=t.get(tt);if(Wt===void 0)continue;let fe=Wt.buffer,pe=Wt.type,oe=Wt.bytesPerElement,$=pe===n.INT||pe===n.UNSIGNED_INT||tt.gpuType===Gl;if(tt.isInterleavedBufferAttribute){let it=tt.data,vt=it.stride,Xt=tt.offset;if(it.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)d(k.location+Lt,it.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Lt=0;Lt<k.locationSize;Lt++)T(k.location+Lt,ft/k.locationSize,pe,rt,vt*oe,(Xt+ft/k.locationSize*Lt)*oe,$)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)d(k.location+it,tt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let it=0;it<k.locationSize;it++)T(k.location+it,ft/k.locationSize,pe,rt,ft*oe,ft/k.locationSize*it*oe,$)}}else if(G!==void 0){let rt=G[et];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(k.location,rt);break;case 3:n.vertexAttrib3fv(k.location,rt);break;case 4:n.vertexAttrib4fv(k.location,rt);break;default:n.vertexAttrib1fv(k.location,rt)}}}}_()}function E(){P();for(let M in i){let L=i[M];for(let F in L){let H=L[F];for(let B in H)h(H[B].object),delete H[B];delete L[F]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let F in L){let H=L[F];for(let B in H)h(H[B].object),delete H[B];delete L[F]}delete i[M.id]}function C(M){for(let L in i){let F=i[L];if(F[M.id]===void 0)continue;let H=F[M.id];for(let B in H)h(H[B].object),delete H[B];delete F[M.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function hx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ux(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==fi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bi&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function fx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,T=_*4,v=d.clippingState||null;l.value=v,v=h(g,p,T,u);for(let E=0;E!==T;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,v=u;T!==x;++T,v+=4)o.copy(f[T]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function dx(n){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=Js:a===Vl&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Vl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new yl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var io=4,Sd=[.125,.215,.35,.446,.526,.582],er=20,iu=new na,bd=new Ht,su=null,ru=0,ou=0,au=!1,tr=(1+Math.sqrt(5))/2,no=1/tr,Td=[new z(-tr,no,0),new z(tr,no,0),new z(-no,0,tr),new z(no,0,tr),new z(0,tr,-no),new z(0,tr,no),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],px=new z,Ac=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=px}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,t.scissorTest=!1,wc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:jr,format:fi,colorSpace:Xs,depthBuffer:!1},s=wd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,t,e)}return s}_compileMaterial(t){let e=new Bn(this._lodPlanes[0],t);this._renderer.compile(e,iu)}_sceneToCubeUV(t,e,i,s,r){let l=new gn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(bd),f.toneMapping=es,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new _s({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Bn(new ys,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(bd),d=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let E=this._cubeSize;wc(s,v*E,T>2?E:0,E,E),f.setRenderTarget(s),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,iu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Td[(s-r-1)%Td.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Bn(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*er-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):er;m>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);let d=[],_=0;for(let C=0;C<er;++C){let P=C/x,b=Math.exp(-P*P/2);d.push(b),C===0?_+=b:C<m&&(_+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;let v=this._sizeLods[s],E=3*v*(s>T-io?s-T+io:0),w=4*(this._cubeSize-v);wc(e,E,w,3*v,2*v),l.setRenderTarget(e),l.render(f,iu)}};function mx(n){let t=[],e=[],i=[],s=n,r=n-io+1+Sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-io?l=Sd[o-n+io-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*u),T=new Float32Array(m*g*u),v=new Float32Array(d*g*u);for(let w=0;w<u;w++){let C=w%3*2/3-1,P=w>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(b,x*g*w),T.set(p,m*g*w);let M=[w,w,w,w,w,w];v.set(M,d*g*w)}let E=new Ln;E.setAttribute("position",new un(_,x)),E.setAttribute("uv",new un(T,m)),E.setAttribute("faceIndex",new un(v,d)),t.push(E),s>io&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wd(n,t,e){let i=new Fi(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gx(n,t,e){let i=new Float32Array(er),s=new z(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Ed(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Ad(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function xx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===Vl,h=l===Js||l===$s;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ac(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ac(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _x(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yx(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let T=0,v=_.length;T<v;T+=3){let E=_[T+0],w=_[T+1],C=_[T+2];p.push(E,w,w,C,C,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let T=0,v=_.length/3-1;T<v;T+=3){let E=T+0,w=T+1,C=T+2;p.push(E,w,w,C,C,E)}}else return;let m=new(Qh(p)?Oo:Fo)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function vx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*o),e.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*o,g),e.update(u,i,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=u[_]*x[_];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sx(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*f),C=new Uo(w,v,E,f);C.type=Bi,C.needsUpdate=!0;let P=T*4;for(let M=0;M<f;M++){let L=m[M],F=d[M],H=_[M],B=v*E*4*M;for(let q=0;q<L.count;q++){let G=q*P;u===!0&&(s.fromBufferAttribute(L,q),w[B+G+0]=s.x,w[B+G+1]=s.y,w[B+G+2]=s.z,w[B+G+3]=0),g===!0&&(s.fromBufferAttribute(F,q),w[B+G+4]=s.x,w[B+G+5]=s.y,w[B+G+6]=s.z,w[B+G+7]=0),x===!0&&(s.fromBufferAttribute(H,q),w[B+G+8]=s.x,w[B+G+9]=s.y,w[B+G+10]=s.z,w[B+G+11]=H.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new Bt(v,E)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function bx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qd=new In,Cd=new Xo(1,1),Yd=new Uo,Zd=new xl,Jd=new zo,Rd=[],Id=[],Pd=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function ro(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),rn(e,i)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),rn(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),rn(e,i)}}function Px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cd.compareFunction=$h,r=Cd):r=qd,e.setTexture2D(t||r,s)}function kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zd,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Jd,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yd,s)}function Gx(n){switch(n){case 5126:return Tx;case 35664:return wx;case 35665:return Ex;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(n,t){n.uniform1fv(this.addr,t)}function Xx(n,t){let e=ro(t,this.size,2);n.uniform2fv(this.addr,e)}function qx(n,t){let e=ro(t,this.size,3);n.uniform3fv(this.addr,e)}function Yx(n,t){let e=ro(t,this.size,4);n.uniform4fv(this.addr,e)}function Zx(n,t){let e=ro(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jx(n,t){let e=ro(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $x(n,t){let e=ro(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kx(n,t){n.uniform1iv(this.addr,t)}function Qx(n,t){n.uniform2iv(this.addr,t)}function jx(n,t){n.uniform3iv(this.addr,t)}function t_(n,t){n.uniform4iv(this.addr,t)}function e_(n,t){n.uniform1uiv(this.addr,t)}function n_(n,t){n.uniform2uiv(this.addr,t)}function i_(n,t){n.uniform3uiv(this.addr,t)}function s_(n,t){n.uniform4uiv(this.addr,t)}function r_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function o_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function a_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jd,r[o])}function l_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yd,r[o])}function c_(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return Qx;case 35668:case 35672:return jx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function h_(n,t,e){let i=n.name,s=i.length;for(lu.lastIndex=0;;){let r=lu.exec(i),o=lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ud(e,c===void 0?new cu(a,n,t):new hu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uu(a),Ud(e,f)),e=f}}}var so=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);h_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var u_=37297,f_=0;function d_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fd=new $t;function p_(n){le._getMatrix(Fd,le.workingColorSpace,n);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Lo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+d_(n.getShaderSource(t),a)}else return r}function m_(n,t){let e=p_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g_(n,t){let e;switch(t){case Qf:e="Linear";break;case jf:e="Reinhard";break;case td:e="Cineon";break;case ed:e="ACESFilmic";break;case id:e="AgX";break;case sd:e="Neutral";break;case nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new z;function x_(){le.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ua(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(M_,b_)}var S_=new Map;function b_(n,t){let e=jt[t];if(e===void 0){let i=S_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(T_,w_)}function w_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function E_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function A_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function R_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case $f:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function I_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function P_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=E_(e),c=A_(e),h=C_(e),f=R_(e),p=I_(e),u=__(e),g=y_(r),x=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),d.length>0&&(d+=`
`)):(m=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),d=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?jt.tonemapping_pars_fragment:"",e.toneMapping!==es?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),o=fu(o),o=Bd(o,e),o=zd(o,e),a=fu(a),a=Bd(a,e),a=zd(a,e),o=kd(o),a=kd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=_+m+o,v=_+d+a,E=Nd(s,s.VERTEX_SHADER,T),w=Nd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(w)||"",q=F.trim(),G=H.trim(),et=B.trim(),k=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,w);else{let rt=Od(s,E,"vertex"),ft=Od(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+rt+`
`+ft)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||et==="")&&(tt=!1);tt&&(L.diagnostics={runnable:k,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:et,prefix:d}})}s.deleteShader(E),s.deleteShader(w),P=new so(s,x),b=v_(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,u_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var L_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(n,t,e,i,s,r,o){let a=new Wr,l=new du,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,F,H){let B=F.fog,q=H.geometry,G=b.isMeshStandardMaterial?F.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),k=et&&et.mapping===ra?et.image.height:null,tt=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let rt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ft=rt!==void 0?rt.length:0,Wt=0;q.morphAttributes.position!==void 0&&(Wt=1),q.morphAttributes.normal!==void 0&&(Wt=2),q.morphAttributes.color!==void 0&&(Wt=3);let fe,pe,oe,$;if(tt){let me=zi[tt];fe=me.vertexShader,pe=me.fragmentShader}else fe=b.vertexShader,pe=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let it=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Xt=H.isInstancedMesh===!0,Lt=H.isBatchedMesh===!0,ae=!!b.map,vn=!!b.matcap,R=!!et,Pe=!!b.aoMap,Jt=!!b.lightMap,kt=!!b.bumpMap,wt=!!b.normalMap,Le=!!b.displacementMap,Et=!!b.emissiveMap,Qt=!!b.metalnessMap,cn=!!b.roughnessMap,Xe=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,V=b.iridescence>0,J=b.sheen>0,st=b.transmission>0,Z=Xe&&!!b.anisotropyMap,Pt=A&&!!b.clearcoatMap,ht=A&&!!b.clearcoatNormalMap,Ct=A&&!!b.clearcoatRoughnessMap,Rt=V&&!!b.iridescenceMap,lt=V&&!!b.iridescenceThicknessMap,xt=J&&!!b.sheenColorMap,zt=J&&!!b.sheenRoughnessMap,It=!!b.specularMap,pt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,U=st&&!!b.transmissionMap,ct=st&&!!b.thicknessMap,ut=!!b.gradientMap,St=!!b.alphaMap,ot=b.alphaTest>0,Q=!!b.alphaHash,Tt=!!b.extensions,Yt=es;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let Ee={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:pe,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Lt,batchingColor:Lt&&H._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&H.instanceColor!==null,instancingMorph:Xt&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xs,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:vn,envMap:R,envMapMode:R&&et.mapping,envMapCubeUVHeight:k,aoMap:Pe,lightMap:Jt,bumpMap:kt,normalMap:wt,displacementMap:p&&Le,emissiveMap:Et,normalMapObjectSpace:wt&&b.normalMapType===ld,normalMapTangentSpace:wt&&b.normalMapType===bc,metalnessMap:Qt,roughnessMap:cn,anisotropy:Xe,anisotropyMap:Z,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Ct,dispersion:y,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:lt,sheen:J,sheenColorMap:xt,sheenRoughnessMap:zt,specularMap:It,specularColorMap:pt,specularIntensityMap:Kt,transmission:st,transmissionMap:U,thicknessMap:ct,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Gs&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:ot,alphaHash:Q,combine:b.combine,mapUv:ae&&x(b.map.channel),aoMapUv:Pe&&x(b.aoMap.channel),lightMapUv:Jt&&x(b.lightMap.channel),bumpMapUv:kt&&x(b.bumpMap.channel),normalMapUv:wt&&x(b.normalMap.channel),displacementMapUv:Le&&x(b.displacementMap.channel),emissiveMapUv:Et&&x(b.emissiveMap.channel),metalnessMapUv:Qt&&x(b.metalnessMap.channel),roughnessMapUv:cn&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Pt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(b.sheenRoughnessMap.channel),specularMapUv:It&&x(b.specularMap.channel),specularColorMapUv:pt&&x(b.specularColorMap.channel),specularIntensityMapUv:Kt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:St&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(wt||Xe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(ae||St),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ui,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),T(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function T(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],L;if(M){let F=zi[M];L=yd.clone(F.uniforms)}else L=b.uniforms;return L}function E(b,M){let L;for(let F=0,H=h.length;F<H;F++){let B=h[F];if(B.cacheKey===M){L=B,++L.usedTimes;break}}return L===void 0&&(L=new P_(n,M,b,r),h.push(L)),L}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:P}}function U_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,u,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||N_),i.length>1&&i.sort(p||Hd),s.length>1&&s.sort(p||Hd)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function F_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Gd,n.set(i,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function O_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ht};break;case"SpotLight":e={position:new z,direction:new z,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var z_=0;function k_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V_(n){let t=new O_,e=B_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Fe,o=new Fe;function a(c){let h=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,_=0,T=0,v=0,E=0,w=0,C=0;c.sort(k_);for(let b=0,M=c.length;b<M;b++){let L=c[b],F=L.color,H=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*H,f+=F.g*H,p+=F.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],H);C++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,k=e.get(L);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=L.shadow.matrix,_++}i.directional[u]=G,u++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(H),G.distance=B,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[x]=G;let et=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,et.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[x]=et.matrix,L.castShadow){let k=e.get(L);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=q,v++}x++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(F).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=G,m++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let et=L.shadow,k=e.get(L);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=G,g++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==C)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=v+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,P.directionalLength=u,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=C,i.version=z_++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let T=c[d];if(T.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(T.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Wd(n){let t=new V_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function H_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(n),t.set(s,[a])):r>=o.length?(a=new Wd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function X_(n,t,e){let i=new Zr,s=new Bt,r=new Bt,o=new Be,a=new vl({depthPacking:ad}),l=new Ml,c={},h=e.maxTextureSize,f={[Qi]:_n,[_n]:Qi,[ui]:ui},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ln;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bn(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let d=this.type;this.render=function(w,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=d!==Oi&&this.type===Oi,B=d===Oi&&this.type!==Oi;for(let q=0,G=w.length;q<G;q++){let et=w[q],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||H===!0||B===!0){let ft=this.type!==Oi?{minFilter:hi,magFilter:hi}:{};k.map!==null&&k.map.dispose(),k.map=new Fi(s.x,s.y,ft),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let rt=k.getViewportCount();for(let ft=0;ft<rt;ft++){let Wt=k.getViewport(ft);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),F.viewport(o),k.updateMatrices(et,ft),i=k.getFrustum(),v(C,P,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===Oi&&_(k,P),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,L)};function _(w,C){let P=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fi(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,P,p,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,P,u,x,null)}function T(w,C,P,b){let M=null,L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=M.uuid,H=C.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let q=B[H];q===void 0&&(q=M.clone(),B[H]=q,C.addEventListener("dispose",E)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Oi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=P}return M}function v(w,C,P,b,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Oi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let H=t.update(w),B=w.material;if(Array.isArray(B)){let q=H.groups;for(let G=0,et=q.length;G<et;G++){let k=q[G],tt=B[k.materialIndex];if(tt&&tt.visible){let rt=T(w,tt,b,M);w.onBeforeShadow(n,w,C,P,H,rt,k),n.renderBufferDirect(P,null,H,rt,w,k),w.onAfterShadow(n,w,C,P,H,rt,k)}}}else if(B.visible){let q=T(w,B,b,M);w.onBeforeShadow(n,w,C,P,H,q,null),n.renderBufferDirect(P,null,H,q,w,null),w.onAfterShadow(n,w,C,P,H,q,null)}}let F=w.children;for(let H=0,B=F.length;H<B;H++)v(F[H],C,P,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(let P in c){let b=c[P],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var q_={[Ll]:Dl,[Ul]:Ol,[Nl]:Bl,[Ws]:Fl,[Dl]:Ll,[Ol]:Ul,[Bl]:Nl,[Fl]:Ws};function Y_(n,t){function e(){let U=!1,ct=new Be,ut=null,St=new Be(0,0,0,0);return{setMask:function(ot){ut!==ot&&!U&&(n.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){U=ot},setClear:function(ot,Q,Tt,Yt,Ee){Ee===!0&&(ot*=Yt,Q*=Yt,Tt*=Yt),ct.set(ot,Q,Tt,Yt),St.equals(ct)===!1&&(n.clearColor(ot,Q,Tt,Yt),St.copy(ct))},reset:function(){U=!1,ut=null,St.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,ut=null,St=null,ot=null;return{setReversed:function(Q){if(ct!==Q){let Tt=t.get("EXT_clip_control");Q?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;let Yt=ot;ot=null,this.setClear(Yt)}},getReversed:function(){return ct},setTest:function(Q){Q?it(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!U&&(n.depthMask(Q),ut=Q)},setFunc:function(Q){if(ct&&(Q=q_[Q]),St!==Q){switch(Q){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ot!==Q&&(ct&&(Q=1-Q),n.clearDepth(Q),ot=Q)},reset:function(){U=!1,ut=null,St=null,ot=null,ct=!1}}}function s(){let U=!1,ct=null,ut=null,St=null,ot=null,Q=null,Tt=null,Yt=null,Ee=null;return{setTest:function(me){U||(me?it(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(me){ct!==me&&!U&&(n.stencilMask(me),ct=me)},setFunc:function(me,Gi,Di){(ut!==me||St!==Gi||ot!==Di)&&(n.stencilFunc(me,Gi,Di),ut=me,St=Gi,ot=Di)},setOp:function(me,Gi,Di){(Q!==me||Tt!==Gi||Yt!==Di)&&(n.stencilOp(me,Gi,Di),Q=me,Tt=Gi,Yt=Di)},setLocked:function(me){U=me},setClear:function(me){Ee!==me&&(n.clearStencil(me),Ee=me)},reset:function(){U=!1,ct=null,ut=null,St=null,ot=null,Q=null,Tt=null,Yt=null,Ee=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,T=null,v=null,E=null,w=null,C=new Ht(0,0,0),P=0,b=!1,M=null,L=null,F=null,H=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=et>=2);let tt=null,rt={},ft=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),fe=new Be().fromArray(ft),pe=new Be().fromArray(Wt);function oe(U,ct,ut,St){let ot=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<ut;Tt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ct+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return Q}let $={};$[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(Ws),kt(!1),wt(Oh),it(n.CULL_FACE),Pe(ts);function it(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Xt(U,ct){return f[U]!==ct?(n.bindFramebuffer(U,ct),f[U]=ct,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Lt(U,ct){let ut=u,St=!1;if(U){ut=p.get(ct),ut===void 0&&(ut=[],p.set(ct,ut));let ot=U.textures;if(ut.length!==ot.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Tt=ot.length;Q<Tt;Q++)ut[Q]=n.COLOR_ATTACHMENT0+Q;ut.length=ot.length,St=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,St=!0);St&&n.drawBuffers(ut)}function ae(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let vn={[gs]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};vn[Nf]=n.MIN,vn[Ff]=n.MAX;let R={[Of]:n.ZERO,[Bf]:n.ONE,[zf]:n.SRC_COLOR,[hl]:n.SRC_ALPHA,[Xf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[kf]:n.ONE_MINUS_SRC_COLOR,[ul]:n.ONE_MINUS_SRC_ALPHA,[Wf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[qf]:n.CONSTANT_COLOR,[Yf]:n.ONE_MINUS_CONSTANT_COLOR,[Zf]:n.CONSTANT_ALPHA,[Jf]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(U,ct,ut,St,ot,Q,Tt,Yt,Ee,me){if(U===ts){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),U!==Lf){if(U!==m||me!==b){if((d!==gs||v!==gs)&&(n.blendEquation(n.FUNC_ADD),d=gs,v=gs),me)switch(U){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,T=null,E=null,w=null,C.set(0,0,0),P=0,m=U,b=me}return}ot=ot||ct,Q=Q||ut,Tt=Tt||St,(ct!==d||ot!==v)&&(n.blendEquationSeparate(vn[ct],vn[ot]),d=ct,v=ot),(ut!==_||St!==T||Q!==E||Tt!==w)&&(n.blendFuncSeparate(R[ut],R[St],R[Q],R[Tt]),_=ut,T=St,E=Q,w=Tt),(Yt.equals(C)===!1||Ee!==P)&&(n.blendColor(Yt.r,Yt.g,Yt.b,Ee),C.copy(Yt),P=Ee),m=U,b=!1}function Jt(U,ct){U.side===ui?vt(n.CULL_FACE):it(n.CULL_FACE);let ut=U.side===_n;ct&&(ut=!ut),kt(ut),U.blending===Gs&&U.transparent===!1?Pe(ts):Pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function wt(U){U!==Rf?(it(n.CULL_FACE),U!==L&&(U===Oh?n.cullFace(n.BACK):U===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),L=U}function Le(U){U!==F&&(G&&n.lineWidth(U),F=U)}function Et(U,ct,ut){U?(it(n.POLYGON_OFFSET_FILL),(H!==ct||B!==ut)&&(n.polygonOffset(ct,ut),H=ct,B=ut)):vt(n.POLYGON_OFFSET_FILL)}function Qt(U){U?it(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function cn(U){U===void 0&&(U=n.TEXTURE0+q-1),tt!==U&&(n.activeTexture(U),tt=U)}function Xe(U,ct,ut){ut===void 0&&(tt===null?ut=n.TEXTURE0+q-1:ut=tt);let St=rt[ut];St===void 0&&(St={type:void 0,texture:void 0},rt[ut]=St),(St.type!==U||St.texture!==ct)&&(tt!==ut&&(n.activeTexture(ut),tt=ut),n.bindTexture(U,ct||$[U]),St.type=U,St.texture=ct)}function A(){let U=rt[tt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(U){fe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),fe.copy(U))}function zt(U){pe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function It(U,ct){let ut=c.get(ct);ut===void 0&&(ut=new WeakMap,c.set(ct,ut));let St=ut.get(U);St===void 0&&(St=n.getUniformBlockIndex(ct,U.name),ut.set(U,St))}function pt(U,ct){let St=c.get(ct).get(U);l.get(ct)!==St&&(n.uniformBlockBinding(ct,St,U.__bindingPointIndex),l.set(ct,St))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,rt={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,T=null,v=null,E=null,w=null,C=new Ht(0,0,0),P=0,b=!1,M=null,L=null,F=null,H=null,B=null,fe.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:vt,bindFramebuffer:Xt,drawBuffers:Lt,useProgram:ae,setBlending:Pe,setMaterial:Jt,setFlipSided:kt,setCullFace:wt,setLineWidth:Le,setPolygonOffset:Et,setScissorTest:Qt,activeTexture:cn,bindTexture:Xe,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Rt,texImage3D:lt,updateUBOMapping:It,uniformBlockBinding:pt,texStorage2D:ht,texStorage3D:Ct,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:xt,viewport:zt,reset:Kt}}function Z_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return u?new OffscreenCanvas(A,y):kr("canvas")}function x(A,y,V){let J=1,st=Xe(A);if((st.width>V||st.height>V)&&(J=V/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(J*st.width),Pt=Math.floor(J*st.height);f===void 0&&(f=g(Z,Pt));let ht=y?g(Z,Pt):f;return ht.width=Z,ht.height=Pt,ht.getContext("2d").drawImage(A,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Z+"x"+Pt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,V,J,st=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=y;if(y===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),y===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){let Pt=st?Lo:le.getTransfer(J);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Pt===xe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,y){let V;return A?y===null||y===bs||y===to?V=n.DEPTH24_STENCIL8:y===Bi?V=n.DEPTH32F_STENCIL8:y===Qr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===bs||y===to?V=n.DEPTH_COMPONENT24:y===Bi?V=n.DEPTH_COMPONENT32F:y===Qr&&(V=n.DEPTH_COMPONENT16),V}function E(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hi&&A.minFilter!==bi?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),P(y),y.isVideoTexture&&h.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),M(y)}function P(A){let y=i.get(A);if(y.__webglInit===void 0)return;let V=A.source,J=p.get(V);if(J){let st=J[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(A),Object.keys(J).length===0&&p.delete(V)}i.remove(A)}function b(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let V=A.source,J=p.get(V);delete J[y.__cacheKey],o.memory.textures--}function M(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let st=0;st<y.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[J][st]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=A.textures;for(let J=0,st=V.length;J<st;J++){let Z=i.get(V[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(A)}let L=0;function F(){L=0}function H(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function B(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function q(A,y){let V=i.get(A);if(A.isVideoTexture&&Qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function G(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){$(V,A,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function et(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){$(V,A,y);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function k(A,y){let V=i.get(A);if(A.version>0&&V.__version!==A.version){it(V,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let tt={[Or]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Br]:n.MIRRORED_REPEAT},rt={[hi]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},ft={[cd]:n.NEVER,[md]:n.ALWAYS,[hd]:n.LESS,[$h]:n.LEQUAL,[ud]:n.EQUAL,[pd]:n.GEQUAL,[fd]:n.GREATER,[dd]:n.NOTEQUAL};function Wt(A,y){if(y.type===Bi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bi||y.magFilter===Hl||y.magFilter===oa||y.magFilter===Ss||y.minFilter===bi||y.minFilter===Hl||y.minFilter===oa||y.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,tt[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,tt[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,tt[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,rt[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,rt[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hi||y.minFilter!==oa&&y.minFilter!==Ss||y.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function fe(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let J=y.source,st=p.get(J);st===void 0&&(st={},p.set(J,st));let Z=B(y);if(Z!==A.__cacheKey){st[Z]===void 0&&(st[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[Z].usedTimes++;let Pt=st[A.__cacheKey];Pt!==void 0&&(st[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(y)),A.__cacheKey=Z,A.__webglTexture=st[Z].texture}return V}function pe(A,y,V){return Math.floor(Math.floor(A/V)/y)}function oe(A,y,V,J){let Z=A.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,J,y.data);else{Z.sort((lt,xt)=>lt.start-xt.start);let Pt=0;for(let lt=1;lt<Z.length;lt++){let xt=Z[Pt],zt=Z[lt],It=xt.start+xt.count,pt=pe(zt.start,y.width,4),Kt=pe(xt.start,y.width,4);zt.start<=It+1&&pt===Kt&&pe(zt.start+zt.count-1,y.width,4)===pt?xt.count=Math.max(xt.count,zt.start+zt.count-xt.start):(++Pt,Z[Pt]=zt)}Z.length=Pt+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let lt=0,xt=Z.length;lt<xt;lt++){let zt=Z[lt],It=Math.floor(zt.start/4),pt=Math.ceil(zt.count/4),Kt=It%y.width,U=Math.floor(It/y.width),ct=pt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Kt,U,ct,ut,V,J,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function $(A,y,V){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);let st=fe(A,y),Z=y.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+V);let Pt=i.get(Z);if(Z.version!==Pt.__version||st===!0){e.activeTexture(n.TEXTURE0+V);let ht=le.getPrimaries(le.workingColorSpace),Ct=y.colorSpace===ns?null:le.getPrimaries(y.colorSpace),Rt=y.colorSpace===ns||ht===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let lt=x(y.image,!1,s.maxTextureSize);lt=cn(y,lt);let xt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),It=T(y.internalFormat,xt,zt,y.colorSpace,y.isVideoTexture);Wt(J,y);let pt,Kt=y.mipmaps,U=y.isVideoTexture!==!0,ct=Pt.__version===void 0||st===!0,ut=Z.dataReady,St=E(y,lt);if(y.isDepthTexture)It=v(y.format===eo,y.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,It,lt.width,lt.height,0,xt,zt,null));else if(y.isDataTexture)if(Kt.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,St,It,Kt[0].width,Kt[0].height);for(let ot=0,Q=Kt.length;ot<Q;ot++)pt=Kt[ot],U?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,xt,zt,pt.data):e.texImage2D(n.TEXTURE_2D,ot,It,pt.width,pt.height,0,xt,zt,pt.data);y.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,St,It,lt.width,lt.height),ut&&oe(y,lt,xt,zt)):e.texImage2D(n.TEXTURE_2D,0,It,lt.width,lt.height,0,xt,zt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,It,Kt[0].width,Kt[0].height,lt.depth);for(let ot=0,Q=Kt.length;ot<Q;ot++)if(pt=Kt[ot],y.format!==fi)if(xt!==null)if(U){if(ut)if(y.layerUpdates.size>0){let Tt=nu(pt.width,pt.height,y.format,y.type);for(let Yt of y.layerUpdates){let Ee=pt.data.subarray(Yt*Tt/pt.data.BYTES_PER_ELEMENT,(Yt+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Yt,pt.width,pt.height,1,xt,Ee)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,pt.width,pt.height,lt.depth,xt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,It,pt.width,pt.height,lt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,pt.width,pt.height,lt.depth,xt,zt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,It,pt.width,pt.height,lt.depth,0,xt,zt,pt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,St,It,Kt[0].width,Kt[0].height);for(let ot=0,Q=Kt.length;ot<Q;ot++)pt=Kt[ot],y.format!==fi?xt!==null?U?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,xt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,xt,zt,pt.data):e.texImage2D(n.TEXTURE_2D,ot,It,pt.width,pt.height,0,xt,zt,pt.data)}else if(y.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,It,lt.width,lt.height,lt.depth),ut)if(y.layerUpdates.size>0){let ot=nu(lt.width,lt.height,y.format,y.type);for(let Q of y.layerUpdates){let Tt=lt.data.subarray(Q*ot/lt.data.BYTES_PER_ELEMENT,(Q+1)*ot/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,xt,zt,Tt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,xt,zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,xt,zt,lt.data);else if(y.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,St,It,lt.width,lt.height,lt.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,xt,zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,xt,zt,lt.data);else if(y.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,St,It,lt.width,lt.height);else{let ot=lt.width,Q=lt.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,It,ot,Q,0,xt,zt,null),ot>>=1,Q>>=1}}else if(Kt.length>0){if(U&&ct){let ot=Xe(Kt[0]);e.texStorage2D(n.TEXTURE_2D,St,It,ot.width,ot.height)}for(let ot=0,Q=Kt.length;ot<Q;ot++)pt=Kt[ot],U?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt,zt,pt):e.texImage2D(n.TEXTURE_2D,ot,It,xt,zt,pt);y.generateMipmaps=!1}else if(U){if(ct){let ot=Xe(lt);e.texStorage2D(n.TEXTURE_2D,St,It,ot.width,ot.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,It,xt,zt,lt);m(y)&&d(J),Pt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function it(A,y,V){if(y.image.length!==6)return;let J=fe(A,y),st=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let Z=i.get(st);if(st.version!==Z.__version||J===!0){e.activeTexture(n.TEXTURE0+V);let Pt=le.getPrimaries(le.workingColorSpace),ht=y.colorSpace===ns?null:le.getPrimaries(y.colorSpace),Ct=y.colorSpace===ns||Pt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Rt&&!lt?xt[Q]=x(y.image[Q],!0,s.maxCubemapSize):xt[Q]=lt?y.image[Q].image:y.image[Q],xt[Q]=cn(y,xt[Q]);let zt=xt[0],It=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Kt=T(y.internalFormat,It,pt,y.colorSpace),U=y.isVideoTexture!==!0,ct=Z.__version===void 0||J===!0,ut=st.dataReady,St=E(y,zt);Wt(n.TEXTURE_CUBE_MAP,y);let ot;if(Rt){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,zt.width,zt.height);for(let Q=0;Q<6;Q++){ot=xt[Q].mipmaps;for(let Tt=0;Tt<ot.length;Tt++){let Yt=ot[Tt];y.format!==fi?It!==null?U?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Yt.width,Yt.height,It,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Kt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Yt.width,Yt.height,It,pt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Kt,Yt.width,Yt.height,0,It,pt,Yt.data)}}}else{if(ot=y.mipmaps,U&&ct){ot.length>0&&St++;let Q=Xe(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,It,pt,xt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,xt[Q].width,xt[Q].height,0,It,pt,xt[Q].data);for(let Tt=0;Tt<ot.length;Tt++){let Ee=ot[Tt].image[Q].image;U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,Ee.width,Ee.height,It,pt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Kt,Ee.width,Ee.height,0,It,pt,Ee.data)}}else{U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,pt,xt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,It,pt,xt[Q]);for(let Tt=0;Tt<ot.length;Tt++){let Yt=ot[Tt];U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,It,pt,Yt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Kt,It,pt,Yt.image[Q])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),Z.__version=st.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function vt(A,y,V,J,st,Z){let Pt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),Ct=T(V.internalFormat,Pt,ht,V.colorSpace),Rt=i.get(y),lt=i.get(V);if(lt.__renderTarget=y,!Rt.__hasExternalTextures){let xt=Math.max(1,y.width>>Z),zt=Math.max(1,y.height>>Z);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,Z,Ct,xt,zt,y.depth,0,Pt,ht,null):e.texImage2D(st,Z,Ct,xt,zt,0,Pt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Et(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,lt.__webglTexture,0,Le(y)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,lt.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(A,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let J=y.depthTexture,st=J&&J.isDepthTexture?J.type:null,Z=v(y.stencilBuffer,st),Pt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Le(y);Et(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Z,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,A)}else{let J=y.textures;for(let st=0;st<J.length;st++){let Z=J[st],Pt=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),Ct=T(Z.internalFormat,Pt,ht,Z.colorSpace),Rt=Le(y);V&&Et(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Ct,y.width,y.height):Et(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Ct,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let st=J.__webglTexture,Z=Le(y);if(y.depthTexture.format===zr)Et(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(y.depthTexture.format===eo)Et(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ae(A){let y=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=J}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=A.texture.mipmaps;J&&J.length>0?Lt(y.__webglFramebuffer[0],A):Lt(y.__webglFramebuffer,A)}else if(V){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=n.createRenderbuffer(),Xt(y.__webglDepthbuffer[J],A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Z)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xt(y.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(A,y,V){let J=i.get(A);y!==void 0&&vt(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ae(A)}function R(A){let y=A.texture,V=i.get(A),J=i.get(y);A.addEventListener("dispose",C);let st=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Pt=st.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)V.__webglFramebuffer[ht][Ct]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ht=0,Ct=st.length;ht<Ct;ht++){let Rt=i.get(st[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Et(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){let Ct=st[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Rt=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),xt=T(Ct.internalFormat,Rt,lt,Ct.colorSpace,A.isXRRenderTarget===!0),zt=Le(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,xt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)vt(V.__webglFramebuffer[ht][Ct],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct);else vt(V.__webglFramebuffer[ht],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ht=0,Ct=st.length;ht<Ct;ht++){let Rt=st[ht],lt=i.get(Rt),xt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,lt.__webglTexture),Wt(xt,Rt),vt(V.__webglFramebuffer,A,Rt,n.COLOR_ATTACHMENT0+ht,xt,0),m(Rt)&&d(xt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Wt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)vt(V.__webglFramebuffer[Ct],A,y,n.COLOR_ATTACHMENT0,ht,Ct);else vt(V.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,ht,0);m(y)&&d(ht),e.unbindTexture()}A.depthBuffer&&ae(A)}function Pe(A){let y=A.textures;for(let V=0,J=y.length;V<J;V++){let st=y[V];if(m(st)){let Z=_(A),Pt=i.get(st).__webglTexture;e.bindTexture(Z,Pt),d(Z),e.unbindTexture()}}}let Jt=[],kt=[];function wt(A){if(A.samples>0){if(Et(A)===!1){let y=A.textures,V=A.width,J=A.height,st=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(A),ht=y.length>1;if(ht)for(let Rt=0;Rt<y.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=A.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<y.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let lt=i.get(y[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,st,n.NEAREST),l===!0&&(Jt.length=0,kt.length=0,Jt.push(n.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Jt.push(Z),kt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<y.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let lt=i.get(y[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Le(A){return Math.min(s.maxSamples,A.samples)}function Et(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Qt(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function cn(A,y){let V=A.colorSpace,J=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Xs&&V!==ns&&(le.getTransfer(V)===xe?(J!==fi||st!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=vn,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Et}function J_(n,t){function e(i,s=ns){let r,o=le.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===qh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===fi)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===Zh)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Jh)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===ha)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===$l||i===Kl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===tc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===vc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:$_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bn(new qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new mu,d={},_=e.getContextAttributes(),T=null,v=null,E=[],w=[],C=new Bt,P=null,b=new gn;b.viewport=new Be;let M=new gn;M.viewport=new Be;let L=[b,M],F=new Pl,H=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=E[$];return it===void 0&&(it=new Xr,E[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=E[$];return it===void 0&&(it=new Xr,E[$]=it),it.getGripSpace()},this.getHand=function($){let it=E[$];return it===void 0&&(it=new Xr,E[$]=it),it.getHandSpace()};function q($){let it=w.indexOf($.inputSource);if(it===-1)return;let vt=E[it];vt!==void 0&&(vt.update($.inputSource,$.frame,c||o),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let $=0;$<E.length;$++){let it=w[$];it!==null&&(w[$]=null,E[$].disconnect(it))}H=null,B=null,m.reset();for(let $ in d)delete d[$];t.setRenderTarget(T),u=null,p=null,f=null,s=null,v=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Xt=null,Lt=null;_.depth&&(Lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?eo:zr,Xt=_.stencil?to:bs);let ae={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ae),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Fi(p.textureWidth,p.textureHeight,{format:fi,type:wi,depthTexture:new Xo(p.textureWidth,p.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Fi(u.framebufferWidth,u.framebufferHeight,{format:fi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let it=0;it<$.removed.length;it++){let vt=$.removed[it],Xt=w.indexOf(vt);Xt>=0&&(w[Xt]=null,E[Xt].disconnect(vt))}for(let it=0;it<$.added.length;it++){let vt=$.added[it],Xt=w.indexOf(vt);if(Xt===-1){for(let ae=0;ae<E.length;ae++)if(ae>=w.length){w.push(vt),Xt=ae;break}else if(w[ae]===null){w[ae]=vt,Xt=ae;break}if(Xt===-1)break}let Lt=E[Xt];Lt&&Lt.connect(vt)}}let k=new z,tt=new z;function rt($,it,vt){k.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);let Xt=k.distanceTo(tt),Lt=it.projectionMatrix.elements,ae=vt.projectionMatrix.elements,vn=Lt[14]/(Lt[10]-1),R=Lt[14]/(Lt[10]+1),Pe=(Lt[9]+1)/Lt[5],Jt=(Lt[9]-1)/Lt[5],kt=(Lt[8]-1)/Lt[0],wt=(ae[8]+1)/ae[0],Le=vn*kt,Et=vn*wt,Qt=Xt/(-kt+wt),cn=Qt*-kt;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(cn),$.translateZ(Qt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Xe=vn+Qt,A=R+Qt,y=Le-cn,V=Et+(Xt-cn),J=Pe*R/A*Xe,st=Jt*R/A*Xe;$.projectionMatrix.makePerspective(y,V,J,st,Xe,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ft($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,vt=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),F.near=M.near=b.near=it,F.far=M.far=b.far=vt,(H!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,B=F.far),F.layers.mask=$.layers.mask|6,b.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Xt=$.parent,Lt=F.cameras;ft(F,Xt);for(let ae=0;ae<Lt.length;ae++)ft(Lt[ae],Xt);Lt.length===2?rt(F,b,M):F.projectionMatrix.copy(b.projectionMatrix),Wt($,F,Xt)};function Wt($,it,vt){vt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return d[$]};let fe=null;function pe($,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Xt=!1;vt.length!==F.cameras.length&&(F.cameras.length=0,Xt=!0);for(let R=0;R<vt.length;R++){let Pe=vt[R],Jt=null;if(u!==null)Jt=u.getViewport(Pe);else{let wt=f.getViewSubImage(p,Pe);Jt=wt.viewport,R===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let kt=L[R];kt===void 0&&(kt=new gn,kt.layers.enable(R),kt.viewport=new Be,L[R]=kt),kt.matrix.fromArray(Pe.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Pe.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),R===0&&(F.matrix.copy(kt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Xt===!0&&F.cameras.push(kt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let R=f.getDepthInformation(vt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let R=0;R<vt.length;R++){let Pe=vt[R].camera;if(Pe){let Jt=d[Pe];Jt||(Jt=new qo,d[Pe]=Jt);let kt=f.getCameraImage(Pe);Jt.sourceTexture=kt}}}}for(let vt=0;vt<E.length;vt++){let Xt=w[vt],Lt=E[vt];Xt!==null&&Lt!==void 0&&Lt.update(Xt,it,c||o)}fe&&fe($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let oe=new Xd;oe.setAnimationLoop(pe),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}},js=new Pn,Q_=new Fe;function j_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,jh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,T,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===_n&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===_n&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),T=_.envMap,v=_.envMapRotation;T&&(m.envMap.value=T,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(js)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let v=T.program;i.uniformBlockBinding(_,v)}function c(_,T){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let T=f();_.__bindingPointIndex=T;let v=n.createBuffer(),E=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let T=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,C=v.length;w<C;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=P.length;b<M;b++){let L=P[b];if(u(L,w,b,E)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],B=0;for(let q=0;q<H.length;q++){let G=H[q],et=x(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,F+B,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,v,E){let w=_.value,C=T+"_"+v;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let P=E[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(_){let T=_.uniforms,v=0,E=16;for(let C=0,P=T.length;C<P;C++){let b=Array.isArray(T[C])?T[C]:[T[C]];for(let M=0,L=b.length;M<L;M++){let F=b[M],H=Array.isArray(F.value)?F.value:[F.value];for(let B=0,q=H.length;B<q;B++){let G=H[B],et=x(G),k=v%E,tt=k%et.boundary,rt=k+tt;v+=tt,rt!==0&&E-rt<et.storage&&(v+=E-rt),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=et.storage}}}let w=v%E;return w>0&&(v+=E-w),_.__size=v,_.__cache={},this}function x(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Cc=class{constructor(t={}){let{canvas:e=gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=bn;let w=0,C=0,P=null,b=-1,M=null,L=new Be,F=new Be,H=null,B=new Ht(0),q=0,G=e.width,et=e.height,k=1,tt=null,rt=null,ft=new Be(0,0,G,et),Wt=new Be(0,0,G,et),fe=!1,pe=new Zr,oe=!1,$=!1,it=new Fe,vt=new z,Xt=new Be,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function vn(){return P===null?k:1}let R=i;function Pe(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){let N="webgl2";if(R=Pe(N,S),R===null)throw Pe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Jt,kt,wt,Le,Et,Qt,cn,Xe,A,y,V,J,st,Z,Pt,ht,Ct,Rt,lt,xt,zt,It,pt,Kt;function U(){Jt=new _x(R),Jt.init(),It=new J_(R,Jt),kt=new ux(R,Jt,t,It),wt=new Y_(R,Jt),kt.reversedDepthBuffer&&p&&wt.buffers.depth.setReversed(!0),Le=new Mx(R),Et=new U_,Qt=new Z_(R,Jt,wt,Et,kt,It,Le),cn=new dx(v),Xe=new xx(v),A=new Am(R),pt=new cx(R,A),y=new yx(R,A,Le,pt),V=new bx(R,y,A,Le),lt=new Sx(R,kt,Qt),ht=new fx(Et),J=new D_(v,cn,Xe,Jt,kt,pt,ht),st=new j_(v,Et),Z=new F_,Pt=new H_(Jt),Rt=new lx(v,cn,Xe,wt,V,u,l),Ct=new X_(v,V,kt),Kt=new ty(R,Le,kt,wt),xt=new hx(R,Jt,Le),zt=new vx(R,Jt,Le),Le.programs=J.programs,v.capabilities=kt,v.extensions=Jt,v.properties=Et,v.renderLists=Z,v.shadowMap=Ct,v.state=wt,v.info=Le}U();let ct=new gu(v,R);this.xr=ct,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=Jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(G,et,!1))},this.getSize=function(S){return S.set(G,et)},this.setSize=function(S,N,W=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,et=N,e.width=Math.floor(S*k),e.height=Math.floor(N*k),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(G*k,et*k).floor()},this.setDrawingBufferSize=function(S,N,W){G=S,et=N,k=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(ft)},this.setViewport=function(S,N,W,X){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,N,W,X),wt.viewport(L.copy(ft).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,N,W,X){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,N,W,X),wt.scissor(F.copy(Wt).multiplyScalar(k).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){wt.setScissorTest(fe=S)},this.setOpaqueSort=function(S){tt=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let X=0;if(S){let O=!1;if(P!==null){let at=P.texture.format;O=at===Zl||at===Yl||at===ql}if(O){let at=P.texture.type,mt=at===wi||at===bs||at===Qr||at===to||at===Wl||at===Xl,bt=Rt.getClearColor(),yt=Rt.getClearAlpha(),Ot=bt.r,Vt=bt.g,Ut=bt.b;mt?(g[0]=Ot,g[1]=Vt,g[2]=Ut,g[3]=yt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ot,x[1]=Vt,x[2]=Ut,x[3]=yt,R.clearBufferiv(R.COLOR,0,x))}else X|=R.COLOR_BUFFER_BIT}N&&(X|=R.DEPTH_BUFFER_BIT),W&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Rt.dispose(),Z.dispose(),Pt.dispose(),Et.dispose(),cn.dispose(),Xe.dispose(),V.dispose(),pt.dispose(),Kt.dispose(),J.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Di),ct.removeEventListener("sessionend",ju),Fs.stop()};function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=Le.autoReset,N=Ct.enabled,W=Ct.autoUpdate,X=Ct.needsUpdate,O=Ct.type;U(),Le.autoReset=S,Ct.enabled=N,Ct.autoUpdate=W,Ct.needsUpdate=X,Ct.type=O}function ot(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){let N=S.target;N.removeEventListener("dispose",Q),Tt(N)}function Tt(S){Yt(S),Et.remove(S)}function Yt(S){let N=Et.get(S).programs;N!==void 0&&(N.forEach(function(W){J.releaseProgram(W)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,X,O,at){N===null&&(N=Lt);let mt=O.isMesh&&O.matrixWorld.determinant()<0,bt=Bp(S,N,W,X,O);wt.setMaterial(X,mt);let yt=W.index,Ot=1;if(X.wireframe===!0){if(yt=y.getWireframeAttribute(W),yt===void 0)return;Ot=2}let Vt=W.drawRange,Ut=W.attributes.position,ie=Vt.start*Ot,ve=(Vt.start+Vt.count)*Ot;at!==null&&(ie=Math.max(ie,at.start*Ot),ve=Math.min(ve,(at.start+at.count)*Ot)),yt!==null?(ie=Math.max(ie,0),ve=Math.min(ve,yt.count)):Ut!=null&&(ie=Math.max(ie,0),ve=Math.min(ve,Ut.count));let He=ve-ie;if(He<0||He===1/0)return;pt.setup(O,X,bt,W,yt);let Ce,Te=xt;if(yt!==null&&(Ce=A.get(yt),Te=zt,Te.setIndex(Ce)),O.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*vn()),Te.setMode(R.LINES)):Te.setMode(R.TRIANGLES);else if(O.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),wt.setLineWidth(Nt*vn()),O.isLineSegments?Te.setMode(R.LINES):O.isLineLoop?Te.setMode(R.LINE_LOOP):Te.setMode(R.LINE_STRIP)}else O.isPoints?Te.setMode(R.POINTS):O.isSprite&&Te.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,Ue=O._multiDrawCounts,ce=O._multiDrawCount,Zn=yt?A.get(yt).bytesPerElement:1,_r=Et.get(X).currentProgram.getUniforms();for(let Jn=0;Jn<ce;Jn++)_r.setValue(R,"_gl_DrawID",Jn),Te.render(Nt[Jn]/Zn,Ue[Jn])}else if(O.isInstancedMesh)Te.renderInstances(ie,He,O.count);else if(W.isInstancedBufferGeometry){let Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ue=Math.min(W.instanceCount,Nt);Te.renderInstances(ie,He,Ue)}else Te.render(ie,He)};function Ee(S,N,W){S.transparent===!0&&S.side===ui&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,ka(S,N,W),S.side=Qi,S.needsUpdate=!0,ka(S,N,W),S.side=ui):ka(S,N,W)}this.compile=function(S,N,W=null){W===null&&(W=S),d=Pt.get(W),d.init(N),T.push(d),W.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let X=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let bt=at[mt];Ee(bt,W,O),X.add(bt)}else Ee(at,W,O),X.add(at)}),d=T.pop(),X},this.compileAsync=function(S,N,W=null){let X=this.compile(S,N,W);return new Promise(O=>{function at(){if(X.forEach(function(mt){Et.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){O(S);return}setTimeout(at,10)}Jt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let me=null;function Gi(S){me&&me(S)}function Di(){Fs.stop()}function ju(){Fs.start()}let Fs=new Xd;Fs.setAnimationLoop(Gi),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(S){me=S,ct.setAnimationLoop(S),S===null?Fs.stop():Fs.start()},ct.addEventListener("sessionstart",Di),ct.addEventListener("sessionend",ju),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,P),d=Pt.get(S,T.length),d.init(N),T.push(d),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),pe.setFromProjectionMatrix(it,Si,N.reversedDepth),$=this.localClippingEnabled,oe=ht.init(this.clippingPlanes,$),m=Z.get(S,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&nh(at,N,-1/0,v.sortObjects)}nh(S,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,rt),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&Rt.addToRenderList(m,S),this.info.render.frame++,oe===!0&&ht.beginShadows();let W=d.state.shadowsArray;Ct.render(W,S,N),oe===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(d.setupLights(),N.isArrayCamera){let at=N.cameras;if(O.length>0)for(let mt=0,bt=at.length;mt<bt;mt++){let yt=at[mt];ef(X,O,S,yt)}ae&&Rt.render(S);for(let mt=0,bt=at.length;mt<bt;mt++){let yt=at[mt];tf(m,S,yt,yt.viewport)}}else O.length>0&&ef(X,O,S,N),ae&&Rt.render(S),tf(m,S,N);P!==null&&C===0&&(Qt.updateMultisampleRenderTarget(P),Qt.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(v,S,N),pt.resetDefaultState(),b=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],oe===!0&&ht.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function nh(S,N,W,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){X&&Xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(it);let mt=V.update(S),bt=S.material;bt.visible&&m.push(S,mt,bt,W,Xt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){let mt=V.update(S),bt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xt.copy(mt.boundingSphere.center)),Xt.applyMatrix4(S.matrixWorld).applyMatrix4(it)),Array.isArray(bt)){let yt=mt.groups;for(let Ot=0,Vt=yt.length;Ot<Vt;Ot++){let Ut=yt[Ot],ie=bt[Ut.materialIndex];ie&&ie.visible&&m.push(S,mt,ie,W,Xt.z,Ut)}}else bt.visible&&m.push(S,mt,bt,W,Xt.z,null)}}let at=S.children;for(let mt=0,bt=at.length;mt<bt;mt++)nh(at[mt],N,W,X)}function tf(S,N,W,X){let O=S.opaque,at=S.transmissive,mt=S.transparent;d.setupLightsView(W),oe===!0&&ht.setGlobalState(v.clippingPlanes,W),X&&wt.viewport(L.copy(X)),O.length>0&&za(O,N,W),at.length>0&&za(at,N,W),mt.length>0&&za(mt,N,W),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ef(S,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Fi(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?jr:wi,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let at=d.state.transmissionRenderTarget[X.id],mt=X.viewport||L;at.setSize(mt.z*v.transmissionResolutionScale,mt.w*v.transmissionResolutionScale);let bt=v.getRenderTarget(),yt=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ae&&Rt.render(W);let Vt=v.toneMapping;v.toneMapping=es;let Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),oe===!0&&ht.setGlobalState(v.clippingPlanes,X),za(S,W,X),Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ve=0,He=N.length;ve<He;ve++){let Ce=N[ve],Te=Ce.object,Nt=Ce.geometry,Ue=Ce.material,ce=Ce.group;if(Ue.side===ui&&Te.layers.test(X.layers)){let Zn=Ue.side;Ue.side=_n,Ue.needsUpdate=!0,nf(Te,W,X,Nt,Ue,ce),Ue.side=Zn,Ue.needsUpdate=!0,ie=!0}}ie===!0&&(Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at))}v.setRenderTarget(bt,yt,Ot),v.setClearColor(B,q),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=Vt}function za(S,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,at=S.length;O<at;O++){let mt=S[O],bt=mt.object,yt=mt.geometry,Ot=mt.group,Vt=mt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),bt.layers.test(W.layers)&&nf(bt,N,W,yt,Vt,Ot)}}function nf(S,N,W,X,O,at){S.onBeforeRender(v,N,W,X,O,at),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(v,N,W,X,S,at),O.transparent===!0&&O.side===ui&&O.forceSinglePass===!1?(O.side=_n,O.needsUpdate=!0,v.renderBufferDirect(W,N,X,O,S,at),O.side=Qi,O.needsUpdate=!0,v.renderBufferDirect(W,N,X,O,S,at),O.side=ui):v.renderBufferDirect(W,N,X,O,S,at),S.onAfterRender(v,N,W,X,O,at)}function ka(S,N,W){N.isScene!==!0&&(N=Lt);let X=Et.get(S),O=d.state.lights,at=d.state.shadowsArray,mt=O.state.version,bt=J.getParameters(S,O.state,at,N,W),yt=J.getProgramCacheKey(bt),Ot=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?Xe:cn).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",Q),Ot=new Map,X.programs=Ot);let Vt=Ot.get(yt);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===mt)return rf(S,bt),Vt}else bt.uniforms=J.getUniforms(S),S.onBeforeCompile(bt,v),Vt=J.acquireProgram(bt,yt),Ot.set(yt,Vt),X.uniforms=bt.uniforms;let Ut=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),rf(S,bt),X.needsLights=kp(S),X.lightsStateVersion=mt,X.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function sf(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=so.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function rf(S,N){let W=Et.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Bp(S,N,W,X,O){N.isScene!==!0&&(N=Lt),Qt.resetTextureUnits();let at=N.fog,mt=X.isMeshStandardMaterial?N.environment:null,bt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xs,yt=(X.isMeshStandardMaterial?Xe:cn).get(X.envMap||mt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color,He=es;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(He=v.toneMapping);let Ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Te=Ce!==void 0?Ce.length:0,Nt=Et.get(X),Ue=d.state.lights;if(oe===!0&&($===!0||S!==M)){let Cn=S===M&&X.id===b;ht.setState(X,S,Cn)}let ce=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ue.state.version||Nt.outputColorSpace!==bt||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==yt||X.fog===!0&&Nt.fog!==at||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Vt||Nt.morphTargets!==Ut||Nt.morphNormals!==ie||Nt.morphColors!==ve||Nt.toneMapping!==He||Nt.morphTargetsCount!==Te)&&(ce=!0):(ce=!0,Nt.__version=X.version);let Zn=Nt.currentProgram;ce===!0&&(Zn=ka(X,N,O));let _r=!1,Jn=!1,bo=!1,Ne=Zn.getUniforms(),oi=Nt.uniforms;if(wt.useProgram(Zn.program)&&(_r=!0,Jn=!0,bo=!0),X.id!==b&&(b=X.id,Jn=!0),_r||M!==S){wt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ne.setValue(R,"projectionMatrix",S.projectionMatrix),Ne.setValue(R,"viewMatrix",S.matrixWorldInverse);let On=Ne.map.cameraPosition;On!==void 0&&On.setValue(R,vt.setFromMatrixPosition(S.matrixWorld)),kt.logarithmicDepthBuffer&&Ne.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ne.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Jn=!0,bo=!0)}if(O.isSkinnedMesh){Ne.setOptional(R,O,"bindMatrix"),Ne.setOptional(R,O,"bindMatrixInverse");let Cn=O.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ne.setValue(R,"boneTexture",Cn.boneTexture,Qt))}O.isBatchedMesh&&(Ne.setOptional(R,O,"batchingTexture"),Ne.setValue(R,"batchingTexture",O._matricesTexture,Qt),Ne.setOptional(R,O,"batchingIdTexture"),Ne.setValue(R,"batchingIdTexture",O._indirectTexture,Qt),Ne.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&Ne.setValue(R,"batchingColorTexture",O._colorsTexture,Qt));let ai=W.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&lt.update(O,W,Zn),(Jn||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Ne.setValue(R,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(oi.envMap.value=yt,oi.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(oi.envMapIntensity.value=N.environmentIntensity),Jn&&(Ne.setValue(R,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&zp(oi,bo),at&&X.fog===!0&&st.refreshFogUniforms(oi,at),st.refreshMaterialUniforms(oi,X,k,et,d.state.transmissionRenderTarget[S.id]),so.upload(R,sf(Nt),oi,Qt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(so.upload(R,sf(Nt),oi,Qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ne.setValue(R,"center",O.center),Ne.setValue(R,"modelViewMatrix",O.modelViewMatrix),Ne.setValue(R,"normalMatrix",O.normalMatrix),Ne.setValue(R,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Cn=X.uniformsGroups;for(let On=0,ih=Cn.length;On<ih;On++){let Os=Cn[On];Kt.update(Os,Zn),Kt.bind(Os,Zn)}}return Zn}function zp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function kp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,W){let X=Et.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Et.get(S.texture).__webglTexture=N,Et.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Et.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Vp=R.createFramebuffer();this.setRenderTarget=function(S,N=0,W=0){P=S,w=N,C=W;let X=!0,O=null,at=!1,mt=!1;if(S){let yt=Et.get(S);if(yt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(yt.__webglFramebuffer===void 0)Qt.setupRenderTarget(S);else if(yt.__hasExternalTextures)Qt.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(yt.__boundDepthTexture!==Ut){if(Ut!==null&&Et.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(S)}}let Ot=S.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let Vt=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?O=Vt[N][W]:O=Vt[N],at=!0):S.samples>0&&Qt.useMultisampledRTT(S)===!1?O=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[W]:O=Vt,L.copy(S.viewport),F.copy(S.scissor),H=S.scissorTest}else L.copy(ft).multiplyScalar(k).floor(),F.copy(Wt).multiplyScalar(k).floor(),H=fe;if(W!==0&&(O=Vp),wt.bindFramebuffer(R.FRAMEBUFFER,O)&&X&&wt.drawBuffers(S,O),wt.viewport(L),wt.scissor(F),wt.setScissorTest(H),at){let yt=Et.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,W)}else if(mt){let yt=N;for(let Ot=0;Ot<S.textures.length;Ot++){let Vt=Et.get(S.textures[Ot]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,W,yt)}}else if(S!==null&&W!==0){let yt=Et.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(S,N,W,X,O,at,mt,bt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){wt.bindFramebuffer(R.FRAMEBUFFER,yt);try{let Ot=S.textures[bt],Vt=Ot.format,Ut=Ot.type;if(!kt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&W>=0&&W<=S.height-O&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+bt),R.readPixels(N,W,X,O,It.convert(Vt),It.convert(Ut),at))}finally{let Ot=P!==null?Et.get(P).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,X,O,at,mt,bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt)if(N>=0&&N<=S.width-X&&W>=0&&W<=S.height-O){wt.bindFramebuffer(R.FRAMEBUFFER,yt);let Ot=S.textures[bt],Vt=Ot.format,Ut=Ot.type;if(!kt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.bufferData(R.PIXEL_PACK_BUFFER,at.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+bt),R.readPixels(N,W,X,O,It.convert(Vt),It.convert(Ut),0);let ve=P!==null?Et.get(P).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,ve);let He=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await xd(R,He,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,at),R.deleteBuffer(ie),R.deleteSync(He),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let X=Math.pow(2,-W),O=Math.floor(S.image.width*X),at=Math.floor(S.image.height*X),mt=N!==null?N.x:0,bt=N!==null?N.y:0;Qt.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,mt,bt,O,at),wt.unbindTexture()};let Hp=R.createFramebuffer(),Gp=R.createFramebuffer();this.copyTextureToTexture=function(S,N,W=null,X=null,O=0,at=null){at===null&&(O!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=O,O=0):at=0);let mt,bt,yt,Ot,Vt,Ut,ie,ve,He,Ce=S.isCompressedTexture?S.mipmaps[at]:S.image;if(W!==null)mt=W.max.x-W.min.x,bt=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,Vt=W.min.y,Ut=W.isBox3?W.min.z:0;else{let ai=Math.pow(2,-O);mt=Math.floor(Ce.width*ai),bt=Math.floor(Ce.height*ai),S.isDataArrayTexture?yt=Ce.depth:S.isData3DTexture?yt=Math.floor(Ce.depth*ai):yt=1,Ot=0,Vt=0,Ut=0}X!==null?(ie=X.x,ve=X.y,He=X.z):(ie=0,ve=0,He=0);let Te=It.convert(N.format),Nt=It.convert(N.type),Ue;N.isData3DTexture?(Qt.setTexture3D(N,0),Ue=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Ue=R.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Ue=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let ce=R.getParameter(R.UNPACK_ROW_LENGTH),Zn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),_r=R.getParameter(R.UNPACK_SKIP_PIXELS),Jn=R.getParameter(R.UNPACK_SKIP_ROWS),bo=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ut);let Ne=S.isDataArrayTexture||S.isData3DTexture,oi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ai=Et.get(S),Cn=Et.get(N),On=Et.get(ai.__renderTarget),ih=Et.get(Cn.__renderTarget);wt.bindFramebuffer(R.READ_FRAMEBUFFER,On.__webglFramebuffer),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ih.__webglFramebuffer);for(let Os=0;Os<yt;Os++)Ne&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,O,Ut+Os),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(N).__webglTexture,at,He+Os)),R.blitFramebuffer(Ot,Vt,mt,bt,ie,ve,mt,bt,R.DEPTH_BUFFER_BIT,R.NEAREST);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||Et.has(S)){let ai=Et.get(S),Cn=Et.get(N);wt.bindFramebuffer(R.READ_FRAMEBUFFER,Hp),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Gp);for(let On=0;On<yt;On++)Ne?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ai.__webglTexture,O,Ut+On):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ai.__webglTexture,O),oi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Cn.__webglTexture,at,He+On):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Cn.__webglTexture,at),O!==0?R.blitFramebuffer(Ot,Vt,mt,bt,ie,ve,mt,bt,R.COLOR_BUFFER_BIT,R.NEAREST):oi?R.copyTexSubImage3D(Ue,at,ie,ve,He+On,Ot,Vt,mt,bt):R.copyTexSubImage2D(Ue,at,ie,ve,Ot,Vt,mt,bt);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else oi?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ue,at,ie,ve,He,mt,bt,yt,Te,Nt,Ce.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Ue,at,ie,ve,He,mt,bt,yt,Te,Ce.data):R.texSubImage3D(Ue,at,ie,ve,He,mt,bt,yt,Te,Nt,Ce):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,at,ie,ve,mt,bt,Te,Nt,Ce.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,at,ie,ve,Ce.width,Ce.height,Te,Ce.data):R.texSubImage2D(R.TEXTURE_2D,at,ie,ve,mt,bt,Te,Nt,Ce);R.pixelStorei(R.UNPACK_ROW_LENGTH,ce),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Zn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,_r),R.pixelStorei(R.UNPACK_SKIP_ROWS,Jn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,bo),at===0&&N.generateMipmaps&&R.generateMipmap(Ue),wt.unbindTexture()},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&Qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qt.setTextureCube(S,0):S.isData3DTexture?Qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qt.setTexture2DArray(S,0):Qt.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){w=0,C=0,P=null,wt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function _u(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ln,c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=$d(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][p]);let g=$d(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function $d(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new un(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var I=n=>document.getElementById(n),qe=Math.PI,nt=(n,t,e)=>Math.min(e,Math.max(t,n)),ee=(...n)=>new z(...n),At=(n,t,e)=>n+(t-n)*e,Xn=new Vo,ny=new gn(43,1,.12,85),hr=iy();function iy(){let n=I("court"),t;try{if(t=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}),t)return new Cc({antialias:!0,context:t,canvas:n})}catch{let s=n.cloneNode(!1);n.replaceWith(s),n=s}let e=n.getContext("2d",{alpha:!1});if(!e)throw I("error").hidden=!1,Error("Canvas unavailable");document.body.classList.add("lite");let i=1;return{lite:!0,shadowMap:{},setPixelRatio(s){i=Math.min(1.3,s),this.setSize(innerWidth,innerHeight)},setSize(s,r){let o=Math.round(s*i),a=Math.round(r*i);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),e.setTransform(o/s,0,0,a/r,0,0)},render(){sy(e)}}}function sy(n){let t=innerWidth,e=innerHeight,i=he===Ou,s=(m,d,_)=>Vi(ee(m,d,_)),r=(m,d=0,_=0,T=0)=>Vi(ee(d,_,T).applyMatrix4(m.matrixWorld)),o=(m,d,_)=>[At(m[0],d[0],_),At(m[1],d[1],_)];function a(m,d,_,T){n.beginPath(),n.moveTo(...m),n.lineTo(...d),n.lineWidth=T,n.strokeStyle=_,n.stroke()}function l(m,d,_,T,v=0){n.beginPath(),n.ellipse(...m,d,_,0,0,qe*2),v?(n.lineWidth=v,n.strokeStyle=T,n.stroke()):(n.fillStyle=T,n.fill())}n.lineCap="round",n.lineJoin="round",n.fillStyle="#09677a",n.fillRect(0,0,t,e);let c=fn.image;if(i&&c?.width){let m=fn.repeat,d=fn.offset;n.drawImage(c,-d.x*t/m.x,(m.y+d.y-1)*e/m.y,t/m.x,e/m.y)}else{c?.width&&n.drawImage(c,0,0,c.width,c.height*.29,0,0,t,e*.23),n.beginPath();for(let[m,d]of[[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9]])n.lineTo(...s(m,0,d));n.closePath(),n.fillStyle="#f29650",n.fill(),n.strokeStyle="white",n.lineWidth=2,n.stroke();for(let m of[-3,0,3])a(s(-4.5,0,m),s(4.5,0,m),"white",2)}let h=qn.filter(m=>m.r.visible).sort((m,d)=>i?m.x-d.x:m.z-d.z);for(let m of h){m.r.updateMatrixWorld(!0);let d=s(m.x,0,m.z),_=Math.max(7,Math.abs(d[1]-s(m.x,1,m.z)[1]));l(d,_*.55,_*.16,"#11132d45")}let f=ue.position;l(s(f.x,0,f.z),6,2.5,"#11132d55");for(let m of[ao,Pu,Iu,ti,ir,pa,ma,da,Fc]){if(!m.visible)continue;let{x:d,y:_,z:T}=m.position,v=m.geometry.parameters,E=v.outerRadius*m.scale.x,w=s(d,_,T),C=i?s(d,_,T+E):s(d+E,_,T),P=Math.max(2,Math.abs(w[0]-C[0]));l(w,P,P*(i?.36:.45),"#"+m.material.color.getHexString(),Math.max(1,P*(1-v.innerRadius/v.outerRadius)))}function p(){let m=(d,_)=>s(d,_,0);if(!i){for(let d=-20;d<=20;d++)a(m(d*.25,1.45),m(d*.25,2.4),"#03163355",.8);for(let d=1.45;d<2.4;d+=.15)a(m(-5,d),m(5,d),"#03163355",.8)}for(let d of[-5.2,5.2]){a(m(d,0),m(d,2.52),"#142757",8),a(m(d,0),m(d,2.5),"#1860c6",5),a(m(d,2.4),m(d,3.2),"white",2);for(let _=0;_<4;_++)a(m(d,2.4+_*.2),m(d,2.49+_*.2),"#ef2444",2)}a(m(-5.2,2.43),m(5.2,2.43),"#10254266",4),a(m(-5.2,2.43),m(5.2,2.43),"#fff",2)}function u(m){let d=s(m.x,0,m.z),_=Math.max(9,Math.abs(d[1]-s(m.x,1,m.z)[1])*m.height),T="#091536",v=m.s>0?"#164bb3":"#cc2032",E=m.s>0?"#70f1ff":"#ffba70",w="#"+zu[Gn(m).id].toString(16),C=r(m.r),P=r(m.body,0,.46),b=r(m.body,0,.738,-.031),M=(G,et,k,tt)=>{a(G,et,T,_*tt+1.25),a(G,et,k,_*tt)};for(let{thigh:G,shin:et,foot:k}of m.legs){let tt=r(G),rt=r(et),ft=r(k),Wt=r(k,0,0,-.16);M(tt,rt,w,.14),a(tt,o(tt,rt,.48),T,_*.22),a(o(tt,rt,.44),o(tt,rt,.48),E,_*.17),M(rt,ft,w,.102),a(o(rt,ft,.63),ft,"#f5faff",_*.112),a(o(tt,rt,.91),o(rt,ft,.08),T,_*.152),M(ft,Wt,"white",.116),a(ft,o(ft,Wt,.39),v,_*.068)}let L=({arm:G,fore:et,hand:k})=>{let tt=r(G),rt=r(et),ft=r(k);M(tt,rt,w,.108),M(rt,ft,w,.09),a(ft,r(k,0,-.093),w,_*.103),a(tt,o(tt,rt,.4),v,_*.165),a(o(tt,rt,.42),o(tt,rt,.5),E,_*.133)},F=m.arms[0].arm.matrixWorld.elements[i?12:14]>m.arms[1].arm.matrixWorld.elements[i?12:14]?0:1;L(m.arms[1-F]),a(P,b,w,_*.183),M(C,P,v,.334),a(o(C,P,.16),P,v,_*.386),a(o(C,P,.02),o(C,P,.05),T,_*.36);let H=o(C,P,.62);n.font="bold "+Math.max(7,_*.251)+"px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="white",n.fillText([11,2,7,3,5,1][m.n],...H);let B=m.portrait.material,q=B.map;q?.image?(n.save(),n.translate(...b),n.rotate(-B.rotation),q.repeat.x<0&&n.scale(-1,1),n.drawImage(q.image,-_*.226,-_*.245,_*.452,_*.49),n.restore()):(l(b,_*.15,_*.18,w),l([b[0],b[1]-_*.12],_*.16,_*.09,T)),L(m.arms[F])}i&&p();for(let m of h)(i||m.z<0)&&u(m);if(!i){p();for(let m of h)m.z>=0&&u(m)}let g=Vi(f),x=Math.max(4,e*.014);n.save(),n.translate(...g),n.rotate(ue.rotation.x),l([0,0],x,x,"#ffe04d"),l([0,0],x,x,"#0b1840",1.2);for(let m=0;m<3;m++)n.rotate(2*qe/3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(x*.3,-x*.6,0,-x*.85),n.lineWidth=x*.31,n.strokeStyle=m===0?"white":"#174dbc",n.stroke();n.restore()}var Ou=new gn(36,1,.15,90),he=Ou;Xn.background=new Ht(1055280);Xn.fog=new ko(2437196,.004);var os=new Kr(16772569,2.05);os.position.set(-6,14,4);var fp=new Kr(10803967,1.6);fp.position.set(4,6,-6);Xn.add(os,fp,new ea(16448255,16768974,1.53));function di(n=Xn,t=0,e=0,i=0){let s=new $i;return n.add(s),s.position.set(t,e,i),s}function as(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Wo(i);return s.colorSpace=bn,s.anisotropy=4,s}var Da=n=>new _s({color:n}),vo=(n,t=!1)=>new _s({map:n,transparent:t,depthWrite:!t,side:ui}),yu=new Map;function ry(n){return n.isMaterial?n:(yu.has(n)||yu.set(n,new Ys({color:n})),yu.get(n))}var oy=new ys,ay=new Jr(1,12,9),ly=new qs(1,1);function Pi(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new Bn(t,ry(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Dn=(n,t,e,i,s,r,o,a)=>Pi(n,oy,t,e,i,s,r,o,a),Ie=(n,t,e,i,s,r,o,a)=>Pi(n,ay,t,e,i,s,r,o,a),_a=(n,t,e,i,s,r,o)=>Pi(n,ly,t,e,i,s,r,o),Ua=(n,t,e,i,s,r,o)=>{let a=_a(n,t,e,i,s,r,o);return a.rotation.x=-qe/2,a};function dp(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)Pi(n,_u(i),e)}var Au=415,wn=()=>(Au=Math.imul(1664525,Au)+1013904223>>>0)/4294967296,ei=di();function fa(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return vo(as(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var cy=hr.lite?null:as(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+wn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=wn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*wn(),o,.004,wn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*qe/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});Ua(ei,vo(cy),0,0,0,20,30);var fn=new jo().load("/g0.webp");fn.colorSpace=bn;fn.wrapS=Br;fn.wrapT=Ni;var Bu=ei.children[0];ei.remove(Bu);Xn.add(Bu);var hy=new $o({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),uy=Ua(Xn,hy,0,.008,0,20,30);uy.receiveShadow=!0;hr.shadowMap.enabled=!0;hr.shadowMap.type=sa;os.castShadow=!0;os.position.set(-5,18,8);Object.assign(os.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});os.shadow.mapSize.set(1024,1024);os.shadow.bias=-4e-4;os.shadow.normalBias=.012;os.shadow.radius=1.65;function fy(n){let t=gt||Ae||!Se&&n>1.1;he=t?Ou:ny,Bu.visible=!t;for(let a=0;a<4;a++)Xn.getObjectByName("wall"+a).visible=!t&&a!==3;if(Xn.background=t?fn:new Ht(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;fn.repeat.set(s,1),fn.offset.set((1-s)/2,0),he.position.set(31,17.2,0),he.lookAt(0,0,0),he.updateMatrixWorld();let r=he.position.length();he.aspect=n,he.fov=2*Math.atan(i/r)*180/qe,he.updateProjectionMatrix();let o=he.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),!0}var dy=[fa("///  COURT LEGACY","#fff","#12284c"),fa("SKYLINE","#142849","#e7ffff"),fa("V  /  LEAGUE","#fff","#075bab"),fa("APEX   SPORT","#fff","#ef4b33")],Kd=Da(10091263),Ma=Da(16252927),Qd=Da(1451065),py=as(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*qe),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+wn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),wn()<.11))continue;let c=o-40-wn()*14,h=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(wn()*8)];i(l,o-20,15,21,h),i(l,c+6,10,12,wn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),wn()<.23&&(n.fillStyle=h,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),my=vo(py),gy=fa("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=di();t.name="wall"+n,t.rotation.y=n===0?0:n===1?qe/2:n===2?-qe/2:qe;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Dn(t,1124934,4*i,.47,e,4,.95,.24),_a(t,dy[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Dn(t,Qd,0,.75,e-1,38,1.5,.4),Dn(t,Kd,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=_a(t,my,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Dn(t,Qd,0,9.3,e-8.1,42,6,.4),Dn(t,Kd,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Dn(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Dn(t,Ma,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&_a(t,gy,i*2.6,6.84,e-7.18,9.85,1.04);dp(t)}var xy=as(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});_a(ei,vo(xy,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Dn(ei,1132167,n*5.22,1.31,0,.27,2.62,.32),Dn(ei,1200841,5.22*n,.99,0,.35,1.99,.34),Dn(ei,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Dn(ei,931990,5.22*n,t,0,.37,.04,.355);Dn(ei,Ma,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Dn(ei,t%2?Ma:Da(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Dn(ei,Ma,0,2.4,0,10.4,.065,.055);Dn(ei,Ma,0,1.44,0,10.4,.028,.026);dp(ei);var pp=vo(as(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),_y=(n,t,e)=>new Yo(n,t,e,10);function Je(n,t,e,i,s,r,o,a,l=1){return Pi(n,_y(r,o,a),t,e,i,s,1,1,l)}var Kc=new Ys({vertexColors:!0});Kc.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.405+.50*smoothstep(.72,.742,l)+.255*smoothstep(.977,.995,l)+.285*smoothstep(1.24,1.265,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.91)+rim*vec3(.11,.155,.24);
#include <opaque_fragment>`);var mp=new Qn({side:_n,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0062,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function vu(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);s.index&&(s=s.toNonIndexed());let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new un(r,3)),t.push(s),n.remove(i)}if(!t.length)return;let e=_u(t);Pi(n,e,Kc).castShadow=!0,Pi(n,e,mp)}var As=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),Fn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],yy=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],nr=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],Gn=n=>As[Fn[n.s===1?0:1][n.n]],Sa=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],ge=(n,t)=>!gt&&n&&Gn(n).id===t;function yn(n){!gt&&Oc(n.s)&&(Xc=Gn(n).name.split(" ")[0]+"\u3000/\u3000"+Sa[Gn(n).id][0],xo=ye+.87)}function on(n,t){return gt||!n?0:(Gn(n).v[t]-80)/20}var zu=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function vy(n){if(n.worn===Gn(n).id)return;n.worn=Gn(n).id;let t=Gn(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*on(n,0)),e,e*1.115);let i=new Ht(zu[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0}function My(n,t){let e=[],i=new Ht(t);return n.traverse(s=>{if(s.material!==Kc)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var Ve=!0,Ye=0,ni=0,ku=1,Na=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],Sy=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],pi=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],zc=[],by=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),Ty=["/g1.webp","/g2.webp","/g3.webp"],WS=Promise.all(Ty.map(by)).then(async n=>{for(let t=0;t<20;t++){t&&t%2===0&&await new Promise(i=>setTimeout(i,0));let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=as(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let h=c.getImageData(0,0,144,144),f=h.data;for(let p=0;p<f.length;p+=4){let u=f[p+1]-Math.max(f[p],f[p+2]);u>12&&(f[p+3]=Math.max(0,255-(u-12)*4),f[p+1]=Math.max(f[p],f[p+2]))}c.putImageData(h,0,0)}),l=a.clone();l.wrapS=Or,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}zc.push(e),tn===t&&Ve&&Dp()}Ve||_i()}),Ic=ee(),wy=ee(),oo=ee(),jd=ee();function Ey(n){if(Math.abs(n.z)>1.64)return;let t=n.r;jd.set(0,.738,-.031).applyQuaternion(n.body.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let i=.29*n.height+.06-n.s*(jd.z+t.position.z);i>0&&(t.position.z+=n.s*i,n.shade.position.z=t.position.z)}function Ay(n){if(zc.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;Ic.set(-Math.sin(r),0,-Math.cos(r)),oo.copy(he.position).sub(wy.set(n.x,1,n.z)),oo.y=0,oo.normalize();let o=oo.dot(Ic),a=Ic.x*oo.z-Ic.z*oo.x<0,l=o>.39?0:o>-.33?1:o>-.84?2:3;n.col!==void 0&&Math.abs(o-[.39,-.33,-.84][Math.min(n.col,l)])<.066&&(l=n.col),n.col=l;let c=s.material,h=Gn(n).id;c.map||(c.needsUpdate=!0);let f=l===0?0:l===3?2:1;c.map=zc[h][f*2+Number(a)];let p=nt((ue.position.y-1.7)/Math.max(2.3,An(n,ue.position.x,ue.position.z)),-.23,.45),u=e.rotation.x*.42+p+.076;n.run&&(u+=(.17-.27*Dt(-.09,.12,n.run.time))*Dt(-.45,-.27,n.run.time)*(1-Dt(.23,.38,n.run.time))),c.rotation=(a?-1:1)*u*(l===3?.12:l===0?.72:1),s.position.set(0,.738,-.031)}function Cy(n,t,e,i,s){let r=t===4,o=new Ht(i),a=as(512,512,(u,g,x)=>{u.fillStyle="#"+o.getHexString(),u.fillRect(0,0,g,x);let m=(_,...T)=>{u.beginPath();for(let v=0;v<T.length;v+=2)u.lineTo(T[v],T[v+1]);u.closePath(),u.fillStyle=_,u.fill()},d="#"+new Ht(s).getHexString();for(let _ of[128,384])u.save(),u.translate(_,0),m("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),m(d,-40,0,-4,110,-13,296,-54,470,-5,398,18,253,21,102,46,0),m(d,22,194,44,99,57,76,26,202,15,320),m("#ffffff8c",-58,11,-45,18,-35,102),m("#16294a80",-64,440,4,375,-16,419,-49,464),u.restore();for(let _ of[0,256,512]){u.save(),u.translate(_,0);for(let T of[1,-1])u.save(),u.scale(T,1),m(d,23,25,97,49,105,66,35,41),m("#08153668",95,91,70,158,50,190,76,172),m("#09154169",95,184,45,256,97,202),m("#05123a80",110,274,50,391,-7,422,74,362),m("#05123a63",99,328,87,393,17,464,100,415),m("#f4faff73",28,430,96,385,87,401),m("#ffffff65",45,116,66,56,73,78),m("#07183859",96,456,-8,491,55,468),u.restore();u.fillStyle=r&&e>0?"#103574":"white",u.textAlign="center",u.font="900 32px Arial",u.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),u.font="900 184px Arial",u.fillText([11,2,7,3,5,1][t],0,316,125),u.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new Zo(l.map(([u,g])=>new Bt(u,g)),24),h=c.attributes.position,f=c.attributes.uv;for(let u=0;u<h.count;u++){let g=h.getX(u),x=h.getY(u),m=h.getZ(u);f.setY(u,(x+.015)/.571),m*=.68+.085*Math.sin(22*x+3*g)*nt((.24-x)*7,0,1),h.setXYZ(u,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),m)}c.computeVertexNormals();let p=new Ys({map:a});p.onBeforeCompile=Kc.onBeforeCompile,Pi(n,c,p).castShadow=!0,Pi(n,c,mp)}function Ry(n,t,e,i){let s=di(),r=di(s),o=di(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1589936:14229294,h=t===4?2313114:15922943,f=1122622,p=di(r),u=new Go(new Yr({alphaTest:.42,transparent:!1,depthWrite:!0,fog:!1}));u.scale.set(.369,.397,1),u.visible=!1,r.add(u),Je(p,a,0,.591,0,.069,.077,.15),Je(p,h,0,.555,0,.089,.116,.032,.84),Ie(p,f,0,-.035,0,.177,.121,.128),Ie(o,a,0,0,-.01,.111,.138,.111),Ie(o,l,0,.064,.003,.12,.101,.128),Ie(o,l,0,.009,.061,.11,.107,.069);for(let d=0;d<9;d++)Ie(o,l,(wn()-.5)*.158,.123+wn()*.035,(wn()-.5)*.146,.045,.043,.06).rotation.z=wn()-.5;for(let d=0;d<13;d++){let _=d*2.4+.14*t,T=d%3===0?.138:.102,v=Je(o,d%3===1?l+1052952:l,Math.sin(_)*.082,.1+wn()*.036,Math.cos(_)*.087,.002,.048,T);v.rotation.z=-Math.sin(_)*.95+.21,v.rotation.x=Math.cos(_)*.95}o.scale.setScalar(1.17),Ie(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let d of[-1,1]){Ie(o,a,d*.108,-.008,0,.02,.036,.024),Ie(o,16777215,d*.043,.001,-.113,.024,.013,.007),Ie(o,1451064,d*.042,0,-.12,.012,.015,.005),Ie(o,l,d*.043,.021,-.119,.025,.006,.007).rotation.z=.21*d;let _=di(r,d*.196,.46,0),T=di(_,0,-.305,0);Ie(_,c,0,0,0,.086,.087,.086),Je(_,c,0,-.05,0,.085,.079,.133),Je(_,h,0,-.124,0,.08,.08,.022),Je(_,a,0,-.219,0,.063,.046,.18),Ie(_,a,d*.008,-.199,-.008,.057,.081,.059),Je(_,c,0,-.104,0,.087,.081,.017),Ie(_,a,0,-.302,0,.046,.05,.046),Je(T,t%3===2?f:a,0,-.135,0,.052,.034,.27),Je(T,16251385,0,-.242,0,.039,.038,.04);let v=di(T,0,-.276,0);Ie(v,a,0,-.049,-.005,.044,.086,.027);for(let P=0;P<4;P++){let b=Ie(v,a,(P-1.5)*.019,-.111,0,.01,.04-Math.abs(P-1.5)*.004,.012);b.rotation.z=(P-1.5)*.105}Ie(v,a,-d*.04,-.06,-.01,.016,.041,.018).rotation.z=-d*.55;let E=di(s,d*.096,-.016,0),w=di(E,0,-.436,0);Je(E,f,0,-.09,0,.099,.107,.238,1.17),Je(E,h,0,-.21,0,.108,.108,.016,1.17),Je(E,a,0,-.307,0,.088,.062,.19),Ie(E,f,0,-.427,-.007,.071,.116,.078),Je(w,a,0,-.169,0,.065,.043,.3),Je(w,15134972,0,-.316,0,.055,.045,.17),Je(w,f,0,-.264,0,.055,.055,.02);let C=di(w,0,-.413,0);Ie(C,16054271,0,.008,-.054,.067,.065,.136),Ie(C,f,0,-.029,-.056,.07,.031,.142),Ie(C,h,0,.014,-.013,.071,.034,.062),Ie(E,a,d*.005,-.286,0,.086,.114,.082),Je(E,f,0,-.112,0,.117,.107,.176,1.19),Je(E,f,0,-.426,0,.073,.07,.146,1.15),Je(E,3029850,0,-.37,0,.074,.074,.014,1.17),Ie(w,a,0,-.147,.012,.058,.095,.064),Je(w,16448250,0,-.305,0,.055,.046,.2),Je(w,c,0,-.23,0,.057,.056,.014),Ie(C,15659767,0,-.028,-.059,.073,.021,.144),Ie(C,f,d*.057,.012,-.055,.015,.017,.076).rotation.x=-.27,Ie(C,c,d*.063,.021,-.01,.01,.015,.044);for(let P of[_,T,v,E,w,C])vu(P);g.push({arm:_,fore:T,hand:v,u:d}),x.push({thigh:E,shin:w,foot:C,u:d})}vu(p),vu(o),Cy(p,t,n,c,h);let m=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(m*1.115,m,m*1.13),{r:s,body:r,head:o,portrait:u,arms:g,legs:x,paint:My(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:m,shade:Ua(Xn,pp,e,.014,i,1.48,.92),step:wn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}Au=415;var qn=[];for(let n of[1,-1])for(let t=0;t<6;t++)qn.push(Ry(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var is,co=!0,Cu;function Vu(){if(co)try{if(!is){is=new AudioContext,Cu=is.createBuffer(1,is.sampleRate,is.sampleRate);let n=Cu.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}is.state==="suspended"&&is.resume()}catch{}}addEventListener("pointerdown",Vu,{capture:!0});addEventListener("keydown",Vu,{capture:!0});function ur(n){if(!is||!co||gt)return;let t=is,e=t.currentTime;function i(a,l,c,h=1,f=0,p=1){let u=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),m=e+f;u.buffer=Cu,u.loop=!0,g.type="bandpass",g.Q.value=p,g.frequency.setValueAtTime(a,m),g.frequency.exponentialRampToValueAtTime(a*h,m+l),x.gain.setValueAtTime(1e-4,m),x.gain.exponentialRampToValueAtTime(c,m+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,m+l),u.connect(g).connect(x).connect(t.destination),u.start(m),u.stop(m+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var zn=null,Iy=[],rs=0,gi=1,ya=!0,Ru=I("effects"),gp=Ru.getContext("2d");function ws(n,t){ur(n);let e=n==="smash"||n==="block";zn={pos:ue.position.clone(),c:t>0?"#47edff":"#ff7948",t:ye,big:e},e&&!gt&&(rs=.037)}function Vi(n){let t=n.clone().project(he);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}function Py(){let n=gp,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(D==="serve"||D==="point"||!j)&&(Iy.length=0);let[s,r]=Vi(ue.position);if(j&&D!=="point"){let h=[s,r];n.lineCap="round";let f=j,p=ee();for(let u=1;u<=13;u++){let g=(f.t-u*.009)/f.d;if(g<0)break;p.lerpVectors(f.from,f.to,g),p.y+=4.905*f.d*f.d*g*(1-g)*f.gravity;let x=Vi(p);n.globalAlpha=.48*(1-u/14),n.strokeStyle=D==="dig"?_t<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-u)),n.beginPath(),n.moveTo(...h),n.lineTo(...x),n.stroke(),h=x}n.globalAlpha=1}if(lv(),gt&&nn===3&&Mv(n),!gt&&!Se&&D==="hit"&&Y.jump>.15){let[h,f]=Vi(ee(Y.x,Y.jump+1.48,Y.z)),p=Y.s*i;n.save(),n.globalAlpha=Math.min(.78,Y.jump),n.strokeStyle=Y.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let u=0;u<4;u++)n.lineWidth=i*(1.3+u*.55),n.beginPath(),n.moveTo(h-20*p,f+u*8*i),n.quadraticCurveTo(h-(39+u*6)*p,f+(u*13+6)*i,h-(57+u*8)*p,f+(u*13+49)*i),n.stroke();n.restore()}if(!zn||gt)return;let o=(ye-zn.t)/(zn.big?.29:.18);if(o>=1)return;let[a,l]=Vi(zn.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=zn.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(zn.big?68:32),0,2*qe),n.stroke();let c=zn.big?21:10;for(let h=0;h<c;h++){n.rotate(2*qe/c);let f=(zn.big?44:15)*i*(.54+Math.sin(h*21)**2)*(.5+o);n.fillStyle=h%3?zn.c:"#fff",n.beginPath(),n.moveTo(f,-2*i),n.lineTo(f*(1.6+Math.cos(h*7)*.59),0),n.lineTo(f,2*i),n.fill()}if(zn.big&&!gt){n.globalAlpha=.35*(1-o);for(let h=0;h<83;h++){n.rotate(2*qe/83);let f=(.4+.15*Math.cos(h*43)+o*.13)*t;n.fillStyle="#fff",n.beginPath(),n.moveTo(f,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6),n.fill()}}n.restore()}function Dt(n,t,e){let i=nt((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Ai(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(f,p){if(f===0||f===t.length-1)return 0;let u=t[f-1],g=t[f],x=t[f+1],m=(g[p]-u[p])/(g[0]-u[0]),d=(x[p]-g[p])/(x[0]-g[0]);return m*d<=0?0:2*m*d/(m+d)}let h=[];for(let f=1;f<i.length;f++)h.push((2*l-3*a+1)*i[f]+(l-2*a+o)*r*c(e,f)+(-2*l+3*a)*s[f]+(l-a)*r*c(e+1,f));return h}function Ly(n){let t=j.to.x-n.s*.207,e=j.to.z*n.s+.488,i=nt(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-Mt,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:Mt,automatic:!xi(n)||Ye===1,contact:j.to.clone(),gap:i,velocity:.91,yaw:n.yaw},n.tip=!re(n.s)&&fr}function Dy(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,n.vx=n.vz=0,!1;if(r||ov(n,e,i),!e.automatic)return sv(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.gap,c=e.duration,h=e.lane,f=e.depth,p=e.velocity;if(i<-.4){let g=nt((i+c)/(c-.4),0,1),x=nt((i+.99)/.59,0,1),m=nt((i+.87)/.47,0,1),d=At(l,.364,Dt(0,1,m)*.68+x*.32),_=e.guided?Dt(0,1,g):Dt(0,.66,g);n.x=At(e.fromX,h,Dt(0,.91,g))+.12*Math.sin(qe*g)*s,n.z=At(e.fromZ,s*(f+(e.guided?.364:d)),_)}else n.x=h,n.z=s*(f-(i<.374?i*p:.374*p+.102*Dt(.374,.573,i))+.148*Dt(.562,.741,i));n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let u=Math.hypot(n.vx,n.vz);n.spd=At(n.spd,nt(u/6.9,0,1),t*18),n.step+=t*Math.min(25,u*3.88),n.yaw=At(e.yaw,0,Dt(-e.duration,-.52,i))+.17*Math.sin(qe*nt((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*on(n,0)),i>=.422&&i-t<.422&&ur("shoe"),e.automatic}function Uy(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,h=s.gap,f=n.s*n.z-s.depth,p=c?Ai(t,[[-1.03,h+.08,0],[-.887,h+.065,0],[-.727,(h+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Ai(t,[[-1.03,h-.12,0],[-.86,h-.34,.07],[-.807,h-.46,0],[-.699,h-.46,0],[-.596,(h-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),u=(p[0]-f)/n.height,g=.063-e+.016+p[1]/n.height,x=Ai(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),m=Dt(-.444,-.369,t),d=Dt(c?.379:.366,c?.442:.423,t);t>.25&&(u=((c?-.293:-.566)-f)/n.height,g=.063-e+.016+(c?.038:0)*(1-d));let _=m*(1-d),T=nt(At(u,x[1],_),-.54,.61),v=At(g,x[0],_),E=l*(.127+.052*Dt(.16,.45,t)),w=ee(E,v,T),C=nt(w.length(),.08,.8489);w.normalize();let P=ee(.26*l,0,-1);P.addScaledVector(w,-P.dot(w)).normalize();let b=(C*C+.436**2-.413**2)/(2*C),M=w.clone().multiplyScalar(b).addScaledVector(P,Math.sqrt(Math.max(0,.436**2-b*b))),L=ee(0,-1,0),F=new Ge().setFromUnitVectors(L,M.clone().normalize()),H=new Ge().setFromUnitVectors(L,w.multiplyScalar(C).sub(M).normalize()),B=new Ge().setFromEuler(new Pn(x[2]*_-l*.005,-l*.135,0));r.quaternion.slerp(F,i),o.quaternion.slerp(F.clone().invert().multiply(H),i),a.quaternion.slerp(H.invert().multiply(B),i)}}var Ny=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.528,.596,-.637,.18,-.068],[.635,.646,-.499,.151,-.036],[.732,.749,-.31,.1,0]],Fy=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.049,-.113,.133,-.55,-.54],[.123,-.341,-.258,-.34,-.56],[.214,-.352,-.411,-.091,-.19],[.31,-.139,-.494,.068,.016],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],Oy=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function By(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[h,f,p,u]=Ai(t,c?Fy:Oy),g=ee(h,f,p);if(c){let b=Dt(-.066,-.008,t)*(1-Dt(.002,n.tip?.143:.059,t)),M=n.run.contact.clone().sub(n.r.position);if(M.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),M.y-=.185,M.z+=.088,g.lerp(M,b),n.tip){let L=Dt(-.044,.052,t)*(1-Dt(.079,.31,t));g.lerp(ee(.013,.41,-.354),L*.88),u=At(u,-.08,L)}}let x=nt(g.length(),.072,.5808),m=g.normalize(),d=c?Dt(-.362,-.16,t)*(1-Dt(-.013,.112,t)):0,_=ee(l*.5,-.28,1).lerp(ee(.83,-.24,.78),d);_.addScaledVector(m,-m.dot(_)).normalize();let T=(.305**2-.276**2+x*x)/(2*x),v=m.clone().multiplyScalar(T).addScaledVector(_,Math.sqrt(Math.max(0,.305**2-T*T))),E=m.multiplyScalar(x).sub(v).normalize(),w=ee(0,-1,0),C=new Ge().setFromUnitVectors(w,v.normalize().applyQuaternion(s)),P=new Ge().setFromUnitVectors(w,E.applyQuaternion(s));r.quaternion.slerp(C,e),o.quaternion.slerp(C.invert().multiply(P),e),a.rotation.set(u*e,0,0)}}function Qc(n,t,e,i){n.contact={kind:t,at:ye+e,spot:i.clone(),push:0,wide:!1,started:ye,delay:0,side:nt((i.x-n.x)*n.s/1.3,-1,1)}}function zy(n){let t=n.contact;if(!t||n.run)return null;let e=ye-t.at,i=t.kind==="dig",s=t.kind==="set",r=t.kind==="block",o=(r&&re(n.s)?Math.max(1-Dt(-.401,-.23,e),t.active?Dt(t.command,t.command+.127,ye):0):1)*Dt(i?-.405:s?-.545:-.67,i?-.18:s?-.205:-.41,e)*(1-Dt(r?.49:i?.27:.24,r?.758:i?.62:.53,e));if(r&&!t.active&&re(n.s)&&e>-.23||!o)return null;let a=n.dive*Dt(-.21,-.013,e)*(1-Dt(.13,.46,e)),l=nt(t.side,-1,1),c=i?Ai(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):s?Ai(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Ai(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[h,f,p]=c,u=0,g=0;return i&&(h-=a*.108,f-=a*.265,g=-l*.16-a*l*.155,u=-l*.245+t.push*.135*Dt(.01,.23,e),p+=.064*a),s&&(u=-t.push*.409*Dt(-.087,.16,e),g=-t.push*.116*Dt(-.02,.105,e)),r&&(g=-.078*l,u=-.082*l),{c:t,t:e,weight:o,height:h,tilt:f,stance:p,turn:u,lean:g,low:a}}function Mu(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u:h}=n,f=t.body.quaternion.clone().invert(),p=a.position.clone().applyQuaternion(t.body.quaternion),u=e.sub(p),g=nt(u.length(),.054,.58098);u.normalize(),i.addScaledVector(u,-i.dot(u)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),m=u.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),d=u.multiplyScalar(g).sub(m),_=ee(0,-1,0),T=new Ge().setFromUnitVectors(_,m.normalize().applyQuaternion(f)),v=new Ge().setFromUnitVectors(_,d.normalize().applyQuaternion(f)),E=new Ge().setFromUnitVectors(_,s.normalize().applyQuaternion(f)),w=a.quaternion.clone(),C=w.clone().multiply(l.quaternion);function P(F,H){let B=_.clone().applyQuaternion(F),q=_.clone().applyQuaternion(H),G=new Ge().setFromUnitVectors(B,q);return new Ge().slerp(G,r).multiply(F)}let b=P(w,T),M=P(C,v),L=P(C.clone().multiply(c.quaternion),E);a.quaternion.copy(b),l.quaternion.copy(b).invert().multiply(M),c.quaternion.copy(M).invert().multiply(L),c.scale.set(1+r*o,.99,1)}function ky(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,h,f]=Ai(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),p=nt(o.x,-.29,.29),u=ee(l*c+p*.53+r*i.side*.11,h,-.02+f-.13*r),g=ee(l*.038+p,o.y-.19,nt(o.z-.174,-1.06,-.63));u.lerp(g,Dt(-.145,-.021,e)*(1-Dt(.015,.161,e)));let x=ee(-l*.055,.036+h*.5,-.234);Mu(a,n,u,ee(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,h,f]=Ai(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),p=Dt(-.027,.155,e)*(1-Dt(.217,.425,e)),u=ee(l*c+p*i.push*.289,h,f),g=ee(l*.12+nt(o.x,-.123,.123),nt(o.y-.223,.708,.946),nt(o.z+.016,-.34,-.126));u.lerp(g,Dt(-.105,-.031,e)*(1-Dt(-.008,.085,e))),Mu(a,n,u,ee(l*.72,-.92,.37),ee(-l*.056+p*i.push*.134,.12,-.035-.051*p),s,.29)}else{let[c,h,f]=Ai(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),p=Dt(-.2,-.012,e)*(1-Dt(.13,.3,e)),u=nt(o.x,-.216,.216)*p,g=ee(l*(c+(i.wide?.098:-.084)*p)+u,h-.066*p,f-.13*p);Mu(a,n,g,ee(l,.087,-.48),ee(l*.011,.149,-.028-.135*p),s,.53)}}}function Vy(n){let t=n.contact;if(!t)return;let e=ye-t.at;if(e>.78){n.contact=null;return}if(t.kind==="block"){let i=t.active||!re(n.s),s=e-t.delay,r=i?Math.max(0,4.905*(s+.385)*(.415-s)):0,o=t.active?Dt(t.command,t.command+(ge(n,15)?.145:.215),ye):1;n.jump=r*(t.active?1.07:1.02)*o*(1+.072*on(n,4))}else t.kind==="set"&&(n.jump=Math.max(0,4.905*(e+.069)*(.224-e)))}function rr(n,t,e,i){n.role=t,n.tx=nt(e,-4.26,4.26),n.tz=n.s*nt(i,.42,8.87)}function ze(n,t,e,i){rr(n,t,e*n.s,i)}function Hy(n,t,e,i,s){if(Ii())return jy(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=pn(n).filter(c=>c!==t&&c!==e&&c.n<3);ze(e,"cover",r-o*1.64,2.61);for(let c of a)ze(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=pn(n).filter(c=>c.n>=3).sort((c,h)=>Math.abs(c.hx-i)-Math.abs(h.hx-i));ze(l[0],"short",r*.9+o*.5,s?4.05:3.64),ze(l[1],"deep",r*.36,5.53),ze(l[2],"deep",-o*2.42,6.72)}function xp(n,t){let e=[1,2,0].map(i=>ln(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&ye-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function _p(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=xp(n,t),l=pn(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,h)=>An(c,e,i)-An(h,e,i))[0];for(let c of pn(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let h=c.hx*n;c===a?ze(c,"setter",r*.12+.48,1.48+nt((o-5)*.1,0,.5)):Aa()&&c.n===3?ze(c,"deep",r*.24,7.3):c===l?ze(c,"backup",r+(h>r?1.33:-1.33),nt(o+1.72,2.28,8.63)):c.n<3?ze(c,"approach",h*1.15,3.77):ze(c,"balance",h*.855+r*.147,nt(5.33+.22*o,4,7.58))}if(Ii())return vp(-n,-r);for(let c of pn(-n)){let h=c.hx*c.s;c.n<3?ze(c,"read",h*.827-.16*r,1.23+.19*Math.abs(h)):ze(c,"base",h-.105*r,c.n===4?6.86:5.39)}}function Gy(n,t,e,i,s){let r=i*n;for(let o of pn(n)){if(o===e){o.role="setter";continue}let a=o.hx*n;o.n<3?ze(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?ze(o,"balance",a*.77+r*.23,5.44):ze(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(Ii())return vp(-n,-r);for(let o of pn(-n)){let a=o.hx*o.s;o.n<3?ze(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):ze(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function Wy(n,t,e){let i=t,s=e;if(!n.run&&n!==Y&&n!==Zt&&n!==be){let r=j?Dt(.16,.86,j.t/j.d):0;D==="hit"?n.role==="short"||n.role==="cover"?(i+=nt(j.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==_t&&(i+=nt(We-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r):(D==="dig"||D==="set")&&(n.role==="read"&&(i+=nt(ue.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=nt(ue.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r))}return[i,s]}function Xy(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=nt((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),h=a<.25&&i<.78||a<.2&&Rs>=3||re(-n)&&we?.q>.86&&a<.47,f=nt(t-c*(.76+.06*Math.min(4,Rs))+l*.91,-4.14,4.14),p=(h?.96:2.15+.81*a+.31*Math.abs(Math.sin(Rs*1.8)))*n,u=h?.234:.475+.118*a+.086*i;Us[-n].soft=0,D="rebound",En(t,2.94,0,.128),_t=n,j.blockReturn={s:n,x:f,z:p,dt:u,steep:h,blocker:o,hitter:Y},o.contact&&o.contact.spot.set(t,2.94,0)}function qy(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(_e&&!gt){D="drop",En(e,.14,i,.33);return}let a=pn(t).filter(p=>p!==o&&!p.run&&p.jump<.08).map(p=>{let u=p.role==="cover"||p.role==="short",g=u?.042:.133,x=An(p,e,i+t*.76),m=(s-g-.076)*5.4+.58-x;return{p,travel:x,slack:m,latency:g}}).sort((p,u)=>u.slack-p.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){D="drop",En(e,.14,i,s+.095);return}let{p:l,slack:c,travel:h,latency:f}=a[0];eh(),_t=t,Y=l,Un=t===1?l:ln(1,1),Zt=be=we=null,D="dig",l.dive=nt(.92-c*.62,.18,1),l.delay=f,l.tx=e,l.tz=i+t*(.84+.102*l.dive),go=.75,_p(t,l,e,i,"cover"),En(e,.84,i,s),j.kind="cover",j.pressure=-c,j.attacker=o,Qc(l,"dig",s,j.to),mn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function Yy(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.spd,c=nt(l*1.6,0,1),h=n.r,f=(o*n.vx-a*n.vz)/Math.max(1,n.spd*6.9),p=(a*n.vx+o*n.vz)/Math.max(1,n.spd*6.9);for(let{u,thigh:g,shin:x,foot:m}of n.legs){let d=n.step+(u>0?qe:0),_=(d/(qe*2)%1+1)%1,T=.41,v=nt((_-T)/(1-T),0,1),E=Math.sin(v*qe)*c*.195,w=c*(_<T?.5-_/T:v*v*(3-2*v)-.5)*.68,C=u*(s*(1-c*.64))+w*f,P=u*(.136+.05*Math.sin(n.n*8))*(1-c)+w*p,b=.064-t+.016+E,M=nt(e*2.3,0,1),L=n.contact?.kind==="block";n.contact?.kind==="dig"&&(P+=u*nt(ye-n.contact.at+.32,0,.32)*.29),C=At(C,u*.11,M),b=At(b,L?-.807:-.637+u*.052,M),P=At(P,L?.085:.29+.17*u,M);let H=Math.hypot(C,b,P),B=nt(H,.05,.848),q=C/H,G=b/H,et=P/H,k=Math.sin(.37*u),tt=-.94,rt=k*q+tt*et,ft=k-rt*q,Wt=-rt*G,fe=tt-rt*et,pe=(B*B+.436**2-.413**2)/(2*B),oe=Math.sqrt(Math.max(0,.436**2-pe*pe))/Math.hypot(ft,Wt,fe),$=ee(pe*q+oe*ft,pe*G+oe*Wt,pe*et+oe*fe),it=ee(0,-1,0),vt=new Ge().setFromUnitVectors(it,ee(q*B,G*B,et*B).sub($).normalize());g.quaternion.setFromUnitVectors(it,$.normalize()),x.quaternion.copy(g.quaternion).invert().multiply(vt),m.quaternion.copy(vt).invert().multiply(new Ge().setFromEuler(new Pn(-E*2.1-.81*M,-u*.165,0)))}}function Zy(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=nt(n.spd,0,1),h=n.jump,f=B=>{let q=nt(B,0,1);return q*q*(3-2*q)},p=(B,q)=>f(1-Math.abs(a)/(a<0?B:q)),u=l==="dig"?p(.29,.42):0,g=l==="set"?p(.35,.34):0,x=l==="hit"?p(.4,.41):0,m=l==="block"?f((a+.368)/.246)*(1-f((a-.115)/.34)):0,d=l==="hold"?1:0;n.contact&&(u=0,g=0,m=0);let _=l==="hit"||l==="block"&&!n.contact?f(1-Math.abs(Math.abs(a)-.41)/.18):0,T=u*n.dive,v=n.alert??0,E=D==="point"?f((1.85-Ri)*3):0,w=nt(.32+n.readiness*.176+v*.15+.07*Math.sin(n.n*3.75)+.35*T+_*.44+.12*c+.35*u+.044*Math.sin(ye*3+n.n*2)-h*.69-.35*d-.2*g-E*.33,0,1),C=.29+.71*w,P=.155+.318*w,b=f((a+.15)/.31);s.rotation.x=-.135-.26*T-w*.72-.32*u+.167*g+.16*m+.14*d+(.46-b*(n.tip?.39:.78))*x+.07*c*Math.sin(n.step*2),s.rotation.y=x*At(-.83,.74,b)+.2*Math.sin(n.step)*c+n.s*.115*(1-x),s.rotation.z=nt(-n.vx*.033*t,-.23,.23)+x*.1,r.rotation.x=-s.rotation.x*.73+.08+nt((ue.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62,e.rotation.y=(t===1?0:qe)+n.yaw;let M=.083+.84*Math.cos(C)*Math.cos(P)-.032*c*Math.cos(2*n.step)-.1*c;M=At(M,.908,f(h*1.9));let L=n.run?.time??9,F=n.run?Dt(-n.run.duration,-.73,L)*(1-Dt(.561,.734,L)):0;if(F){let[B,q,G,et]=Ai(L,Ny);if(n.tip){let k=Dt(-.04,.078,L)*(1-Dt(.093,.344,L));q+=.18*k,G-=.33*k}M=At(M,B,F),s.rotation.set(At(s.rotation.x,q,F),At(s.rotation.y,G,F),At(s.rotation.z,et,F),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let B of n.arms)B.hand.scale.setScalar(1);let H=zy(n);if(H){let{weight:B,height:q,tilt:G,turn:et,lean:k,stance:tt}=H;M=At(M,q,B),P=At(P,tt,B),s.rotation.set(At(s.rotation.x,G,B),At(s.rotation.y,et,B),At(s.rotation.z,k,B),"ZXY"),r.rotation.x=At(r.rotation.x,-s.rotation.x*.84+nt((ue.position.y-1.28)*.18,-.15,.29),B),r.rotation.y=At(r.rotation.y,-s.rotation.y*.44,B)}e.position.set(n.x,o*M+h,n.z),n.shade.position.set(n.x,.018,n.z),Yy(n,M,h,C,P),F&&(n.run.automatic||n.run.plant)&&Uy(n,L,M,F);for(let{u:B,arm:q,fore:G}of i){let et=c*(1-(H?.weight||0)),k=-.11+.14*B+.42*w+B*Math.sin(n.step)*et*.79,tt=B*(.22+.28*w),rt=.64+.23*B+.48*et;if(u&&(k=At(k,2.32+.32*T,u),tt=At(tt,-B*.31,u),rt*=1-u),g||m){let ft=Math.max(g,m);k=At(k,2.69+.18*m,ft),rt=At(rt,.47-.33*m,ft),tt=At(tt,-B*.145,ft)}if(x){let ft=f((a+.115)/.227),Wt=n.tip?f((a+.095)/.135):0,fe=At(3.88,1.41,ft)+Wt*.98*f((a+.04)/.17);k=At(k,B===1?fe:2.58-ft*2.62,Math.min(1,x*1.45)),rt=At(rt,B===1?1.42*(1-f((a+.15)/.14)):.26,x),tt=At(tt,B===1?.04:-.94,x)}_&&a<0&&(k=At(k,l==="block"?.38:-1.02,_),rt=At(rt,l==="block"?1.58:.16,_)),d&&(k=B===-1?1.05:.075,rt=B===-1?.62:.55,tt=-B*.13),E&&n.s===en&&(k=At(k,2.4+B*.32,E),rt=At(rt,.78,E),tt=At(tt,.74*B,E)),q.rotation.set(k,0,tt,"ZXY"),G.rotation.x=rt,G.rotation.y=G.rotation.z=0,n.arms[B>0?1:0].hand.rotation.set(0,0,0)}H&&ky(n,H),F&&By(n,L,F)}var Jy=as(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),ue=Pi(Xn,new Jr(.173,24,18),new Ko({map:Jy})),$y=Ua(Xn,pp,0,.025,0,.58,.48);function ls(n,t,e){let i=Pi(Xn,new Jo(t,e,64),Da(n));return i.rotation.x=-qe/2,i}var Su=Ua(Xn,vo(as(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),da=ls(16055807,.29,.347),Fc=ls(1109759,.04,.22),Iu=ls(16734538,.53,.6),ao=ls(65522,.53,.6),Pu=ls(11796476,.6,.63),pa=ls(16772685,.41,.48),ma=ls(16777215,.66,.7),ti=ls(16711676,.44,.5),ir=ls(16772152,.11,.26),gt=!1,_e=!1,Ci=0,be=null,Ft=null,fr=!1,uo="",Us;function Hu(){Us={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}Hu();var ne=null,Gt=1,Ae=!1,mr=0,mo=!1,Hi="",ki=null,or=!1,Lu,kc,va=[],Oc=n=>Ae?Gt===n:re(n),qt=!1,Zt=null,we=null,re=n=>n===1||qt||Ae,ye=0,ke=!1,Se=innerWidth/innerHeight<=1.1,ba=!1,D,_t,Un,Y,en=1,an=[0,0],Mt=0,de=0,Ta=null,j=null,Ri=0,wa=0,te=null,Rs=0,We=0,si=!1,ri=0,Vc=!1,dr=0,fo={x:0,z:0},Ke={},kn=1,go=0,Hn=0,jc=0,$e=null,Hc=0,Ea=null;function th(){Hc=0,ri=0}function Gc(){return $e?.name==="serveLane"||Ea!==null}function Ky(){return!Ft||Gc()||Hc<.28}async function Qy(){if(!(!navigator.maxTouchPoints||!tp.orientation?.lock))try{!document.fullscreenElement&&document.fullscreenEnabled&&await document.documentElement.requestFullscreen({navigationUI:"hide"}),await tp.orientation.lock("landscape")}catch{}}var tp=window.screen;for(let n of["cpuGame","join","make","kickoff"])I(n).addEventListener("click",Qy);var dn=()=>!qt&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),po=!1,Yn=!0,Fa=!1,Wc=0,De=null,Xc="",xo=-1,_o=()=>Wn?3:Yn?4:6,Aa=()=>Yn&&!Wn&&!gt,Nn=()=>Fa&&!gt,Wn=!1,Ei=1,ar=!1,Is=()=>ar&&!gt,Ii=()=>(Wn||Yn)&&!gt,pn=n=>qn.filter(t=>t.s===n&&(!Ii()||t.n<_o())),ln=(n,t)=>qn[(n===1?0:6)+t],An=(n,t,e)=>Math.hypot(n.x-t,n.z-e),qc=n=>ln(n,Ii()?2:5);function yp(){for(let n of qn){vy(n);let t=Ii(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<_o(),Aa()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function vp(n,t){for(let e of pn(n)){let i=e.hx*n;e.n===1?ze(e,"read",t*.19,1.27):Aa()&&e.n===3?ze(e,"deep",t*.21,7.45):ze(e,"base",i*.91+t*.095,(Aa()?4.72:5.77)+.27*Math.sign(i*t))}}function jy(n,t,e,i){let s=n*i,r=Math.sign(s||1);ze(e,"cover",s*.78-.51*r,2.83);let o=pn(n).find(a=>a!==e&&a!==t);ze(o,"deep",-.9*r+.22*s,5.34);for(let a of pn(n))a!==e&&a!==t&&a!==o&&ze(a,"deep",s*.38,7.38)}function tv(n){let t=pn(n).filter(e=>e!==Zt).sort((e,i)=>e.x-i.x);if(Aa()){t.forEach((e,i)=>rr(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*We,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)rr(t[e],"base",(e?2.02:-2.02)+.108*We,5.84-.32*Math.sign((e?1:-1)*We))}function ep(n,t,e,i=!1,s=null){return pn(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>An(r,t,e)-An(o,t,e))[0]}function ev(n=1){if(n<0)return{x:+!!Ke.ArrowRight-!!Ke.ArrowLeft,z:+!!Ke.ArrowDown-!!Ke.ArrowUp};let t=fo.x+ +!!(Ke.KeyD||!qt&&Ke.ArrowRight)-+!!(Ke.KeyA||!qt&&Ke.ArrowLeft),e=fo.z+ +!!(Ke.KeyS||!qt&&Ke.ArrowDown)-+!!(Ke.KeyW||!qt&&Ke.ArrowUp);return{x:nt(t,-1,1),z:nt(e,-1,1)}}function Ps(n=1){if(Ae&&mo)return ne.axes[n===1?0:1];let t=ev(Ae?1:n);return Se?t:{x:t.z,z:-t.x}}function mn(n,t=.65){I("flash").textContent=n,wa=t}function Vn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&D==="throw"?.58:.86}function pr(){ii=null,Ae&&mr++,$e=null,Hn=0,jc=0,Ea=null,th(),De=null,xo=-1,yp(),be=Ft=null,uo="",zn=null,rs=0,we=Zt=null,_t=en,Y=qc(en),Un=en===1?Y:ln(1,Ii()?1:4);for(let n of qn)n.role="base",n.contact=null,n.readiness=0,n.alert=n.s===en?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.react=0,n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Vn(n,"",2);Y.z=Y.tz=en*9.42,Y.x=Y.tx=-2.36,Vn(Y,"hold"),D="serve",Mt=de=1.35,j=te=null,Rs=0,kn=1,ri=0,go=0,I("s1").textContent=en===1?"\u25CF":"",I("s2").textContent=en===-1?"\u25CF":""}function Du(){if(Nn()){en=-1,pr();let e=qc(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Vn(e,"",2);let i=ln(-1,1);i.x=-.54,i.z=-1.54,Y=i;for(let s of[0,2])ln(-1,s).z=-3.64;ue.position.set(-.54,2.11,-1.3),Uu(-1,i,1,Ci%2?.92:-.92,!1),Ci++;return}pr(),en=_t=1;let n=ln(1,1);n.x=.54,n.z=1.54,Y=n;let t=qc(1);t.x=t.hx,t.z=t.hz,Vn(t,"",2);for(let e of[0,2])ln(1,e).z=3.64;if(ue.position.set(.54,2.11,1.3),Uu(1,n,1,gt?.92:ku*.92,po&&!gt),Ci++,!j.quick){j.d=de=Mt=ge(n,1)?1.68:1.44,j.gravity=ge(n,1)?.67:.7;for(let e of[Zt,be])e&&(e.contact.at=ye+de+(e===Zt?.085:.126))}}function Ts(n,t){ii=null,ur("point"),an[n===1?0:1]++,I("a").textContent=an[0],I("b").textContent=an[1],D="point",en=n,Ri=1.85,te=null,j=null,mn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,Ri),dr=.18}function En(n,t,e,i){ii=null,Ae&&mr++,j={from:ue.position.clone(),to:ee(n,t,e),d:i,t:0,gravity:D==="dig"&&go>.4&&i<1.1?.76:1},de=Mt=i,te=null}function eh(){for(let n of qn)n.role="base",n.tx=n.hx,n.tz=n.hz}function Mp(n,t,e,i,s,r="serve"){let o=Zt,a=be,l=r==="tip",c=Y,h=re(n),f=Us[n],p=l&&f.soft>0||r==="spike"&&Math.abs(f.x-t)<.8&&f.hard>0,u=r==="serve"?.09:l?.498:.163;h||(u+=.045*(1-gi)-(p?.115:0)),h&&(u*=.39);let g=l?1:0,x=pn(n).map(w=>{let P=(w===o||w===a)&&w.jump>.05?l?.685:.49:0,b=An(w,t,e+n*.821),M=Math.max(u,P);return{p:w,travel:b,latency:M,cost:b+M*5.7}}).sort((w,C)=>w.cost-C.cost),m=r==="spike"&&De?.side===n&&De.choice&&re(n)?Math.abs(De.openX-t)<1.72?De.coverer:Math.abs(t)<1.25?De.deep:null:null,d=m&&x.find(w=>w.p===m&&!w.p.run&&w.p.jump<.05&&w.travel<(i-w.latency)*6.1+.73),_=d||x.find(w=>!w.p.run&&w.p.jump<.05)||x[0];D="dig",_t=n,we=Zt=be=null,eh();for(let w of qn)w.delay=0;Y=_.p,Y.dive=0,Y.delay=_.latency,Y.tx=t,Y.tz=e+.827*n,Un=n===1?Y:ln(1,1),go=s;let T=Math.max(0,i-_.latency-.073),v=T*(5.32+gi*.38)+.61,E=_.travel-v;if(E-=.31*on(Y,2)+.26*on(Y,5),r==="spike"&&ge(Y,16)&&(E-=.6),!h&&E>-.08&&(Y.dive=.85,Y.tz+=.128*n),r!=="serve"&&(f.soft=l?Math.min(3,f.soft+1):0,f.hard=l?0:Math.abs(f.x-t)<.8?f.hard+1:1,f.x=t),_p(n,Y,t,e,r),En(t,.84,e,i),Qc(Y,"dig",i,j.to),j.help=!!d,j.kind=r,j.pressure=E,j.prepared=p,j.attacker=c,r==="tip"){let w=Math.abs(j.from.z)/(Math.abs(j.from.z)+Math.abs(e));j.gravity=Math.max(1.18,(3.29-At(j.from.y,.84,w))/(4.905*i*i*w*(1-w)))}}function nv(n,t,e){Hn=0,D="set",kn=e,Y=pn(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||xp(n,t),eh();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));Y.tx=i,Y.tz=s+.223*n,Un=n===1?Y:ln(1,1),Gy(n,t,Y,i,s),t.contact&&(t.contact.push=nt((i-t.x)*t.s/3,-1,1)),En(i,2.1,s,1.22+.12*e),Qc(Y,"set",de,j.to)}function Uu(n,t,e,i,s){eh(),kn=(kn+e)/2,ge(t,8)&&Math.abs(i)>.24&&(kn=Math.max(kn,.96),yn(t)),D="hit";let r=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===r&&(r=t.n===1?t.x>1?0:2:1),Y=ln(n,r),Y.tip=!1;let o=Y.hx+.17*n,a=n*(1.04+.8*(1-kn));Y.tx=o-.21*n,Y.tz=a+.35*n,We=o*.91,t.contact&&(t.contact.push=nt((o-t.x)*t.s/2.51,-1,1)),Hy(n,Y,t,o,s),Zt=Ii()?ln(-n,1):ep(-n,We,-n*.5,!0),Un=n===1?Y:Zt,we=null;let l=Us[-n],c=l.soft>=1;Zt.tx=We,Zt.tz=-n*.625,!re(-n)&&l.hard>0&&(Zt.tx=nt(We+(l.x-We)*.155,-4.1,4.1)),be=!Ii()&&!s&&!c?ep(-n,We,-n*.53,!0,Zt):null,be&&(be.tx=Zt.tx-Math.sign(We||1)*.9,be.tz=-n*.65);for(let p of pn(-n))p===Zt||p===be||(p.n<3?(p.tz=-n*(c?2.2:3.79),p.tx=p.hx*.82+We*.17):(p.tz=-n*(c?5.1:6.63+Math.cos(p.n*2.1)*.55),p.tx=p.hx*.99+.11*We));Ii()&&tv(-n),ni=0,Ft=null,fr=!re(n)&&Math.random()<(l.soft?.11:.28);let h=s?xi(Y)?1.12:.94:xi(Y)?1.42:1.215;gt||(h+=.066*on(t,3)),!s&&ge(t,1)&&(h+=.24,yn(t)),s&&ge(t,3)&&(h-=.15,yn(t)),Nn()&&(h=1.68);let f=gt?3.08:3.08+(Y.height-1.057)*1.5+.062*on(Y,0);En(o,f,a,h),j.gravity=.92*Math.pow((!s&&ge(t,1)?1.39:1.215)/h,2)*(s?.64:1);for(let p of[Zt,be])p&&(p.role="block",Qc(p,"block",de+(p===Zt?.085:.126),ee(p.tx,2.94,0)));j.quick=s,rv(n)}function xi(n){return!gt&&re(n.s)&&Ei!==2}function Yc(n){return n===Zt?{x:We,z:n.s*.63}:D==="hit"?{x:j.to.x-.207*n.s,z:j.to.z+.66*n.s}:{x:n.tx,z:n.tz}}function iv(n,t){if(!t&&n===Zt&&D==="hit"&&De?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Ps(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=Yc(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),h=D==="hit"&&n===Y,f=h?.42:n===Zt?.27:D==="set"?.09:.035,p=a*e+l*i>0;if(Ei===1&&c<=(h&&Ye===2?.73:.62)&&Mt<f+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(D==="set"&&Mt<.34&&c<.47)return[0,0];if(Ei===1&&c<.125&&p)return[0,0];let g=p&&Ei===1?nt((c-.12)*1.8,.04,1):1;return[e*r*g,i*r*g]}function sv(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){let c=nt(n.vx*.112,-.2,.2),h=nt(n.vz*.115,-.28,.28),f=t.lane-n.x-c,p=t.depth*s-n.z-h,u=Math.hypot(f,p);if(Ei===1&&u<(Ye===2?.73:.55)){let g=Math.min(.46/Math.max(.01,u),1);c+=f*g,h+=p*g}t.plant={x:n.x,z:n.z,vx:c,vz:h,yaw:n.yaw},t.depth=(n.z+h)*s}let r=t.plant,o=nt((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=nt(r.x+r.vx*o*2,-4.78,4.78),n.z=s*nt(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-Dt(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*on(n,0)),e>=.422&&e-i<.422&&ur("shoe"),!0}function Ca(n,t){let e=Math.sign(j.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function Gu(n,t){if(!De||De.side!==t||we||n<1||n>2||Mt<.09)return;let e=Ca(n,_t),i=Ca(3-n,_t),s=Math.abs(j.to.z)/(Math.abs(j.to.z)+Math.abs(e.z));Zt.tx=We=At(j.to.x,e.x,s),Zt.contact&&(Zt.contact.spot.x=We),be&&(be.tx=We-Math.sign(We||1)*.91,be.contact&&(be.contact.spot.x=be.tx));let r=pn(t).filter(c=>c!==Zt&&c!==be),o=(c,h)=>r.sort((f,p)=>An(f,c,h*t)-An(p,c,h*t)).shift(),a=o(i.x,Math.abs(i.z));rr(a,"seam",i.x*.84,Math.abs(i.z)-.13);let l=null;r.length>1&&(l=o(0,7.55),rr(l,"deep",-.14*i.x,7.48)),r.length&&rr(o(j.to.x,3.25),"short",j.to.x*.67,3.16),r.length&&rr(r.shift(),"base",-i.x*.79,5.77),Object.assign(De,{choice:n,coverer:a,deep:l,openX:i.x})}function rv(n){if(gt)return;let t=Nn()&&Wc<2?Wc+1:Math.random()<.5?1:2;if(De={side:-n,choice:0,attack:!Nn()&&!re(n)&&Math.random()<.2?3:t},Nn()&&(fr=!1),!re(-n)&&!_e&&Ii()){let e=Us[-n];Gu(e.hard>0&&Math.random()<.7?e.x*j.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function Ra(n,t=_t){if(Ae&&!mo){if(!ne||ne.finished||D!=="hit")return;if(t=Gt,_t!==Gt){n<=2&&!we&&(ne.wall=n);return}}if(!gt&&!ke&&!Ve&&D==="hit"&&re(t)&&_t===-t)return Gu(n,t);!gt&&!ke&&!Ve&&D==="hit"&&re(t)&&_t===t&&!te&&(ni=n,Ft=Ca(n,t))}function ov(n,t,e){if(gt||!xi(n)||Ye!==0||D!=="hit"||n!==Y||e>=-.425)return;let i=Ps(n.s),s=t.lane-n.x,r=(t.depth+.364)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){let a=Math.max(.01,-.4-e);if(o>a*8.35+.5)return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(.364,n.z*n.s-t.depth)}}function av(n,t){let e=_e&&!Is()&&!qt&&!gt&&!Nn(),i=!gt&&D==="hit"&&_t!==Gt&&!qt;if(I("lessons").hidden=!Nn(),I("wallLane").hidden=!i,Nn()&&D==="hit"&&K("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+Ci+"\u7403\u76EE"),gt&&(I("skillRead").hidden=!0),Nn()&&(cr("lessons",Wc),D==="feed"&&(K("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),K("sub",dn()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),D==="point"&&(K("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+pi[De?.attack||0]),K("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=De?.choice||0;cr("wallLane",o-1);let a=o?Gn(De.coverer).name.split(" ")[0]+"\u304C"+pi[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";K("title",we?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(pi[o]||"\u6B63\u9762"):Mt<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?pi[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),K("sub",o&&!we&&Mt<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),I("sweet").style.right=6/de+"%",I("sweet").style.width=19/de+"%"}if(D==="dig"&&j.help&&!qt&&_t===Gt&&(K("title",Gn(Y).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),K("sub",Nn()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),I("variants").hidden=!e,I("aimLane").hidden=!t||gt||!!te,I("playerName").hidden=gt,gt)return;let s=Un,r=Gn(s);if(K("playerName",r.name+"\u3000/\u3000"+Sa[r.id][0]),I("playerName").title=Sa[r.id][1],I("skillRead").hidden=ye>=xo,ye<xo&&K("skillRead",Xc),e&&Array.from(I("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?po:a===Ye)),t){let o=Y.run?.automatic;if(Array.from(I("aimLane").children).forEach((a,l)=>a.setAttribute("aria-pressed",!!Ft&&ni===l+1)),te)K("title",(te.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(pi[ni]||"\u5165\u529B\u6E08\u307F")),K("sub",te.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=xi(Y)&&!o&&Mt>.404&&An(Y,j.to.x-.207*_t,j.to.z+.66*_t)>.55;a?K("title",Ye===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):Mt>.45?K("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(ni?"\u3000/\u3000"+pi[ni]:"")):K("title",Mt>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),Ft&&Pa(Ft.x,Ft.z)>.001?K("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Pa(Ft.x,Ft.z)*100)+" cm"):Ft&&Math.abs(Ft.z)<3.54&&K("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),K("sub",a?Se?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":Ft?(pi[ni]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}I("sweet").style.right=100*Ls.close/de+"%",I("sweet").style.width=100*(Ls.open-Ls.close)/de+"%",I("good").style.width=Math.min(100,58/de)+"%"}}function Ia(n=!1,t=_t){if(Ft&&(D==="hit"||Ae||t===1&&!qt))return{x:Ft.x,z:n?-t*nt(Math.abs(Ft.z),1.25,4.55):Ft.z};let e=D!=="hit"||!xi(Y)||Mt<=.409;if(D==="hit"&&Y.run?.guided&&Mt<.413&&Math.abs(Ps(t).x)<.16&&Ps(t).z*t<-.4&&!n)return Ca(2,t);let{x:i,z:s}=e?Ps(t):{x:0,z:0};if(D==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(Y.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?Y.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function lv(){let n=D==="dig"&&j.kind!=="cover"&&!j.help;if(gt||!j||!["dig","set","hit"].includes(D)||D==="dig"&&!n)return;let t=gp,e=nt(innerWidth/1100,.7,1.35),i=qt?[Y,...D==="hit"?[Zt]:[]]:[_t===Gt?Y:D==="hit"?Zt:null];for(let s of i){if(!s||!xi(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=Yc(s),o=An(s,r.x,r.z),[a,l]=Vi(ee(s.x,.045,s.z)),[c,h]=Vi(ee(r.x,.045,r.z)),f=Math.hypot(c-a,h-l);t.save(),f>35*e&&(t.translate(a,l),t.rotate(Math.atan2(h-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(f,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(f*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,h),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,qe*2),t.fill(),t.stroke(),t.restore()}}function Sp(){D="throw";let n=Y;Vn(n,"hit",-.51),En(n.x+.21*_t,2.85,n.z-.28*_t,.51)}var Pc=2.43,ss=.14,Pa=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function cv(n,t,e,i){let s=nt((.739-i)/.739,0,1),r=nt((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*on(Y,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=nt(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,h=e?9.4:6.16-s*1.57+r*.12+.32*on(Y,1);return bp(n,a,c,h,"serve",e?.48:kn)}function bp(n,t,e,i,s,r){let o=ue.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=At(o.x,t,l),f=((d,_)=>At(a,ss,d)+_*d*(1-d))(l,i),p=f<Pc+.036,u=Math.abs(c)>4.5,g=!p&&f<Pc+ss;if(g&&!u){let d=nt((Pc+ss-f)/.104,0,1);e*=1-.29*d;let _=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(Pc+ss+.008-At(a,ss,_))/(_*(1-_))}let x=i+ss-a,m=nt((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:f,arc:i,kind:s,power:r,netFault:p,antenna:u,clipTape:g,f:l,u:m,margin:Pa(t,e),s:n}}function hv(n,t,e,i,s,r){let o=nt((s-.071)/.323,0,1),a=nt((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),h=-n*nt(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),f=1.04+.24*(1-r)-.6*o;if(e){let p=Math.abs(ue.position.z)/(Math.abs(ue.position.z)+Math.abs(h));f=Math.max(3.9,(2.98-At(ue.position.y,ss,p))/(p*(1-p)))-o*1.51}return bp(n,c,h,f,e?"tip":"spike",r)}function Nu(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:h,netFault:f,margin:p,clipTape:u,kind:g,power:x}=n,m=ue.position;if(f||h||p>1e-5){_t=e,h||f?(D="net",En(o,c,0,Math.max(.075,t*a/l)),j.gravity=r*a*a/(4.905*de*de),j.path=n):(D="out",En(i,ss,s,t/l),j.gravity=r/(4.905*de*de),j.path=n,re(-e)&&mn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(Is()&&g==="serve"){D="serveTest",_t=e,En(i,ss,s,t/l),j.gravity=r/(4.905*de*de),j.path=n,u&&(j.tapeAt=a*de);return}let d=At(m.x,i,l),_=At(m.z,s,l);Mp(-e,d,_,t+(u?.14:0),x,g),j.gravity=r*l*l/(4.905*de*de),j.path=n,u&&(j.tapeAt=Math.abs(j.from.z/(j.from.z-_))*de)}function np(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function uv(){let n=_t,t=re(n),e=t?Ta:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?Ta.meter:.57+.405*Math.random();t||(kn=.64+.22*Math.random());let s=t?Vc:ge(Y,12),r=ge(Y,9)&&!s&&i>=.79&&i<=.9,o=ge(Y,12)&&s,a=(t&&!s?1.36-.2*kn:1.46)*(1-.1*on(Y,1));(r||o)&&yn(Y),Nu(cv(n,e,s,i),a*(r?.79:1)),dr=.09,o&&(D==="dig"||D==="serveTest")&&(j.bend=-Math.sign(j.to.x||n)*.92,j.start=Math.abs(j.from.z/(j.from.z-j.to.z)))}function bu(n,t,e,i,s=0){ws(e?"pass":"smash",n),Rs++;let r=!re(n),o=nt(t*.68+kn*.32+.087*on(Y,0),0,1);ge(Y,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.44,yn(Y)),e&&ge(Y,14)&&(i={...i,z:-n*Math.min(1.63,Math.abs(i.z))},yn(Y));let a=hv(n,t,e,i,s,o),{x:l,z:c,bx:h}=a,f=e?.77+(1-o)*.26+Math.abs(c)*.016:re(-n)?1.033-.186*o+(qt?0:(1-gi)*.13):.91-.432*o;e||(f*=1-.125*on(Y,0));let p=Math.abs(l)<1.2?3:l*ue.position.x>=0?1:2;if(e||((ge(Y,0)&&p===2||ge(Y,17)&&p===1)&&(f*=.81,yn(Y)),ge(Y,6)&&j.quick&&(f*=.74,yn(Y))),(qt||Ae)&&(f+=.069),a.netFault||a.antenna){Nu(a,f);return}let u=Zt,g=Math.abs(Zt.x-h);be&&Math.abs(be.x-h)<g&&(u=be,g=Math.abs(be.x-h));let x=re(-n),m=x?we?.q||0:nt(.73+gi*.105+.07*Math.sin(Rs),0,1),d=u.jump;x&&we&&u.contact&&(d=Math.max(d,.801*Dt(.02,.25,ye-u.contact.command+.122)));let _=x?(we?.soft?.96:.69)*m:(.37+gi*.07)*m;_*=1+.19*on(u,4),d*=nt((1.32-Math.abs(u.z))/.56,0,1);let T=De?.choice||0,v=T&&p!==3&&p!==T;!e&&ge(u,15)&&x&&we&&Mt<=.01&&ye-u.contact.command<.115&&(d=Math.max(d,Math.abs(u.z)<.91?.82:0),_*=1.41,m=Math.max(m,.9),yn(u));let E=T===p&&(p===1&&ge(u,7)||p===2&&ge(u,13));if(!e&&E&&(_=_*1.45+.19*m,m&&yn(u)),!e&&ge(Y,2)&&o>.84&&(_*=.53,yn(Y)),x&&we&&!gt){let M=ye-u.contact.command;!ge(u,15)&&M<.058&&(d*=Dt(.006,.058,M)),M>.29&&(d*=1-Dt(.29,E?.61:.47,M)),E&&M>.04&&M<.34&&(d*=1.18)}v&&(_=0);let w=d>.48&&g<_&&m>.27&&(o<.8||g<_*.45),C=!e&&d>.5&&m>.25&&o>.83&&g>_*.47&&g<_*.83;!e&&ge(u,10)&&d>.42&&m>.3&&_>0&&g<_+.33&&(!w||C)&&(w=!1,f*=1.48,C=!1,yn(u));let P=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":pi[p],b=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||mn(b+"\u3000"+P,.53),C&&Math.abs(l)>2.94){Us[-n].soft=0,D="wipe",_t=n,En(h,2.98,0,.11);return}if(!e&&w){Xy(n,h,c,o,g,_,u);return}Nu(a,f),dr=e?.055:.15}function fv(){let n=_t,t=Y,e=re(n),i=ue.position,s=An(t,i.x,i.z);if(D==="serveTest"){let u=j.path,g=Math.max(0,Math.round(-u.margin*100));Ts(n,(u.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(D==="wipe"){ws("block",-n),D="wipeout",En(4.75*Math.sign(i.x||1),.15,-n*2.68,.48);return}if(D==="wipeout"){Ts(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(D==="out"){Ts(-n,np(j.path));return}if(D==="throw"){ws("smash",n),uv();return}if(D==="net"){let u=j.path;ws("block",-n),D="netDrop",En(i.x*.98,.14,n*.57,.36),j.gravity=.47,j.path=u;return}if(D==="netDrop"){Ts(-n,np(j.path));return}if(D==="rebound"){ws("block",-n),qy(j.blockReturn);return}if(D==="drop"){Ts(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(D==="fall"){Ts(-n,uo||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(D==="hit"&&!e&&s<=1.1){let u=fr;if(!u&&De?.attack){let g=Ca(De.attack,-1);Nn()||(g.x+=Math.random()*1.34-.67,g.z+=Math.random()*1.59-1.05),bu(-1,.51+gi*.1+Math.random()*.29,!1,g);return}bu(-1,.51+gi*.1+Math.random()*.29,u,{x:nt(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:u?2.7:5+Math.random()*3.44});return}let r=D==="dig"&&(j.kind==="cover"||j.help),o=r?{q:nt(.745-.21*j.pressure,.48,.91),soft:!1}:e?te:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=D==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=D==="dig"&&!e&&j.kind!=="serve"&&j.pressure>.28,h=xi(t)&&!r,f=h?D==="hit"?An(t,i.x-.207*n,i.z+n*.488):An(t,t.tx,t.tz):0;h&&(s=f,l=D==="dig"?o?.soft?1.28:.79:D==="hit"?Ye===2?1.12:.95:.86),D==="dig"&&(l+=.168*on(t,2),a=nt(a+.075*on(t,2),.08,1)),D==="set"&&(l+=.116*on(t,3),a=nt(a+.079*on(t,3),.08,1)),o&&D==="dig"&&j.kind==="spike"&&ge(t,16)&&(l+=.22,a=Math.max(.94,a),s<=l&&yn(t)),o&&D==="dig"&&(o.soft||t.dive)&&ge(t,18)&&(l+=.56,s<=l&&yn(t)),o&&D==="set"&&ge(t,11)&&(l+=.61,s>.72&&s<=l&&yn(t));let p=!o||s>l||c;if(uo=D==="dig"?j.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":j.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":D==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!p&&Nn()&&D==="dig"){ws("pass",n),Ts(1,r?Gn(Y).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&_e&&D==="dig"&&!r){ws("pass",n),Ts(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&D==="dig"&&!e&&(o.q=a=nt(a-.41*nt(j.pressure+.5,0,1),.33,1)),r&&!j.help&&(uo="\u30D6\u30ED\u30C3\u30AF\uFF01"),p){if(e&&!r&&mn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),D==="dig"&&j.path){let{x,z:m,arc:d,u:_}=j.path,T=de*(1-_)/_;D="fall",En(x,.14,m,T),j.gravity=d*(1-_)**2/(4.905*T*T);return}let u=nt((i.z-j.from.z)/de,-3,3),g=D==="dig"?.16:.54;D="fall",En(i.x,.14,i.z+u*g,g);return}r&&!p&&mn("\u30AB\u30D0\u30FC\u6210\u529F",.44),e&&!r&&(a=nt(a-Math.max(0,s-(h?.27:D==="dig"?.85:.77))*.52,0,1),mn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),D==="dig"&&ge(t,16)&&j.kind==="spike"&&(a=Math.max(.91,a)),D!=="hit"&&ws("pass",n),Vn(t,D),D==="dig"?nv(n,t,o.soft?a*.73:a):D==="set"?Uu(n,t,a,o.x,o.soft||!e&&!gt&&(ge(t,3)||ge(ln(n,o.x<-.24?2:o.x>.24?0:1),6))&&Math.random()<.42):D==="hit"&&bu(n,a,o.soft,o.aim,o.timing)}var Ls={open:.34,close:.075,commit:.2,normal:"\u30B9\u30D1\u30A4\u30AF",soft:"\u30D5\u30A7\u30A4\u30F3\u30C8"},Wu={open:.3,close:.09,commit:.19,normal:"\u30C8\u30B9",soft:"\u901F\u653B"},sr={open:.27,close:.075,commit:.19,normal:"\u30D6\u30ED\u30C3\u30AF",soft:"\u30EF\u30A4\u30C9"};function Oa(n){return D==="set"&&_t===n?Wu:D==="hit"?_t===n?Ls:sr:null}function Tp(){return gt?1:!Ae&&!dn()?D==="hit"&&re(_t)&&Mt<.54?.71:1:D==="hit"?At(.54,1,Dt(.35,.65,Mt)):D==="set"&&(Ae||_t===Gt)?At(.66,1,Dt(.31,.53,Mt)):1}var ii=null;function wp(){return ii&&ii.ball===j&&ii.phase===D&&ii.side===Gt?ii:null}function Xu(n){return n===sr?!!we:!!te}function Ep(n){if(Ve||gt||ke||si)return;let t=dn()&&Oa(Gt);if(t){if(Xu(t)||Ae&&(ne?.action||ne?.tick<60||!I("curtain").hidden))return;if(Mt>t.open){ii={soft:n,phase:D,ball:j,side:Gt};return}ii=null}yo(n)}function Ap(){if(!ii||ke||gt||Ve)return;let n=Oa(Gt),t=wp();if(!t||!n||Xu(n)){ii=null;return}Mt>n.commit||(ii=null,yo(t.soft,Gt,!0))}function dv(n){let t=Xu(n),e=wp(),i=Mt<=n.open&&Mt>=n.close&&!t;if(I("sweet").style.right=100*n.close/de+"%",I("sweet").style.width=100*(n.open-n.close)/de+"%",I("action").classList.toggle("now",i),I("alt").classList.toggle("now",i),I("action").classList.toggle("booked",!!e&&!e.soft),I("alt").classList.toggle("booked",!!e?.soft),t){let s=n===sr?we:te;K("title",(s.soft?n.soft:n.normal)+(s.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":s.q>=.94?"\u3000\u30B8\u30E3\u30B9\u30C8\uFF01":"\u3000\u5165\u529B OK")),K("sub",n===sr?pi[De?.choice]||"\u6B63\u9762":n===Ls&&pi[ni]||"");return}if(e){K("title",(e.soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),K("sub",i?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":"\u30B3\u30FC\u30B9\u5909\u66F4 OK\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7");return}i?(K("title","\u4ECA\u3060\uFF01\u3000"+n.normal),K("sub",n===sr?pi[De?.choice]||"\u6B63\u9762":n===Ls?pi[ni]||"\u5C0F\u30DC\u30BF\u30F3\u3067\u30D5\u30A7\u30A4\u30F3\u30C8":"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B")):Mt>n.open&&((n===sr?De?.choice:n===Ls?Ft:Hn)?K("sub","\u30BF\u30C3\u30D7\u3067\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u30B8\u30E3\u30B9\u30C8"):n===Wu?K("sub","\u30C8\u30B9\u5148\u3092\u9078\u3093\u3067\u4E88\u7D04"):n===sr?K("sub","\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u4E88\u7D04"):(Y.run?.automatic||!xi(Y))&&K("sub","\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u4E88\u7D04"))}function yo(n,t=1,e=!1,i=Mt){if(!mo&&!n&&D==="serve"&&_t===Gt&&dn()&&!Ve&&!ke&&!gt){if(!Ft){Bc("serveLane",2);return}if(Ky())return}if(Ae&&!mo)return Av(n,e);if(Ve&&!gt||ke||D==="point"||!re(t)||D==="dig"&&(j.kind==="cover"||j.help))return;if(_t!==t){if(D==="hit"&&!we&&Mt<=.63){we={soft:n,reserved:e,q:e?.83:nt(1-Math.abs(i-.155)*1.45,0,1)},Vn(Zt,"block",-Mt);for(let r of[Zt,be])r&&r.contact&&(r.contact.active=!0,r.contact.wide=n,r.contact.command=ye)}else D==="hit"&&Mt>.63&&!qt&&mn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(te)return;if(D==="serve"){Ta={...Ia(),meter:ri},Vc=n,kn=n?.53:nt(1-Math.abs(ri-.85)*1.23,.21,1),Sp();return}if(!["dig","set","hit"].includes(D))return;if(Mt>(D==="hit"?.58:.66)){mn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let s=i-.163;if(D==="hit"&&!gt){let{open:r,close:o}=Ls;s=i>r?.044+(i-r)*.62:i<o?-.044-(o-i)*1.4:(i-(r+o)/2)*(.088/(r-o))}else if(!gt&&D==="set"){let{open:r,close:o}=Wu;s=(i-(r+o)/2)*(.088/(r-o))}else gt||(s*=.82);D==="hit"&&!n&&ge(Y,19)&&s<-.044&&(s*=.24,yn(Y)),te={soft:n,reserved:e,...Ps(t),aim:Ia(n,t),timing:s,q:e?.84:nt(1-Math.max(0,Math.abs(s)-.044)*(s<0?4.85:2.68),0,1)},D==="set"&&Hn&&(Ae||t===1&&dn())&&(te.x=Hn===1?-1:1),D==="hit"&&(Y.tip=n),Y.dive=n&&D==="dig"?1:0,Vn(Y,D,-Mt)}function Mo(n){ye+=n,wa-=n,dr=Math.max(0,dr-n),wa<=0&&I("flash").textContent&&(I("flash").textContent="");let t=ue.position;for(let e of qn){if(!e.r.visible)continue;let i=D==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==_t)||D==="dig"&&e.role==="backup"?1:0;if(e.alert+=n*8*((D!=="point"&&e.s!==_t?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness),D==="hit"&&Y===e&&!e.run&&Ly(e),e.run&&Dy(e,n))continue;let s=e.s!==_t&&re(e.s)&&e===(Ae?ln(e.s,1):e.s===1?Un:ln(-1,1))&&["serve","set","dig"].includes(D),r=xi(e)&&(e===Y&&["dig","set","hit"].includes(D)&&j.kind!=="cover"&&!j.help||e===Zt&&D==="hit"),[o,a]=Wy(e,e.tx-e.x,e.tz-e.z);if(r||s&&xi(e))[o,a]=iv(e,s);else if(re(e.s)&&e===Zt&&D==="hit"&&!De?.choice){let T=Ps(e.s);o+=T.x*.52,a+=T.z*.33}if(!s&&!r&&e===Y&&D==="dig"&&te?.soft&&(a+=.12*e.s),!s&&e!==Y&&e!==Zt&&e!==be&&D!=="point"&&D!=="serve")for(let T of qn){if(!T.r.visible||e===T||T.s!==e.s)continue;let v=e.x-T.x,E=e.z-T.z,w=Math.hypot(v,E);if(w>0&&w<1.12){let C=(1.12-w)/w;o+=v*C,a+=E*C}}let l=Math.hypot(o,a),c=re(e.s)?6.8:5.32+gi*.38;e===Y&&D==="dig"&&te?.soft&&(c=8.7),c*=1+.126*on(e,5);let h=e.contact?ye-e.contact.at:5;if(e!==Y&&e!==Zt&&e!==be&&!s&&(c*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&h>=0&&h<.46){let T=e.contact,v=T.kind==="block"?.418:T.kind==="set"?.201:.132;c*=Dt(v,v+.18,h)}let f=D==="dig"&&e===Y&&ge(e,5)&&An(e,e.tx,e.tz)>1.45&&l>.18;f&&(c*=1.32,j.sprinted||(yn(e),j.sprinted=!0));let p=Math.min(c,l*(r?18:9.6));e.delay>0&&(e.delay-=n,p=0),e.contact?.kind==="block"&&(e.contact.active||!re(e.s))&&h>-.308&&h<.399&&(p*=.02);let u=p*o/(l||1),g=p*a/(l||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(u=e.vx*.93,g=e.vz*.95,e===Y&&!e.run&&D==="hit"&&e.age<0&&(u=nt(o*5,-1.3,1.3),g=nt(a*6,-1.62,1.62)));let x=r?32:e.contact?.kind==="block"&&h>=-.375&&h<=.4?28:e.jump>.025?10:l<.42?20:13,m=(r?92:42)*n*(f?1.42:1);e.vx+=nt((u-e.vx)*x*n,-m,m),e.vz+=nt((g-e.vz)*x*n,-m,m),e.x=nt(e.x+e.vx*n,-4.75,4.75),e.z=e.s*nt((e.z+e.vz*n)*e.s,.585,9.54);let d=Math.hypot(e.vx,e.vz);e.spd=At(e.spd,d/6.9,n*19),e.step+=Math.min(25,d*3.88)*n;let _=nt((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===Y&&D==="hit"||e===Zt&&D==="hit")&&(_*=.24),e.contact&&h>-.31&&h<.24){let T=e.contact,v=T.kind==="dig"?nt((e.x-T.spot.x)*e.s*.82,-.49,.49):T.kind==="set"?-T.push*.24:0;_=At(_,v,Dt(-.31,-.043,h)*(1-Dt(.08,.24,h)))}e.yaw=At(e.yaw,_,n*9),e.age<.355&&e.age+n>=.355&&e.jump>0&&ur("shoe"),e.age+=n,e===Y&&!e.run&&re(_t)&&D==="hit"&&!te&&Mt<.54&&Vn(e,"hit",-Mt),(e===Zt||e===be)&&D==="hit"&&Mt<.52&&(!re(e.s)||we)&&Vn(e,"block",-Mt),e===Y&&D==="hit"&&!re(e.s)&&(e.tip=fr,Mt<.52&&Vn(e,"hit",-Mt)),e===Y&&re(_t)&&["dig","set"].includes(D)&&!te&&Mt<.32&&Vn(e,D,-Mt),e===Y&&!re(_t)&&["dig","set","hit"].includes(D)&&Mt<.38&&Vn(e,D,-Mt),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,Vy(e)}if(D==="feed"){(Ri-=n)<=0&&Du();return}if(D==="point"){if(Ri-=n,t.y=Math.max(.15,t.y-n*5),Ri<=0)if(Is()){let e=Ft;en=1,pr(),Ft=e}else if(_e)en=1,Du();else if(Math.max(...an)>=5){if(Ae)return Ev();si=!0,Ns(!0)}else pr();return}if(D==="serve"){t.set(Y.x-.14*_t,1.27,Y.z-.62*_t),dn()&&_t===Gt&&!gt?!Ft||Gc()?th():ne?.action||(Hc+=n,ri=(1-Math.cos(Math.max(0,Hc-.28)*1.94))*.5):ri=(1-Math.cos(ye*3.55))*.5,!re(_t)&&(Mt-=n)<=0&&Sp();return}if(j){let e=j;e.t+=n;let i=nt(e.t/e.d,0,1);if(Mt=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,ue.rotation.z+=n*9,ue.rotation.x+=n*7*_t,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,mn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),ur("pass")),i>=1&&fv()}}function Ns(n){Ae&&n||(ke=n,$e=null,K("approach","\u64CD\u4F5C\u3000"+Na[Ye]),I("servePractice").hidden=qt,K("servePractice",Is()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),I("swap").textContent=(Wn?"4":Yn?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",I("modal").hidden=!n,I("resume").hidden=si,I("heading").textContent=si?(an[0]>an[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+an.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",Ke={},Li())}I("servePractice").onclick=()=>{Fa=!1,ar=!ar,_e=ar,Ci=0,K("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),I("duo").hidden=_e,I("reset").click()};I("practice").onclick=()=>{Fa=!1,ar=!1,_e=!_e,Ci=0,K("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),I("duo").hidden=_e,K("mode",_e?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),I("reset").click()};I("duo").onclick=()=>{qt=!qt,document.body.classList.toggle("touchUI",dn()),I("form").hidden=qt,I("practice").hidden=qt,document.body.classList.toggle("duo",qt),K("mode",qt?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),K("duo",qt?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),K("guide",qt?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),I("reset").click()};I("difficulty").onclick=()=>{gi=(gi+1)%3,K("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][gi])};I("speed").onclick=()=>{ya=!ya,K("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(ya?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};I("sound").onclick=()=>{co=!co,K("sound","\u52B9\u679C\u97F3\u3000"+(co?"ON":"OFF")),co&&(Vu(),ur("pass"))};I("resume").onclick=()=>Ns(!1);I("pause").onclick=()=>Ns(!0);I("assist").onclick=()=>{Ei=(Ei+1)%3,ba=Ei===2,Y?.run&&Y.run.time<-.4&&re(Y.s)&&(Y.run=null),K("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][Ei])};function Cp(){[Wn,Yn]=[!Wn&&!Yn,Wn],I("reset").click(),_i()}I("size").onclick=()=>{D==="serve"&&an[0]+an[1]===0||_e?Cp():Ns(!0)};I("swap").onclick=Cp;I("reset").onclick=()=>{Hu(),an=[0,0],I("a").textContent=I("b").textContent="0",en=1,si=!1,mn(""),pr(),_e&&!Is()&&(D="feed",Ci=0,Ri=1.32,mn(Nn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),Ns(!1)};I("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){mn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}Se=!Se,So(),mn(Se?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function Rp(n){if(gt||ke||qt||_t!==Gt||te||!["serve","hit"].includes(D))return;let t=new ia;t.setFromCamera(new Bt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),he);let e=t.ray.intersectPlane(new ci(ee(0,1,0),0),ee());e&&e.z*Gt<0&&e.z*Gt>=-11.4&&Math.abs(e.x)<6.1&&(D==="serve"&&dn()&&(Ea=n.pointerId,th()),jc=0,ni=0,Ft={x:nt(e.x,-5.48,5.48),z:Gt*nt(e.z*Gt,-10.8,-.63)})}I("court").onpointerdown=n=>{I("court").setPointerCapture(n.pointerId),Rp(n)};I("court").onpointerup=I("court").onpointercancel=I("court").onlostpointercapture=n=>{n.pointerId===Ea&&(Ea=null)};I("court").onpointermove=n=>{I("court").hasPointerCapture(n.pointerId)&&Rp(n)};var ho=null,qu=null;function Li(){ho=null,fo={x:0,z:0},qu=null;let n=I("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),I("knob").style.transform=""}function ip(n){if(ho!==n.pointerId)return;D==="serve"&&!dn()&&(Ft=null);let t=qu,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=dn()?Math.min(7,t.width*.067):0,o=dn()?Math.min(35,t.width*.29):t.width*.31,a=s<=r?0:Math.min(1,(s-r)/(o-r))/s;fo={x:e*a,z:i*a},I("knob").style.transform="translate("+fo.x*61+"%,"+fo.z*61+"%)"}for(let n of[I("stick"),I("padZone")])n.onpointerdown=t=>{if(ho!==null||ke||Ve||gt)return;t.preventDefault(),ho=t.pointerId,n.setPointerCapture(ho);let e=I("stick"),i=e.getBoundingClientRect();if(n===I("padZone")){let s=nt(t.clientX,i.width*.54,innerWidth*.27),r=nt(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),qu=e.getBoundingClientRect(),ip(t)},n.onpointermove=ip,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===ho&&Li()};for(let n of["action","alt"])I(n).onpointerdown=t=>{t.preventDefault(),Ep(n==="alt")};function pv(){let n=Y.n===1?[0,2]:Y.n===0?[1,2]:[0,1];return Gt<0&&n.reverse(),n.map(t=>Gn(ln(Gt,t)).name.split(" ")[0])}function Bc(n,t){ke||gt||Ve||!dn()||I(n).hidden||(n==="serveLane"&&D==="serve"&&_t===Gt?(th(),jc=t,Ft={x:(t-2)*3.06,z:-7.13*Gt}):n==="passLane"&&D==="set"&&_t===Gt&&!te?Hn=t:D==="hit"&&Ra(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=I(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!dn()||ke||Ve||gt||$e||(s.preventDefault(),Bc(n,i+1),$e={id:s.pointerId,phase:D,owner:_t,flight:j,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!$e||$e.id!==s.pointerId)return;if($e.phase!==D||$e.owner!==_t||$e.flight!==j||ke||gt||Ve){$e=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;$e.index!==o&&(Bc(n,o),$e.index=o)}if(r===I("action")||r===I("alt")){if(n==="serveLane"&&r===I("action"))return;$e=null,Ep(r===I("alt"))}},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{$e?.id===s.pointerId&&($e=null)},e.addEventListener("click",s=>{dn()&&(s.stopImmediatePropagation(),s.detail===0&&Bc(n,i+1))},!0)})}var sp=null;function mv(n,t,e,i){let s=dn(),r=s&&!gt&&!Ve;if(sp!==s){sp=s;for(let a of["aimLane","wallLane"])for(let l of I(a).children)l.textContent=s?l.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):l.dataset.label}if(I("padZone").hidden=!r||!Zc,I("serveLane").hidden=!r||!n,I("passLane").hidden=!r||!t||D!=="set"||!!te,!r)return;if(n){cr("serveLane",jc-1);let a=Se?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(I("serveLane").children).forEach((l,c)=>{l.textContent!==a[c]&&(l.textContent=a[c])}),Ft||K("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),K("actT",Ft?"\u30B5\u30FC\u30D6":"\u4E2D\u592E\u3067\u6E96\u5099"),K("sub",Ft?Gc()?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B"),Gc()&&K("title","\u30B3\u30FC\u30B9\u3092\u9078\u629E\u4E2D")}else if(t&&D==="set"&&!te){let a=pv();Array.from(I("passLane").children).forEach((l,c)=>{l.textContent!==a[c]&&(l.textContent=a[c])}),cr("passLane",Hn-1),Hn&&K("title",a[Hn-1]+"\u306B\u30C8\u30B9"),K("sub",Mt<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Hn?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?De?.choice?!we&&Mt<.55&&K("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):K("sub",we?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!te?Ft||K("sub",Y.run?.automatic||!xi(Y)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":Se?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":Gt===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&D==="dig"&&!te&&K("sub",Mt<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");I("action").classList.toggle("now",!!(n?ri>.79&&ri<.9:t&&!te&&!we&&Mt<=.29&&Mt>.053));let o=Oa(Gt);o?dv(o):(I("action").classList.remove("booked"),I("alt").classList.remove("booked","now")),D==="feed"&&K("sub",Nn()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}onkeydown=n=>{if(!Ve){if(Ae&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&I("quit").click();return}if(!gt&&!ke&&D==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),qt?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){Ra(t+1,1);return}if(e>=0){Ra(e+1,qt?-1:1);return}n.code==="KeyR"&&(ni=0)}if(gt){n.preventDefault(),n.code==="Escape"&&Zu(!1),n.code==="Space"&&!n.repeat&&I("run").click(),n.code==="ArrowLeft"&&$c(-1),n.code==="ArrowRight"&&$c(1);return}if(!n.repeat){if((n.code==="KeyR"||D==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(Ft=null),n.code==="Enter"&&qt&&!ke&&n.preventDefault(),Ke[n.code]=!0,n.code==="Escape"&&!si&&Ns(!ke),n.code==="KeyC"&&I("camera").click(),qt&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),yo(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),yo(n.code!=="Space"))}}};onkeyup=n=>Ke[n.code]=!1;onblur=()=>{if($e=null,Li(),!Ve){if(gt){Ba(!0);return}(D!=="serve"||_t<0)&&Ns(!0),Ke={},Li()}};oncontextmenu=n=>n.preventDefault();var Es=1,Lc=0,Dc=0,rp=0,Uc=0;function Ip(){return Math.min(1.45,devicePixelRatio,Math.sqrt(23e5/(innerWidth*innerHeight)))}function gv(n,t){if(!dn()||document.hidden||Ve||gt||ke||n<=0||t-rp<1100||(Lc+=Math.min(100,n),Dc++,Dc<22||Lc<850))return;let e=Lc/Dc,i=Es;Uc=e<19?Uc+1:0,e>27?Es=Math.max(.66,Es-.17):Uc>=3&&(Es=Math.min(1,Es+.17),Uc=0),i!==Es&&(hr.setPixelRatio(Ip()*Es),rp=t),Dc=Lc=0}function So(){document.body.classList.toggle("touchUI",dn());let n=innerWidth,t=innerHeight,e=n/t;hr.setPixelRatio(Ip()*Es),hr.setSize(n,t,!1),Ru.width=n,Ru.height=t,!fy(e)&&(he.aspect=e,he.position.set(0,Se?13.8:8.7,Se?17.8:16.9),he.lookAt(0,.8,Se?2.95:3.65),he.fov=Math.max(Se?44:46,Math.atan((Se?.392:.461)/e)*360/qe),he.updateProjectionMatrix(),he.updateMatrixWorld())}var Zc=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==Zc&&($e=null,Li(),Zc=n,Se=gt||Ae?!1:!n,Fu=!n),So(),ke&&_i()};So();var K=(n,t)=>{I(n).textContent!==t&&(I(n).textContent=t)};function _i(){if(!gt&&!Ae){let u=_o()+" vs "+_o();K("size",u),K("mode",Is()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+u:Nn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+u:_e?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+u:(qt?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let u of qn)u.r.visible&&(Zy(u),Ay(u),Ey(u));let n=ue.position;if($y.position.set(n.x,.024,n.z),!gt&&!Se&&n.y>3.3){let u=nt((n.y-3.3)*.022,0,.044);he.projectionMatrix.elements[9]=.121+u*2,fn.offset.y=u}else Se||(he.projectionMatrix.elements[9]=.121,fn.offset.y=0);if(!Se){let u=he.projectionMatrix.elements,g=he.position.length(),x=innerWidth/innerHeight,m=Dt(.54,1.155,Qe),d=gt&&nn<4?vv(x):null,_=d?d.zoom:gt?x<1.1?At(1.37,1.54,m):At(1.48,1.82,m):1,T=d?d.sx:gt?_*nt(1.785/x,.84,3.78):1;if(u[0]=g/9.55*T,u[5]=g/5.35*_,gt){let v=Dt(.37,1.22,Qe),E=x>1.1?-.169:At(-.342,-.141,v),w=x>1.1?At(-.052,-.144,m):At(-.065,-.111,m);d&&(E=d.mid,w=d.shift),u[8]=T*E,u[9]=_*(.121+w),fn.repeat.set(1/T,1/_),fn.offset.set((1-1/T+E)/2,(1-1/_+w)/2)}else u[8]=0,fn.repeat.set(1,1),fn.offset.x=0}if(!Se&&!gt&&dn()&&Zc){let u=he.projectionMatrix.elements,g=nt(.9+(innerHeight-390)*43e-5,.86,1);u[5]*=g,u[9]=(1+u[9])*g-1,fn.repeat.y=1/g,fn.offset.y=1-(1-fn.offset.y)/g}Se||he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),Ae&&(Un=_t===Gt?Y:D==="hit"?Zt:ln(Gt,1),K("mode",Gt===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t=ee(Un.x,2.05+Un.jump-(D==="hit"?.35:0),Un.z+(D==="hit"?.22:0)).project(he);D==="hit"&&!Se&&(t.x-=.012),t.x=nt(t.x,-.934,.94),I("marker").style.left=(t.x+1)*50+"%",I("marker").style.top=(1-t.y)*50+"%",ao.position.set(Un.x,.03,Un.z),Pu.position.copy(ao.position),Su.position.copy(ao.position),Su.position.y=.035;let e=D==="dig"&&(j.kind==="cover"||j.help),i=Oc(_t)&&D==="serve",s=!e&&(Oc(_t)&&["dig","set","hit"].includes(D)||D==="hit"),r=Oc(_t)&&D==="hit",o=D==="hit"&&_t!==Gt&&!qt,a=_t<0?Y:D==="hit"?Zt:ln(-1,1),l=ee(a.x,2.16+a.jump,a.z).project(he);I("opp").hidden=!qt,I("opp").style.left=(l.x+1)*50+"%",I("opp").style.top=(1-l.y)*50+"%",Iu.visible=qt,Iu.position.set(a.x,.03,a.z),qt&&D==="hit"?K("p2hint",_t===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):K("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),ti.visible=i||r;let c=te?.aim??Ia();if(ti.position.set(c.x,.032,c.z),ir.visible=ti.visible,ir.position.copy(ti.position),ir.scale.setScalar(1+Math.sin(ye*8)*.22),pa.visible=ma.visible=s,s){let u=Yc(o?Zt:Y);pa.position.set(u.x,.032,u.z),ma.position.copy(pa.position),ma.scale.setScalar(.75+Mt*1.53)}let h=r&&te?.soft;da.visible=Fc.visible=r&&!te&&(!Ft||Math.abs(Ft.z)>4.55);let f=Ia(!0);da.position.set(f.x,.052,f.z),Fc.position.copy(da.position),r&&Ft&&!te?ti.material.color.setHex(Math.abs(Ft.z)<=4.55?5505021:16772442):ti.material.color.setHex(16776430);let p=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",Ft?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&D==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&D==="set"?["\u30C8\u30B9","\u901F\u653B",Se?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",D==="point"?an.join("\u3000\u2013\u3000"):D==="throw"?"\u30B5\u30FC\u30D6":_t<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(ir.material.color.setHex(r&&(Ft&&Math.abs(Ft.z)<=4.55||te?.soft)?1306623:16769844),ao.material.color.setHex(s&&Mt<=.44?7339909:65522),K("title",(qt&&(i||s)?_t===1?"1P\u3000":"2P\u3000":"")+(te||!qt&&we&&o?h?"\u30D5\u30A7\u30A4\u30F3\u30C8":te?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":p[2])),D==="feed"&&K("title",Na[Ye]+"\u3092\u8A66\u3059"),Is()&&D==="point")K("title",Ft?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),K("sub","");else if(_e&&D==="point"){let u=I("flash").textContent;K("title",en===1?u.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":u.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":u.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(_e&&r&&!te&&!Ft&&K("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&Ft&&!te&&Math.abs(Ft.z)<=4.55&&K("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),K("actT",p[0]),K("altT",p[1]),K("sub",i?qt?_t===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?te||!qt&&we?"":Mt<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!gt&&D==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(u=>I("flash").textContent.includes(u))&&(ti.visible=!0,ti.position.set(ue.position.x,.032,ue.position.z),ti.material.color.setHex(I("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!gt){let u=Pa(c.x,c.z),g=u>1e-5,x=Math.abs(c.z)<(i?5.38:3.59),m=g?16726856:x?16750638:u>-.36?16768597:8454134;ti.material.color.setHex(m),ir.material.color.setHex(m),ti.scale.setScalar(g?1.19:1),te||(g?K("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*u)+" cm"):x?K("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):u>-.36?K("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*u))+" cm"):i&&K("title",Ft?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&K("sub",qt?_t===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!gt&&Ei!==2){let u=o?Zt:Y,g=Yc(u),x=An(u,g.x,g.z),m=r&&Mt<=.41;!te&&!(o&&we)&&(m?(!Ft&&Pa(c.x,c.z)<-.36&&Math.abs(c.z)>3.59&&K("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),K("sub",Mt<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):x>.55?(K("title",(qt?_t===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":D==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+x.toFixed(1)+" m"),K("sub",Mt<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):(K("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":D==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),K("sub",Mt<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":D==="set"?Se?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}Is()&&D==="serve"&&K("sub",Ft?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),D==="serveTest"&&K("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&(K("title",_t===Gt?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),K("actT","\u30AB\u30D0\u30FC"),K("sub",_t===Gt?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),K("altT","\u2014")),I("sweet").style.right=(i?10:11.9/de)+"%",I("sweet").style.width=(i?11:8.8/de)+"%",I("bar").hidden=!(i||s),I("tick").style.left=100*(i?ri:1-Mt/de)+"%",I("good").style.width=i?"32%":Math.min(100,44/de)+"%",I("action").style.opacity=I("alt").style.opacity=i||s?"1":".45",I("action").style.background=s&&Mt<.44?"#087c56":"";for(let u of[ao,Su,Pu])u.visible=!gt;if(gt)for(let u of[ti,ir,pa,ma,da,Fc])u.visible=!1;av(i,r),mv(i,s,r,o),hr.render(Xn,he),Py()}var Tu;function xv(){let n=qn.map(r=>({...r})),t=ue.position.clone(),e=ue.rotation.clone(),i={wall:De,highlight:Xc,until:xo,course:ni,clock:ye,training:_e,feed:Ci,assist:ba,phase:D,owner:_t,selected:Un,actor:Y,server:en,scores:an,rem:Mt,dur:de,move:Ta,flight:j,wait:Ri,flashTime:wa,queue:te,combo:Rs,blockX:We,stop:si,serveMeter:ri,tip:Vc,impact:dr,quality:kn,teamHit:go,second:be,aimed:Ft,cpuSoft:fr,reason:uo,memory:Us,guard:Zt,defense:we,burst:zn,freeze:rs},s=I("flash").textContent;return()=>{({wall:De,highlight:Xc,until:xo,course:ni,clock:ye,training:_e,feed:Ci,assist:ba,phase:D,owner:_t,selected:Un,actor:Y,server:en,scores:an,rem:Mt,dur:de,move:Ta,flight:j,wait:Ri,flashTime:wa,queue:te,combo:Rs,blockX:We,stop:si,serveMeter:ri,tip:Vc,impact:dr,quality:kn,teamHit:go,second:be,aimed:Ft,cpuSoft:fr,reason:uo,memory:Us,guard:Zt,defense:we,burst:zn,freeze:rs}=i),qn.forEach((r,o)=>Object.assign(r,n[o])),ue.position.copy(t),ue.rotation.copy(e),I("a").textContent=an[0],I("b").textContent=an[1],I("s1").textContent=en===1?"\u25CF":"",I("s2").textContent=en===-1?"\u25CF":"",I("flash").textContent=s,Ke={},Li()}}var Qe=0,lo=.42,La=!0,Jc=!1,Fu=!1,lr=1.91,nn=0;var _v=[.14,1.59,2.88,1.24,.3,.3],yv=[1.55,1.39,1.57,4.87,1.91,1.91];function Yu(){if(ye=0,qn.forEach((n,t)=>{n.step=t*.81,n.col=void 0}),Hu(),en=_t=1,Ci=0,_e=nn>=4,si=ke=!1,an=[0,0],Ke={},Li(),mn(""),Jc=nn===5,Qe=-_v[nn],lr=yv[nn],I("seek").max=Math.round(lr*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===nn)),nn>=4)Du(),Ft=Jc?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{pr();let n=qc(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Vn(n,"",2),Y=ln(-1,0),ue.position.set(-2.6,3.08,-1.29),Mp(1,2,5.3,1.02,.71,"spike")}rs=0}function Ds(n){for(n<Qe-1e-5&&Yu();Qe<n-1e-6;){!te&&Mt<.17&&_t===1&&(D==="hit"&&nn<4&&(Ft={x:We+(We-j.to.x)*6.2/Math.abs(j.to.z),z:-6.2}),["hit","dig","set"].includes(D)&&yo(Jc));let i=Math.min(.006,n-Qe);Mo(i),Qe+=i}rs=0,I("seek").value=Math.round(Qe*1e3);let t=ye,e=nn===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":nn===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":nn===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":nn===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":D==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":D==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":Qe<.49?"\u52A9\u8D70":Qe<.741?"\u8E0F\u307F\u5207\u308A":Qe<1.064?"\u7A7A\u4E2D\u59FF\u52E2":Qe<1.212?Jc?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":Qe<1.53?"\u632F\u308A\u629C\u304D":Qe<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";K("motionName",e),K("elapsed",Qe.toFixed(2)+"s")}function Pp(n){nn=n,Yu(),Ds(0),Ba(!1),_i()}function vv(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[nn],i=e*nt(1.785/n,nn===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][nn],r=[-.143,.062,-.092,-.036][nn];return nn===3&&t&&(s=At(-.346,-.223,Dt(1.91,3.41,ye))),{zoom:e,sx:i,mid:nt(s,1/i-1,1-1/i),shift:r}}function Mv(n){let t=nt(innerWidth/1070,.64,1.3);n.save();for(let e of pn(1)){let i=D==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":D==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":D==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":D==="dig"&&e===Y?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=Vi(ee(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),D==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function Zu(n){n!==gt&&($e=null,Li(),n?(Tu=xv(),Fu=Se,Se=!1,ba=!0,K("closeFilm",_e?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):Se=innerWidth/innerHeight<=1.1||Fu,gt=n,document.body.classList.toggle("film",gt),I("filmBar").hidden=!gt,I("filmTop").hidden=!gt,n?(La=!0,I("run").textContent="\u505C\u6B62",Yu(),Ds(0)):(Tu(),Tu=null,yp()),So(),_i())}function Ba(n){La=!n,I("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}I("form").onclick=()=>Zu(!0);I("closeFilm").onclick=()=>Zu(!1);I("run").onclick=()=>{Ba(La),La&&Qe>=lr-1e-4&&Ds(0)};I("seek").oninput=()=>{Ba(!0),Ds(Number(I("seek").value)*.001),_i()};I("rate").onclick=()=>{lo=lo===.42?1:lo===1?.2:.42,K("rate",lo===.42?"\u30B9\u30ED\u30FC":lo===1?"\u7B49\u901F":"\u4F4E\u901F")};function $c(n){Ba(!0),Ds(nt(Qe+n/60,0,lr)),_i()}I("backFrame").onclick=()=>$c(-1);I("nextFrame").onclick=()=>$c(1);I("shot").onclick=()=>Pp((nn+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>Pp(t));function Sv(n){if(!La)return;let t=Qe+n*lo;t>=lr?(Ds(lr),Qe=t,Qe>lr+.2&&Ds(0)):Ds(t),_i()}var mi=0,je=2,tn=0,Lp=null;function op(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function cr(n,t){let e=I(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}var bv=[[122,208],[120,206],[113,209],[113,205],[110,203],[118,203],[122,203],[112,201],[111,202],[114,203],[121,198],[116,198],[113,198],[110,198],[110,198],[116,196],[120,196],[113,196],[110,196],[112,196]];function Dp(){let n=I("bust"),t=n.getContext("2d"),e=zc[tn]?.[0].image;if(!e){n.hidden=!0;return}let i=mi===1;t.clearRect(0,0,320,320);let s=(g,x,m)=>{let d=new Path2D(g);t.fillStyle=x,t.fill(d),m&&(t.lineWidth=2,t.strokeStyle=m,t.stroke(d))},r="#"+zu[tn].toString(16),o="#10172b",a=i?"#70142c":"#0b2768",l=i?"#dd293c":"#164fb3",c=i?"#ffab44":"#66edff";s("M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",r,o),s("M122 168L198 168L198 190L160 216L130 204L119 197Z","#66242a77"),s("M122 186L145 234L114 215Z","#81332c50"),s("M199 191L176 236L198 214L209 209Z","#79352c42"),s("M143 223L159 227L175 223L161 231Z","#75362c72"),s("M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",l,o);for(let g of[0,1])t.save(),g&&(t.translate(320,0),t.scale(-1,1)),s("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z",a),s("M0 320L11 262L23 250L6 320Z",c),s("M25 240L94 210L107 220L42 242L57 262Z","#ffffff"),s("M27 248L85 228L34 252Z",c),s("M94 208L107 199L115 217L160 240V266L105 229Z",o),s("M95 217L113 233L160 259V265L106 234Z","#ffffff"),s("M78 247L90 282L87 260L128 274Z","#ffffff20"),s("M57 320L71 294L95 320Z",a),t.restore();s("M228 267L248 265L246 288L237 294L226 289Z","#fff"),s("M229 270H245L237 288Z",c),s("M89 284L103 270L107 273L110 269L119 282L108 276Z","#fff"),t.fillStyle="white",t.font="italic 900 26px Arial",t.textAlign="center",t.fillText(i?"AKATSUKI":"AONAGI",160,309,135);let[h,f]=bv[tn],p=191/f,u=(f+3)/220;t.drawImage(e,0,0,e.width,e.height*u,160-h*p,5,220*p,220*p*u),n.hidden=!1}var ap="",wu=-1,lp=-1,Nc=-1;function gr(){nr[3]=Yn?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=_o(),t=Fn[mi],e=As[tn],i=t.indexOf(tn);cr("format",Wn?0:Yn?1:2),cr("myTeam",mi),cr("moveTypes",Ye),Hi?Op():K("explain",Sy[Ye]);let s=qt?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU";I("myTeam").lastElementChild.textContent!==s&&(I("myTeam").lastElementChild.textContent=s);let r=I("cards"),o=I("positions");r.childElementCount||(r.innerHTML=As.map((l,c)=>'<button class="card4" data-id="'+c+'" aria-pressed="false" aria-label="'+l.name+" "+l.role+'">'+op(c)+"<i></i><b>"+l.name+"</b></button>").join(""),I("meter").innerHTML=yy.map(l=>"<span>"+l+"<b></b><i></i></span>").join(""));let a=t.slice(0,n).join(",");if(a!==ap){ap=a;for(let l=0;l<As.length;l++){let c=t.indexOf(l),h=c>=0&&c<n,f=r.children[l].children[1],p=h?nr[c]:As[l].role;f.textContent!==p&&(f.textContent=p),f.classList.toggle("pick",h)}o.childElementCount!==n&&(o.innerHTML=t.slice(0,n).map((l,c)=>'<button data-slot="'+c+'" aria-pressed="false">'+op(0)+"<span><small></small><b></b></span></button>").join(""),Nc=-1);for(let l=0;l<n;l++){let c=o.children[l],h=t[l];c.dataset.player!==String(h)&&(c.dataset.player=h,c.firstElementChild.style.setProperty("--spot",h%5*25+"% "+Math.floor(h/5)*100/3+"%"),c.querySelector("small").textContent=nr[l],c.querySelector("b").textContent=As[h].name.split(" ")[0])}}Nc!==je&&(o.children[Nc]?.setAttribute("aria-pressed","false"),o.children[je].setAttribute("aria-pressed","true"),Nc=je),(wu!==tn||lp!==mi)&&(r.children[wu]?.setAttribute("aria-pressed","false"),r.children[tn].setAttribute("aria-pressed","true"),wu=tn,lp=mi,I("hero").firstElementChild.style.setProperty("--spot",tn%5*25+"% "+Math.floor(tn/5)*100/3+"%"),Dp(),I("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",I("heroInk").lastElementChild.textContent=e.name,e.v.forEach((l,c)=>{let h=I("meter").children[c];h.style.setProperty("--rank",l+"%"),h.style.setProperty("--hue",l>=90?"#ffdd67":"#66e8ff"),h.firstElementChild.textContent=l}),I("note").innerHTML="<b>"+Sa[tn][0]+"</b>\u3000"+Sa[tn][1]),I("sign").disabled=je===i,K("sign",je===i?nr[je]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?nr[i]+" \u3068 "+nr[je]+" \u3092\u5165\u308C\u66FF\u3048":nr[je]+"\u306E"+As[t[je]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3")}function Ju(n){Lp=JSON.stringify([Fn,Wn,Ye,Yn]),Ve=!0,Ke={},Li(),mi=Hi&&Gt===-1?1:0,je=2,tn=Fn[mi][je],I("draft").hidden=!1,I("exitDraft").hidden=!n,I("home").hidden=n,gr()}I("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(Lp);Fn[0]=n[0],Fn[1]=n[1],Wn=t,Yn=i,Ye=e,Ve=!1,I("draft").hidden=!0,si||Ns(!1)};I("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(tn=Number(t.dataset.id),gr())};I("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&(je=Number(t.dataset.slot),tn=Fn[mi][je],gr())};I("sign").onclick=()=>{let n=Fn[mi],t=n.indexOf(tn);t>=0&&(n[t]=n[je]),n[je]=tn,gr()};var xr=(n,t)=>Array.from(I(n).children).forEach((e,i)=>e.onclick=()=>t(i));xr("format",n=>{Wn=n===0,Yn=n===1,je>=_o()&&(je=2,tn=Fn[mi][je]),gr()});xr("myTeam",n=>{mi=n,tn=Fn[n][je],gr()});xr("moveTypes",n=>{Ye=n,gr()});xr("aimLane",n=>Ra(n+1));xr("variants",n=>{n===3?ku*=-1:n===4?po=!po:Ye=n,I("reset").click(),Ri=.46,mn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?po?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":Na[n],.55)});function $u(n){Ve=!1,I("draft").hidden=!0,_e=!!n,Fa=n==="block",po=!1,ar=!1,ku=mi===0&&je===0?-1:1,Ci=0,n&&qt&&(qt=!1,document.body.classList.remove("duo"),I("form").hidden=!1,I("practice").hidden=!1,K("duo","2\u4EBA\u5BFE\u6226")),I("duo").hidden=_e,K("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),K("approach","\u64CD\u4F5C\u3000"+Na[Ye]),I("reset").click(),Mo(0),_i()}I("editTeam").onclick=()=>Ju(!0);I("approach").onclick=()=>{Ye=(Ye+1)%3,K("approach","\u64CD\u4F5C\u3000"+Na[Ye]),Y?.run&&Y.run.time<-.42&&re(Y.s)&&(Y.run=null)};I("kickoff").onclick=()=>Tv();I("trial").onclick=()=>$u(!0);I("blockTrial").onclick=()=>$u("block");xr("lessons",n=>{Wc=n,I("reset").click(),Ri=.48,mn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});xr("wallLane",n=>Ra(n+1,1));var ga={revision:"\u5BFE\u6226\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u9055\u3044\u307E\u3059\u30022\u4EBA\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},cp=Fn.map(n=>n.slice()),Ku=n=>{ki?.readyState===1&&ki.send(JSON.stringify(n))};function Up(n,t=!1){K("notice",n),I("notice").classList.toggle("warn",t)}function Cs(n=""){Se=innerWidth/innerHeight<=1.1;let t=ki;ki=null,t&&t.close(),clearTimeout(Lu),clearInterval(kc),ne=null,Ae=!1,Hi="",Gt=1,mr=0,or=!1,Ve=!0,ke=si=qt=_e=ar=Fa=gt=!1,Ke={},Li(),$e=null,I("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),I("modal").hidden=I("draft").hidden=I("curtain").hidden=I("roomNum").hidden=I("status").hidden=I("quit").hidden=!0,I("lobby").hidden=!1,I("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])I(e).disabled=!1;I("practice").hidden=I("form").hidden=!1,I("duo").hidden=!0,So(),K("practice","\u653B\u6483\u7DF4\u7FD2"),K("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),K("marker","1P"),Fn[0]=cp[0].slice(),Fn[1]=cp[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),Up(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}function Np(n){if(ki)return;let t;try{t=new WebSocket((location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n+"?v=2")}catch{return Cs("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}ki=t,Up("\u63A5\u7D9A\u4E2D\u2026");for(let e of["cpuGame","make","join"])I(e).disabled=!0;Lu=setTimeout(()=>{ki===t&&!Hi&&Cs(ga.lost)},12e3),t.onclose=()=>{t===ki&&Cs(ga.lost)},t.onerror=()=>{t===ki&&Cs("\u63A5\u7D9A\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")},t.onmessage=e=>{if(t!==ki)return;let i=JSON.parse(e.data);if(Array.isArray(i)){if(!ne||ne.finished)return;let s=i[0];if(s<ne.tick||s>ne.tick+15)return;ne.remote.set(s,i),ne.last=performance.now();return}if(i.type==="error")return Cs(ga[i.why]||ga.lost);i.type==="hello"&&(clearTimeout(Lu),Gt=i.slot?-1:1,Hi=i.num,document.body.classList.add("net"),I("lobby").hidden=!0,I("roomNum").hidden=I("status").hidden=!1,K("roomNum","ROOM\u3000"+Hi),K("home","\u9000\u51FA"),K("kickoff","\u6E96\u5099\u5B8C\u4E86"),Fp()),i.type==="lobby"&&(va=i.ready,Ve&&Op()),i.type==="start"&&wv(i.teams),i.type==="finished"&&(va=[!1,!1],ne&&(ne.ended=!0,I("again").hidden=!1))}}function Fp(){Ae=!1,ne=null,si=ke=!1,or=!1,_e=!1,I("curtain").hidden=I("quit").hidden=!0,Ye=0,Wn=!1,Yn=!0,Ju(!1)}function Op(){let n=Gt===1?0:1;or=!!va[n],I("draft").classList.toggle("locked",or),K("kickoff",or?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),K("status",va.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":va[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),K("explain",Gt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function Tv(){if(!Hi)return $u(!1);let n=Fn[Gt===1?0:1].slice(0,4);new Set(n).size===4&&Ku({type:"ready",team:or?null:n})}function Qu(n,t,e=!1,i=!1){I("curtain").hidden=!1,I("curtain").classList.toggle("count",e),K("flag",n),K("countdown",t),I("again").hidden=!ne?.ended,I("cancelQuit").hidden=!i}function wv(n){Ve=!1,Ae=!0,or=!1,I("draft").hidden=!0,I("draft").classList.remove("locked"),I("quit").hidden=!1;for(let t=0;t<2;t++)Fn[t]=[...n[t],...As.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(Gt===1?0:1))),K("marker","\u81EA\u5206"),mr=0,ye=0,gi=1,Ei=1,Ye=0,ba=!1,ya=!0,_e=qt=!1,Yn=!0,Wn=!1,Se=!1,ne={remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},I("reset").click(),So(),Mo(0),_i(),Qu(Gt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(kc),kc=setInterval(up,10),up()}function Ev(){if(!ne||ne.finished)return;ne.finished=!0,ke=si=!0,clearInterval(kc),Li();let n=an[0]>an[1]?1:-1;Qu(n===Gt?"\u52DD\u5229":"\u6557\u5317",an.join("\u3000\u2212\u3000")),Ku({type:"end"})}function Av(n,t=!1){if(!ne||ne.finished||ne.tick<60||ne.action||!I("curtain").hidden||_t!==Gt&&D!=="hit"||!["serve","hit","set","dig"].includes(D))return;if(D!=="serve"&&Mt>.71){mn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let e=_t===Gt?Ia(D==="hit"&&n,Gt):null;ne.action={a:n?2:1,stage:mr,reserved:t,meter:D==="serve"?1+Math.round(ri*1e3):Oa(Gt)?1+Math.round(Mt*1e3):0,x:Math.round((e?.x||0)*100),z:Math.round((e?.z||0)*100),pick:Hn}}function Cv(){Ap();let n=ne.action;ne.action=null;let t=Ps(Gt),e=ne.wall;return ne.wall=0,[ne.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??mr,n?.reserved?1:0,n?.meter??0]}function hp(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(ne.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===mr&&(s[4]&&D==="hit"&&_t!==r&&Gu(s[4],r),s[3])){let o=Ft,a=Hn;Ft=s[6]?{x:s[5]/100,z:s[6]/100}:null,Hn=s[7],r===_t&&D==="serve"&&s[10]>=1&&s[10]<=1001&&(ri=(s[10]-1)/1e3);let l=Oa(r),c=l&&s[10]>0?nt((s[10]-1)/1e3,Mt,Mt+.2):Mt;yo(s[3]===2,r,!!l&&s[9]===1,c),Ft=o,Hn=a}}ne.remaining=5}function up(){let n=ne;if(!n||n.finished)return;let t=performance.now();if(t-n.last>13e3)return Cs(ga.lost);if(t-n.last>1900&&n.tick>=60&&I("curtain").hidden&&K("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=Cv();n.local.set(e[0],e),Ku(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),mo=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i),n.remote.delete(i),n.tick<60){K("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(I("curtain").hidden=!0,K("flash","")),Gt===1?hp(s,r):hp(r,s)}Mo(.0076*Tp()),n.remaining--,n.nextPart+=10}}finally{mo=!1}}I("cpuGame").onclick=()=>{I("lobby").hidden=!0,Wn=!1,Yn=!0,K("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),Ju(!1)};I("make").onclick=()=>Np("create");I("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};I("joinForm").onsubmit=n=>{n.preventDefault();let t=I("pin").value;/^[1-9]\d{5}$/.test(t)&&Np(t)};I("home").onclick=I("homeCpu").onclick=I("leaveNow").onclick=()=>Cs();I("quit").onclick=()=>{!ne?.finished&&ne.tick>=60&&Qu("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};I("cancelQuit").onclick=()=>I("curtain").hidden=!0;I("again").onclick=()=>{ne?.ended&&Fp()};I("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(Hi),K("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>K("roomNum","ROOM\u3000"+Hi),1050)}catch{K("roomNum",Hi)}};Cs();pr();Mo(0);he.updateMatrixWorld();var Eu=performance.now();function xa(n){gv(n-Eu,n);let t=Math.max(0,Math.min(.09,(n-Eu)*.001));if(Eu=n,Ae){ne.finished||_i(),requestAnimationFrame(xa);return}if(Ve){requestAnimationFrame(xa);return}if(gt){Sv(t),requestAnimationFrame(xa);return}if(!ke){if(rs>0){let e=Math.min(rs,t);t-=e,rs-=e}for(t*=(ya?.76:1)*(_e?.85:1);t>0&&!ke;){Ap();let e=Math.min(.01,t);Mo(e*Tp()),t-=e}_i()}requestAnimationFrame(xa)}requestAnimationFrame(xa);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

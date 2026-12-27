const RAW={"wechat-contact":"./assets/wechat-contact.png?v=f0de395cff","wechat-pay":"./assets/wechat-pay.png?v=933bf5e4e1","sky0":"./assets/backdrops/sky0.webp?v=01764ea1db","sky1":"./assets/backdrops/sky1.webp?v=6de4f6e423","sky2":"./assets/backdrops/sky2.webp?v=5811196533","gear0":"./assets/backdrops/gear0.webp?v=761729c001","gear1":"./assets/backdrops/gear1.webp?v=26c855a4ec","gear2":"./assets/backdrops/gear2.webp?v=1eb078da4e","gear3":"./assets/backdrops/gear3.webp?v=74ac7d5749","theme":"./assets/audio/theme.mp3?v=32ded0f355","flight":"./assets/audio/flight.mp3?v=d7f814c5a4","danger":"./assets/audio/danger.mp3?v=0c16852838"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Rh=0,tc=1,Ih=2;var ec=1,Ph=2,Qi=3,_n=0,ii=1,li=2,Mn=0,ns=1,Js=2,ic=3,nc=4,Lh=5,zn=100,Dh=101,Uh=102,Nh=103,Fh=104,Oh=200,kh=201,Bh=202,zh=203,Ia=204,Pa=205,Vh=206,Hh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Jh=214,io=0,no=1,so=2,ss=3,ro=4,ao=5,oo=6,lo=7,sc=0,Kh=1,$h=2,Sn=0,jh=1,Qh=2,tu=3,eu=4,iu=5,nu=6,su=7;var rc=300,os=301,ls=302,co=303,ho=304,zr=306,Bs=1e3,kn=1001,La=1002,oi=1003,ru=1004;var Vr=1005;var xi=1006,uo=1007;var tn=1008;var en=1009,ac=1010,oc=1011,Ks=1012,fo=1013,Xn=1014,nn=1015,$s=1016,po=1017,mo=1018,js=1020,lc=35902,cc=35899,hc=1021,uc=1022,Ri=1023,zs=1026,Qs=1027,Hr=1028,go=1029,dc=1030,xo=1031;var vo=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,yo=35840,_o=35841,bo=35842,Mo=35843,So=36196,wo=37492,To=37496,Eo=37808,Ao=37809,Co=37810,Ro=37811,Io=37812,Po=37813,Lo=37814,Do=37815,Uo=37816,No=37817,Fo=37818,Oo=37819,ko=37820,Bo=37821,zo=36492,Vo=36494,Ho=36495,Go=36283,Wo=36284,Xo=36285,qo=36286;var _r=2300,Da=2301,Ca=2302,Jl=2400,Kl=2401,$l=2402;var au=3200,ou=3201;var lu=0,cu=1,wn="",mi="srgb",rs="srgb-linear",br="linear",he="srgb";var is=7680;var jl=519,hu=512,uu=513,du=514,fc=515,fu=516,pu=517,mu=518,gu=519,Ua=35044;var pc="300 es",Fi=2e3,Mr=2001;var bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Na=180/Math.PI;function Bn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Kd(n,t){return(n%t+t)%t}function El(n,t,e){return(1-e)*n+e*t}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*x,w=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let E=Math.sqrt(_),A=Math.atan2(E,f*w);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E}let b=o*w;if(l=l*g+d*b,c=c*g+p*b,h=h*g+m*b,u=u*g+x*b,g===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new F,hh=new Oi,Vt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],g=s[3],f=s[6],w=s[1],_=s[4],b=s[7],E=s[2],A=s[5],I=s[8];return r[0]=a*x+o*w+l*E,r[3]=a*g+o*_+l*A,r[6]=a*f+o*b+l*I,r[1]=c*x+h*w+u*E,r[4]=c*g+h*_+u*A,r[7]=c*f+h*b+u*I,r[2]=d*x+p*w+m*E,r[5]=d*g+p*_+m*A,r[8]=d*f+p*b+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Vt;function mc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xu(){let n=Vs("canvas");return n.style.display="block",n}var uh={};function Hs(n){n in uh||(uh[n]=!0,console.warn(n))}function vu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:t,whitePoint:i,transfer:br,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:i,transfer:he,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),n}var ee=$d();function yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Vs("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,Il=new F,Je=class n extends bn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kn,s=kn,r=xi,a=tn,o=Ri,l=en,c=n.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Bn(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=rc;Je.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(p+1)/2,E=(f+1)/2,A=(h+d)/4,I=(u+x)/4,L=(m+g)/4;return _>b&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=I/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=L/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=L/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Je(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends Oa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sr=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),la.subVectors(this.max,fr),Ms.subVectors(t.a,fr),Ss.subVectors(t.b,fr),ws.subVectors(t.c,fr),Ln.subVectors(Ss,Ms),Dn.subVectors(ws,Ss),jn.subVectors(Ms,ws);let e=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!Pl(e,Ms,Ss,ws,la)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Ms,Ss,ws,la))?!1:(ca.crossVectors(Ln,Dn),e=[ca.x,ca.y,ca.z],Pl(e,Ms,Ss,ws,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new F,new F,new F,new F,new F,new F,new F,new F],Di=new F,oa=new Vn,Ms=new F,Ss=new F,ws=new F,Ln=new F,Dn=new F,jn=new F,fr=new F,la=new F,ca=new F,Qn=new F;function Pl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qn.fromArray(n,r);let o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=i.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tf=new Vn,pr=new F,Ll=new F,Ws=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ll)),this.expandByPoint(pr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pn=new F,Dl=new F,ha=new F,Un=new F,Ul=new F,ua=new F,Nl=new F,Ba=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=Un.dot(this.direction),l=-Un.dot(ha),c=Un.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dl).addScaledVector(ha,d),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,s,r){Ul.subVectors(e,t),ua.subVectors(i,t),Nl.crossVectors(Ul,ua);let a=this.direction.dot(Nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);let l=o*this.direction.dot(ua.crossVectors(Un,ua));if(l<0)return null;let c=o*this.direction.dot(Ul.cross(Un));if(c<0||l+c>a)return null;let h=-o*Un.dot(Nl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,i){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Nn.crossVectors(i,fi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Nn.crossVectors(i,fi)),Nn.normalize(),da.crossVectors(fi,Nn),s[0]=Nn.x,s[4]=da.x,s[8]=fi.x,s[1]=Nn.y,s[5]=da.y,s[9]=fi.y,s[2]=Nn.z,s[6]=da.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],w=i[3],_=i[7],b=i[11],E=i[15],A=s[0],I=s[4],L=s[8],S=s[12],v=s[1],R=s[5],O=s[9],B=s[13],z=s[2],q=s[6],G=s[10],K=s[14],k=s[3],tt=s[7],st=s[11],ht=s[15];return r[0]=a*A+o*v+l*z+c*k,r[4]=a*I+o*R+l*q+c*tt,r[8]=a*L+o*O+l*G+c*st,r[12]=a*S+o*B+l*K+c*ht,r[1]=h*A+u*v+d*z+p*k,r[5]=h*I+u*R+d*q+p*tt,r[9]=h*L+u*O+d*G+p*st,r[13]=h*S+u*B+d*K+p*ht,r[2]=m*A+x*v+g*z+f*k,r[6]=m*I+x*R+g*q+f*tt,r[10]=m*L+x*O+g*G+f*st,r[14]=m*S+x*B+g*K+f*ht,r[3]=w*A+_*v+b*z+E*k,r[7]=w*I+_*R+b*q+E*tt,r[11]=w*L+_*O+b*G+E*st,r[15]=w*S+_*B+b*K+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],x=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],x=t[13],g=t[14],f=t[15],w=u*g*c-x*d*c+x*l*p-o*g*p-u*l*f+o*d*f,_=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,b=h*x*c-m*u*c+m*o*p-a*x*p-h*o*f+a*u*f,E=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,A=e*w+i*_+s*b+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=w*I,t[1]=(x*d*r-u*g*r-x*s*p+i*g*p+u*s*f-i*d*f)*I,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*f+i*l*f)*I,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*I,t[4]=_*I,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*I,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*f-e*l*f)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*I,t[8]=b*I,t[9]=(m*u*r-h*x*r-m*i*p+e*x*p+h*i*f-e*u*f)*I,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*f+e*o*f)*I,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*I,t[12]=E*I,t[13]=(h*x*s-m*u*s+m*i*d-e*x*d-h*i*g+e*u*g)*I,t[14]=(m*o*s-a*x*s-m*i*l+e*x*l+a*i*g-e*o*g)*I,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,x=a*h,g=a*u,f=o*u,w=l*c,_=l*h,b=l*u,E=i.x,A=i.y,I=i.z;return s[0]=(1-(x+f))*E,s[1]=(p+b)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(d+f))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(m+_)*I,s[9]=(g-w)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);let c=1/r,h=1/a,u=1/o;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Fi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Fi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new F,Ui=new be,ef=new F(0,0,0),nf=new F(1,1,1),Nn=new F,da=new F,fi=new F,ph=new be,mh=new Oi,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,gh=new F,Es=new Oi,mn=new be,fa=new F,mr=new F,rf=new F,af=new Oi,xh=new F(1,0,0),vh=new F(0,1,0),yh=new F(0,0,1),_h={type:"added"},of={type:"removed"},As={type:"childadded",child:null},Fl={type:"childremoved",child:null},vi=class n extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Ci,i=new Oi,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Vt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(mr,fa,this.up):mn.lookAt(fa,mr,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(mn),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(of),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};vi.DEFAULT_UP=new F(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new F,gn=new F,Ol=new F,xn=new F,Cs=new F,Rs=new F,bh=new F,kl=new F,Bl=new F,zl=new F,Vl=new Ee,Hl=new Ee,Gl=new Ee,vn=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),gn.subVectors(i,e),Ol.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(gn),l=Ni.dot(Ol),c=gn.dot(gn),h=gn.dot(Ol),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),gn.subVectors(t,e),Ni.cross(gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Ni.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Rs.subVectors(r,i),kl.subVectors(t,i);let l=Cs.dot(kl),c=Rs.dot(kl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let h=Cs.dot(Bl),u=Rs.dot(Bl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Cs,a);zl.subVectors(t,r);let p=Cs.dot(zl),m=Rs.dot(zl);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Rs,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return bh.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(bh,o);let f=1/(g+x+d);return a=x*f,o=d*f,e.copy(i).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Kd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=mi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mi){let i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return ee.workingToColorSpace(Ye.copy(this),t),Math.round(jt(Ye.r*255,0,255))*65536+Math.round(jt(Ye.g*255,0,255))*256+Math.round(jt(Ye.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=mi){ee.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(pa);let i=El(Fn.h,pa.h,e),s=El(Fn.s,pa.s,e),r=El(Fn.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Yt;Yt.NAMES=yu;var lf=0,Hn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ns,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==_n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tr=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new F,ma=new Wt,cf=0,ai=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ua,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}};var Er=class extends ai{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends ai{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gi=class extends ai{constructor(t,e,i){super(new Float32Array(t),e,i)}},hf=0,Ai=new be,Xl=new vi,Is=new F,pi=new Vn,gr=new Vn,Oe=new F,ki=class n extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gi(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(pi.min,gr.min),pi.expandByPoint(Oe),Oe.addVectors(pi.max,gr.max),pi.expandByPoint(Oe)):(pi.expandByPoint(gr.min),pi.expandByPoint(gr.max))}pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),Oe.add(Is)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ai(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;let c=new F,h=new F,u=new F,d=new Wt,p=new Wt,m=new Wt,x=new F,g=new F;function f(L,S,v){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(R),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),o[L].add(x),o[S].add(x),o[v].add(x),l[L].add(g),l[S].add(g),l[v].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let v=w[L],R=v.start,O=v.count;for(let B=R,z=R+O;B<z;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new F,b=new F,E=new F,A=new F;function I(L){E.fromBufferAttribute(s,L),A.copy(E);let S=o[L];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),b.crossVectors(A,S);let R=b.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,R)}for(let L=0,S=w.length;L<S;++L){let v=w[L],R=v.start,O=v.count;for(let B=R,z=R+O;B<z;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new ai(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new be,ts=new Ba,ga=new Ws,Sh=new F,xa=new F,va=new F,ya=new F,ql=new F,_a=new F,wh=new F,ba=new F,De=class extends vi{constructor(t=new ki,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,t),a?_a.addScaledVector(ql,h):_a.addScaledVector(ql.sub(e),h))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ga.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ga,Sh)===null||ts.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=a[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=w,E=_;b<E;b+=3){let A=o.getX(b),I=o.getX(b+1),L=o.getX(b+2);s=Ma(this,f,t,i,c,h,u,A,I,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let w=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);s=Ma(this,a,t,i,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=a[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=w,E=_;b<E;b+=3){let A=b,I=b+1,L=b+2;s=Ma(this,f,t,i,c,h,u,A,I,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let w=g,_=g+1,b=g+2;s=Ma(this,a,t,i,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function uf(n,t,e,i,s,r,a,o){let l;if(t.side===ii?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_n,o),l===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,xa),n.getVertexPosition(l,va),n.getVertexPosition(c,ya);let h=uf(n,t,e,i,xa,va,ya,wh);if(h){let u=new F;vn.getBarycoord(wh,xa,va,ya,u),s&&(h.uv=vn.getInterpolatedAttribute(s,o,l,c,u,new Wt)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,l,c,u,new Wt)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};vn.getNormal(xa,va,ya,d.normal),h.face=d,h.barycoord=u}return h}var Xs=class n extends ki{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gi(c,3)),this.setAttribute("normal",new gi(h,3)),this.setAttribute("uv",new gi(u,2));function m(x,g,f,w,_,b,E,A,I,L,S){let v=b/I,R=E/L,O=b/2,B=E/2,z=A/2,q=I+1,G=L+1,K=0,k=0,tt=new F;for(let st=0;st<G;st++){let ht=st*R-B;for(let Ut=0;Ut<q;Ut++){let Kt=Ut*v-O;tt[x]=Kt*w,tt[g]=ht*_,tt[f]=z,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Ut/I),u.push(1-st/L),K+=1}}for(let st=0;st<L;st++)for(let ht=0;ht<I;ht++){let Ut=d+ht+q*st,Kt=d+ht+q*(st+1),$t=d+(ht+1)+q*(st+1),Qt=d+(ht+1)+q*st;l.push(Ut,Kt,Qt),l.push(Kt,$t,Qt),k+=6}o.addGroup(p,k,S),p+=k,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function df(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var _u={clone:cs,merge:Ke},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Cr=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new F,Th=new Wt,Eh=new Wt,Ze=class extends Cr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Eh),e.subVectors(Eh,Th)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Ls=1,za=class extends vi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Rr=class extends Je{constructor(t=[],e=os,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Mn});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===tn&&(e.minFilter=xi),new za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ki=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},mf={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ir=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new F,Pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ai(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ys=class extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ds,xr=new F,Us=new F,Ns=new F,Fs=new Wt,vr=new Wt,bu=new be,Sa=new F,yr=new F,wa=new F,Ah=new Wt,Yl=new Wt,Ch=new Wt,Lr=class extends vi{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new ki;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ha(e,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new Pr(i,3,0,!1)),Ds.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=Ds,this.material=t,this.center=new Wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),bu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ns.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ta(Sa.set(-.5,-.5,0),Ns,a,Us,s,r),Ta(yr.set(.5,-.5,0),Ns,a,Us,s,r),Ta(wa.set(.5,.5,0),Ns,a,Us,s,r),Ah.set(0,0),Yl.set(1,0),Ch.set(1,1);let o=t.ray.intersectTriangle(Sa,yr,wa,!1,xr);if(o===null&&(Ta(yr.set(-.5,.5,0),Ns,a,Us,s,r),Yl.set(0,1),o=t.ray.intersectTriangle(Sa,wa,yr,!1,xr),o===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:vn.getInterpolation(xr,Sa,yr,wa,Ah,Yl,Ch,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ta(n,t,e,i,s,r){Fs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(vr.x=r*Fs.x-s*Fs.y,vr.y=s*Fs.x+r*Fs.y):vr.copy(Fs),n.copy(t),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(bu)}var Dr=class extends Je{constructor(t=null,e=1,i=1,s,r,a,o,l,c=oi,h=oi,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zl=new F,gf=new F,xf=new Vt,Zi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Zl.subVectors(i,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xf.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Ws,vf=new Wt(.5,.5),Ea=new F,Ur=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],w=r[12],_=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,f-m,E-w).normalize(),s[1].setComponents(c+a,p+h,f+m,E+w).normalize(),s[2].setComponents(c+o,p+u,f+x,E+_).normalize(),s[3].setComponents(c-o,p-u,f-x,E-_).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,p-d,f-g,E-b).normalize();else if(s[4].setComponents(c-l,p-d,f-g,E-b).normalize(),e===Fi)s[5].setComponents(c+l,p+d,f+g,E+b).normalize();else if(e===Mr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=vf.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends Je{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends Je{constructor(t,e,i=Xn,s,r,a,o=oi,l=oi,c,h=zs,u=1){if(h!==zs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Or=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ji=class n extends ki{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let w=f*d-a;for(let _=0;_<c;_++){let b=_*u-r;m.push(b,-w,0),x.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let _=w+c*f,b=w+c*(f+1),E=w+1+c*(f+1),A=w+1+c*f;p.push(_,b,A),p.push(b,E,A)}this.setIndex(p),this.setAttribute("position",new gi(m,3)),this.setAttribute("normal",new gi(x,3)),this.setAttribute("uv",new gi(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ga=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Aa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends as{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-i;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*i-e;break;case $l:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,w=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,b=p*g-p*x;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+w*a[c+E]+_*a[l+E]+b*a[u+E];return r}},qa=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ya=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Da;var Gn=class extends yi{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=_r;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends yi{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=_r;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};$a.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ja=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mu=new ja,Zs=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,Qa=class extends Zs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ra.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Os.get(a);u===void 0&&(u=[],Os.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Vs("img");function l(){h(),e&&e(this);let u=Os.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ra.remove(`image:${t}`);let d=Os.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Br=class extends Zs{constructor(t){super(t)}load(t,e,i,s){let r=new Je,a=new Qa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var to=class extends Cr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var eo=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xc="\\[\\]\\.:\\/",_f=new RegExp("["+xc+"]","g"),vc="[^"+xc+"]",bf="[^"+xc.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",vc),Sf=/(WCOD+)?/.source.replace("WCOD",bf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Ef=new RegExp("^"+Mf+Sf+wf+Tf+"$"),Af=["material","materials","bones","map"],Ql=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_f,"")}static parseTrackName(t){let e=Ef.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Af.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Ql;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);function yc(n,t,e,i){let s=Cf(i);switch(e){case hc:return n*t;case Hr:return n*t/s.components*s.byteLength;case go:return n*t/s.components*s.byteLength;case dc:return n*t*2/s.components*s.byteLength;case xo:return n*t*2/s.components*s.byteLength;case uc:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case vo:return n*t*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _o:case Mo:return Math.max(n,16)*Math.max(t,8)/4;case yo:case bo:return Math.max(n,8)*Math.max(t,8)/2;case So:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zo:case Vo:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Go:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xo:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(n){switch(n){case en:case ac:return{byteLength:1,components:1};case Ks:case oc:case $s:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Xn:case fo:case nn:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function If(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,n0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:kf,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:Vf,beginnormal_vertex:Hf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:$f,color_pars_vertex:jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:ip,displacementmap_pars_vertex:np,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:kp,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:$p,normal_vertex:jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:im,iridescence_pars_fragment:nm,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:ym,specularmap_fragment:_m,specularmap_pars_fragment:bm,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Im,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:km,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:Jm,meshnormal_vert:Km,meshnormal_frag:$m,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:i0,meshtoon_frag:n0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},lt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},sn={basic:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ke([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ke([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ke([lt.points,lt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ke([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ke([lt.common,lt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ke([lt.sprite,lt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ke([lt.common,lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ke([lt.lights,lt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};sn.physical={uniforms:Ke([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Yo={r:0,b:0,g:0},hs=new Ci,h0=new be;function u0(n,t,e,i,s,r,a){let o=new Yt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function x(_){let b=!1,E=m(_);E===null?f(o,l):E&&E.isColor&&(f(E,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let E=m(b);E&&(E.isCubeTexture||E.mapping===zr)?(h===void 0&&(h=new De(new Xs(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:cs(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(b.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(hs)),h.material.toneMapped=ee.getTransfer(E.colorSpace)!==he,(u!==E||d!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new De(new ji(2,2),new ke({name:"BackgroundMaterial",uniforms:cs(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ee.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,b){_.getRGB(Yo,gc(n)),i.buffers.color.setClear(Yo.r,Yo.g,Yo.b,b,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:x,addToRenderList:g,dispose:w}}function d0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,R,O,B,z){let q=!1,G=u(B,O,R);r!==G&&(r=G,c(r.object)),q=p(v,B,O,z),q&&m(v,B,O,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(v,R,O,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,R,O){let B=O.wireframe===!0,z=i[v.id];z===void 0&&(z={},i[v.id]=z);let q=z[R.id];q===void 0&&(q={},z[R.id]=q);let G=q[B];return G===void 0&&(G=d(l()),q[B]=G),G}function d(v){let R=[],O=[],B=[];for(let z=0;z<e;z++)R[z]=0,O[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,R,O,B){let z=r.attributes,q=R.attributes,G=0,K=O.getAttributes();for(let k in K)if(K[k].location>=0){let st=z[k],ht=q[k];if(ht===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(v,R,O,B){let z={},q=R.attributes,G=0,K=O.getAttributes();for(let k in K)if(K[k].location>=0){let st=q[k];st===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(st=v.instanceColor));let ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),z[k]=ht,G++}r.attributes=z,r.attributesNum=G,r.index=B}function x(){let v=r.newAttributes;for(let R=0,O=v.length;R<O;R++)v[R]=0}function g(v){f(v,0)}function f(v,R){let O=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;O[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),z[v]!==R&&(n.vertexAttribDivisor(v,R),z[v]=R)}function w(){let v=r.newAttributes,R=r.enabledAttributes;for(let O=0,B=R.length;O<B;O++)R[O]!==v[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function _(v,R,O,B,z,q,G){G===!0?n.vertexAttribIPointer(v,R,O,z,q):n.vertexAttribPointer(v,R,O,B,z,q)}function b(v,R,O,B){x();let z=B.attributes,q=O.getAttributes(),G=R.defaultAttributeValues;for(let K in q){let k=q[K];if(k.location>=0){let tt=z[K];if(tt===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),tt!==void 0){let st=tt.normalized,ht=tt.itemSize,Ut=t.get(tt);if(Ut===void 0)continue;let Kt=Ut.buffer,$t=Ut.type,Qt=Ut.bytesPerElement,Y=$t===n.INT||$t===n.UNSIGNED_INT||tt.gpuType===fo;if(tt.isInterleavedBufferAttribute){let $=tt.data,dt=$.stride,Dt=tt.offset;if($.isInstancedInterleavedBuffer){for(let mt=0;mt<k.locationSize;mt++)f(k.location+mt,$.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let mt=0;mt<k.locationSize;mt++)_(k.location+mt,ht/k.locationSize,$t,st,dt*Qt,(Dt+ht/k.locationSize*mt)*Qt,Y)}else{if(tt.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)f(k.location+$,tt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let $=0;$<k.locationSize;$++)g(k.location+$);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let $=0;$<k.locationSize;$++)_(k.location+$,ht/k.locationSize,$t,st,ht*Qt,ht/k.locationSize*$*Qt,Y)}}else if(G!==void 0){let st=G[K];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(k.location,st);break;case 3:n.vertexAttrib3fv(k.location,st);break;case 4:n.vertexAttrib4fv(k.location,st);break;default:n.vertexAttrib1fv(k.location,st)}}}}w()}function E(){L();for(let v in i){let R=i[v];for(let O in R){let B=R[O];for(let z in B)h(B[z].object),delete B[z];delete R[O]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let O in R){let B=R[O];for(let z in B)h(B[z].object),delete B[z];delete R[O]}delete i[v.id]}function I(v){for(let R in i){let O=i[R];if(O[v.id]===void 0)continue;let B=O[v.id];for(let z in B)h(B[z].object),delete B[z];delete O[v.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function f0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Ri&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let L=I===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==en&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==nn&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:E,maxSamples:A}}function m0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:i,_=w*4,b=f.clippingState||null;l.value=b,b=h(m,d,_,p);for(let E=0;E!==_;++E)b[E]=e[E];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=p+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,b=p;_!==x;++_,b+=4)a.copy(u[_]).applyMatrix4(w,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function g0(n){let t=new WeakMap;function e(a,o){return o===co?a.mapping=os:o===ho&&(a.mapping=ls),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===co||o===ho)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Va(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var er=4,Su=[.125,.215,.35,.446,.526,.582],fs=20,_c=new to,wu=new Yt,bc=null,Mc=0,Sc=0,wc=!1,ds=(1+Math.sqrt(5))/2,tr=1/ds,Tu=[new F(-ds,tr,0),new F(ds,tr,0),new F(-tr,0,ds),new F(tr,0,ds),new F(0,ds,-tr),new F(0,ds,tr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],x0=new F,Ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=x0}=r;bc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,Mc,Sc),this._renderer.xr.enabled=wc,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:$s,format:Ri,colorSpace:rs,depthBuffer:!1},s=Eu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=y0(r,t,e)}return s}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,i,s,r){let l=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(wu),u.toneMapping=Sn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Tr({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),g=new De(new Xs,x),f=!1,w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,f=!0):(x.color.copy(wu),f=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):b===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;Zo(s,b*E,_>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===os||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Zo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,_c)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new De(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);let f=[],w=0;for(let I=0;I<fs;++I){let L=I/x,S=Math.exp(-L*L/2);f.push(S),I===0?w+=S:I<g&&(w+=2*S)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let b=this._sizeLods[s],E=3*b*(s>_-er?s-_+er:0),A=4*(this._cubeSize-b);Zo(e,E,A,3*b,2*b),l.setRenderTarget(e),l.render(u,_c)}};function v0(n){let t=[],e=[],i=[],s=n,r=n-er+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-er?l=Su[a-n+er-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,x=3,g=2,f=1,w=new Float32Array(x*m*p),_=new Float32Array(g*m*p),b=new Float32Array(f*m*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,L=A>2?0:-1,S=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];w.set(S,x*m*A),_.set(d,g*m*A);let v=[A,A,A,A,A,A];b.set(v,f*m*A)}let E=new ki;E.setAttribute("position",new ai(w,x)),E.setAttribute("uv",new ai(_,g)),E.setAttribute("faceIndex",new ai(b,f)),t.push(E),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Eu(n,t,e){let i=new $i(n,t,e);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function y0(n,t,e){let i=new Float32Array(fs),s=new F(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Au(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Cu(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function _0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===co||l===ho,h=l===os||l===ls;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ko(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ko(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function b0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M0(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,m=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let _=0,b=w.length;_<b;_+=3){let E=w[_+0],A=w[_+1],I=w[_+2];d.push(E,A,A,I,I,E)}}else if(m!==void 0){let w=m.array;x=m.version;for(let _=0,b=w.length/3-1;_<b;_+=3){let E=_+0,A=_+1,I=_+2;d.push(E,A,A,I,I,E)}}else return;let g=new(mc(d)?Ar:Er)(d,1);g.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function S0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*a,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function u(d,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,m);let f=0;for(let w=0;w<m;w++)f+=p[w]*x[w];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T0(n,t,e){let i=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let b=o.attributes.position.count*_,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*E*4*u),I=new Sr(A,b,E,u);I.type=nn,I.needsUpdate=!0;let L=_*4;for(let v=0;v<u;v++){let R=g[v],O=f[v],B=w[v],z=b*E*4*v;for(let q=0;q<R.count;q++){let G=q*L;p===!0&&(s.fromBufferAttribute(R,q),A[z+G+0]=s.x,A[z+G+1]=s.y,A[z+G+2]=s.z,A[z+G+3]=0),m===!0&&(s.fromBufferAttribute(O,q),A[z+G+4]=s.x,A[z+G+5]=s.y,A[z+G+6]=s.z,A[z+G+7]=0),x===!0&&(s.fromBufferAttribute(B,q),A[z+G+8]=s.x,A[z+G+9]=s.y,A[z+G+10]=s.z,A[z+G+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Wt(b,E)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function E0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Yu=new Je,Ru=new Fr(1,1),Zu=new Sr,Ju=new ka,Ku=new Rr,Iu=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Uu=new Float32Array(4);function nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jo(n,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function A0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function P0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),Ne(e,i)}}function L0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Du.set(i),n.uniformMatrix3fv(this.addr,!1,Du),Ne(e,i)}}function D0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Lu.set(i),n.uniformMatrix4fv(this.addr,!1,Lu),Ne(e,i)}}function U0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function H0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ru.compareFunction=fc,r=Ru):r=Yu,e.setTexture2D(t||r,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ju,s)}function W0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ku,s)}function X0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zu,s)}function q0(n){switch(n){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return I0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return k0;case 36294:return B0;case 36295:return z0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(n,t){n.uniform1fv(this.addr,t)}function Z0(n,t){let e=nr(t,this.size,2);n.uniform2fv(this.addr,e)}function J0(n,t){let e=nr(t,this.size,3);n.uniform3fv(this.addr,e)}function K0(n,t){let e=nr(t,this.size,4);n.uniform4fv(this.addr,e)}function $0(n,t){let e=nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function j0(n,t){let e=nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Q0(n,t){let e=nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tg(n,t){n.uniform1iv(this.addr,t)}function eg(n,t){n.uniform2iv(this.addr,t)}function ig(n,t){n.uniform3iv(this.addr,t)}function ng(n,t){n.uniform4iv(this.addr,t)}function sg(n,t){n.uniform1uiv(this.addr,t)}function rg(n,t){n.uniform2uiv(this.addr,t)}function ag(n,t){n.uniform3uiv(this.addr,t)}function og(n,t){n.uniform4uiv(this.addr,t)}function lg(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yu,r[a])}function cg(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ju,r[a])}function hg(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ku,r[a])}function ug(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function dg(n){switch(n){case 5126:return Y0;case 35664:return Z0;case 35665:return J0;case 35666:return K0;case 35674:return $0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ig;case 35669:case 35673:return ng;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}var Ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}},Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Nu(n,t){n.seq.push(t),n.map[t.id]=t}function fg(n,t,e){let i=n.name,s=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(e,c===void 0?new Ec(o,n,t):new Ac(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Cc(o),Nu(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);fg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var pg=37297,mg=0;function gg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ou=new Vt;function xg(n){ee._getMatrix(Ou,ee.workingColorSpace,n);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case br:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ku(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gg(n.getShaderSource(t),o)}else return r}function vg(n,t){let e=xg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yg(n,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="Cineon";break;case eu:e="ACESFilmic";break;case nu:e="AgX";break;case su:e="Neutral";break;case iu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new F;function _g(){ee.getLuminanceCoefficients(Jo);let n=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Mg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Yr(n){return n!==""}function Bu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(n){return n.replace(wg,Eg)}var Tg=new Map;function Eg(n,t){let e=Xt[t];if(e===void 0){let i=Tg.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(Ag,Cg)}function Cg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Rg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case os:case ls:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Lg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function Dg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ug(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rg(e),c=Ig(e),h=Pg(e),u=Lg(e),d=Dg(e),p=bg(e),m=Mg(r),x=s.createProgram(),g,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),f.length>0&&(f+=`
`)):(g=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),f=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Rc(a),a=Bu(a,e),a=zu(a,e),o=Rc(o),o=Bu(o,e),o=zu(o,e),a=Vu(a),o=Vu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=w+g+a,b=w+f+o,E=Fu(s,s.VERTEX_SHADER,_),A=Fu(s,s.FRAGMENT_SHADER,b);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(A)||"",q=O.trim(),G=B.trim(),K=z.trim(),k=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let st=ku(s,E,"vertex"),ht=ku(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+st+`
`+ht)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||K==="")&&(tt=!1);tt&&(R.diagnostics={runnable:k,programLog:q,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:f}})}s.deleteShader(E),s.deleteShader(A),L=new ir(s,x),S=Sg(s,x)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,pg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Ng=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pc(t),e.set(t,i)),i}},Pc=class{constructor(t){this.id=Ng++,this.code=t,this.usedTimes=0}};function Fg(n,t,e,i,s,r,a){let o=new wr,l=new Ic,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,v,R,O,B){let z=O.fog,q=B.geometry,G=S.isMeshStandardMaterial?O.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),k=K&&K.mapping===zr?K.image.height:null,tt=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=st!==void 0?st.length:0,Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let Kt,$t,Qt,Y;if(tt){let le=sn[tt];Kt=le.vertexShader,$t=le.fragmentShader}else Kt=S.vertexShader,$t=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let $=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,mt=B.isBatchedMesh===!0,Bt=!!S.map,_e=!!S.matcap,C=!!K,me=!!S.aoMap,vt=!!S.lightMap,Pt=!!S.bumpMap,yt=!!S.normalMap,ge=!!S.displacementMap,_t=!!S.emissiveMap,zt=!!S.metalnessMap,te=!!S.roughnessMap,re=S.anisotropy>0,T=S.clearcoat>0,y=S.dispersion>0,N=S.iridescence>0,W=S.sheen>0,Z=S.transmission>0,X=re&&!!S.anisotropyMap,xt=T&&!!S.clearcoatMap,nt=T&&!!S.clearcoatNormalMap,wt=T&&!!S.clearcoatRoughnessMap,bt=N&&!!S.iridescenceMap,j=N&&!!S.iridescenceThicknessMap,ot=W&&!!S.sheenColorMap,Ct=W&&!!S.sheenRoughnessMap,Tt=!!S.specularMap,ct=!!S.specularColorMap,Gt=!!S.specularIntensityMap,P=Z&&!!S.transmissionMap,it=Z&&!!S.thicknessMap,rt=!!S.gradientMap,gt=!!S.alphaMap,Q=S.alphaTest>0,J=!!S.alphaHash,St=!!S.extensions,kt=Sn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(kt=n.toneMapping);let xe={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:$t,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:mt,batchingColor:mt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Bt,matcap:_e,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:k,aoMap:me,lightMap:vt,bumpMap:Pt,normalMap:yt,displacementMap:d&&ge,emissiveMap:_t,normalMapObjectSpace:yt&&S.normalMapType===cu,normalMapTangentSpace:yt&&S.normalMapType===lu,metalnessMap:zt,roughnessMap:te,anisotropy:re,anisotropyMap:X,clearcoat:T,clearcoatMap:xt,clearcoatNormalMap:nt,clearcoatRoughnessMap:wt,dispersion:y,iridescence:N,iridescenceMap:bt,iridescenceThicknessMap:j,sheen:W,sheenColorMap:ot,sheenRoughnessMap:Ct,specularMap:Tt,specularColorMap:ct,specularIntensityMap:Gt,transmission:Z,transmissionMap:P,thicknessMap:it,gradientMap:rt,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:Q,alphaHash:J,combine:S.combine,mapUv:Bt&&x(S.map.channel),aoMapUv:me&&x(S.aoMap.channel),lightMapUv:vt&&x(S.lightMap.channel),bumpMapUv:Pt&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:ge&&x(S.displacementMap.channel),emissiveMapUv:_t&&x(S.emissiveMap.channel),metalnessMapUv:zt&&x(S.metalnessMap.channel),roughnessMapUv:te&&x(S.roughnessMap.channel),anisotropyMapUv:X&&x(S.anisotropyMap.channel),clearcoatMapUv:xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(S.sheenRoughnessMap.channel),specularMapUv:Tt&&x(S.specularMap.channel),specularColorMapUv:ct&&x(S.specularColorMap.channel),specularIntensityMapUv:Gt&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:gt&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(yt||re),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Bt||gt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ut,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Bt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===li,flipSided:S.side===ii,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:St&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&S.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(v,S),_(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function _(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let v=m[S.type],R;if(v){let O=sn[v];R=_u.clone(O.uniforms)}else R=S.uniforms;return R}function E(S,v){let R;for(let O=0,B=h.length;O<B;O++){let z=h[O];if(z.cacheKey===v){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Ug(n,v,S,r),h.push(R)),R}function A(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function Og(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function kg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,m,x,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function o(u,d,p,m,x,g){let f=a(u,d,p,m,x,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,x,g){let f=a(u,d,p,m,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||kg),i.length>1&&i.sort(d||Gu),s.length>1&&s.sort(d||Gu)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Bg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wu,n.set(i,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function zg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Yt};break;case"SpotLight":e={position:new F,direction:new F,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Vg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hg=0;function Gg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wg(n){let t=new zg,e=Vg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new be,a=new be;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,w=0,_=0,b=0,E=0,A=0,I=0;c.sort(Gg);for(let S=0,v=c.length;S<v;S++){let R=c[S],O=R.color,B=R.intensity,z=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],B);I++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,k=e.get(R);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=R.shadow.matrix,w++}i.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(O).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[x]=G;let K=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,K.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=q,b++}x++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(O).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=G,g++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let K=R.shadow,k=e.get(R);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=R.shadow.matrix,_++}i.point[m]=G,m++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[f]=G,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==_||L.numSpotShadows!==b||L.numSpotMaps!==E||L.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,L.directionalLength=p,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=_,L.numSpotShadows=b,L.numSpotMaps=E,L.numLightProbes=I,i.version=Hg++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let _=c[f];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Xu(n){let t=new Wg(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Xg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xu(n),t.set(s,[o])):r>=a.length?(o=new Xu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Zg(n,t,e){let i=new Ur,s=new Wt,r=new Wt,a=new Ee,o=new Ga({depthPacking:ou}),l=new Wa,c={},h=e.maxTextureSize,u={[_n]:ii,[ii]:_n,[li]:li},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ki;m.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let f=this.type;this.render=function(A,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Mn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=f!==Qi&&this.type===Qi,z=f===Qi&&this.type!==Qi;for(let q=0,G=A.length;q<G;q++){let K=A[q],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||B===!0||z===!0){let ht=this.type!==Qi?{minFilter:oi,magFilter:oi}:{};k.map!==null&&k.map.dispose(),k.map=new $i(s.x,s.y,ht),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let st=k.getViewportCount();for(let ht=0;ht<st;ht++){let Ut=k.getViewport(ht);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),O.viewport(a),k.updateMatrices(K,ht),i=k.getFrustum(),b(I,L,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Qi&&w(k,L),k.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,v,R)};function w(A,I){let L=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $i(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,L,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,L,p,x,null)}function _(A,I,L,S){let v=null,R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=L.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=v.uuid,B=I.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let q=z[B];q===void 0&&(q=v.clone(),z[B]=q,I.addEventListener("dispose",E)),v=q}if(v.visible=I.visible,v.wireframe=I.wireframe,S===Qi?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=n.properties.get(v);O.light=L}return v}function b(A,I,L,S,v){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Qi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let B=t.update(A),z=A.material;if(Array.isArray(z)){let q=B.groups;for(let G=0,K=q.length;G<K;G++){let k=q[G],tt=z[k.materialIndex];if(tt&&tt.visible){let st=_(A,tt,S,v);A.onBeforeShadow(n,A,I,L,B,st,k),n.renderBufferDirect(L,null,B,st,A,k),A.onAfterShadow(n,A,I,L,B,st,k)}}}else if(z.visible){let q=_(A,z,S,v);A.onBeforeShadow(n,A,I,L,B,q,null),n.renderBufferDirect(L,null,B,q,A,null),A.onAfterShadow(n,A,I,L,B,q,null)}}let O=A.children;for(let B=0,z=O.length;B<z;B++)b(O[B],I,L,S,v)}function E(A){A.target.removeEventListener("dispose",E);for(let L in c){let S=c[L],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Jg={[io]:no,[so]:oo,[ro]:lo,[ss]:ao,[no]:io,[oo]:so,[lo]:ro,[ao]:ss};function Kg(n,t){function e(){let P=!1,it=new Ee,rt=null,gt=new Ee(0,0,0,0);return{setMask:function(Q){rt!==Q&&!P&&(n.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){P=Q},setClear:function(Q,J,St,kt,xe){xe===!0&&(Q*=kt,J*=kt,St*=kt),it.set(Q,J,St,kt),gt.equals(it)===!1&&(n.clearColor(Q,J,St,kt),gt.copy(it))},reset:function(){P=!1,rt=null,gt.set(-1,0,0,0)}}}function i(){let P=!1,it=!1,rt=null,gt=null,Q=null;return{setReversed:function(J){if(it!==J){let St=t.get("EXT_clip_control");J?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),it=J;let kt=Q;Q=null,this.setClear(kt)}},getReversed:function(){return it},setTest:function(J){J?$(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(J){rt!==J&&!P&&(n.depthMask(J),rt=J)},setFunc:function(J){if(it&&(J=Jg[J]),gt!==J){switch(J){case io:n.depthFunc(n.NEVER);break;case no:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=J}},setLocked:function(J){P=J},setClear:function(J){Q!==J&&(it&&(J=1-J),n.clearDepth(J),Q=J)},reset:function(){P=!1,rt=null,gt=null,Q=null,it=!1}}}function s(){let P=!1,it=null,rt=null,gt=null,Q=null,J=null,St=null,kt=null,xe=null;return{setTest:function(le){P||(le?$(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(le){it!==le&&!P&&(n.stencilMask(le),it=le)},setFunc:function(le,dn,Yi){(rt!==le||gt!==dn||Q!==Yi)&&(n.stencilFunc(le,dn,Yi),rt=le,gt=dn,Q=Yi)},setOp:function(le,dn,Yi){(J!==le||St!==dn||kt!==Yi)&&(n.stencilOp(le,dn,Yi),J=le,St=dn,kt=Yi)},setLocked:function(le){P=le},setClear:function(le){xe!==le&&(n.clearStencil(le),xe=le)},reset:function(){P=!1,it=null,rt=null,gt=null,Q=null,J=null,St=null,kt=null,xe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,w=null,_=null,b=null,E=null,A=null,I=new Yt(0,0,0),L=0,S=!1,v=null,R=null,O=null,B=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=K>=2);let tt=null,st={},ht=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Kt=new Ee().fromArray(ht),$t=new Ee().fromArray(Ut);function Qt(P,it,rt,gt){let Q=new Uint8Array(4),J=n.createTexture();n.bindTexture(P,J),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<rt;St++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(it+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return J}let Y={};Y[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(ss),Pt(!1),yt(tc),$(n.CULL_FACE),me(Mn);function $(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function dt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Dt(P,it){return u[P]!==it?(n.bindFramebuffer(P,it),u[P]=it,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function mt(P,it){let rt=p,gt=!1;if(P){rt=d.get(it),rt===void 0&&(rt=[],d.set(it,rt));let Q=P.textures;if(rt.length!==Q.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,St=Q.length;J<St;J++)rt[J]=n.COLOR_ATTACHMENT0+J;rt.length=Q.length,gt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,gt=!0);gt&&n.drawBuffers(rt)}function Bt(P){return m!==P?(n.useProgram(P),m=P,!0):!1}let _e={[zn]:n.FUNC_ADD,[Dh]:n.FUNC_SUBTRACT,[Uh]:n.FUNC_REVERSE_SUBTRACT};_e[Nh]=n.MIN,_e[Fh]=n.MAX;let C={[Oh]:n.ZERO,[kh]:n.ONE,[Bh]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[Xh]:n.SRC_ALPHA_SATURATE,[Gh]:n.DST_COLOR,[Vh]:n.DST_ALPHA,[zh]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[Wh]:n.ONE_MINUS_DST_COLOR,[Hh]:n.ONE_MINUS_DST_ALPHA,[qh]:n.CONSTANT_COLOR,[Yh]:n.ONE_MINUS_CONSTANT_COLOR,[Zh]:n.CONSTANT_ALPHA,[Jh]:n.ONE_MINUS_CONSTANT_ALPHA};function me(P,it,rt,gt,Q,J,St,kt,xe,le){if(P===Mn){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),P!==Lh){if(P!==g||le!==S){if((f!==zn||b!==zn)&&(n.blendEquation(n.FUNC_ADD),f=zn,b=zn),le)switch(P){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,_=null,E=null,A=null,I.set(0,0,0),L=0,g=P,S=le}return}Q=Q||it,J=J||rt,St=St||gt,(it!==f||Q!==b)&&(n.blendEquationSeparate(_e[it],_e[Q]),f=it,b=Q),(rt!==w||gt!==_||J!==E||St!==A)&&(n.blendFuncSeparate(C[rt],C[gt],C[J],C[St]),w=rt,_=gt,E=J,A=St),(kt.equals(I)===!1||xe!==L)&&(n.blendColor(kt.r,kt.g,kt.b,xe),I.copy(kt),L=xe),g=P,S=!1}function vt(P,it){P.side===li?dt(n.CULL_FACE):$(n.CULL_FACE);let rt=P.side===ii;it&&(rt=!rt),Pt(rt),P.blending===ns&&P.transparent===!1?me(Mn):me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;o.setTest(gt),gt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(P){v!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),v=P)}function yt(P){P!==Rh?($(n.CULL_FACE),P!==R&&(P===tc?n.cullFace(n.BACK):P===Ih?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),R=P}function ge(P){P!==O&&(G&&n.lineWidth(P),O=P)}function _t(P,it,rt){P?($(n.POLYGON_OFFSET_FILL),(B!==it||z!==rt)&&(n.polygonOffset(it,rt),B=it,z=rt)):dt(n.POLYGON_OFFSET_FILL)}function zt(P){P?$(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function te(P){P===void 0&&(P=n.TEXTURE0+q-1),tt!==P&&(n.activeTexture(P),tt=P)}function re(P,it,rt){rt===void 0&&(tt===null?rt=n.TEXTURE0+q-1:rt=tt);let gt=st[rt];gt===void 0&&(gt={type:void 0,texture:void 0},st[rt]=gt),(gt.type!==P||gt.texture!==it)&&(tt!==rt&&(n.activeTexture(rt),tt=rt),n.bindTexture(P,it||Y[P]),gt.type=P,gt.texture=it)}function T(){let P=st[tt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{n.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{n.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{n.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function wt(){try{n.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{n.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{n.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(P){Kt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Kt.copy(P))}function Ct(P){$t.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),$t.copy(P))}function Tt(P,it){let rt=c.get(it);rt===void 0&&(rt=new WeakMap,c.set(it,rt));let gt=rt.get(P);gt===void 0&&(gt=n.getUniformBlockIndex(it,P.name),rt.set(P,gt))}function ct(P,it){let gt=c.get(it).get(P);l.get(it)!==gt&&(n.uniformBlockBinding(it,gt,P.__bindingPointIndex),l.set(it,gt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,st={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,w=null,_=null,b=null,E=null,A=null,I=new Yt(0,0,0),L=0,S=!1,v=null,R=null,O=null,B=null,z=null,Kt.set(0,0,n.canvas.width,n.canvas.height),$t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:dt,bindFramebuffer:Dt,drawBuffers:mt,useProgram:Bt,setBlending:me,setMaterial:vt,setFlipSided:Pt,setCullFace:yt,setLineWidth:ge,setPolygonOffset:_t,setScissorTest:zt,activeTexture:te,bindTexture:re,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:bt,texImage3D:j,updateUBOMapping:Tt,uniformBlockBinding:ct,texStorage2D:nt,texStorage3D:wt,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:xt,scissor:ot,viewport:Ct,reset:Gt}}function $g(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return p?new OffscreenCanvas(T,y):Vs("canvas")}function x(T,y,N){let W=1,Z=re(T);if((Z.width>N||Z.height>N)&&(W=N/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(W*Z.width),xt=Math.floor(W*Z.height);u===void 0&&(u=m(X,xt));let nt=y?m(X,xt):u;return nt.width=X,nt.height=xt,nt.getContext("2d").drawImage(T,0,0,X,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+xt+")."),nt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function g(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,y,N,W,Z=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=y;if(y===n.RED&&(N===n.FLOAT&&(X=n.R32F),N===n.HALF_FLOAT&&(X=n.R16F),N===n.UNSIGNED_BYTE&&(X=n.R8)),y===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.R8UI),N===n.UNSIGNED_SHORT&&(X=n.R16UI),N===n.UNSIGNED_INT&&(X=n.R32UI),N===n.BYTE&&(X=n.R8I),N===n.SHORT&&(X=n.R16I),N===n.INT&&(X=n.R32I)),y===n.RG&&(N===n.FLOAT&&(X=n.RG32F),N===n.HALF_FLOAT&&(X=n.RG16F),N===n.UNSIGNED_BYTE&&(X=n.RG8)),y===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RG8UI),N===n.UNSIGNED_SHORT&&(X=n.RG16UI),N===n.UNSIGNED_INT&&(X=n.RG32UI),N===n.BYTE&&(X=n.RG8I),N===n.SHORT&&(X=n.RG16I),N===n.INT&&(X=n.RG32I)),y===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RGB8UI),N===n.UNSIGNED_SHORT&&(X=n.RGB16UI),N===n.UNSIGNED_INT&&(X=n.RGB32UI),N===n.BYTE&&(X=n.RGB8I),N===n.SHORT&&(X=n.RGB16I),N===n.INT&&(X=n.RGB32I)),y===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),N===n.UNSIGNED_INT&&(X=n.RGBA32UI),N===n.BYTE&&(X=n.RGBA8I),N===n.SHORT&&(X=n.RGBA16I),N===n.INT&&(X=n.RGBA32I)),y===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),y===n.RGBA){let xt=Z?br:ee.getTransfer(W);N===n.FLOAT&&(X=n.RGBA32F),N===n.HALF_FLOAT&&(X=n.RGBA16F),N===n.UNSIGNED_BYTE&&(X=xt===he?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function b(T,y){let N;return T?y===null||y===Xn||y===js?N=n.DEPTH24_STENCIL8:y===nn?N=n.DEPTH32F_STENCIL8:y===Ks&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xn||y===js?N=n.DEPTH_COMPONENT24:y===nn?N=n.DEPTH_COMPONENT32F:y===Ks&&(N=n.DEPTH_COMPONENT16),N}function E(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==oi&&T.minFilter!==xi?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){let y=T.target;y.removeEventListener("dispose",A),L(y),y.isVideoTexture&&h.delete(y)}function I(T){let y=T.target;y.removeEventListener("dispose",I),v(y)}function L(T){let y=i.get(T);if(y.__webglInit===void 0)return;let N=T.source,W=d.get(N);if(W){let Z=W[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(W).length===0&&d.delete(N)}i.remove(T)}function S(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let N=T.source,W=d.get(N);delete W[y.__cacheKey],a.memory.textures--}function v(T){let y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Z=0;Z<y.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)n.deleteFramebuffer(y.__webglFramebuffer[W]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=T.textures;for(let W=0,Z=N.length;W<Z;W++){let X=i.get(N[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(N[W])}i.remove(T)}let R=0;function O(){R=0}function B(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function z(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function q(T,y){let N=i.get(T);if(T.isVideoTexture&&zt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,T,y);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+y)}function G(T,y){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Y(N,T,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+y)}function K(T,y){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Y(N,T,y);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+y)}function k(T,y){let N=i.get(T);if(T.version>0&&N.__version!==T.version){$(N,T,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+y)}let tt={[Bs]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[La]:n.MIRRORED_REPEAT},st={[oi]:n.NEAREST,[ru]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[uo]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},ht={[hu]:n.NEVER,[gu]:n.ALWAYS,[uu]:n.LESS,[fc]:n.LEQUAL,[du]:n.EQUAL,[mu]:n.GEQUAL,[fu]:n.GREATER,[pu]:n.NOTEQUAL};function Ut(T,y){if(y.type===nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===xi||y.magFilter===uo||y.magFilter===Vr||y.magFilter===tn||y.minFilter===xi||y.minFilter===uo||y.minFilter===Vr||y.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,tt[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,tt[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,tt[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,st[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===oi||y.minFilter!==Vr&&y.minFilter!==tn||y.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(T,y){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",A));let W=y.source,Z=d.get(W);Z===void 0&&(Z={},d.set(W,Z));let X=z(y);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[X].usedTimes++;let xt=Z[T.__cacheKey];xt!==void 0&&(Z[T.__cacheKey].usedTimes--,xt.usedTimes===0&&S(y)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return N}function $t(T,y,N){return Math.floor(Math.floor(T/N)/y)}function Qt(T,y,N,W){let X=T.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,N,W,y.data);else{X.sort((j,ot)=>j.start-ot.start);let xt=0;for(let j=1;j<X.length;j++){let ot=X[xt],Ct=X[j],Tt=ot.start+ot.count,ct=$t(Ct.start,y.width,4),Gt=$t(ot.start,y.width,4);Ct.start<=Tt+1&&ct===Gt&&$t(Ct.start+Ct.count-1,y.width,4)===ct?ot.count=Math.max(ot.count,Ct.start+Ct.count-ot.start):(++xt,X[xt]=Ct)}X.length=xt+1;let nt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let j=0,ot=X.length;j<ot;j++){let Ct=X[j],Tt=Math.floor(Ct.start/4),ct=Math.ceil(Ct.count/4),Gt=Tt%y.width,P=Math.floor(Tt/y.width),it=ct,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,P),e.texSubImage2D(n.TEXTURE_2D,0,Gt,P,it,rt,N,W,y.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Y(T,y,N){let W=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=n.TEXTURE_3D);let Z=Kt(T,y),X=y.source;e.bindTexture(W,T.__webglTexture,n.TEXTURE0+N);let xt=i.get(X);if(X.version!==xt.__version||Z===!0){e.activeTexture(n.TEXTURE0+N);let nt=ee.getPrimaries(ee.workingColorSpace),wt=y.colorSpace===wn?null:ee.getPrimaries(y.colorSpace),bt=y.colorSpace===wn||nt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let j=x(y.image,!1,s.maxTextureSize);j=te(y,j);let ot=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),Tt=_(y.internalFormat,ot,Ct,y.colorSpace,y.isVideoTexture);Ut(W,y);let ct,Gt=y.mipmaps,P=y.isVideoTexture!==!0,it=xt.__version===void 0||Z===!0,rt=X.dataReady,gt=E(y,j);if(y.isDepthTexture)Tt=b(y.format===Qs,y.type),it&&(P?e.texStorage2D(n.TEXTURE_2D,1,Tt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,Tt,j.width,j.height,0,ot,Ct,null));else if(y.isDataTexture)if(Gt.length>0){P&&it&&e.texStorage2D(n.TEXTURE_2D,gt,Tt,Gt[0].width,Gt[0].height);for(let Q=0,J=Gt.length;Q<J;Q++)ct=Gt[Q],P?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ot,Ct,ct.data):e.texImage2D(n.TEXTURE_2D,Q,Tt,ct.width,ct.height,0,ot,Ct,ct.data);y.generateMipmaps=!1}else P?(it&&e.texStorage2D(n.TEXTURE_2D,gt,Tt,j.width,j.height),rt&&Qt(y,j,ot,Ct)):e.texImage2D(n.TEXTURE_2D,0,Tt,j.width,j.height,0,ot,Ct,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){P&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Tt,Gt[0].width,Gt[0].height,j.depth);for(let Q=0,J=Gt.length;Q<J;Q++)if(ct=Gt[Q],y.format!==Ri)if(ot!==null)if(P){if(rt)if(y.layerUpdates.size>0){let St=yc(ct.width,ct.height,y.format,y.type);for(let kt of y.layerUpdates){let xe=ct.data.subarray(kt*St/ct.data.BYTES_PER_ELEMENT,(kt+1)*St/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,kt,ct.width,ct.height,1,ot,xe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,j.depth,ot,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Tt,ct.width,ct.height,j.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,j.depth,ot,Ct,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Tt,ct.width,ct.height,j.depth,0,ot,Ct,ct.data)}else{P&&it&&e.texStorage2D(n.TEXTURE_2D,gt,Tt,Gt[0].width,Gt[0].height);for(let Q=0,J=Gt.length;Q<J;Q++)ct=Gt[Q],y.format!==Ri?ot!==null?P?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ot,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Tt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ot,Ct,ct.data):e.texImage2D(n.TEXTURE_2D,Q,Tt,ct.width,ct.height,0,ot,Ct,ct.data)}else if(y.isDataArrayTexture)if(P){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Tt,j.width,j.height,j.depth),rt)if(y.layerUpdates.size>0){let Q=yc(j.width,j.height,y.format,y.type);for(let J of y.layerUpdates){let St=j.data.subarray(J*Q/j.data.BYTES_PER_ELEMENT,(J+1)*Q/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,j.width,j.height,1,ot,Ct,St)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,Ct,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,j.width,j.height,j.depth,0,ot,Ct,j.data);else if(y.isData3DTexture)P?(it&&e.texStorage3D(n.TEXTURE_3D,gt,Tt,j.width,j.height,j.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,Ct,j.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,j.width,j.height,j.depth,0,ot,Ct,j.data);else if(y.isFramebufferTexture){if(it)if(P)e.texStorage2D(n.TEXTURE_2D,gt,Tt,j.width,j.height);else{let Q=j.width,J=j.height;for(let St=0;St<gt;St++)e.texImage2D(n.TEXTURE_2D,St,Tt,Q,J,0,ot,Ct,null),Q>>=1,J>>=1}}else if(Gt.length>0){if(P&&it){let Q=re(Gt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Tt,Q.width,Q.height)}for(let Q=0,J=Gt.length;Q<J;Q++)ct=Gt[Q],P?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ot,Ct,ct):e.texImage2D(n.TEXTURE_2D,Q,Tt,ot,Ct,ct);y.generateMipmaps=!1}else if(P){if(it){let Q=re(j);e.texStorage2D(n.TEXTURE_2D,gt,Tt,Q.width,Q.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Ct,j)}else e.texImage2D(n.TEXTURE_2D,0,Tt,ot,Ct,j);g(y)&&f(W),xt.__version=X.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function $(T,y,N){if(y.image.length!==6)return;let W=Kt(T,y),Z=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+N);let X=i.get(Z);if(Z.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+N);let xt=ee.getPrimaries(ee.workingColorSpace),nt=y.colorSpace===wn?null:ee.getPrimaries(y.colorSpace),wt=y.colorSpace===wn||xt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let bt=y.isCompressedTexture||y.image[0].isCompressedTexture,j=y.image[0]&&y.image[0].isDataTexture,ot=[];for(let J=0;J<6;J++)!bt&&!j?ot[J]=x(y.image[J],!0,s.maxCubemapSize):ot[J]=j?y.image[J].image:y.image[J],ot[J]=te(y,ot[J]);let Ct=ot[0],Tt=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),Gt=_(y.internalFormat,Tt,ct,y.colorSpace),P=y.isVideoTexture!==!0,it=X.__version===void 0||W===!0,rt=Z.dataReady,gt=E(y,Ct);Ut(n.TEXTURE_CUBE_MAP,y);let Q;if(bt){P&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Gt,Ct.width,Ct.height);for(let J=0;J<6;J++){Q=ot[J].mipmaps;for(let St=0;St<Q.length;St++){let kt=Q[St];y.format!==Ri?Tt!==null?P?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,kt.width,kt.height,Tt,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Gt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,kt.width,kt.height,Tt,ct,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Gt,kt.width,kt.height,0,Tt,ct,kt.data)}}}else{if(Q=y.mipmaps,P&&it){Q.length>0&&gt++;let J=re(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Gt,J.width,J.height)}for(let J=0;J<6;J++)if(j){P?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ot[J].width,ot[J].height,Tt,ct,ot[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,ot[J].width,ot[J].height,0,Tt,ct,ot[J].data);for(let St=0;St<Q.length;St++){let xe=Q[St].image[J].image;P?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,xe.width,xe.height,Tt,ct,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Gt,xe.width,xe.height,0,Tt,ct,xe.data)}}else{P?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Tt,ct,ot[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,Tt,ct,ot[J]);for(let St=0;St<Q.length;St++){let kt=Q[St];P?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,Tt,ct,kt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Gt,Tt,ct,kt.image[J])}}}g(y)&&f(n.TEXTURE_CUBE_MAP),X.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function dt(T,y,N,W,Z,X){let xt=r.convert(N.format,N.colorSpace),nt=r.convert(N.type),wt=_(N.internalFormat,xt,nt,N.colorSpace),bt=i.get(y),j=i.get(N);if(j.__renderTarget=y,!bt.__hasExternalTextures){let ot=Math.max(1,y.width>>X),Ct=Math.max(1,y.height>>X);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,wt,ot,Ct,y.depth,0,xt,nt,null):e.texImage2D(Z,X,wt,ot,Ct,0,xt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),_t(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,j.__webglTexture,0,ge(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,j.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(T,y,N){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let W=y.depthTexture,Z=W&&W.isDepthTexture?W.type:null,X=b(y.stencilBuffer,Z),xt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=ge(y);_t(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,X,y.width,y.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,X,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,X,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,T)}else{let W=y.textures;for(let Z=0;Z<W.length;Z++){let X=W[Z],xt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),wt=_(X.internalFormat,xt,nt,X.colorSpace),bt=ge(y);N&&_t(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,wt,y.width,y.height):_t(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,wt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,wt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let Z=W.__webglTexture,X=ge(y);if(y.depthTexture.format===zs)_t(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(y.depthTexture.format===Qs)_t(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Bt(T){let y=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=W}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let W=T.texture.mipmaps;W&&W.length>0?mt(y.__webglFramebuffer[0],T):mt(y.__webglFramebuffer,T)}else if(N){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=n.createRenderbuffer(),Dt(y.__webglDepthbuffer[W],T,!1);else{let Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Dt(y.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(T,y,N){let W=i.get(T);y!==void 0&&dt(W.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Bt(T)}function C(T){let y=T.texture,N=i.get(T),W=i.get(y);T.addEventListener("dispose",I);let Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=y.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[nt]=[];for(let wt=0;wt<y.mipmaps.length;wt++)N.__webglFramebuffer[nt][wt]=n.createFramebuffer()}else N.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let nt=0;nt<y.mipmaps.length;nt++)N.__webglFramebuffer[nt]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(xt)for(let nt=0,wt=Z.length;nt<wt;nt++){let bt=i.get(Z[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&_t(T)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let nt=0;nt<Z.length;nt++){let wt=Z[nt];N.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[nt]);let bt=r.convert(wt.format,wt.colorSpace),j=r.convert(wt.type),ot=_(wt.internalFormat,bt,j,wt.colorSpace,T.isXRRenderTarget===!0),Ct=ge(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,ot,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,N.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(N.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,y);for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)dt(N.__webglFramebuffer[nt][wt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt);else dt(N.__webglFramebuffer[nt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(y)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let nt=0,wt=Z.length;nt<wt;nt++){let bt=Z[nt],j=i.get(bt),ot=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),Ut(ot,bt),dt(N.__webglFramebuffer,T,bt,n.COLOR_ATTACHMENT0+nt,ot,0),g(bt)&&f(ot)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(nt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,W.__webglTexture),Ut(nt,y),y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)dt(N.__webglFramebuffer[wt],T,y,n.COLOR_ATTACHMENT0,nt,wt);else dt(N.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,nt,0);g(y)&&f(nt),e.unbindTexture()}T.depthBuffer&&Bt(T)}function me(T){let y=T.textures;for(let N=0,W=y.length;N<W;N++){let Z=y[N];if(g(Z)){let X=w(T),xt=i.get(Z).__webglTexture;e.bindTexture(X,xt),f(X),e.unbindTexture()}}}let vt=[],Pt=[];function yt(T){if(T.samples>0){if(_t(T)===!1){let y=T.textures,N=T.width,W=T.height,Z=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(T),nt=y.length>1;if(nt)for(let bt=0;bt<y.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let wt=T.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let bt=0;bt<y.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[bt]);let j=i.get(y[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,N,W,0,0,N,W,Z,n.NEAREST),l===!0&&(vt.length=0,Pt.length=0,vt.push(n.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(vt.push(X),Pt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<y.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[bt]);let j=i.get(y[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ge(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function zt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function te(T,y){let N=T.colorSpace,W=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==rs&&N!==wn&&(ee.getTransfer(N)===he?(W!==Ri||Z!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function re(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=_e,this.setupRenderTarget=C,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t}function jg(n,t){function e(i,s=wn){let r,a=ee.getTransfer(s);if(i===en)return n.UNSIGNED_BYTE;if(i===po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ac)return n.BYTE;if(i===oc)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===fo)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===nn)return n.FLOAT;if(i===$s)return n.HALF_FLOAT;if(i===hc)return n.ALPHA;if(i===uc)return n.RGB;if(i===Ri)return n.RGBA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Hr)return n.RED;if(i===go)return n.RED_INTEGER;if(i===dc)return n.RG;if(i===xo)return n.RG_INTEGER;if(i===vo)return n.RGBA_INTEGER;if(i===Gr||i===Wr||i===Xr||i===qr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===_o||i===bo||i===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===wo||i===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===So||i===wo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eo||i===Ao||i===Co||i===Ro||i===Io||i===Po||i===Lo||i===Do||i===Uo||i===No||i===Fo||i===Oo||i===ko||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===Vo||i===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===Wo||i===Xo||i===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ke({vertexShader:Qg,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends bn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Lc,f={},w=e.getContextAttributes(),_=null,b=null,E=[],A=[],I=new Wt,L=null,S=new Ze;S.viewport=new Ee;let v=new Ze;v.viewport=new Ee;let R=[S,v],O=new eo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=E[Y];return $===void 0&&($=new qs,E[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=E[Y];return $===void 0&&($=new qs,E[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=E[Y];return $===void 0&&($=new qs,E[Y]=$),$.getHandSpace()};function q(Y){let $=A.indexOf(Y.inputSource);if($===-1)return;let dt=E[$];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||a),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<E.length;Y++){let $=A[Y];$!==null&&(A[Y]=null,E[Y].disconnect($))}B=null,z=null,g.reset();for(let Y in f)delete f[Y];t.setRenderTarget(_),p=null,d=null,u=null,s=null,b=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Dt=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=w.stencil?Qs:zs,Dt=w.stencil?js:Xn);let Bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new $i(d.textureWidth,d.textureHeight,{format:Ri,type:en,depthTexture:new Fr(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new $i(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:en,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let $=0;$<Y.removed.length;$++){let dt=Y.removed[$],Dt=A.indexOf(dt);Dt>=0&&(A[Dt]=null,E[Dt].disconnect(dt))}for(let $=0;$<Y.added.length;$++){let dt=Y.added[$],Dt=A.indexOf(dt);if(Dt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=A.length){A.push(dt),Dt=Bt;break}else if(A[Bt]===null){A[Bt]=dt,Dt=Bt;break}if(Dt===-1)break}let mt=E[Dt];mt&&mt.connect(dt)}}let k=new F,tt=new F;function st(Y,$,dt){k.setFromMatrixPosition($.matrixWorld),tt.setFromMatrixPosition(dt.matrixWorld);let Dt=k.distanceTo(tt),mt=$.projectionMatrix.elements,Bt=dt.projectionMatrix.elements,_e=mt[14]/(mt[10]-1),C=mt[14]/(mt[10]+1),me=(mt[9]+1)/mt[5],vt=(mt[9]-1)/mt[5],Pt=(mt[8]-1)/mt[0],yt=(Bt[8]+1)/Bt[0],ge=_e*Pt,_t=_e*yt,zt=Dt/(-Pt+yt),te=zt*-Pt;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(te),Y.translateZ(zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let re=_e+zt,T=C+zt,y=ge-te,N=_t+(Dt-te),W=me*C/T*re,Z=vt*C/T*re;Y.projectionMatrix.makePerspective(y,N,W,Z,re,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,dt=Y.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),O.near=v.near=S.near=$,O.far=v.far=S.far=dt,(B!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,z=O.far),O.layers.mask=Y.layers.mask|6,S.layers.mask=O.layers.mask&3,v.layers.mask=O.layers.mask&5;let Dt=Y.parent,mt=O.cameras;ht(O,Dt);for(let Bt=0;Bt<mt.length;Bt++)ht(mt[Bt],Dt);mt.length===2?st(O,S,v):O.projectionMatrix.copy(S.projectionMatrix),Ut(Y,O,Dt)};function Ut(Y,$,dt){dt===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Na*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Y){return f[Y]};let Kt=null;function $t(Y,$){if(h=$.getViewerPose(c||a),m=$,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Dt=!1;dt.length!==O.cameras.length&&(O.cameras.length=0,Dt=!0);for(let C=0;C<dt.length;C++){let me=dt[C],vt=null;if(p!==null)vt=p.getViewport(me);else{let yt=u.getViewSubImage(d,me);vt=yt.viewport,C===0&&(t.setRenderTargetTextures(b,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(b))}let Pt=R[C];Pt===void 0&&(Pt=new Ze,Pt.layers.enable(C),Pt.viewport=new Ee,R[C]=Pt),Pt.matrix.fromArray(me.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(me.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(vt.x,vt.y,vt.width,vt.height),C===0&&(O.matrix.copy(Pt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Dt===!0&&O.cameras.push(Pt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(dt[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<dt.length;C++){let me=dt[C].camera;if(me){let vt=f[me];vt||(vt=new Or,f[me]=vt);let Pt=u.getCameraImage(me);vt.sourceTexture=Pt}}}}for(let dt=0;dt<E.length;dt++){let Dt=A[dt],mt=E[dt];Dt!==null&&mt!==void 0&&mt.update(Dt,$,c||a)}Kt&&Kt(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let Qt=new qu;Qt.setAnimationLoop($t),this.setAnimationLoop=function(Y){Kt=Y},this.dispose=function(){}}},us=new Ci,e1=new be;function i1(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,gc(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,w,_):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ii&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ii&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=t.get(f),_=w.envMap,b=w.envMapRotation;_&&(g.envMap.value=_,us.copy(b),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),g.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(us)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=_*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let w=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let b=_.program;i.uniformBlockBinding(w,b)}function c(w,_){let b=s[w.id];b===void 0&&(m(w),b=h(w),s[w.id]=b,w.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(w,E);let A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let _=u();w.__bindingPointIndex=_;let b=n.createBuffer(),E=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let _=s[w.id],b=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,I=b.length;A<I;A++){let L=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,v=L.length;S<v;S++){let R=L[S];if(p(R,A,S,E)===!0){let O=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],z=0;for(let q=0;q<B.length;q++){let G=B[q],K=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+z,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,_,b,E){let A=w.value,I=_+"_"+b;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let L=E[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(w){let _=w.uniforms,b=0,E=16;for(let I=0,L=_.length;I<L;I++){let S=Array.isArray(_[I])?_[I]:[_[I]];for(let v=0,R=S.length;v<R;v++){let O=S[v],B=Array.isArray(O.value)?O.value:[O.value];for(let z=0,q=B.length;z<q;z++){let G=B[z],K=x(G),k=b%E,tt=k%K.boundary,st=k+tt;b+=tt,st!==0&&E-st<K.storage&&(b+=E-st),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=K.storage}}}let A=b%E;return A>0&&(b+=E-A),w.__size=b,w.__cache={},this}function x(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function g(w){let _=w.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var $o=class{constructor(t={}){let{canvas:e=xu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,w=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,E=!1;this._outputColorSpace=mi;let A=0,I=0,L=null,S=-1,v=null,R=new Ee,O=new Ee,B=null,z=new Yt(0),q=0,G=e.width,K=e.height,k=1,tt=null,st=null,ht=new Ee(0,0,G,K),Ut=new Ee(0,0,G,K),Kt=!1,$t=new Ur,Qt=!1,Y=!1,$=new be,dt=new F,Dt=new Ee,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function _e(){return L===null?k:1}let C=i;function me(M,D){return e.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),C===null){let D="webgl2";if(C=me(D,M),C===null)throw me(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let vt,Pt,yt,ge,_t,zt,te,re,T,y,N,W,Z,X,xt,nt,wt,bt,j,ot,Ct,Tt,ct,Gt;function P(){vt=new b0(C),vt.init(),Tt=new jg(C,vt),Pt=new p0(C,vt,t,Tt),yt=new Kg(C,vt),Pt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),ge=new w0(C),_t=new Og,zt=new $g(C,vt,yt,_t,Pt,Tt,ge),te=new g0(b),re=new _0(b),T=new If(C),ct=new d0(C,T),y=new M0(C,T,ge,ct),N=new E0(C,y,T,ge),j=new T0(C,Pt,zt),nt=new m0(_t),W=new Fg(b,te,re,vt,Pt,ct,nt),Z=new i1(b,_t),X=new Bg,xt=new Xg(vt),bt=new u0(b,te,re,yt,N,p,l),wt=new Zg(b,N,Pt),Gt=new n1(C,ge,Pt,yt),ot=new f0(C,vt,ge),Ct=new S0(C,vt,ge),ge.programs=W.programs,b.capabilities=Pt,b.extensions=vt,b.properties=_t,b.renderLists=X,b.shadowMap=wt,b.state=yt,b.info=ge}P();let it=new Dc(b,C);this.xr=it,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=vt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=vt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(G,K,!1))},this.getSize=function(M){return M.set(G,K)},this.setSize=function(M,D,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,K=D,e.width=Math.floor(M*k),e.height=Math.floor(D*k),V===!0&&(e.style.width=M+"px",e.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(G*k,K*k).floor()},this.setDrawingBufferSize=function(M,D,V){G=M,K=D,k=V,e.width=Math.floor(M*V),e.height=Math.floor(D*V),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(ht)},this.setViewport=function(M,D,V,H){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,D,V,H),yt.viewport(R.copy(ht).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(Ut)},this.setScissor=function(M,D,V,H){M.isVector4?Ut.set(M.x,M.y,M.z,M.w):Ut.set(M,D,V,H),yt.scissor(O.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){yt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){tt=M},this.setTransparentSort=function(M){st=M},this.getClearColor=function(M){return M.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,V=!0){let H=0;if(M){let U=!1;if(L!==null){let et=L.texture.format;U=et===vo||et===xo||et===go}if(U){let et=L.texture.type,ut=et===en||et===Xn||et===Ks||et===js||et===po||et===mo,Mt=bt.getClearColor(),pt=bt.getClearAlpha(),Lt=Mt.r,Nt=Mt.g,At=Mt.b;ut?(m[0]=Lt,m[1]=Nt,m[2]=At,m[3]=pt,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Lt,x[1]=Nt,x[2]=At,x[3]=pt,C.clearBufferiv(C.COLOR,0,x))}else H|=C.COLOR_BUFFER_BIT}D&&(H|=C.DEPTH_BUFFER_BIT),V&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),X.dispose(),xt.dispose(),_t.dispose(),te.dispose(),re.dispose(),N.dispose(),ct.dispose(),Gt.dispose(),W.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yi),it.removeEventListener("sessionend",sh),Kn.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=ge.autoReset,D=wt.enabled,V=wt.autoUpdate,H=wt.needsUpdate,U=wt.type;P(),ge.autoReset=M,wt.enabled=D,wt.autoUpdate=V,wt.needsUpdate=H,wt.type=U}function Q(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function J(M){let D=M.target;D.removeEventListener("dispose",J),St(D)}function St(M){kt(M),_t.remove(M)}function kt(M){let D=_t.get(M).programs;D!==void 0&&(D.forEach(function(V){W.releaseProgram(V)}),M.isShaderMaterial&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,V,H,U,et){D===null&&(D=mt);let ut=U.isMesh&&U.matrixWorld.determinant()<0,Mt=Wd(M,D,V,H,U);yt.setMaterial(H,ut);let pt=V.index,Lt=1;if(H.wireframe===!0){if(pt=y.getWireframeAttribute(V),pt===void 0)return;Lt=2}let Nt=V.drawRange,At=V.attributes.position,Zt=Nt.start*Lt,ue=(Nt.start+Nt.count)*Lt;et!==null&&(Zt=Math.max(Zt,et.start*Lt),ue=Math.min(ue,(et.start+et.count)*Lt)),pt!==null?(Zt=Math.max(Zt,0),ue=Math.min(ue,pt.count)):At!=null&&(Zt=Math.max(Zt,0),ue=Math.min(ue,At.count));let Te=ue-Zt;if(Te<0||Te===1/0)return;ct.setup(U,H,Mt,V,pt);let ve,fe=ot;if(pt!==null&&(ve=T.get(pt),fe=Ct,fe.setIndex(ve)),U.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*_e()),fe.setMode(C.LINES)):fe.setMode(C.TRIANGLES);else if(U.isLine){let Rt=H.linewidth;Rt===void 0&&(Rt=1),yt.setLineWidth(Rt*_e()),U.isLineSegments?fe.setMode(C.LINES):U.isLineLoop?fe.setMode(C.LINE_LOOP):fe.setMode(C.LINE_STRIP)}else U.isPoints?fe.setMode(C.POINTS):U.isSprite&&fe.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))fe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Rt=U._multiDrawStarts,Se=U._multiDrawCounts,ne=U._multiDrawCount,ui=pt?T.get(pt).bytesPerElement:1,_s=_t.get(H).currentProgram.getUniforms();for(let di=0;di<ne;di++)_s.setValue(C,"_gl_DrawID",di),fe.render(Rt[di]/ui,Se[di])}else if(U.isInstancedMesh)fe.renderInstances(Zt,Te,U.count);else if(V.isInstancedBufferGeometry){let Rt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Se=Math.min(V.instanceCount,Rt);fe.renderInstances(Zt,Te,Se)}else fe.render(Zt,Te)};function xe(M,D,V){M.transparent===!0&&M.side===li&&M.forceSinglePass===!1?(M.side=ii,M.needsUpdate=!0,aa(M,D,V),M.side=_n,M.needsUpdate=!0,aa(M,D,V),M.side=li):aa(M,D,V)}this.compile=function(M,D,V=null){V===null&&(V=M),f=xt.get(V),f.init(D),_.push(f),V.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),M!==V&&M.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let H=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let Mt=et[ut];xe(Mt,V,U),H.add(Mt)}else xe(et,V,U),H.add(et)}),f=_.pop(),H},this.compileAsync=function(M,D,V=null){let H=this.compile(M,D,V);return new Promise(U=>{function et(){if(H.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){U(M);return}setTimeout(et,10)}vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let le=null;function dn(M){le&&le(M)}function Yi(){Kn.stop()}function sh(){Kn.start()}let Kn=new qu;Kn.setAnimationLoop(dn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(M){le=M,it.setAnimationLoop(M),M===null?Kn.stop():Kn.start()},it.addEventListener("sessionstart",Yi),it.addEventListener("sessionend",sh),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,D,L),f=xt.get(M,_.length),f.init(D),_.push(f),$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$t.setFromProjectionMatrix($,Fi,D.reversedDepth),Y=this.localClippingEnabled,Qt=nt.init(this.clippingPlanes,Y),g=X.get(M,w.length),g.init(),w.push(g),it.enabled===!0&&it.isPresenting===!0){let et=b.xr.getDepthSensingMesh();et!==null&&Sl(et,D,-1/0,b.sortObjects)}Sl(M,D,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(tt,st),Bt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Bt&&bt.addToRenderList(g,M),this.info.render.frame++,Qt===!0&&nt.beginShadows();let V=f.state.shadowsArray;wt.render(V,M,D),Qt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,U=g.transmissive;if(f.setupLights(),D.isArrayCamera){let et=D.cameras;if(U.length>0)for(let ut=0,Mt=et.length;ut<Mt;ut++){let pt=et[ut];ah(H,U,M,pt)}Bt&&bt.render(M);for(let ut=0,Mt=et.length;ut<Mt;ut++){let pt=et[ut];rh(g,M,pt,pt.viewport)}}else U.length>0&&ah(H,U,M,D),Bt&&bt.render(M),rh(g,M,D);L!==null&&I===0&&(zt.updateMultisampleRenderTarget(L),zt.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(b,M,D),ct.resetDefaultState(),S=-1,v=null,_.pop(),_.length>0?(f=_[_.length-1],Qt===!0&&nt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Sl(M,D,V,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||$t.intersectsSprite(M)){H&&Dt.setFromMatrixPosition(M.matrixWorld).applyMatrix4($);let ut=N.update(M),Mt=M.material;Mt.visible&&g.push(M,ut,Mt,V,Dt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||$t.intersectsObject(M))){let ut=N.update(M),Mt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Dt.copy(M.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Dt.copy(ut.boundingSphere.center)),Dt.applyMatrix4(M.matrixWorld).applyMatrix4($)),Array.isArray(Mt)){let pt=ut.groups;for(let Lt=0,Nt=pt.length;Lt<Nt;Lt++){let At=pt[Lt],Zt=Mt[At.materialIndex];Zt&&Zt.visible&&g.push(M,ut,Zt,V,Dt.z,At)}}else Mt.visible&&g.push(M,ut,Mt,V,Dt.z,null)}}let et=M.children;for(let ut=0,Mt=et.length;ut<Mt;ut++)Sl(et[ut],D,V,H)}function rh(M,D,V,H){let U=M.opaque,et=M.transmissive,ut=M.transparent;f.setupLightsView(V),Qt===!0&&nt.setGlobalState(b.clippingPlanes,V),H&&yt.viewport(R.copy(H)),U.length>0&&ra(U,D,V),et.length>0&&ra(et,D,V),ut.length>0&&ra(ut,D,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ah(M,D,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new $i(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?$s:en,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let et=f.state.transmissionRenderTarget[H.id],ut=H.viewport||R;et.setSize(ut.z*b.transmissionResolutionScale,ut.w*b.transmissionResolutionScale);let Mt=b.getRenderTarget(),pt=b.getActiveCubeFace(),Lt=b.getActiveMipmapLevel();b.setRenderTarget(et),b.getClearColor(z),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),Bt&&bt.render(V);let Nt=b.toneMapping;b.toneMapping=Sn;let At=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),Qt===!0&&nt.setGlobalState(b.clippingPlanes,H),ra(M,V,H),zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ue=0,Te=D.length;ue<Te;ue++){let ve=D[ue],fe=ve.object,Rt=ve.geometry,Se=ve.material,ne=ve.group;if(Se.side===li&&fe.layers.test(H.layers)){let ui=Se.side;Se.side=ii,Se.needsUpdate=!0,oh(fe,V,H,Rt,Se,ne),Se.side=ui,Se.needsUpdate=!0,Zt=!0}}Zt===!0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et))}b.setRenderTarget(Mt,pt,Lt),b.setClearColor(z,q),At!==void 0&&(H.viewport=At),b.toneMapping=Nt}function ra(M,D,V){let H=D.isScene===!0?D.overrideMaterial:null;for(let U=0,et=M.length;U<et;U++){let ut=M[U],Mt=ut.object,pt=ut.geometry,Lt=ut.group,Nt=ut.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),Mt.layers.test(V.layers)&&oh(Mt,D,V,pt,Nt,Lt)}}function oh(M,D,V,H,U,et){M.onBeforeRender(b,D,V,H,U,et),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(b,D,V,H,M,et),U.transparent===!0&&U.side===li&&U.forceSinglePass===!1?(U.side=ii,U.needsUpdate=!0,b.renderBufferDirect(V,D,H,U,M,et),U.side=_n,U.needsUpdate=!0,b.renderBufferDirect(V,D,H,U,M,et),U.side=li):b.renderBufferDirect(V,D,H,U,M,et),M.onAfterRender(b,D,V,H,U,et)}function aa(M,D,V){D.isScene!==!0&&(D=mt);let H=_t.get(M),U=f.state.lights,et=f.state.shadowsArray,ut=U.state.version,Mt=W.getParameters(M,U.state,et,D,V),pt=W.getProgramCacheKey(Mt),Lt=H.programs;H.environment=M.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(M.isMeshStandardMaterial?re:te).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Lt===void 0&&(M.addEventListener("dispose",J),Lt=new Map,H.programs=Lt);let Nt=Lt.get(pt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ut)return ch(M,Mt),Nt}else Mt.uniforms=W.getUniforms(M),M.onBeforeCompile(Mt,b),Nt=W.acquireProgram(Mt,pt),Lt.set(pt,Nt),H.uniforms=Mt.uniforms;let At=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=nt.uniform),ch(M,Mt),H.needsLights=qd(M),H.lightsStateVersion=ut,H.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function lh(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=ir.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function ch(M,D){let V=_t.get(M);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Wd(M,D,V,H,U){D.isScene!==!0&&(D=mt),zt.resetTextureUnits();let et=D.fog,ut=H.isMeshStandardMaterial?D.environment:null,Mt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rs,pt=(H.isMeshStandardMaterial?re:te).get(H.envMap||ut),Lt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!V.morphAttributes.position,Zt=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,Te=Sn;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Te=b.toneMapping);let ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=ve!==void 0?ve.length:0,Rt=_t.get(H),Se=f.state.lights;if(Qt===!0&&(Y===!0||M!==v)){let ti=M===v&&H.id===S;nt.setState(H,M,ti)}let ne=!1;H.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Se.state.version||Rt.outputColorSpace!==Mt||U.isBatchedMesh&&Rt.batching===!1||!U.isBatchedMesh&&Rt.batching===!0||U.isBatchedMesh&&Rt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Rt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Rt.instancing===!1||!U.isInstancedMesh&&Rt.instancing===!0||U.isSkinnedMesh&&Rt.skinning===!1||!U.isSkinnedMesh&&Rt.skinning===!0||U.isInstancedMesh&&Rt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Rt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Rt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Rt.instancingMorph===!1&&U.morphTexture!==null||Rt.envMap!==pt||H.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==Lt||Rt.vertexTangents!==Nt||Rt.morphTargets!==At||Rt.morphNormals!==Zt||Rt.morphColors!==ue||Rt.toneMapping!==Te||Rt.morphTargetsCount!==fe)&&(ne=!0):(ne=!0,Rt.__version=H.version);let ui=Rt.currentProgram;ne===!0&&(ui=aa(H,D,U));let _s=!1,di=!1,dr=!1,we=ui.getUniforms(),Ti=Rt.uniforms;if(yt.useProgram(ui.program)&&(_s=!0,di=!0,dr=!0),H.id!==S&&(S=H.id,di=!0),_s||v!==M){yt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),we.setValue(C,"projectionMatrix",M.projectionMatrix),we.setValue(C,"viewMatrix",M.matrixWorldInverse);let ri=we.map.cameraPosition;ri!==void 0&&ri.setValue(C,dt.setFromMatrixPosition(M.matrixWorld)),Pt.logarithmicDepthBuffer&&we.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,di=!0,dr=!0)}if(U.isSkinnedMesh){we.setOptional(C,U,"bindMatrix"),we.setOptional(C,U,"bindMatrixInverse");let ti=U.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),we.setValue(C,"boneTexture",ti.boneTexture,zt))}U.isBatchedMesh&&(we.setOptional(C,U,"batchingTexture"),we.setValue(C,"batchingTexture",U._matricesTexture,zt),we.setOptional(C,U,"batchingIdTexture"),we.setValue(C,"batchingIdTexture",U._indirectTexture,zt),we.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&we.setValue(C,"batchingColorTexture",U._colorsTexture,zt));let Ei=V.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&j.update(U,V,ui),(di||Rt.receiveShadow!==U.receiveShadow)&&(Rt.receiveShadow=U.receiveShadow,we.setValue(C,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ti.envMap.value=pt,Ti.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(Ti.envMapIntensity.value=D.environmentIntensity),di&&(we.setValue(C,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&Xd(Ti,dr),et&&H.fog===!0&&Z.refreshFogUniforms(Ti,et),Z.refreshMaterialUniforms(Ti,H,k,K,f.state.transmissionRenderTarget[M.id]),ir.upload(C,lh(Rt),Ti,zt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ir.upload(C,lh(Rt),Ti,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(C,"center",U.center),we.setValue(C,"modelViewMatrix",U.modelViewMatrix),we.setValue(C,"normalMatrix",U.normalMatrix),we.setValue(C,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ti=H.uniformsGroups;for(let ri=0,wl=ti.length;ri<wl;ri++){let $n=ti[ri];Gt.update($n,ui),Gt.bind($n,ui)}}return ui}function Xd(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function qd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,D,V){let H=_t.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_t.get(M.texture).__webglTexture=D,_t.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let V=_t.get(M);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0};let Yd=C.createFramebuffer();this.setRenderTarget=function(M,D=0,V=0){L=M,A=D,I=V;let H=!0,U=null,et=!1,ut=!1;if(M){let pt=_t.get(M);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(M);else if(pt.__hasExternalTextures)zt.rebindTextures(M,_t.get(M.texture).__webglTexture,_t.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let At=M.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&_t.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(M)}}let Lt=M.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ut=!0);let Nt=_t.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?U=Nt[D][V]:U=Nt[D],et=!0):M.samples>0&&zt.useMultisampledRTT(M)===!1?U=_t.get(M).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[V]:U=Nt,R.copy(M.viewport),O.copy(M.scissor),B=M.scissorTest}else R.copy(ht).multiplyScalar(k).floor(),O.copy(Ut).multiplyScalar(k).floor(),B=Kt;if(V!==0&&(U=Yd),yt.bindFramebuffer(C.FRAMEBUFFER,U)&&H&&yt.drawBuffers(M,U),yt.viewport(R),yt.scissor(O),yt.setScissorTest(B),et){let pt=_t.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,V)}else if(ut){let pt=D;for(let Lt=0;Lt<M.textures.length;Lt++){let Nt=_t.get(M.textures[Lt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Lt,Nt.__webglTexture,V,pt)}}else if(M!==null&&V!==0){let pt=_t.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(M,D,V,H,U,et,ut,Mt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=_t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){yt.bindFramebuffer(C.FRAMEBUFFER,pt);try{let Lt=M.textures[Mt],Nt=Lt.format,At=Lt.type;if(!Pt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&V>=0&&V<=M.height-U&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt),C.readPixels(D,V,H,U,Tt.convert(Nt),Tt.convert(At),et))}finally{let Lt=L!==null?_t.get(L).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(M,D,V,H,U,et,ut,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=_t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(D>=0&&D<=M.width-H&&V>=0&&V<=M.height-U){yt.bindFramebuffer(C.FRAMEBUFFER,pt);let Lt=M.textures[Mt],Nt=Lt.format,At=Lt.type;if(!Pt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.bufferData(C.PIXEL_PACK_BUFFER,et.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt),C.readPixels(D,V,H,U,Tt.convert(Nt),Tt.convert(At),0);let ue=L!==null?_t.get(L).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,ue);let Te=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vu(C,Te,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,et),C.deleteBuffer(Zt),C.deleteSync(Te),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,V=0){let H=Math.pow(2,-V),U=Math.floor(M.image.width*H),et=Math.floor(M.image.height*H),ut=D!==null?D.x:0,Mt=D!==null?D.y:0;zt.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ut,Mt,U,et),yt.unbindTexture()};let Zd=C.createFramebuffer(),Jd=C.createFramebuffer();this.copyTextureToTexture=function(M,D,V=null,H=null,U=0,et=null){et===null&&(U!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=U,U=0):et=0);let ut,Mt,pt,Lt,Nt,At,Zt,ue,Te,ve=M.isCompressedTexture?M.mipmaps[et]:M.image;if(V!==null)ut=V.max.x-V.min.x,Mt=V.max.y-V.min.y,pt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Nt=V.min.y,At=V.isBox3?V.min.z:0;else{let Ei=Math.pow(2,-U);ut=Math.floor(ve.width*Ei),Mt=Math.floor(ve.height*Ei),M.isDataArrayTexture?pt=ve.depth:M.isData3DTexture?pt=Math.floor(ve.depth*Ei):pt=1,Lt=0,Nt=0,At=0}H!==null?(Zt=H.x,ue=H.y,Te=H.z):(Zt=0,ue=0,Te=0);let fe=Tt.convert(D.format),Rt=Tt.convert(D.type),Se;D.isData3DTexture?(zt.setTexture3D(D,0),Se=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(zt.setTexture2DArray(D,0),Se=C.TEXTURE_2D_ARRAY):(zt.setTexture2D(D,0),Se=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let ne=C.getParameter(C.UNPACK_ROW_LENGTH),ui=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_s=C.getParameter(C.UNPACK_SKIP_PIXELS),di=C.getParameter(C.UNPACK_SKIP_ROWS),dr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Lt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Nt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,At);let we=M.isDataArrayTexture||M.isData3DTexture,Ti=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let Ei=_t.get(M),ti=_t.get(D),ri=_t.get(Ei.__renderTarget),wl=_t.get(ti.__renderTarget);yt.bindFramebuffer(C.READ_FRAMEBUFFER,ri.__webglFramebuffer),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let $n=0;$n<pt;$n++)we&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(M).__webglTexture,U,At+$n),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(D).__webglTexture,et,Te+$n)),C.blitFramebuffer(Lt,Nt,ut,Mt,Zt,ue,ut,Mt,C.DEPTH_BUFFER_BIT,C.NEAREST);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||_t.has(M)){let Ei=_t.get(M),ti=_t.get(D);yt.bindFramebuffer(C.READ_FRAMEBUFFER,Zd),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Jd);for(let ri=0;ri<pt;ri++)we?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ei.__webglTexture,U,At+ri):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ei.__webglTexture,U),Ti?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ti.__webglTexture,et,Te+ri):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ti.__webglTexture,et),U!==0?C.blitFramebuffer(Lt,Nt,ut,Mt,Zt,ue,ut,Mt,C.COLOR_BUFFER_BIT,C.NEAREST):Ti?C.copyTexSubImage3D(Se,et,Zt,ue,Te+ri,Lt,Nt,ut,Mt):C.copyTexSubImage2D(Se,et,Zt,ue,Lt,Nt,ut,Mt);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ti?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Se,et,Zt,ue,Te,ut,Mt,pt,fe,Rt,ve.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(Se,et,Zt,ue,Te,ut,Mt,pt,fe,ve.data):C.texSubImage3D(Se,et,Zt,ue,Te,ut,Mt,pt,fe,Rt,ve):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,et,Zt,ue,ut,Mt,fe,Rt,ve.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,et,Zt,ue,ve.width,ve.height,fe,ve.data):C.texSubImage2D(C.TEXTURE_2D,et,Zt,ue,ut,Mt,fe,Rt,ve);C.pixelStorei(C.UNPACK_ROW_LENGTH,ne),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ui),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_s),C.pixelStorei(C.UNPACK_SKIP_ROWS,di),C.pixelStorei(C.UNPACK_SKIP_IMAGES,dr),et===0&&D.generateMipmaps&&C.generateMipmap(Se),yt.unbindTexture()},this.initRenderTarget=function(M){_t.get(M).__webglFramebuffer===void 0&&zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?zt.setTextureCube(M,0):M.isData3DTexture?zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?zt.setTexture2DArray(M,0):zt.setTexture2D(M,0),yt.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ht=Math.PI*2,at=(n,t=0,e=1)=>Math.max(t,Math.min(n,e)),Ft=(n,t,e)=>n+(t-n)*e,Bi=(n,t,e,i)=>Ft(n,t,1-Math.exp(-e*i)),Ve=n=>(n=at(n),n*n*(3-2*n));var $u=(n,t,e=1)=>Math.hypot((n.x-t.x)*e,n.y-t.y),Ce=(n,t=2)=>(""+n).padStart(t,"0"),tl=n=>Ce(Math.floor(n/60))+":"+Ce(Math.floor(n%60)),$e=n=>Math.floor(n).toLocaleString("en-US");function zi(n){let t=n|0,e=()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296);return e.state=()=>t,e}function ju(n,t){n=n.slice();for(let e=n.length-1;e>0;e--){let i=t()*(e+1)|0;[n[e],n[i]]=[n[i],n[e]]}return n}var s1=`
  attribute vec4 paint;
  varying vec4 coat;
  varying vec3 N, P, model;
  void main(){
    vec4 p = modelViewMatrix * vec4(position,1.);
    model=position;
    P=p.xyz;
    N=normalize(normalMatrix * normal);
    coat=paint;
    gl_Position = projectionMatrix * p;
  }`,r1=`
  varying vec4 coat;
  varying vec3 N,P,model;
  uniform vec3 sunlight, skyLight, fogColor, sunDir;
  uniform float hit, mist, phase, fade,ground, livery;
  uniform vec3 enamel;
  float hash(vec2 p){
    vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  void main(){
    vec3 V=normalize(-P);
    vec3 n=normalize(N);
    if(dot(n,V)<0.)n=-n;
    float m=coat.a;
    vec3 L=normalize(sunDir);
    vec3 R=reflect(-V,n);
    float facing=max(0.,dot(n,V));
    float rim=pow(1.-facing,3.);
    float ndl=dot(n,L);
    float nl=max(ndl,0.);
    float sky=n.y*.5+.5;
    vec3 shade=mix(vec3(.31,.33,.42),skyLight,sky);
    vec3 surface=coat.rgb;
    vec3 base=surface*(shade+sunlight*nl*.55);
    float polished=step(.7,m);
    float light=max(dot(R,L),0.);
    float spec=pow(light,mix(24.,75.,polished));
    float skyReflection=smoothstep(-.09,.04,R.y);
    float glint=pow(1.-abs(clamp(R.y-.14,-1.,1.)),14.);
    base+=sunlight*(spec*(.24+polished*.4)+pow(light,280.)*.95);
    base+=sunlight*pow(max(0.,dot(n,normalize(L+vec3(.35,.15,.42)))),4.)*.08;
    base+=skyLight*skyReflection*(.02+.04*polished);
    base+=rim*(skyLight*.13+sunlight*max(0.,ndl+.08)*.72);
    base+=sunlight*glint*(.025+.16*polished);
    if(m>=1.5&&m<2.5) {
      // Thick iridescent canopy with a bright reflected horizon
      vec3 env=mix(vec3(.064,.093,.17),vec3(.12,.4,.63),skyReflection);
      env=mix(env,vec3(.05,.095,.19),smoothstep(.1,.85,R.y));
      env+=vec3(.96,.65,.38)*glint*.78;
      env+=vec3(.3,.67,.94)*pow(1.-abs(clamp(R.y+.32,-1.,1.)),6.)*.32;
      base=surface*.25+env+sunlight*(spec*1.15+rim*.32)+skyLight*rim*.43;
    }else if(m>=2.5){
      base=surface*(1.+.18*sin(phase*21.+model.x*6.))+.055;
    }
    // Cast shadows at panel junctions and a warm grazing reflection.
    float shadow = 1.-.215*exp(-pow(abs(model.x)*1.26,2.))*smoothstep(.06,.17,model.z)*(1.-smoothstep(.29,.52,model.y));
    float wing=clamp((model.z+.94)*.87,0.,1.)*clamp((2.25-model.z)*1.23,0.,1.);
    shadow-=.23*wing*(1.-smoothstep(1.41,2.12,abs(model.x)))*(1.-smoothstep(.15,.41,model.y));
    if(m<2.5){
      base*=shadow;
      base*=.955;
      base+=vec3(.18,.092,.022)*smoothstep(-.3,.94,dot(n,L))*smoothstep(.06,.8,-model.z*.24+.5);
      base=mix(base,vec3(.067,.101,.177),.051);
      base=base-.70*max(vec3(0.),base-vec3(.849,.864,.918));
      base+=sunlight*rim*.064;
    }
    // Six earned finishes use model-space markings. A paint mask keeps
    // cockpit glass, machinery, running lights and the undersides untouched.
    if(livery>8.5&&m<.5&&distance(enamel,surface)<.035){
      vec2 q=vec2(abs(model.x),model.z);
      float streak=q.x*.81-q.y*.52;
      float lines=fract(streak*1.41);
      float edge=smoothstep(.55,1.37,q.x);
      if(livery<9.5){
        vec2 band=floor(vec2(q.y,streak)*5.8);
        float check=mod(band.x+band.y,2.)*step(1.82,streak)*step(streak,2.72);
        base=mix(base,vec3(.97,.94,.826),edge*check*.78);
        base=mix(base,vec3(.11,.043,.03),edge*step(.84,lines)*.45);
      }else if(livery<10.5){
        vec2 tile=fract(q*vec2(3.4,1.71));
        float stripe=step(.81,tile.x)*step(.62,tile.y);
        float pulse=sin(phase*2.4+q.y*3.8)*.21+.46;
        base+=vec3(.57,1.,.19)*edge*pulse*(stripe+step(.963,lines));
      }else if(livery<11.5){
        vec2 xy=q*3.05;
        vec2 petal=fract(xy)-.5;
        float mark=step(.36,hash(floor(xy)))*step(length(petal),.208+.102*cos(5.*atan(petal.y,petal.x+.0001)));
        base=mix(base,vec3(.98,.205,.369),.67*edge*mark);
      }else if(livery<12.5){
        float zig=abs(fract(1.71*q.x)-.5);
        float stripe=step(.81,fract(q.y*.91-zig+q.x*.33));
        base=mix(base,vec3(1.,.86,.25),stripe*edge*.84);
      }else if(livery<13.5){
        float aurora=pow(.5+.5*cos(q.y*1.97+sin(q.x*2.12+phase*.49)),3.);
        vec2 cell=q*8.;
        float spark=step(.764,hash(floor(cell)))*(1.-smoothstep(.01,.133,length(fract(cell)-.5)));
        base+=vec3(.24,.045,.53)*aurora+vec3(.92,.81,.96)*spark;
      }else{
        float ring=length(q-vec2(.1,-.89));
        float band=step(.89,fract(ring*2.27));
        float fire=pow(.5+.5*sin(ring*4.7-phase*2.),4.);
        base=mix(base,vec3(1.,.44,.04),.65*edge*band)+vec3(.435,.24,.024)*fire;
      }
    }
    float grain=hash(floor((model.xz+model.y*vec2(.709,.61))*175.))-.5;
    base+=.029*grain;
    base=mix(base,fogColor,mist);
    base+=vec3(.96,.79,.56)*hit;
    float fall=ground*smoothstep(2.,8.,-P.y);
    base=mix(base,fogColor,fall*.45);
    gl_FragColor=vec4(base,fade*(1.-fall));
  }`;function Qu(){return{sunlight:{value:new F(1,.8,.57)},skyLight:{value:new F(.78,.87,1)},fogColor:{value:new F(.77,.74,.78)},sunDir:{value:new F(.56,.8,-.43)},phase:{value:0}}}function ps(n,t,e=!1){let i=new ke({vertexShader:s1,fragmentShader:r1,uniforms:{...t,livery:{value:0},enamel:{value:new Yt},ground:{value:0},hit:{value:0},mist:{value:0},fade:{value:1}},side:li,transparent:e,depthWrite:!e}),s=new De(n,i);return s.frustumCulled=!1,s}var Jr=(n,t=0)=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255,t],Ae=n=>Jr(n,3),Ii=n=>Jr(n,1),Zr=new F,a1=new F,Vi=class{constructor(){this.v=[],this.c=[],this.a=new be,this.sign=1}both(t){let e=this.a;for(let i of[1,-1])this.a=e.clone().scale(new F(i,1,1)),t(i);this.a=e}at(t,e,i,s,r,a,o){let l=this.a,c=new be().makeRotationFromEuler(new Ci(s,r,a,"YXZ")).setPosition(t,e,i);this.a=l.clone().multiply(c),o(),this.a=l}tri(t,e,i,s){typeof s=="number"&&(s=Jr(s));let r=this.v,a=this.c,o=this.a;for(let l of[t,e,i])Zr.set(...l).applyMatrix4(o),r.push(Zr.x,Zr.y,Zr.z),a.push(...s)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(t,i,s,r)}fan(t,e){for(let i=2;i<t.length;i++)this.tri(t[0],t[i-1],t[i],e)}bridge(t,e,i){for(let s=0;s<t.length;s++){let r=(s+1)%t.length;this.quad(t[s],t[r],e[r],e[s],typeof i=="function"?i(s):i)}}plate(t,e,i,s,r=s,a=.05){let o=t.reduce((d,p)=>d+p[0],0)/t.length,l=t.reduce((d,p)=>d+p[1],0)/t.length,c=t.map(([d,p,m=0])=>[d,e+m-i*.32,p]),h=t.map(([d,p,m=0])=>[d+(o-d)*a,e+m,p+(l-p)*a]),u=c.map(([d,p,m])=>[d,p-i*.68,m]);this.fan(h,s),this.fan(u,r),this.bridge(h,c,s),this.bridge(c,u,r)}decal(t,e,i){this.fan(t.map(([s,r,a=0])=>[s,e+a,r]),i)}box(t,e,i,s,r,a,o,l=o,c=.08){this.plate([[t-s/2,i-a/2],[t+s/2,i-a/2],[t+s/2,i+a/2],[t-s/2,i+a/2]],e+r/2,r,o,l,c)}loft(t,e,i=e,s=e,r=8){let a=t.map(([o,l,c,h,u=0])=>{let d=(c+h)*.5,p=(c-h)*.5;return Array.from({length:r},(m,x)=>{let g=(x+.5)*Ht/r,f=1/Math.cos(Math.PI/r);return[u+l*Math.sin(g)*f,d+p*Math.cos(g)*f,o]})});this.fan(a[0],e),this.fan(a[a.length-1],s);for(let o=1;o<a.length;o++)this.bridge(a[o-1],a[o],l=>{let c=Math.cos((l+1)*Ht/r);return c<-.25?i:c>.25?e:s})}tube(t,e,i,s,r,a,o,l=12,c=o){let h=(p,m)=>Array.from({length:l},(x,g)=>[t+m*Math.sin(g*Ht/l),e+m*Math.cos(g*Ht/l),p]),u=h(i,r),d=h(s,a);this.bridge(u,d,o),this.fan(u,o),this.fan(d,c)}hoop(t,e,i,s,r,a,o,l=32,c=0,h=Ht){let u=(m,x,g)=>[t+Math.cos(m)*x,e+Math.sin(m)*x,i+g];function d(m){return[u(m,s-r,-a),u(m,s,-a),u(m,s,a),u(m,s-r,a)]}let p=d(c);this.fan(p,o);for(let m=1;m<=l;m++){let x=d(c+(h-c)*m/l);this.bridge(p,x,o),p=x}this.fan(p,o)}rod(t,e,i,s,r=6){let a=Zr.set(...e).sub(a1.set(...t)),o=a.length(),l=new Oi().setFromUnitVectors(new F(0,0,1),a.normalize()),c=this.a;this.a=c.clone().multiply(new be().makeRotationFromQuaternion(l).setPosition(...t)),this.tube(0,0,0,o,i,i,s,r),this.a=c}end(){let t=new ki;return t.setAttribute("position",new gi(this.v,3)),t.setAttribute("paint",new gi(this.c,4)),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere(),t}};var Ot=1383466,ft=3160910,ae=2239548,oe=Ii(5265515),Tn=Ii(10069425),td=Ii(11780042),_i=Ii(14256957),el=16755250,il=Jr(1588059,2),rn=15922687,ni=[[15264753,11648719,16005141,9637642,5369087,31999],[1846603,4611712,1953001,349066,16759875,16663312],[15261387,10854297,16096274,11879185,11075517,57296],[1908270,4867167,15673199,7474752,6880255,7352319],[15071231,10335688,2380472,992112,10223591,948223],[1316896,4933970,14853971,8471835,16744499,16720916],[1645110,4472425,10052607,4531606,15830271,7416831],[14743017,7774104,44690,480076,6291379,49063],[15397115,9151430,1332876,1388638,6676479,3569151],[15015443,8984341,16768946,14972721,16756803,16723215],[1190194,3628117,12320578,5536032,13299552,3928981],[16767702,12219016,15808869,11545419,16759760,16729229],[1587110,1323625,16765989,16094241,16774534,4811519],[1383752,3946351,6483711,7687115,16743677,48639],[15980698,9463089,3677234,12471056,16767575,16737040]],an=[{w:9.76,l:9.35,thrusters:[[-1.02,-.045,3.03,.34],[1.02,-.045,3.03,.34]],tips:[4.86,0,2.65]},{w:10.1,l:9.9,thrusters:[[0,.02,3.34,.46],[-2.01,.02,1.92,.25],[2.01,.02,1.92,.25]],tips:[4.99,.08,-1.75]},{w:10.4,l:8.6,thrusters:[[-1.2,0,3.06,.46],[1.2,0,3.06,.46],[-2.7,0,2.21,.29],[2.7,0,2.21,.29]],tips:[5.07,0,1.25]},{w:11.4,l:7.32,thrusters:[[-.93,0,1.96,.32],[.93,0,1.96,.32]],tips:[5.58,.055,2.13]},{w:10.26,l:9.66,thrusters:[[0,0,3.34,.453],[-2.98,.06,2.53,.254],[2.98,.06,2.53,.254]],tips:[5.1,.19,.74]},{w:10.2,l:9.72,thrusters:[[-1.77,.02,3.66,.517],[1.77,.02,3.66,.517]],tips:[4.97,.08,1.78]}],nl=[[2.24,.21,.49,2.504,-.19,1.08],[2.01,.3,.12,1.29,-.19,.47],[2.7,.436,.152,3.57,-.18,.574],[1.82,.263,.61,2.571,-.111,1.18],[2.98,.383,.184,3.67,-.121,.877],[2.43,.486,.328,3.237,-.224,.562]];function sl(n=0,t=[0,1,2,6,7,8][n],e=n,i=[0,0,0,1,2,1][n]){let s=new Vi,[r,a,o,l,c,h]=ni[t],u=Ae(c),d=Ae(15138815),p=r,m=a,x=o,g=l,f=[1,3,5,6,9,10,12,13].includes(t)?rn:2108217,w=n===1,_=n===2;function b(L,S,v,R){function O(B,z,q,G,K,k,tt=16){s.tube(L,S,v+B*R,v+z*R,q*R,G*R,K,tt,k)}O(-3,-1,1.26,1.15,Ot),O(-2.36,-2.09,1.28,1.25,td),O(-2.07,-1.39,1.24,1.09,oe),O(-1.54,-1.28,1.19,1.15,_i),O(-1.31,-.06,1.12,.98,ft,Ot),O(-.05,.015,.91,.88,Tn,Ae(h)),O(.017,.042,.74,.72,u,d);for(let B=0;B<12;B++)s.at(L,S,v,0,0,B*Ht/12,()=>{let z=R;s.plate([[-z*.29,-z*1.27,z*1.13],[z*.29,-z*1.27,z*1.13],[z*.232,0,z*.98],[-z*.232,0,z*.98]],0,z*.115,B%3?oe:Tn,Ot,.13)})}if(l1(s,n,e,i,{p,q:m,r:x,t:g,led:u,ink:f}),n>=3){o1(s,n,{p,q:m,r:x,t:g,led:u,ink:f,hot:d,plume:h});for(let L of an[n].thrusters)b(...L);return s.end()}let E=w?-5.95:_?-4.48:-5.55,A=_?.86:1,I=[[E,.03,.021,-.038],[(E-3.1)/2,.26,.168,-.153],[-3.1,.435,.285,-.28],[-2.23,.532,.453,-.343],[-1.07,.692,.536,-.436],[.42,.785,.436,-.386],[1.6,.675,.341,-.268],[2.77,.345,.211,-.21],[3.32,.205,.058,-.095]];s.loft(I,p,m,m),s.loft([[E-.12,.014,.01,-.014],[(E-3.1)/2-.18,.245,.167,-.148]],w?x:ft,ae,oe),s.loft([[(E-3.1)/2-.18,.247,.17,-.153],[(E-3.1)/2-.14,.251,.174,-.157]],_i),s.loft([[-3.36,.16,.288,.16],[-2.55,.369,.573,.231],[-1.62,.454,.728,.34],[-.62,.422,.713,.341],[.67,.267,.57,.31],[1.91,.083,.392,.222]],Ot,Ot,ft),s.loft([[-3.19,.089,.322,.217],[-2.42,.331,.627,.32],[-1.55,.395,.838,.444],[-.9,.37,.806,.453],[-.45,.325,.708,.41]],il,Ot,il,12),s.loft([[-.48,.331,.717,.484],[.24,.305,.655,.381],[1.25,.173,.503,.317],[2.44,.087,.291,.212]],p,m,ft),s.loft([[-.511,.338,.74,.42],[-.439,.334,.728,.437]],oe),s.loft([[-2.452,.34,.635,.31],[-2.417,.339,.641,.31]],Ot,ft,Ot,12),s.loft([[-.12,.102,.696,.55],[1.47,.087,.48,.305],[2.71,.023,.243,.038]],x,g,g),s.tube(0,.113,2.23,3.49,.19,.089,ft,8,u),s.both(L=>{if(s.rod([.228,.03,(E-3.1)/2-.29],[.435,.068,-3.03],.029,x,5),s.rod([.435,.068,-3.03],[.555,.097,-2.17],.03,x,5),s.rod([.049,.049,E+.14],[.049,.05,E-.21],.012,Tn,6),s.plate([[.34,-3.08],[.631,-2.69],[1.88,-1.55],[1.83,-1.38],[.79,-1.72],[.416,-1.86]],.095,.104,w?x:p,ae),s.decal([[1.56,-1.83],[1.844,-1.564],[1.781,-1.41],[1.537,-1.5]],.099,w?p:x),s.decal([[.664,-2.567],[1.421,-1.882],[1.363,-1.827],[.64,-2.38]],.099,ft),s.rod([.32,.282,-2.93],[.477,.372,-2.08],.015,f),s.rod([.477,.372,-2.08],[.58,.387,-.78],.015,f),s.plate([[.45,-2.43],[.928,-1.91],[1.64,-1.23],[1.783,.42],[1.382,1.92],[.432,2.51]],.138,.36,m,ft,.1),!w){let v=_?1.2:1.02;s.loft([[-1.943,.357,.139,-.299,v],[-1.12,.465,.357,-.398,v],[.62,.528,.48,-.51,v],[1.87,.465,.339,-.383,v],[2.356,.411,.301,-.384,v]],ft,ae,oe),s.loft([[-1.927,.303,.103,-.24,v],[-1.518,.339,.139,-.249,v]],Ot),s.plate([[v-.415,-1.699],[v+.466,-1.345],[v+.521,.596],[v+.438,1.514],[v+.16,1.965],[v-.414,1.57]],.366,.292,x,g,.12),s.plate([[v-.422,-1.645],[v-.186,-1.59],[v+.34,-.855],[v+.357,.008],[v-.026,.804],[v-.446,.369]],.405,.19,p,m,.08),s.plate([[v-.433,.008],[v+.162,.157],[v+.396,.678],[v+.318,1.606],[v+.101,2.238],[v-.417,1.832]],.46,.278,p,m,.15),s.plate([[v-.242,.474],[v+.034,.508],[v+.084,1.574],[v-.204,1.829]],.467,.046,ft,ae);for(let R=0;R<7;R++)s.box(v-.085,.493,.673+R*.122,.242,.045,.057,R==1?u:oe,ae);s.decal([[v+.163,.687],[v+.213,.687],[v+.19,1.223],[v+.137,1.216]],.463,x),s.box(v+.465,.045,-1.65,.106,.17,.813,ft,Ot),s.tube(v+.469,.063,-2.47,-1.954,.053,.073,oe,8,Ot),s.tube(v+.469,.063,-2.52,-2.38,.058,.062,Ot,8,Ot)}if(!w&&!_){s.plate([[.679,-1.913],[1.466,-1.263],[4.887,2.215],[4.838,2.847],[2.914,2.145],[1.417,1.771],[.67,1.243]],.075,.191,ft,ae),s.plate([[1.206,-1.466],[1.632,-1.056],[4.819,2.24],[4.809,2.646],[3.664,2.118],[1.378,.752]],.146,.144,p,m,.026),s.plate([[1.41,.68],[3.104,1.569],[3.317,2.12],[1.36,1.603]],.111,.167,p,m,.033),s.plate([[3.167,1.619],[4.806,2.385],[4.791,2.793],[3.362,2.147]],.106,.134,x,g,.038),s.decal([[1.533,-1.143],[1.989,-.682],[3.794,1.216],[3.688,1.259],[1.533,-.905]],.15,x),s.decal([[2.209,-.104],[4.772,2.263],[4.758,2.56],[4.304,2.341],[2.215,.231]],.152,x),s.decal([[2.22,.348],[3.669,1.91],[3.293,1.654],[2.22,.543]],.153,f),s.decal([[3.784,1.538],[4.068,1.81],[4.067,2.194],[3.787,2.011]],.154,rn),s.decal([[3.926,1.687],[3.979,1.737],[3.977,2.135],[3.92,2.087]],.155,f),s.plate([[1.433,-1.176],[1.908,-.605],[2.402,.431],[2.162,1.528],[1.378,1.196]],.207,.119,m,oe,.072),s.decal([[1.648,-.549],[2.207,.372],[2.089,1.172],[1.642,.779]],.211,ft);for(let v=0;v<5;v++)s.decal([[1.69,.049+v*.15],[2.123,.44+v*.123],[2.109,.506+v*.123],[1.69,.112+v*.15]],.216,v===0?el:oe);if(s.plate([[2.037,.056],[2.32,.404],[2.382,2.083],[2.295,2.414],[2.098,2.03]],.188,.261,p,ft),s.box(2.236,.211,1.406,.123,.057,1.199,x,g),s.box(2.236,.215,1.04,.127,.057,.102,rn),s.box(2.236,.215,1.184,.127,.057,.05,el),s.plate([[.921,1.145],[1.437,1.398],[2.752,3.556],[2.695,3.788],[1.026,2.884]],.082,.159,m,ft),s.plate([[1.156,1.296],[1.465,1.479],[2.697,3.538],[2.61,3.616],[1.359,2.725]],.132,.07,p,m),s.decal([[1.532,2.05],[2.292,2.913],[2.646,3.517],[2.59,3.576],[1.735,2.936]],.135,x),s.decal([[1.381,2.343],[1.83,2.936],[1.581,2.776]],.137,ft),s.tube(4.796,.031,1.968,2.821,.04,.063,ft,8,u),s.box(4.809,.072,2.337,.12,.085,.273,L>0?Ae(16723217):u),i===0)for(let v of[1.845,2.504])s.box(v,-.169,.955,.129,.19,.91,oe,Ot),s.loft([[-.053,.013,-.234,-.252,v],[.236,.099,-.164,-.354,v],[1.757,.1,-.164,-.354,v]],rn,m,m),s.tube(v,-.259,1.433,1.83,.119,.096,ft,8,_i),s.tube(v,-.259,.492,.59,.102,.102,x,8)}if(w){s.plate([[.578,-1.74],[2.204,-.532],[3.232,.712],[2.912,1.873],[.717,2.254]],.132,.301,p,ft),s.plate([[2.054,.095],[4.959,-1.78],[4.758,-.937],[2.837,1.769],[1.882,1.31]],.139,.2,p,m),s.decal([[2.285,.031],[4.868,-1.65],[4.787,-1.386],[2.342,.431]],.145,x),s.decal([[2.468,1.139],[4.533,-.868],[4.384,-.598],[2.787,1.632]],.147,m),s.decal([[2.676,.515],[4.289,-.979],[3.648,-.279],[2.72,.718]],.147,f),s.plate([[4.686,-1.524],[5.018,-2.399],[4.878,-.531],[4.552,-.431]],.161,.193,x,g),s.rod([4.935,.134,-2.57],[4.826,.143,-.758],.044,u),s.plate([[.391,.684],[1.109,.372],[2.213,3.433],[1.883,3.547],[.482,2.816]],.256,.264,m,ae),s.decal([[.684,1.417],[1.939,3.071],[2.125,3.384],[1.892,3.445],[.911,2.515]],.259,x),s.loft([[-1.549,.112,.159,-.16,1.991],[-.837,.376,.27,-.267,2],[1.484,.313,.249,-.27,2.01]],p,ae,ft),s.loft([[-1.337,.121,.189,-.03,1.993],[-.682,.223,.322,.183,2],[1.257,.154,.279,.157,2.01]],x,g,ft),s.tube(2,.04,-2.357,-.918,.073,.106,m,8,Ot),s.tube(2,.04,-2.439,-2.076,.055,.093,Tn,8),s.plate([[.515,-1.375],[1.54,-.711],[1.752,.053],[.915,1.525],[.363,.432]],.399,.347,p,m),s.decal([[.841,-.706],[1.433,-.411],[1.432,.033],[.894,.854]],.411,m);for(let v=0;v<5;v++)s.box(1.094,.431,-.226+.104*v,.348,.053,.045,v%2?ft:u,ae);s.loft([[.183,.346,.443,-.161],[.926,.634,.61,-.517],[2.371,.584,.49,-.505]],p,m,Ot),s.rod([.293,.552,1.301],[.273,.441,2.171],.056,u)}else if(_){s.plate([[.639,-1.746],[2.8,-.962],[5.14,.509],[5.075,1.366],[2.063,1.738],[.815,1.61]],.155,.366,p,ae,.028),s.plate([[2.957,-.847],[5.111,.557],[5.069,1.147],[3.17,.32]],.177,.134,x,g),s.decal([[3.484,-.395],[4.411,.208],[4.282,.299],[3.487,-.153]],.179,f),s.decal([[3.206,.413],[4.921,1.196],[3.301,1.067]],.161,m),s.decal([[4.372,.121],[4.781,.388],[4.757,.922],[4.339,.756]],.183,rn),s.plate([[1.083,1.063],[1.866,.825],[4.102,2.654],[3.754,2.963],[1.232,2.515]],.172,.253,m,ae),s.decal([[1.919,1.319],[3.946,2.658],[3.701,2.857],[2.832,2.631]],.183,x),s.decal([[1.977,1.527],[2.632,2.613],[2.37,2.536]],.185,f),s.loft([[-1.462,.242,.204,-.162,2.7],[-.653,.487,.388,-.392,2.7],[.753,.463,.385,-.402,2.7],[1.771,.368,.288,-.317,2.7]],p,m,ft),s.plate([[2.438,-.869],[2.937,-.628],[2.964,1.028],[2.486,1.484]],.415,.176,ft,ae);for(let v=0;v<6;v++)s.box(2.7,.442,.001+v*.157,.373,.067,.084,v==0?u:oe);s.box(2.385,.37,.326,.092,.086,1.731,x,g),s.box(3.007,.37,.326,.092,.086,1.731,x,g);for(let v of[2.561,2.834])s.tube(v,0,-2.383,-.886,.136,.168,ft,8),s.tube(v,0,-2.854,-1.291,.093,.107,oe,8),s.tube(v,0,-2.996,-2.568,.138,.123,Ot,8),s.tube(v,0,-2.882,-2.793,.146,.146,_i,8);s.box(4.941,0,.664,.199,.376,1.603,ft,ae),s.box(4.947,.176,.342,.126,.119,.846,u,ae),s.plate([[1.337,-1.14],[2.53,-.986],[2.453,1.268],[1.425,1.931]],.327,.214,p,ae),s.decal([[1.774,-.982],[2.075,-.9],[2.098,1.241],[1.798,1.456]],.331,x),s.box(1.927,.32,-.542,.381,.074,.098,Ot)}let S=w?.914:_?1.715:1.177;s.at(S,.242,w?.45:.74,0,w?-.112:.035,w?.77:_?1.178:1.037,()=>{let v=w?1.91:_?1.4:1.65;s.plate([[0,-.27],[v,1.547],[v,2.111],[.451,1.602],[.022,1.516]],.055,.119,p,ft,.034);for(let R of[.058,-.066]){s.decal([[.19,.054],[v-.039,1.568],[v-.039,2.064],[v*.653,1.808]],R,x),s.decal([[.185,.315],[v*.627,1.769],[.247,1.511]],R,f),s.decal([[v*.777,1.272],[v*.86,1.364],[v*.86,1.977],[v*.777,1.931]],R+(R>0?.004:-.004),rn),s.decal([[v*.9,1.455],[v*.925,1.484],[v*.925,1.979],[v*.9,1.971]],R+(R>0?.004:-.004),f);let O=R+(R>0?.007:-.007);s.decal([[v*.32,1.23],[v*.529,1.643],[v*.439,1.598],[v*.355,1.45]],O,rn),s.decal([[v*.285,1.219],[v*.314,1.423],[v*.372,1.563],[v*.292,1.535]],O,x)}s.rod([v,.018,1.555],[v,.018,1.793],.023,u)}),s.box(.323,.39,1.177,.063,.146,.939,oe,ae),s.box(.326,.463,1.046,.044,.055,.457,u),s.box(.239,.286,2.137,.193,.067,.653,ft,ae);for(let v=0;v<3;v++)s.box(.241,.329,1.981+v*.093,.186,.048,.027,_i)});for(let L of an[n].thrusters)b(...L);return s.end()}function o1(n,t,{p:e,q:i,r:s,t:r,led:a,ink:o,hot:l,plume:c}){function h(p,m,x){let g=(f,w,_=w,b=10)=>n.loft(f.map(([E,A,I,L])=>[p+m*E,A*m,x+m*I,x+m*L]),w,_,_,b);g([[-1.61,.105,.076,-.117],[-.91,.413,.289,-.15],[.06,.492,.5,-.146],[1.14,.382,.332,-.067],[2.11,.113,.1,-.24]],Ot,ft),g([[-1.521,.076,.104,.025],[-.838,.372,.399,.102],[-.059,.449,.58,.19],[.564,.426,.563,.147],[1.077,.345,.302,.073]],il,il,12),g([[-.856,.385,.416,.121],[-.821,.387,.429,.123]],oe,oe,12),g([[.456,.441,.593,.139],[.524,.435,.586,.135]],Ot,Ot,12),g([[.932,.393,.425,.082],[1.44,.34,.337,.028],[2.467,.136,.102,-.2]],e,ft),g([[.991,.103,.434,.297],[1.447,.088,.345,.231],[2.304,.046,.149,.033]],s,r),n.both(()=>{n.rod([.108*m,x+.081*m,p-1.48*m],[.397*m,x+.244*m,p-.64*m],.024,Tn),n.rod([.41*m,x+.245*m,p-.587*m],[.438*m,x+.275*m,p+.594*m],.029,ft)})}function u(p,m,x,g,f,w=.129){n.box(p,m,x,g,.062,f*w+.078,Ot,oe);for(let _=0;_<f;_++)n.box(p,m+.04,x+(_-(f-1)*.5)*w,g*.83,.045,.063,_===0?a:_===1?_i:oe,ft)}function d(p,m,x,g,f,w){n.at(p,m,x,0,-.09,g,()=>{let _=f,b=w;n.plate([[0,-_*.4],[b,_*.45],[b*.93,_],[.06,_*.69]],.065,.129,e,ft,.034);for(let E of[.069,-.069])n.decal([[.016,-_*.37],[b*.955,_*.46],[b*.917,_*.91],[.405*b,_*.393]],E,s),n.decal([[.16*b,-_*.11],[.62*b,_*.531],[.134*b,_*.333]],E,o),n.decal([[b*.725,_*.314],[b*.812,_*.385],[b*.744,_*.775],[b*.652,_*.681]],E*1.05,rn);n.rod([b,.013,_*.459],[b*.96,.013,_*.702],.022,a)})}t===3&&(n.loft([[-4.32,.025,.033,-.025],[-3.16,.481,.161,-.173],[-2.136,.792,.357,-.281],[-.87,1.17,.429,-.352],[.02,1.329,.428,-.309],[1.47,.701,.263,-.219],[2.89,.042,.074,-.053]],e,ae,i),n.loft([[-4.381,.024,.031,-.031],[-3.8,.245,.117,-.115]],ft,Ot,oe),h(-1.368,.955,.327),n.both(p=>{n.plate([[.07,-4.135],[5.712,1.838],[5.503,2.605],[2.493,1.528],[.364,1.897]],.069,.176,i,Ot,.018),n.plate([[.164,-3.987],[5.615,1.864],[5.432,2.267],[3.435,1.43],[1.483,.867],[.329,-.176]],.139,.199,e,ae,.027),n.plate([[.225,.025],[2.08,-.837],[3.772,1.564],[2.417,2.53],[.42,1.51]],.102,.184,e,Ot),n.plate([[.107,.039],[1.004,1.66],[.09,2.871]],.105,.208,s,r),n.decal([[.49,-3.511],[5.457,1.808],[5.263,1.901],[.599,-3.13]],.145,s),n.decal([[1.161,-2.182],[3.94,.981],[3.329,.696],[1.116,-1.898]],.149,ft),n.decal([[2.662,-.436],[4.879,1.891],[4.19,1.627],[3.778,1.131]],.148,s),n.decal([[3.329,.032],[4.18,.936],[3.811,.72]],.152,o),n.plate([[3.748,1.562],[5.503,2.285],[5.449,2.539],[4.107,2.052]],.128,.133,ft,ae);for(let m=0;m<3;m++){let x=4.632+.158*m,g=1.36+.163*m;n.decal([[x,g],[x+.103,g+.112],[x+.008,g+.329],[x-.104,g+.227]],.164,m===0?o:a)}n.plate([[1.693,.162],[2.193,-.396],[3.599,1.411],[2.44,2.373],[2.019,1.511]],.192,.215,i,ft),n.decal([[2.082,.043],[2.243,.003],[3.347,1.377],[2.537,2.015]],.198,e),n.decal([[2.325,.733],[2.998,1.569],[2.593,1.884]],.203,o),n.decal([[2.528,2.113],[3.431,1.415],[3.537,1.443],[2.465,2.294]],.201,s),n.rod([5.527,.109,1.735],[5.591,.138,2.102],.038,p>0?a:Ae(16725323)),n.loft([[-2.563,.062,.202,.123,.656],[-1.635,.384,.368,-.224,.921],[-.11,.611,.48,-.389,.959],[1.24,.473,.409,-.342,.93],[1.574,.365,.321,-.329,.93]],e,Ot,ft),n.plate([[.764,-1.942],[1.228,-1.311],[1.613,.127],[1.374,.989],[.727,.317]],.431,.308,e,i,.135),n.decal([[.885,-1.442],[1.186,-1.097],[1.424,-.147],[.998,-.395]],.44,Ot),n.decal([[.961,-1.213],[1.127,-.964],[1.296,-.301],[1.207,-.337]],.445,s),n.plate([[.492,-.277],[.955,-.697],[1.41,.584],[1.187,1.61],[.656,1.392]],.529,.276,e,ae),u(.946,.538,.673,.523,7,.123),n.plate([[1.488,-1.034],[1.818,-.609],[2.031,1.758],[1.472,1.373]],.273,.385,ft,Ot),n.decal([[1.578,-.783],[1.736,-.539],[1.912,1.453],[1.73,1.34]],.281,s),n.tube(1.575,.106,-2.044,-.315,.071,.123,oe,8,Ot),n.tube(1.575,.106,-2.132,-1.873,.083,.084,ft,8,a),n.rod([.194,.115,-3.72],[.549,.247,-2.694],.027,a),n.rod([.349,.333,.78],[.113,.097,2.613],.027,s),n.box(.224,.273,1.83,.093,.061,.272,a)})),t===4&&(n.loft([[-5.48,.025,.014,-.019],[-3.972,.255,.199,-.216],[-2.032,.477,.346,-.338],[-.5,.657,.465,-.416],[1.858,.627,.507,-.483],[2.754,.484,.423,-.415]],e,i,ft,10),n.loft([[-5.584,.029,.026,-.031],[-4.559,.183,.141,-.157]],s,ft,r),h(-1.77,.927,.295),n.both(p=>{n.plate([[.161,-4.042],[.472,-3.066],[1.671,-3.56],[1.813,-3.342],[1.157,-2.21],[.354,-1.341]],.112,.133,e,i),n.decal([[.532,-2.723],[1.667,-3.465],[1.684,-3.303],[1.082,-2.568]],.117,s),n.plate([[.363,-2.146],[1.281,-1.23],[2.971,.411],[2.517,1.768],[.496,2.34]],.139,.298,i,ft),n.plate([[.39,-1.739],[1.33,-1.174],[2.607,.123],[1.483,1.067],[.373,.759]],.237,.235,e,ft),n.decal([[.473,-1.605],[1.353,-1.04],[2.427,.044],[1.943,-.082]],.242,s),n.plate([[.344,-1.338],[1.029,-.76],[1.464,.496],[1.08,1.317],[.558,1.817]],.362,.405,e,ae,.128),u(.863,.379,.266,.388,6),n.plate([[.391,.417],[1.176,.531],[2.023,2.26],[1.446,3.661],[.622,2.226]],.261,.217,e,i),n.decal([[.754,.999],[1.212,1.034],[1.764,2.202],[1.45,3.349]],.266,s),n.decal([[1.17,1.916],[1.531,2.364],[1.451,2.923]],.271,o),n.at(1.963,.187,.761,-Math.PI/2,0,0,()=>{n.hoop(0,0,0,.895,.182,.119,ft,32),n.hoop(0,0,.121,.839,.098,.024,s,36),n.hoop(0,0,.098,.71,.045,.025,a,36),n.tube(0,0,-.196,.168,.238,.173,oe,12,e);for(let m=0;m<4;m++)n.at(0,0,0,0,0,m*Ht/4+.374,()=>{n.rod([.151,0,.074],[.758,0,.084],.052,Tn),n.hoop(0,0,.15,.81,.034,.011,a,7,.1,.76)});n.tube(0,0,.17,.218,.135,.113,Ot,12,a)}),n.plate([[2.496,-.11],[4.738,-2.177],[4.666,-1.489],[3.058,.789],[2.61,.916]],.156,.188,e,ae),n.plate([[2.736,.661],[5.184,-.331],[5.027,.865],[3.121,1.461]],.183,.188,e,ft),n.plate([[2.85,1.24],[4.794,1.013],[4.321,1.758],[3.176,2.046]],.135,.166,i,ae),n.decal([[3.307,-.762],[4.677,-2.053],[4.579,-1.681],[3.307,-.358]],.162,s),n.decal([[3.35,.591],[5.099,-.243],[5.06,.262],[3.384,.984]],.19,s),n.decal([[3.54,1.031],[4.941,.47],[4.829,.691]],.196,o),n.decal([[3.336,1.719],[4.601,1.129],[4.279,1.664]],.139,s),n.rod([5.116,.2,-.173],[5.019,.189,.76],.039,a),n.loft([[-2.738,.039,.099,.008,2.974],[-1.671,.211,.243,-.161,2.98],[-.204,.391,.394,-.303,2.98],[1.351,.41,.443,-.296,2.98],[2.246,.318,.327,-.196,2.98]],e,i,oe),n.loft([[-2.624,.059,.164,.044,2.981],[-1.377,.181,.327,.151,2.98],[-.3,.233,.452,.291,2.98],[.394,.136,.433,.296,2.98]],s,r,ft),n.tube(2.982,.076,-3.394,-2.018,.048,.096,Ot,8,_i),n.tube(2.982,.076,-3.423,-3.167,.061,.073,a,8),u(2.982,.451,1.175,.446,6),d(3.191,.282,.777,.65,1.936,1.033),d(.531,.295,1.129,1.24,2.274,1.457),n.rod([.195,.176,-4.096],[.448,.291,-2.055],.021,s),n.box(.281,.502,1.36,.128,.105,1.059,ft),n.box(.279,.56,1.329,.055,.053,.662,a)})),t===5&&(n.loft([[-3.969,.066,.057,-.115],[-2.966,.515,.197,-.203],[-1.433,.779,.487,-.547],[.679,.822,.581,-.507],[1.542,.567,.467,-.329],[2.417,.222,.19,-.203]],e,ft,i),n.loft([[-4.056,.077,.054,-.095],[-3.429,.344,.144,-.178]],i,Ot,ae),h(-.992,1.153,.418),n.both(p=>{n.plate([[.372,-2.456],[1.968,-3.003],[2.594,-.718],[2.202,1.479],[.569,1.96]],.205,.422,ft,ae),n.plate([[.49,-1.961],[1.434,-2.437],[1.791,1.657],[.562,.963]],.346,.252,s,r);for(let m=0;m<3;m++)n.box(.866,.391,-1.422+m*.246,.501,.066,.106,m===0?a:td,ft);n.plate([[1.994,-1.662],[4.996,-.096],[5.081,1.819],[3.656,1.783],[1.924,1.211]],.131,.329,ft,Ot),n.plate([[2.18,-1.56],[4.886,-.081],[4.918,.484],[3.258,.795],[2.215,.192]],.22,.19,e,i),n.plate([[2.393,.346],[4.913,.232],[4.921,1.581],[3.403,1.469],[2.38,1.017]],.206,.214,e,i),n.decal([[2.682,-1.167],[4.82,-.044],[4.824,.253],[3.582,-.113]],.227,s),n.decal([[3.179,.771],[4.809,.314],[4.821,1.435],[3.969,1.32]],.212,s),n.decal([[3.793,.831],[4.792,.441],[4.806,.639]],.218,o);for(let m=0;m<3;m++)n.box(4.09+.222*m,.235,.95,.097,.037,.43,m!==2?rn:_i);n.plate([[2.037,1.276],[3.532,1.393],[4.004,2.683],[3.214,2.74],[2.084,2.172]],.089,.2,i,ae),n.decal([[2.622,1.51],[3.366,1.556],[3.786,2.58],[3.37,2.58]],.096,s),n.box(4.922,.059,.834,.207,.301,2.017,ft,Ot),n.box(4.93,.23,.229,.126,.086,.556,a),n.rod([4.984,.058,1.418],[4.962,.094,1.907],.041,p>0?a:Ae(16734772)),n.loft([[-4.98,.248,.231,-.215,1.77],[-3.51,.46,.377,-.372,1.77],[-.936,.638,.636,-.497,1.77],[.847,.73,.688,-.618,1.77],[2.684,.591,.57,-.53,1.77]],e,i,ft,8),n.plate([[1.423,-4.314],[1.79,-4.778],[2.144,-4.183],[2.33,-1.462],[2.058,-.92],[1.358,-1.74]],.457,.406,i,oe),n.decal([[1.563,-4.013],[1.779,-4.378],[1.988,-3.98],[2.02,-1.936],[1.551,-2.325]],.464,s),n.decal([[1.742,-3.97],[1.8,-3.962],[1.841,-2.478],[1.711,-2.532]],.469,a),n.tube(1.77,.014,-5.763,-4.226,.146,.212,ft,10,Ot);for(let m of[1.58,1.96])n.box(m,.014,-5.272,.132,.36,1.391,Tn,ae),n.box(m,.215,-5.269,.103,.047,1.063,s),n.box(m,.241,-5.521,.05,.009,.315,a);n.tube(1.77,.014,-5.82,-5.655,.093,.108,oe,10,a),n.plate([[1.211,-1.479],[1.951,-2.129],[2.471,-1.049],[2.469,1.496],[1.406,1.979],[1.09,.483]],.669,.31,e,ft),n.decal([[1.414,-1.485],[1.927,-2.009],[2.321,-1.085],[2.123,-.496]],.677,s),n.decal([[1.464,-1.06],[2.133,-.214],[1.432,-.448]],.677,o),u(1.745,.704,.524,.797,8,.151),n.box(1.785,.601,1.954,.884,.204,.893,ft,Ot);for(let m=0;m<4;m++)n.box(1.784,.71,1.604+m*.201,.722,.049,.078,m===0?a:oe);n.box(2.427,.156,.141,.222,.454,3.697,i,ae),n.box(2.429,.429,-.031,.161,.129,2.801,s,r);for(let m=0;m<3;m++)n.box(2.429,.505,-1.146+m*.248,.085,.038,.142,m===0?el:a);d(1.158,.477,1.225,1.316,2.298,1.535),d(2.453,.289,1.087,.797,1.862,1.127),n.plate([[.123,.659],[1.337,-.048],[1.59,2.341],[.236,2.899]],.323,.287,i,ft),n.decal([[.683,1.279],[1.163,.923],[1.174,2.244],[.469,2.514]],.331,s),n.rod([.409,.143,-3.039],[.672,.348,-1.365],.039,s),n.box(.346,.436,1.893,.157,.134,.613,a)}))}function l1(n,t,e,i,{p:s,q:r,r:a,t:o,led:l,ink:c}){let[h,u,d,p,m,x]=nl[t],g=Ae([4710399,5045225,16743698,16742590,11366911,16759619][e]);n.both(()=>{(t!==e||t>2)&&n.at(h,u,d,0,0,0,()=>{n.box(0,.018,.003,.38,.239,1.366,ft,Ot),n.plate([[-.194,-.612],[.15,-.651],[.231,-.191],[.202,.547],[-.124,.686],[-.228,.42]],.211,.238,s,ae,.125),n.box(.011,.227,.231,.26,.047,.521,Ot);for(let f=0;f<4;f++)n.box(.012,.258,.052+.118*f,.214,.041,.063,f===0?g:oe);if(n.box(.01,.223,-.421,.308,.051,.117,a,o),e===0)n.tube(0,.086,-1.746,-.401,.087,.128,oe,8,Ot),n.tube(0,.086,-1.891,-1.54,.11,.11,Ot,8,g),n.tube(0,.086,-1.637,-1.554,.122,.119,g,8),n.box(0,.194,-.987,.06,.054,.687,g);else if(e===1){for(let f of[-1,1])n.box(f*.115,.083,-1.39,.087,.157,1.89,r,Ot),n.box(f*.114,.172,-1.291,.047,.036,1.743,g);n.tube(0,.071,-2.511,-.531,.037,.083,ft,8,g);for(let f=0;f<3;f++)n.box(0,.182,-.875-.185*f,.338,.083,.082,oe)}else if(e===2){n.tube(0,.087,-1.182,-.439,.214,.209,ft,10,Ot),n.tube(0,.087,-1.861,-1.035,.158,.201,oe,10,Ot),n.tube(0,.087,-1.967,-1.557,.193,.191,Ot,10,g);for(let f=0;f<3;f++)n.tube(0,.087,-.792-.164*f,-.718-.164*f,.23,.23,f===1?g:_i,10);n.box(0,.311,-.799,.091,.043,.414,el)}else if(e===3){n.tube(0,.069,-1.123,-.413,.244,.218,ft,8);for(let f=0;f<5;f++){let w=.165*Math.cos(f*Ht/5),_=.063+.165*Math.sin(f*Ht/5);n.tube(w,_,-1.53,-.755,.073,.077,oe,7,g),n.tube(w,_,-1.394,-1.346,.08,.08,g,7)}n.tube(0,.067,-1.239,-1.105,.261,.264,a,10),n.tube(0,.068,-.927,-.865,.251,.247,g,10)}else if(e===4){n.tube(0,.119,-1.791,-.533,.068,.148,g,9);for(let f=0;f<5;f++){let w=-.707-f*.198,_=.22-f*.017;n.hoop(0,.117,w,_,.068,.048,f%2?g:_i,11)}n.tube(0,.119,-1.896,-1.587,.066,.082,Tn,8,g),n.hoop(0,.117,-.739,.312,.041,.047,g,14)}else{n.tube(0,.09,-2.18,-.417,.092,.186,Ot,10,g),n.tube(0,.09,-2.19,-1.35,.084,.154,g,10);for(let f of[-1,1])n.box(f*.134,.131,-1.341,.114,.21,1.821,r,ft),n.box(f*.103,.242,-1.429,.054,.031,1.413,g);for(let f=0;f<3;f++)n.hoop(0,.102,-1.698+f*.324,.212,.045,.055,f===1?g:_i,10)}}),!(t===0&&i===0)&&n.at(p,m,x,0,0,0,()=>{if(n.box(0,.021,0,.217,.298,.826,oe,Ot),i===0)for(let f of[-1,1])n.loft([[-1.046,.023,-.105,-.151,f*.15],[-.76,.107,-.025,-.233,f*.15],[.709,.118,-.016,-.251,f*.15]],rn,r,oe,7),n.tube(f*.15,-.125,.541,.821,.134,.113,ft,8,_i),n.tube(f*.15,-.125,-.677,-.586,.131,.134,a,8);else if(i===1)n.loft([[-1.747,.025,-.112,-.173],[-1.336,.237,.092,-.383],[.65,.263,.117,-.413],[1.07,.206,.071,-.342]],s,ft,r,10),n.tube(0,-.143,-1.427,-1.298,.223,.255,a,10),n.tube(0,-.143,-1.126,-1.049,.263,.267,_i,10),n.tube(0,-.143,.815,1.19,.241,.168,Ot,10,Ae(16746001)),n.plate([[-.394,1.107],[0,.139],[.393,1.106]],-.093,.066,a,ae);else{n.tube(0,-.136,-.621,.836,.215,.214,ft,12,l);for(let f=0;f<5;f++)n.hoop(0,-.136,-.521+f*.267,.287,.099,.066,f%2?Ae(5700346):r,12);n.tube(0,-.137,-.896,-.533,.099,.183,Tn,10,l)}})})}var He=new F,c1=(n,t,e,i)=>Math.max(0,Math.min(255,n))|Math.max(0,Math.min(255,t))<<8|Math.max(0,Math.min(255,e))<<16|i<<24,ed=n=>"#"+n.toString(16).padStart(6,"0"),rl=class{constructor(t,e){this.software=!0,this.view=e,this.canvas=t,this.c=t.getContext("2d",{alpha:!1}),this.layer=document.createElement("canvas"),this.out=this.layer.getContext("2d"),this.draw=i=>{i.isMesh&&i.geometry?.attributes.paint&&this.drawMesh(i)}}setClearColor(){}setPixelRatio(t){this.ratio=t}setSize(t,e){let i=Math.min(this.ratio,Math.sqrt(97e4/(t*e)));this.w=this.canvas.width=this.layer.width=Math.ceil(t*i),this.h=this.canvas.height=this.layer.height=Math.ceil(e*i),this.depth=new Float32Array(this.w*this.h),this.img=this.out.createImageData(this.w,this.h),this.rgba=new Uint32Array(this.img.data.buffer)}render(t,e){let{c:i,w:s,h:r,view:a}=this;t.updateMatrixWorld(!0),e.updateMatrixWorld(!0);let o=a.sky.material.uniforms,l=o.sky.value?.image;if(l?.naturalWidth){let c=o.scale.value,h=o.offset.value;i.save(),i.translate(.5*s,.5*r),i.rotate(-o.bank.value),i.drawImage(l,(-.5-h.x)*s/c.x,(-.5+h.y)*r/c.y,s/c.x,r/c.y),i.restore(),o.combat.value&&(i.fillStyle=o.boost.value?"#09386063":"#1020352e",i.fillRect(0,0,s,r))}else i.fillStyle="#071427",i.fillRect(0,0,s,r);this.rgba.fill(0),this.depth.fill(0),t.traverseVisible(this.draw),this.out.putImageData(this.img,0,0),i.drawImage(this.layer,0,0),a.hero.visible&&this.engines()}engines(){let{c:t,w:e,h:i,view:s}=this,r=ni[s.paint],a=ed(r[4]),o=ed(r[5]),l=s.hero.matrixWorld;if(!(l.elements[10]<0)){t.save(),t.globalCompositeOperation="lighter";for(let c of s.thrusters){He.set(c.x,c.y,c.z).applyMatrix4(l);let h=.5*e-i*He.x/He.z,u=.5*i+i*He.y/He.z,d=Math.max(1,i*c.r*s.hero.scale.x/-He.z);He.set(c.x,c.y,c.z+c.jet.scale.y*.85).applyMatrix4(l);let p=.5*e-i*He.x/He.z-h,m=.5*i+i*He.y/He.z-u,x=Math.max(2*d,Math.hypot(p,m));t.save(),t.translate(h,u),t.rotate(Math.atan2(m,p));let g=t.createLinearGradient(0,0,x,0);g.addColorStop(0,"#fff"),g.addColorStop(.24,a+"f2"),g.addColorStop(.69,o+"5b"),g.addColorStop(1,o+"00"),t.fillStyle=g,t.beginPath(),t.moveTo(0,-d*.92),t.lineTo(x,0),t.lineTo(0,d*.92),t.closePath(),t.fill();let f=t.createRadialGradient(0,0,0,0,0,d*3.53);f.addColorStop(0,"white"),f.addColorStop(.29,a+"a6"),f.addColorStop(.53,o+"44"),f.addColorStop(1,o+"00"),t.fillStyle=f,t.fillRect(-d*4,-d*4,d*8,d*8),t.restore()}t.restore()}}drawMesh(t){let e=t.material.uniforms,i=e.fade.value;if(i<.03)return;let{w:s,h:r}=this,a=t.matrixWorld.elements,o=1/Math.hypot(a[0],a[1],a[2]),l=t.geometry.boundingSphere;He.copy(l.center).applyMatrix4(t.matrixWorld);let c=l.radius/o;if(-He.z+c<=.03||Math.abs(He.x)>c+(c-He.z)*.5*s/r||Math.abs(He.y)>c+(c-He.z)*.5)return;let h=t.geometry.attributes,u=h.position.array,d=h.normal.array,p=h.paint.array,m=e.sunlight.value,x=e.sunDir.value,g=e.skyLight.value,f=e.fogColor.value,w=1/Math.hypot(x.x,x.y,x.z),_=x.x*w,b=x.y*w,E=x.z*w,A=e.ground.value,I=e.mist.value,L=e.hit.value,S=this.rgba,v=this.depth;for(let R=0,O=0;R<u.length;R+=9,O+=12){let B=u[R],z=u[R+1],q=u[R+2],G=-(a[2]*B+a[6]*z+a[10]*q+a[14]);if(G<=.031)continue;G=1/G;let K=.5*s-.5+(a[0]*B+a[4]*z+a[8]*q+a[12])*r*G,k=.5*r-.5-(a[1]*B+a[5]*z+a[9]*q+a[13])*r*G;B=u[R+3],z=u[R+4],q=u[R+5];let tt=-(a[2]*B+a[6]*z+a[10]*q+a[14]);if(tt<=.031)continue;tt=1/tt;let st=.5*s-.5+(a[0]*B+a[4]*z+a[8]*q+a[12])*r*tt,ht=.5*r-.5-(a[1]*B+a[5]*z+a[9]*q+a[13])*r*tt;B=u[R+6],z=u[R+7],q=u[R+8];let Ut=-(a[2]*B+a[6]*z+a[10]*q+a[14]);if(Ut<=.031)continue;Ut=1/Ut;let Kt=.5*s-.5+(a[0]*B+a[4]*z+a[8]*q+a[12])*r*Ut,$t=.5*r-.5-(a[1]*B+a[5]*z+a[9]*q+a[13])*r*Ut;if(Math.max(K,st,Kt)<0||Math.min(K,st,Kt)>=s||Math.max(k,ht,$t)<0||Math.min(k,ht,$t)>=r)continue;let Qt=(st-K)*($t-k)-(Kt-K)*(ht-k);if(Math.abs(Qt)<.25)continue;let Y=((tt-G)*($t-k)-(Ut-G)*(ht-k))/Qt,$=((st-K)*(Ut-G)-(Kt-K)*(tt-G))/Qt,dt=p[O+3],Dt=A?at(((k/r-.5)/G-2)/6):0,mt=p[O],Bt=p[O+1],_e=p[O+2];if(dt<2.5){B=d[R],z=d[R+1],q=d[R+2];let te=(a[0]*B+a[4]*z+a[8]*q)*o,re=(a[1]*B+a[5]*z+a[9]*q)*o,T=(a[2]*B+a[6]*z+a[10]*q)*o,y=(.5*s-K)/r,N=k/r-.5,W=(y*te+N*re+T)/Math.sqrt(1+y*y+N*N);W<0&&(te=-te,re=-re,T=-T,W=-W);let Z=Math.max(0,te*_+re*b+T*E),X=re*.5+.5,xt=(1-W)**3,nt=2*W*re-N,bt=at(2*W*Z-(_*y+b*N+E))**24*(dt?.62:.34)+xt*(.12+Z*.49),j=.328*(1-X),ot=(nt>.02?dt?.068:.019:0)+xt*.106;if(mt=mt*(j+g.x*X+Z*.58)+bt+g.x*ot+.044*Z,Bt=Bt*(j+g.y*X+Z*m.y*.57)+bt*m.y+g.y*ot,_e=_e*(j+.061+g.z*X+Z*m.z*.5)+bt*m.z+g.z*ot,dt>1.5){let Ct=Math.max(0,1-Math.abs(nt-.14))**12;mt=mt*.29+.06+Ct*.77+xt*.36,Bt=Bt*.36+(nt>.02?.26:.1)+Ct*.51+xt*.47,_e=_e*.47+(nt>.02?.4:.17)+Ct*.31+xt*.38}}else mt+=.06,Bt+=.06,_e+=.06;let C=Math.min(.96,I+Dt*.37),me=c1(255*(mt+(f.x-mt)*C+L),255*(Bt+(f.y-Bt)*C+L*.79),255*(_e+(f.z-_e)*C+L*.56),Math.round(255*i*(1-Dt))),vt;ht<k&&(vt=K,K=st,st=vt,vt=k,k=ht,ht=vt,vt=G,G=tt,tt=vt),$t<ht&&(vt=st,st=Kt,Kt=vt,vt=ht,ht=$t,$t=vt,vt=tt,tt=Ut,Ut=vt),ht<k&&(vt=K,K=st,st=vt,vt=k,k=ht,ht=vt,vt=G,G=tt,tt=vt);let Pt=Math.max(0,Math.ceil(k)),yt=Math.min(r-1,Math.floor($t)),ge=(Kt-K)/($t-k),_t=(st-K)/(ht-k||1),zt=(Kt-st)/($t-ht||1);for(let te=Pt;te<=yt;te++){let re=K+ge*(te-k),T=te<ht?K+_t*(te-k):st+zt*(te-ht),y=Math.max(0,Math.ceil(Math.min(re,T))),N=te*s+Math.min(s-1,Math.floor(Math.max(re,T))),W=G+(y-K)*Y+(te-k)*$;for(let Z=te*s+y;Z<=N;Z++,W+=Y)W>=v[Z]&&(v[Z]=W,S[Z]=me)}}}};var h1=`
  varying vec2 u;
  void main(){u=uv;gl_Position=vec4(position.xy,.999,1.);}
`,u1=`
 uniform sampler2D sky;
 uniform vec2 scale, offset;
 uniform float bank,aspect,phase,boost,night,combat,flare;
 uniform vec2 star;
 varying vec2 u;
 void main(){
   vec2 p=u-.5;
   p.x*=aspect;
   p=mat2(cos(bank),-sin(bank),sin(bank),cos(bank))*p;
   p.x/=aspect;
   vec2 uv=.5+p*scale+offset;
   vec3 c=texture2D(sky,uv).rgb;
   vec2 delta=(uv-star)*vec2(1.777,1.);
   float dist=length(delta);
   float flicker=.92+.08*sin(phase*1.72);
   vec3 sun=mix(vec3(1.,.68,.33),vec3(.52,.58,1.),night);
   c+=sun*(.023/(dist+.042)+.08*exp(-abs(delta.y)*260.))*flicker*flare;
   vec2 q=(uv-.5)*vec2(1.777,1.);
   float d=length(q);
   vec2 neg=(star-.5)*vec2(1.777,1.);
   c+=vec3(.22,.7,.94)*(.07*(1.-smoothstep(.11,.13,length(q+neg*.65)))+.04*(1.-smoothstep(.046,.054,length(q+neg*.8))))*flare;
   c+=vec3(.40,.28,.22)*.06*(1.-smoothstep(.08,.32,length(q+neg*1.3)))*flare;
   c*=1.-.31*smoothstep(.47,1.13,d);
   c=mix(c,c*vec3(.83,.87,.94)+vec3(.004,.027,.047),combat*.97);
   c=mix(c,c*vec3(.59,.72,1.)+vec3(.0,.054,.12),boost);
   gl_FragColor=vec4(c,1.);
 }`,d1=[{sun:[1,.77,.55],ambient:[.744,.83,.99],fog:[.96,.724,.533],dir:[.74,.81,-.47],star:[.765,.582],flare:.41},{sun:[.99,.572,.69],ambient:[.517,.67,.98],fog:[.456,.375,.772],dir:[-.91,.64,-.21],star:[.489,.523],flare:.18},{sun:[1,.53,.31],ambient:[.689,.682,.817],fog:[.989,.415,.25],dir:[.14,1.1,-.47],star:[.5,.765],flare:0}],o2=new F,sr=(n,t,e,i,s=new F)=>s.set((n-.5)*i*e,(.5-t)*e,-e),f1=`
  varying vec2 shUV;
  void main(){
    shUV=uv;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,p1=`
  varying vec2 shUV;
  uniform vec3 tint, whitecore;
  uniform float tick, power;
  void main(){
    float d=abs(shUV.x-.5)*2.;
    float y=shUV.y;
    float fade=1.-y;
    float heat=1.-smoothstep(.0,.85,y);
    float spark=sin(y*44.-tick*22.)*.075*heat;
    float w=.37+.22*heat+spark;
    float core=exp(-d*d/(w*w*.3));
    float light=exp(-d*d/(w*w*.95));
    vec3 c=tint*(.34+light*.49)+whitecore*(core*.86+heat*.59);
    gl_FragColor=vec4(c,min(1.,(light*1.4+core*.4+exp(-d*d*3.)*.31)*fade*fade*power));
  }`;function id(n){let t=new ji(1,1),e=new ke({vertexShader:f1,fragmentShader:p1,uniforms:{tint:{value:new Yt(n[5]).convertLinearToSRGB()},whitecore:{value:new Yt(n[4]).convertLinearToSRGB()},tick:{value:0},power:{value:1}},side:li,transparent:!0,blending:Js,depthWrite:!1});return new De(t,e)}var m1=()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.085,.92],[.21,.439],[.42,.136],[.7,.043],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new Nr(n)};function Nc(n,t,e,i,s,r,a){let o=new Ys({map:t,color:e,blending:Js,depthWrite:!1,transparent:!0}),l=new Lr(o);return l.position.set(s,r,a),l.scale.set(i,i,1),n.add(l),l}var al=class{constructor(t){let e={antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1},i;try{i=t.getContext("webgl2",e),i&&(this.renderer=new $o({canvas:t,context:i,...e}))}catch{}if(!this.renderer){if(i){let s=t.cloneNode(!1);t.replaceWith(s),t=s}this.renderer=new rl(t,this)}this.renderer.setClearColor(463909),this.scene=new Ir,this.camera=new Ze(2*Math.atan(.5)*180/Math.PI,1,.03,180),this.env=Qu(),this.elapsed=0,this.models=new Map,this.nebula=m1(),this.textures=[],this.waiting=[],this.ready=this.loadSky(0),this.sky=new De(new ji(2,2),new ke({vertexShader:h1,fragmentShader:u1,depthTest:!1,depthWrite:!1,uniforms:{sky:{value:this.textures[0]},scale:{value:new Wt},offset:{value:new Wt},bank:{value:0},aspect:{value:1},phase:this.env.phase,boost:{value:0},combat:{value:0},night:{value:0},star:{value:new Wt},flare:{value:.4}}})),this.sky.renderOrder=-999,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.setLevel(0),this.setCraft(0,0)}loadSky(t,e=0){if(this.waiting[t]&&!e)return this.waiting[t];let i=RAW["sky"+t],s=new Promise((r,a)=>{new Br().load(i,o=>{this.textures[t]=o,this.level===t&&this.sky&&(this.sky.material.uniforms.sky.value=o),r(o)},void 0,()=>{if(e<1){setTimeout(()=>this.loadSky(t,1).then(r,a),720);return}this.waiting[t]=null,t===0?a(new Error("Missing first sky")):r(null)})});return this.waiting[t]=s,s}setLevel(t){this.level=t,this.textures[t]||this.loadSky(t);let e=d1[t],i=this.sky.material.uniforms;this.env.skyLight.value.set(...e.ambient),this.env.sunlight.value.set(...e.sun),this.env.sunDir.value.set(...e.dir),this.env.fogColor.value.set(...e.fog),i.sky.value=this.textures[t]||this.textures[0]||null,i.star.value.set(...e.star),i.night.value=+(t===1),i.flare.value=e.flare}setCraft(t,e,i={}){let{gun:s=t,payload:r=[0,0,0,1,2,1][t]}=i;if(this.type===t&&this.paint===e&&this.gun===s&&this.payload===r)return;this.type=t,this.paint=e,this.gun=s,this.payload=r,this.hero&&this.scene.remove(this.hero);let a=[t,e,s,r].join("-");if(!this.models.has(a)){if(this.models.size>=9){let p=this.models.keys().next().value;this.models.get(p).model.traverse(m=>{m.isMesh&&m.geometry.dispose(),m.material?.dispose()}),this.models.delete(p)}let l=ps(sl(t,e,s,r),this.env);l.material.uniforms.livery.value=e,l.material.uniforms.enamel.value.setHex(ni[e][0]).convertLinearToSRGB();let c=[];for(let[p,m,x,g]of an[t].thrusters){let f=Nc(l,this.nebula,ni[e][4],g*6.6,p,m,x+.055),w=Nc(l,this.nebula,ni[e][5],g*12,p,m,x+.14);w.scale.y=g*2.1;let _=id(ni[e]);l.add(_);let b=id(ni[e]);l.add(b),c.push({jet:_,jet2:b,x:p,y:m,z:x,r:g,sprite:f,streak:w})}let[h,u,d]=an[t].tips;for(let p of[-1,1])Nc(l,this.nebula,p>0?16728865:4907007,.635,p*h,u+.059,d-.124);this.models.set(a,{model:l,thrusters:c})}let o=this.models.get(a);this.hero=o.model,this.thrusters=o.thrusters,this.scene.add(this.hero)}resize(t,e,i){this.width=t,this.height=e,this.aspect=t/e,this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}showSky(t=0,e=0,i=0,s=0,r=0){let a=this.sky.material.uniforms,o=this.aspect/(16/9),l=1-.039-.087*r-.044*s;a.aspect.value=this.aspect,a.bank.value=t,a.scale.value.set(Math.min(1,o)*l,Math.min(1,1/o)*l),a.offset.value.set(e,i),a.boost.value=s,a.combat.value=r}soot(t,e=1,i=0){for(let{jet:s,jet2:r,r:a,x:o,y:l,z:c,sprite:h,streak:u}of this.thrusters){let d=a*e*(i===1?5.3:i===2?24:18)*(1+.048*Math.sin(52*t+o)+.026*Math.cos(71*t));for(let p of[s,r])p.rotation.set(Math.PI*.5,p===s?0:Math.PI*.5,0,"XYZ"),p.position.set(o,l,c+.012+d*.5),p.scale.set(a*3.95,d,1),p.material.uniforms.tick.value=t,p.material.uniforms.power.value=Math.min(2,e*(i===1?.66:.71));u.material.opacity=.44*e,h.material.opacity=.62*e+.18*Math.sin(t*48+o)}}menu(t,e={}){let i=this.elapsed+=t,s=e.mouseX||0,r=e.mouseY||0,a=1.8,o=this.hero,l=e.hangar||0,c=this.aspect,h=(e.scale||1)*Math.min(1,c/1.68)*(1-.114*l),u=e.x??.676+Math.cos(i*.291)*.005+s*.012,d=e.y??.519+Math.sin(i*.741)*.011+r*.014,p=e.yaw??-1.21+Math.sin(i*.23)*.065+s*.091,m=e.pitch??.227+Math.cos(i*.45)*.021-r*.062,x=e.roll??-.33+Math.sin(i*.312)*.039-s*.03;sr(u,d,a,c,o.position),o.rotation.set(m,p,x,"YXZ"),o.scale.setScalar(.077*a*h),o.material.uniforms.hit.value=0,this.soot(i,1-.52*l,l>.65?1:0),this.showSky(Math.sin(i*.163)*.004,(e.portrait?.177:0)+.006*s+Math.sin(i*.083)*.004,-.008*r+Math.cos(i*.091)*.004),this.env.phase.value=i,this.renderer.render(this.scene,this.camera)}};var It=1250594,bi=593691,on=13572148,nd=16724771,sd=7344934,Hi=4267314,pe=Ii(4277334),ms=Ii(8819366),Be=Ii(14261841),Fc=13947091,Pi=Ae(16719958),An=Ae(16736291),Oc=Ae(16771796),En=Ae(11224063),Kr=6437294;function ln(n,t,e,i,s,r,a=pe){n.tube(t,e,i-s*1.356,i,s*1.15,s*1.2,It,14),n.tube(t,e,i-.09*s,i+.24*s,s*1.234,s*1.016,a,14,bi),n.tube(t,e,i+.255*s,i+.4*s,s*.795,s*.72,r,14,Oc),n.hoop(t,e,i+.37*s,s*.897,s*.14,s*.057,r,14)}function rd(){let n=new Vi,t=15922683,e=Ii(5268868),i=Ae(2345471),s=16732699;return n.loft([[-1.98,.049,.12,-.07],[-.65,.49,.42,-.23],[.42,.558,.49,-.31],[1.09,.28,.195,-.17]],t,It,e),n.loft([[-1.58,.078,.195,.13],[-.51,.31,.549,.285],[.5,.29,.532,.247],[.79,.11,.42,.218]],pe,bi,It),n.rod([0,.557,-.38],[0,.526,.464],.065,i),n.both(()=>{n.at(.23,0,0,0,0,.07,()=>{n.plate([[.03,-1.26],[2.12,.672],[2.326,1.275],[.54,.508],[.04,.916]],.14,.36,t,e),n.plate([[1.421,.08],[2.15,.693],[2.307,1.343],[1.603,1.017]],.177,.144,s,It),n.plate([[.644,-.53],[1.936,.863],[.529,.425]],.193,.194,e,It)}),n.tube(.594,0,-.897,.779,.142,.337,It,8),n.tube(.594,0,.42,1.102,.344,.301,e,8,bi),n.tube(.594,0,1.117,1.194,.22,.176,i,8,Oc),n.at(.761,.255,.345,0,0,.665,()=>{n.plate([[0,-.4],[.476,.326],[.51,.936],[.013,.551]],.053,.14,s,It)})}),n.end()}function ol(n,t=0){let e=new Vi;if(n==="scout"||n==="talon"){let i=n==="talon",s=i?16736288:on,r=i?An:Pi;e.loft([[-1.88,.18,.24,-.18],[-.548,.731,.548,-.451],[.671,.618,.551,-.361],[1.448,.24,.081,-.119]],pe,It,It),ln(e,0,.09,1.412,.398,r,It),e.both(a=>{e.at(.242,0,0,0,0,i?.657:.253,()=>{e.plate([[.014,-.846],[1.818,-1.543],[2.54,-1.561],[1.839,.179],[.565,.818]],.157,.486,It,bi),e.plate([[.286,.058],[1.929,-1.051],[2.556,-1.57],[1.88,.256],[.562,.957]],.265,.459,s,sd),e.rod([1.112,.025,.73],[2.062,.048,.07],.066,r),e.plate([[.356,.084],[1.776,-.684],[1.36,.205],[.546,1.015]],.342,.432,pe,It)}),e.at(.43,0,0,0,0,i?-.96:-.294,()=>{e.plate([[.02,-.16],[1.601,-.89],[1.336,.023],[.46,1.507]],.012,.364,s,It),e.tube(.78,-.125,-.794,1.453,.187,.123,pe,7,r)}),e.box(.462,.282,.466,.163,.279,1.46,s,It)})}else if(n==="bomber")e.loft([[-2.3,.59,.35,-.48],[-.84,1.626,.886,-1.088],[.996,1.432,.755,-.824],[1.965,.786,.422,-.594]],pe,It,Hi),e.both(i=>{e.at(.926,.24,0,0,0,.164,()=>{e.plate([[.093,-1.143],[2.638,-1.207],[3.605,.332],[3.716,1.219],[.159,.648]],.162,.733,13131554,It),e.box(1.463,.18,-.358,.114,.472,1.86,ms,It),e.box(2.425,.126,-.214,.12,.438,1.8,It),e.box(2.338,-.121,.72,2.168,.174,.322,An,nd)}),e.tube(1.985,-.199,-1.85,.923,.93,.82,It,8),e.tube(1.985,-.199,-1.482,.579,1.02,.854,pe,8);for(let s of[-1.11,-.7,-.29,.22])e.tube(1.985,-.199,s,s+.182,1-s*.1,1-s*.1,Be,8);ln(e,1.985,-.199,1.292,.588,An),e.tube(.71,-.539,.627,2.421,.266,.261,It,7,Pi),e.box(.858,.529,.03,.67,.479,2.28,13072181,Hi)}),ln(e,0,.083,1.89,.604,Pi);else if(n==="sniper"||n==="relay"){let i=n==="relay",s=i?An:En,r=i?14306614:Kr;e.tube(0,0,-1.266,.643,.886,.975,pe,8),e.tube(0,0,.515,.808,1.047,.823,It,8),ln(e,0,0,.919,.58,s,r);for(let a=0;a<(i?4:3);a++)e.at(0,0,0,0,0,a*Ht/(i?4:3)+(i?.785:-.52),()=>{e.plate([[.634,-.589],[1.68,-1.117],[2.343,-1.032],[1.354,.67],[.58,.729]],.136,.475,r,It),e.box(1.545,.017,.16,.307,.465,1.655,pe,It),e.box(1.545,.016,.992,.232,.195,.274,s,s),e.tube(1.732,.026,-1.114,i?1.114:2.019,.138,.094,ms,6,s)});i&&e.hoop(0,0,0,1.917,.167,.226,pe,12),e.hoop(0,0,.487,1.126,.128,.113,s,16)}else if(n==="mine"||n==="shield"){let i=n==="shield",s=i?t===1?En:An:Pi;e.tube(0,0,-.684,.636,.833,.898,It,8),ln(e,0,0,.696,.637,s,i?Be:Hi);for(let r=0;r<(i?6:4);r++)e.at(0,0,0,0,0,r*Ht/(i?6:4),()=>{e.plate([[.51,-.626],[1.6,-.165],[1.627,.115],[.709,.691]],.21,.42,i?ms:on,It),e.box(1.061,0,.43,.241,.335,.282,s)});i&&e.hoop(0,0,.258,1.441,.109,.124,Be,24)}else n==="boss"?t===0?g1(e):t===1?x1(e):v1(e):n==="ring"&&y1(e,t);return e.end()}function g1(n){n.loft([[-3.776,.89,.382,-.419],[-2.207,2.318,1.23,-.757],[.675,2.423,1.246,-1.168],[2.672,1.464,.794,-.903],[3.737,.79,.234,-.35]],pe,It,Hi),n.loft([[-1.915,.46,1.614,.413],[.562,.896,1.473,.77],[2.489,.342,1.066,.5]],Fc,It,pe),n.loft([[-.943,.327,1.734,1.386],[.782,.593,1.62,1.32],[1.14,.284,1.46,1.275]],nd,It,bi),n.both(t=>{n.at(1.331,-.159,0,0,0,.091,()=>{n.plate([[.43,-1.65],[2.974,-3.348],[8.753,-2.52],[7.25,.095],[.368,1.756]],.411,1.259,It,bi),n.plate([[1.137,-1.097],[5.361,-2.717],[8.731,-2.538],[7.125,.124],[1.013,1.57]],.58,.943,pe,It),n.plate([[3.73,-1.352],[7.574,-2.486],[8.811,-2.541],[7.111,.051],[4.626,.576]],.636,.76,on,Hi),n.plate([[1.284,-1.925],[5.933,-3.618],[6.666,-3.653],[5.364,-1.157],[1.36,-.181]],.734,.773,Fc,pe),n.rod([1.644,-.111,1.398],[7.409,-.056,.094],.119,Pi),n.rod([5.503,-.19,.512],[8.207,-.145,-.204],.154,bi),n.box(6.41,.224,-.925,.43,.851,3.983,It),n.box(6.41,.335,.749,.277,.413,.82,Pi),n.box(3.574,.466,-.967,.693,.823,3.567,on,Hi);for(let e=0;e<6;e++)n.box(4.747+e*.317,.767,-1.013,.123,.088,1.416,bi)}),n.at(1.03,.362,-.005,0,-.044,.911,()=>{n.plate([[0,-2.564],[2.502,-3.978],[2.425,-2.256],[.062,1.183]],.24,.534,pe,It),n.plate([[.636,-.483],[2.237,-2.354],[2.626,-1.978],[.403,1.36]],.326,.371,on,Hi)}),n.loft([[-3.783,.743,.386,-.514,3.55],[-1.32,1.334,1.046,-1.11,3.379],[1.35,1.058,.707,-.935,3.315],[2.142,.69,.724,-.774,3.284]],Fc,It,pe),n.tube(3.377,-.071,-.53,2.088,1.127,.923,It,10);for(let e of[.001,.466,.934,1.39])n.tube(3.38,-.052,e,e+.214,1.146,1.134,on,10);n.hoop(3.378,-.062,2.157,.97,.127,.079,Be,12),n.hoop(3.378,-.062,2.192,.708,.086,.073,Pi,12);for(let e of[1.211,1.67])n.tube(e,-.553,1.052,3.24,.41,.296,It,8),n.tube(e,-.553,2.582,3.53,.3,.285,pe,8,Pi);n.box(1.226,.816,1.501,.711,.658,2.113,on,It);for(let e=0;e<3;e++)n.box(1.283,.79,2.614,.437,.088,.27,e===0?Pi:ms);n.plate([[.622,1.974],[1.351,.694],[2.27,-.551],[1.538,2.648],[.685,3.914]],.414,.676,on,Hi)}),ln(n,0,.018,3.71,.724,Pi,Be)}function x1(n){n.tube(0,0,-3.55,1.28,1.745,3.11,pe,12),n.tube(0,0,-2.814,.88,2.83,3.44,It,12),n.hoop(0,0,.766,3.313,.441,.773,pe,12),n.hoop(0,0,1.641,2.951,.206,.115,Kr,24),n.hoop(0,0,1.799,2.756,.079,.12,En,24);for(let t=0;t<8;t++)n.at(0,0,0,0,0,t*Ht/8,()=>{n.box(2.87,0,1.135,.842,1.077,1.798,It,bi),n.box(2.82,0,1.866,.364,.854,.744,t%2===0?ms:Kr,pe),n.box(2.81,0,2.28,.146,.52,.248,En),n.tube(1.944,0,1.127,2.767,.393,.264,It,8,En)});ln(n,0,0,2.261,1.495,En,Be),n.tube(0,0,2.774,3.24,1.023,.822,bi,16),n.tube(0,0,3.253,3.57,.783,.522,En,16,Oc),n.both(()=>{n.at(2.172,-.861,0,0,0,-.382,()=>{n.plate([[0,-1.92],[2.14,-1.61],[4.472,.627],[1.82,.76],[.1,.2]],.542,.86,pe,Kr),n.tube(2.335,0,-.217,2.257,.764,.542,pe,8),ln(n,2.335,0,2.328,.439,En)})})}function v1(n){n.loft([[-3.64,.4,.984,-.921],[-1.92,1.809,1.985,-1.861],[.582,1.614,1.764,-1.926],[2.751,.843,.878,-1.037]],It,bi,pe);for(let t=0;t<8;t++)n.at(0,0,0,0,0,t*Ht/8,()=>{n.plate([[.087,-.487],[2.326,-2.117],[2.023,.226],[.864,2.128]],.63,1.266,t%2?Hi:Be,It),n.box(1.233,0,1.72,.427,.691,1.114,It),n.rod([1.065,0,2.32],[1.496,0,2.367],.065,An)});n.both(()=>{for(let t=0;t<3;t++)n.at(1.221,(1-t)*.742,-t*.338,0,.083-t*.085,(1-t)*.481-.092,()=>{let e=[7.387,9.653,7.48][t];n.plate([[.03,-1.017],[e-.04,-3.873],[e,-2.58],[e*.788,-.015],[2.54,1.41],[.284,1.733]],.446,.917,It,bi),n.plate([[.214,-.336],[e*.951,-3.638],[e-.22,-2.892],[e*.793,-.419],[2.58,1.29],[.421,1.218]],.491,.587,t===1?Hi:pe,It),n.plate([[2.072,-.371],[e*1.012,-3.923],[e*.708,-.135],[2.563,.879]],.558,.511,on,sd),n.rod([.648,.02,1.696],[2.815,.02,1.223],.119,Be),n.rod([2.694,.02,1.214],[e*.788,.039,-.015],.091,An),n.rod([e*.797,0,-.048],[e*.962,0,-2.694],.132,Be),n.rod([1.73,.426,-.226],[e,-.267,-3.727],.065,Be);for(let i=0;i<5;i++)n.box(2.441+i*.772,.057,.39-i*.176,.257,1.084,2.175,i===0?Be:It,bi);n.tube(1.641,0,-.357,2.051,.441,.254,pe,7,Pi)});n.at(.727,1.14,.334,0,0,1.167,()=>{n.plate([[0,-.752],[3.473,-2.33],[2.363,.21],[.071,1.191]],.187,.456,Be,It),n.plate([[.315,-.161],[3.272,-1.935],[2.276,-.014],[.394,.892]],.221,.281,It,pe)}),ln(n,3.517,-.082,1.152,.971,Pi,Be),n.rod([.639,-1.516,.82],[1.733,-3.47,-1.376],.24,Be),n.rod([1.229,-1.827,.09],[2.77,-3.37,-1.629],.145,Hi)}),ln(n,0,0,2.811,1.037,An,Be)}function y1(n,t){let e=t===1,i=e?En:An;n.hoop(0,0,-.246,5.702,.31,.279,It,56),n.hoop(0,0,-.044,5.545,.098,.176,i,56),n.hoop(0,0,-.288,4.611,.097,.156,e?ms:Be,48);for(let s=0;s<12;s++){let r=s*Ht/12;n.hoop(0,0,-.184,5.629,.712,.355,s%2===0?pe:It,5,r+.035,r+.468),n.hoop(0,0,.187,5.496,.22,.098,s%2===0?i:Be,5,r+.061,r+.436),n.at(0,0,0,0,0,r,()=>{n.box(5.104,0,.01,1.55,.405,.949,e?ms:Be,It),n.box(5.504,0,.585,.854,.182,.483,i),(s%2===0||!e)&&n.at(5.528,0,-.23,0,0,.234,()=>{n.plate([[0,-.389],[e?1.732:2.28,-1.57],[1.037,0],[0,.162]],.25,.458,e?Kr:on,It),n.rod([.124,0,.188],[1.255,0,-.204],.073,i)})})}}function _1(n){let t=new Vi,e=12700631,i=5071742,s=3685714,r=15087137,a=Ae(16731947),o=Ii(14123337),l=n%3,c=[e,2435394,3287352][l],h=[i,1317677,1446946][l],u=[r,6776481,o][l],d=[a,Ae(4446463),Ae(16742693)][l];return t.at(0,0,0,-Math.PI/2,0,0,()=>{t.tube(0,0,-10,.39,1.178,.72,c,7,h),t.tube(0,0,.41,2.94,.717,.348,c,7,h),t.tube(0,0,2.96,4.544,.307,.097,c,7,d),t.tube(0,0,4.442,5.6,.072,.017,h,6,a),t.tube(0,0,5.516,5.61,.063,.035,d,6);for(let p=0;p<5;p++){let m=-2.93+p*.96,x=.9-p*.037;t.tube(0,0,m,m+.236,x,x,h,7),t.tube(0,0,m+.232,m+.31,x-.042,x-.042,d,7)}for(let p=0;p<3;p++)t.tube(0,0,2.87+p*.365,3.088+p*.365,.415-p*.043,.336-p*.043,u,7);for(let p=0;p<4;p++)t.at(0,0,0,0,0,p*Ht/4+1.09,()=>{t.plate([[.513,-3.67],[1.436,-5.984],[1.216,1.172],[.608,2.766]],.094,.236,c,h),t.rod([1.209,0,1.063],[1.29,0,-1.227],.061,u),t.box(1.053,0,-2.022,.384,.674,.867,h),l===1&&t.rod([1.177,0,.54],[1.01,0,3.153],.083,d)});l===1&&(t.hoop(0,0,2.284,2.169,.136,.053,u,26),t.hoop(0,0,2.473,2.069,.061,.033,d,26),t.hoop(0,0,.122,2.293,.21,.135,h,26))}),t.end()}function b1(n){let t=new Vi,e=n===0?12167837:3158086,i=n===0?14867154:4080465,s=3687264,r=n===0?14181688:n===1?10960817:15415332,a=Ae(n===0?16762719:n===1?8363775:16741152);for(let o=0;o<20;o++){if((o+6*n)%13===0||o===4&&n===2)continue;let l=o*Ht/20,c=l+Ht/20;t.hoop(0,0,0,1.072,.072,.084,s,4,l+.002,c-.005),t.hoop(0,0,.067,1.112,.098,.069,o%3===1?i:e,5,l+.019,c-.016),t.hoop(0,0,.122,1.024,.025,.041,o%3===1?r:s,5,l+.033,c-.033),t.hoop(0,0,.138,1.067,.012,.018,a,5,l+.063,c-.068),t.hoop(0,0,.121,1.164,.122,.044,o%4?s:r,2,l+.011,l+.041)}return t.end()}function M1(n){let t=new Vi,e=zi(n*63213);for(let i=0;i<7;i++){let s=.09+e()*.63;t.at(i===0?0:e()*5-2.5,i===0?0:e()*6-3,e()*3,e()*6.28,e()*6.28,e()*6.28,()=>{t.box(0,0,0,s*.89,s*1.693,s*.403,i%2?3680575:5652562,1973552),i===0&&t.box(0,s*.437,0,s*.92,s*.19,s*.481,Ae(16730648))})}return t.end()}var ll=class{constructor(t){this.view=t,this.env=t.env,this.group=new Ki,t.scene.add(this.group),this.group.visible=!1,this.geometry=new Map,this.live=new Map,this.pool={},this.scroll=0,this.level=-1,this.random=zi(557371);let e=rd();this.escorts=Array.from({length:3},()=>ps(e,this.env)),this.group.add(...this.escorts),this.road=new Ki,this.group.add(this.road),this.path=[],this.clouds=S1(),this.group.add(this.clouds)}getGeo(t){let e=t+(t==="boss"||t==="ring"||t==="shield"?this.level:"");return this.geometry.has(e)||this.geometry.set(e,ol(t,this.level)),this.geometry.get(e)}setLevel(t){if(t===this.level)return;for(let r of this.live.values())this.release(r);this.live.clear(),this.level=t,this.road.clear();let e=new Set;for(let r of this.path)r.mesh.material.dispose(),e.add(r.mesh.geometry);e.forEach(r=>r.dispose()),this.path=[],this.scroll=0;let i=[_1(t),b1(t),M1(t+1)],s=(r,a,o,l,c,h=0)=>{let u=ps(i[r],this.env,!0);u.material.depthWrite=!0,u.renderOrder=-200,this.road.add(u),u.scale.setScalar(c),u.material.uniforms.ground.value=r===0?1:0,this.path.push({mesh:u,type:r,x:a,y:o,z:l,scale:c,roll:h})};for(let r=0;r<13;r++){let a=this.random,o=r%2?-1:1;s(t===2?2:0,o*(7.56+a()*20.8),t===2?(a()-.5)*21:-3.05-a()*3.5,5+r*5.865,.525+a()*.794,t===0?-.08+a()*.16:(a()-.5)*.5)}if(t!==1)for(let r=0;r<2;r++)s(1,0,0,33+r*38.5,6.115+r*1.55,this.random()*Ht);if(t!==0)for(let r=0;r<12;r++)s(2,(r%2?1:-1)*(5+this.random()*12),(this.random()-.5)*15,7+r*5.97,.482+this.random()*.61,this.random()*5);i.forEach(r=>{this.path.some(a=>a.mesh.geometry===r)||r.dispose()})}travel(t,e){let i=this.view,s=t.p,r=i.aspect,a=t.state==="gates"?12:t.boost?3.61:t.state==="bossin"||t.boss?3.4:6.223;this.scroll+=e*a;let o=this.clouds.material.uniforms;o.texShift.value=this.scroll*.029,o.level.value=this.level,o.aspect.value=r,o.bank.value=s.lean*.084,o.pan.value=s.x;let l=(s.x-.5)*-.94,c=(s.y-.611)*.626;this.road.rotation.z=.116*s.lean;for(let h of this.path){let{mesh:u,type:d,scale:p,roll:m}=h,x=((h.z-this.scroll)%77+77)%77;if(u.visible=x>1.863,!u.visible)continue;let g=Ve((76.8-x)/33.7)*Ve((x-1.87)/(d===1?3.05:3.827));u.position.set(h.x+l,h.y+c,-x),u.rotation.set(d===2?m+t.t*.092:0,d===1?.029*Math.sin(m):m+t.t*.014,m+(d===2?t.t*.071:0));let f=u.material.uniforms;f.mist.value=at(.13+x*.015,0,.89),f.fade.value=g*(d===1?.79:.932),u.renderOrder=-10-Math.round(x*4)}}make(t){var o;let e=t+"-"+this.level,i=(o=this.pool)[e]||(o[e]=[]);if(i.length)return i.pop();let s=this.getGeo(t),r=ps(s,this.env),a={key:e,main:r,width:s.boundingBox.max.x-s.boundingBox.min.x};return t==="boss"&&this.level>0&&(a.ring=ps(this.getGeo("ring"),this.env)),a}release(t){this.group.remove(t.main),t.ring&&this.group.remove(t.ring),this.pool[t.key].push(t)}clear(){for(let t of this.live.values())this.release(t);this.live.clear(),this.group.visible=!1}show(t,e,i=1){let s=this.view,r=t.p,a=s.elapsed+=e,o=t.settings.reduce?.22:1;this.setLevel(t.level),this.group.visible=!0,this.travel(t,e);let l=s.aspect,c=s.hero;s.env.phase.value=a,s.showSky(r.lean*.059*o,(r.x-.5)*.054*o,(.61-r.y)*.044*o,t.boost?1:0,1),this.group.position.y=0,this.group.scale.setScalar(1);let h=new Set;for(let _ of t.enemies){let b=_===t.boss&&t.state==="explode"&&t.ft<1.864;if(_.dead&&!b)continue;let E=this.live.get(_.id);E||(E=this.make(_.type),this.group.add(E.main),E.ring&&this.group.add(E.ring),this.live.set(_.id,E)),h.add(_.id);let{main:A,ring:I,width:L}=E,S=_.type==="boss",v=_.type==="shield",R=_.z,O=R*_.wide*_.scale/L;sr(_.x,_.y,R,l,A.position);let B=(_.x-.5)*l,z=S?[.412,.087,.226][t.level]+.046*Math.sin(t.t*1.37):.248+Math.sin(a*3.13+_.phase)*.113;v&&(z=0),A.rotation.set(z+(.5-_.y)*.65,-Math.atan(B)*.79+_.turn,_.bank,"YXZ"),b&&(A.rotation.z+=t.ft*.35,A.position.y-=t.ft*t.ft*.118),A.scale.setScalar(O),A.material.uniforms.hit.value=b?.26+.209*Math.cos(t.ft*45):_.flash*3.87,A.material.uniforms.mist.value=ad(_.z),I&&(I.position.copy(A.position),I.position.z-=O*.51,I.rotation.copy(A.rotation),I.rotation.z+=a*(_.phase2?.71:.38),I.scale.setScalar(t.level===1?O*.779:O*.835),I.material.uniforms.hit.value=_.flash*1.28,I.material.uniforms.mist.value=ad(_.z))}for(let[_,b]of this.live)h.has(_)||(this.release(b),this.live.delete(_));let u=r.roll>0?1.467:t.boost?1.43:1,d=Ht*r.lastDir*(r.roll>0?Ve(r.roll/.436):0),p=r.x,m=r.y,x=1;c.visible=t.state!=="fall"&&!t.dead,sr(p,m,x,l,c.position);let g=at(-(t.aim.x-r.x)*l*.328-r.vx*.16,-.517,.517),f=.052+(m-t.aim.y)*.264+r.tilt;c.rotation.set(f,g,r.lean+d,"YXZ");let w=[.0203,.0196,.0215,.0189,.0198,.0196][s.type]*(t.boost?.95:1);if(c.scale.setScalar(w),c.material.uniforms.hit.value=r.flash*.97+(r.inv>0?Math.max(0,Math.cos(a*49)*.31):0),i<1){let _=Ve(i);c.rotation.set(Ft(.27,f,_),Ft(-1.235,g,_),Ft(-.414,r.lean,_)+Math.sin(Math.PI*_)*.347,"YXZ"),sr(Ft(.664,p,_),Ft(.519,m,_),1,l,c.position),c.scale.setScalar(Ft(.077*Math.min(1.006,l/1.68),w,_)),u+=Math.sin(Math.PI*_)*.66}for(let _=0;_<this.escorts.length;_++){let b=this.escorts[_];if(b.visible=_<t.wingCount&&c.visible&&i>.87,!b.visible)continue;let E=t.wingman(_);sr(E.x,E.y,1.08,l,b.position),b.rotation.set(f+.184+Math.sin(a*4+_)*.046,g*.632+.113*(_===0?-1:1),r.lean*.738,"YXZ"),b.scale.setScalar(.0158*Ve((i-.87)/.13))}s.soot(a,u,r.roll>0||t.boost?2:0),s.renderer.render(s.scene,s.camera)}};function ad(n){return at((n-3.25)*.042,0,.406)}function S1(){let t=zi(9022),e=new Uint8Array(256*256),i=new Float32Array(256*256);for(let a=0;a<6;a++){let o=8<<a,l=Float32Array.from({length:o*o},()=>t()),c=.45*Math.pow(.544,a);for(let h=0;h<256;h++){let u=h*o/256|0,d=Ve(h*o/256-u),p=(u+1)%o;for(let m=0;m<256;m++){let x=m*o/256|0,g=Ve(m*o/256-x),f=(x+1)%o;i[h*256+m]+=c*Ft(Ft(l[u*o+x],l[u*o+f],g),Ft(l[p*o+x],l[p*o+f],g),d)}}}for(let a=0;a<256*256;a++)e[a]=at(i[a])*255;let s=new Dr(e,256,256,Hr);s.wrapS=s.wrapT=Bs,s.minFilter=tn,s.magFilter=xi,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new De(new ji(2,2),new ke({uniforms:{field:{value:s},texShift:{value:0},level:{value:0},aspect:{value:1},bank:{value:0},pan:{value:.5}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}",fragmentShader:`
    uniform sampler2D field;
    uniform float texShift,level,aspect,bank,pan;
    varying vec2 st;
    void main(){
      float x=(st.x-.5)*aspect;
      float d=.49-st.y+bank*x;
      if(d<.046)discard;
      float z=.149/d;
      vec2 coord=vec2(x*z*.96+(pan-.5)*.033,z+texShift);
      float v=texture2D(field,coord).r*.72+texture2D(field,coord*1.91+vec2(.164,.6)).r*.28;
      float b=texture2D(field,coord+vec2(.014,.017)).r;
      float h=clamp((v-b)*2.77+.5,0.,1.);
      vec3 shadow=vec3(.235,.292,.494);
      vec3 light=vec3(1.,.716,.573);
      if(level==1.){shadow=vec3(.08,.112,.338);light=vec3(.37,.47,.86);}
      if(level==2.){shadow=vec3(.186,.144,.266);light=vec3(.98,.328,.237);}
      vec3 col=mix(shadow,light,h*.72+v*.15);
      float mask=smoothstep(.13,.54,v)*smoothstep(.062,.235,d)*.466;
      gl_FragColor=vec4(col,mask);
    }
   `,transparent:!0,depthWrite:!1,depthTest:!0}));return r.frustumCulled=!1,r.renderOrder=2,r}var si=[{name:"双联脉冲炮",en:"PULSE",icon:"laser",role:"均衡",rate:10,damage:10.4,color:"#51ceff",desc:"双管交替开火。连续命中同一目标，每第 5 发造成双倍伤害。"},{name:"高频磁轨炮",en:"RAIL",icon:"aim",role:"速射",rate:16,damage:7,color:"#4bfde8",desc:"高射速磁轨弹。击破敌机时节省 0.3 秒副武器冷却。"},{name:"爆裂重炮",en:"HOWITZER",icon:"burst",role:"范围",rate:4.5,damage:23.5,color:"#ff9732",desc:"高爆弹命中后炸开，对附近敌人造成 55% 溅射伤害。"},{name:"碎星霰弹",en:"SHRAPNEL",icon:"fan",role:"近战",rate:3,damage:34,color:"#ff85bd",desc:"五束弹片扫射邻近目标。越靠近主目标，伤害越高，最多提高 75%。"},{name:"弧光电链",en:"ARC",icon:"bolt",role:"群攻",rate:6,damage:16,color:"#c3a1ff",desc:"电弧最多跳向 3 架邻近敌机。额外目标分别受到 75%、50%、35% 伤害。"},{name:"聚核光束",en:"LANCE",icon:"star",role:"集火",rate:12,damage:6.5,color:"#ffda68",desc:"持续锁定同一目标 1.5 秒后火力翻倍。换目标或停火时重新聚能。"}],Mi=[{name:"蜂群导弹",icon:"missile",en:"SWARM",mult:1,color:"#ffc779",role:"多重锁定",desc:"自动分配追踪导弹。目标被击破后，弹群会寻找下一个目标。"},{name:"破城鱼雷",icon:"burst",en:"SIEGE",mult:1.17,color:"#ff8565",role:"穿盾爆破",desc:"将整舱弹药合为一发，穿透首领护盾，波及周围目标。优先攻击锁定目标。"},{name:"静电脉冲",icon:"bolt",en:"EMP",mult:1.46,color:"#69faff",role:"清弹控场",desc:"清除敌弹与预警，打击所有目标，并使敌方减速 55%，持续 1.8 秒。"}],Jt=[{name:"赤隼",id:"XF-07",en:"FALCON",type:"均衡型战机",skill:"逐光",icon:"bolt",desc:"擦弹与完美闪避额外获得 30% 能量。适合频繁释放日冕超载。",hp:110,shield:32,velocity:.69,roll:1.65,reload:5.6,rack:5,gain:1.3,power:1,bars:[78,78,76],gun:0,payload:0,skin:0},{name:"蓝闪",id:"VX-12",en:"SWIFT",type:"高速截击机",skill:"鹰击",icon:"aim",desc:"瞄准核心时暴击率提高 17 个百分点。翻滚冷却极短，适合追击。",hp:82,shield:24,velocity:.86,roll:1.08,reload:5.1,rack:4,gain:1,power:.97,bars:[88,98,54],gun:1,payload:0,skin:1},{name:"金砧",id:"HB-26",en:"ANVIL",type:"重装歼击机",skill:"壁垒",icon:"shield",desc:"拥有最厚装甲与七联弹舱。护盾耗尽后，受到的伤害降低 20%。",hp:145,shield:44,velocity:.574,roll:1.98,reload:6.2,rack:7,gain:1,power:.98,bars:[83,58,99],gun:2,payload:0,skin:2},{name:"夜鸮",id:"NX-31",en:"SPECTER",type:"隐身突击机",skill:"影袭",icon:"roll",desc:"翻滚后的 1.2 秒内主炮伤害提高 35%。完美闪避可立即装填副武器。",hp:86,shield:27,velocity:.79,roll:1.49,reload:6.1,rack:4,gain:1,power:.92,bars:[91,92,58],gun:3,payload:1,skin:6},{name:"青鸾",id:"AV-19",en:"SYLPH",type:"协同指挥机",skill:"伴飞",icon:"drone",desc:"自带 1 架自主攻击的僚机，可扩编至 3 架。僚机在超载时也能开火。",hp:94,shield:36,velocity:.718,roll:1.72,reload:5.4,rack:4,gain:1,power:.91,bars:[81,83,69],gun:4,payload:2,skin:7},{name:"白鲸",id:"BR-44",en:"BELUGA",type:"双体攻坚机",skill:"破晓",icon:"burst",desc:"主炮攻击护盾核心与首领时，伤害提高 25%。每击破一个核心恢复 20 点护盾。",hp:118,shield:49,velocity:.607,roll:1.9,reload:6.25,rack:6,gain:1,power:.97,bars:[95,66,89],gun:5,payload:1,skin:8}],Li=["熔岩白","深海蓝","砂岩金","夜樱","极地","曜金","幽紫","青瓷","云鲸","赤焰","流萤","绯霞","雷霆","星河","日冕"],je=["","","","buster","sun","ace","","","","chain","fleet","daily","rush","veteran","eclipse"],Cn=["剧情战役","无尽巡猎","首领连战","每日特训"],kc=["route","trophy","aim","time"],gs=[{name:"太阳风暴",icon:"star",desc:"超载蓄能速度翻倍，敌人的火力节奏加快 15%。"},{name:"弹药倾泻",icon:"missile",desc:"副武器冷却减半，敌机耐久提高 20%。"},{name:"刀锋飞行",icon:"roll",desc:"翻滚冷却减半，完美闪避额外获得 500 基础分。"},{name:"镜面追击",icon:"link",desc:"携带两级折射棱镜起飞。敌方攻击节奏加快 20%。"},{name:"双星护航",icon:"drone",desc:"额外部署两架僚机，护盾容量减半。"},{name:"玻璃大炮",icon:"burst",desc:"主炮伤害提高 60%，受到的伤害提高 40%。"}],$r=(n=Date.now())=>Math.floor((n+8*36e5)/864e5);function Rn(n=$r()){let t=(s,r)=>{let a=Math.imul(s^r*2654435769,569420461);return a=Math.imul(a^a>>>16,1935289751),(a^a>>>16)>>>0},e=(s,r)=>t(Math.floor(n/r),s)%r,i=s=>(e(s,6)+n*(s%2?5:1))%6;return{seed:n,mode:3,difficulty:1,craft:i(3),gun:i(4),payload:(n+e(5,3))%3,sector:(n+e(6,3))%3,rule:i(1)}}function Me(n){let t=Jt[n.craft];return{gun:n.gun??n.guns?.[n.craft]??t.gun,payload:n.payload??n.payloads?.[n.craft]??t.payload}}function cl(n){let t=n.save;if(!t||t.mode!==n.mode||t.craft!==n.craft||t.difficulty!==n.difficulty)return!1;let e=Me(t),i=Me(n);return e.gun===i.gun&&e.payload===i.payload}var Le={barrel:{name:"钨芯弹头",en:"TUNGSTEN",cat:0,icon:"laser",cap:4,desc:"主炮伤害提高 25%。"},cycle:{name:"极速供弹",en:"OVERCLOCK",cat:0,icon:"fan",cap:3,desc:"主炮射速提高 20%。"},prism:{name:"折射棱镜",en:"PRISM",cat:0,icon:"link",cap:3,desc:"命中后向另一目标折射，造成 38% 主炮伤害。叠加可强化折射。"},crit:{name:"鹰眼阵列",en:"HAWKEYE",cat:0,icon:"aim",cap:3,desc:"主炮暴击率提高 17 个百分点。暴击造成双倍伤害。"},split:{name:"蜂群弹舱",en:"HIVE",cat:1,icon:"missile",cap:3,desc:"弹舱容量 +2。蜂群多发射两枚，鱼雷与脉冲的单发伤害提高。"},heat:{name:"红莲战部",en:"WILDFIRE",cat:1,icon:"burst",cap:3,desc:"副武器伤害提高 40%。导弹爆炸波及附近目标。"},recycle:{name:"弹舱回路",en:"RELOAD",cat:1,icon:"time",cap:3,desc:"副武器冷却缩短 16%，每次击破再缩短 0.2 秒。"},wing:{name:"僚机支援",en:"WINGMAN",cat:1,icon:"drone",cap:2,rare:!0,desc:"部署 1 架自主攻击的僚机，自动瞄准并射击。"},cell:{name:"聚日透镜",en:"SUN CELL",cat:2,icon:"bolt",cap:3,desc:"能量获取提高 35%，超载额外持续 0.6 秒。"},blaze:{name:"日冕风暴",en:"SOLAR FLARE",cat:2,icon:"star",cap:3,rare:!0,desc:"超载光束伤害提高 45%，持续灼烧周围敌机。"},blink:{name:"相位引擎",en:"PHASE",cat:2,icon:"roll",cap:3,desc:"翻滚冷却缩短 17%。翻滚后主炮强化 45%，持续 1 秒。"},ghost:{name:"余晖反击",en:"AFTERGLOW",cat:2,icon:"wing",cap:2,rare:!0,desc:"完美闪避时额外发射 4 枚追踪导弹，并恢复 8 点护盾。"},shield:{name:"偏转护盾",en:"AEGIS",cat:3,icon:"shield",cap:3,desc:"护盾上限提高 22 点，护盾再生速度提高 50%。"},repair:{name:"纳米修复",en:"REPAIR",cat:3,icon:"plus",cap:3,desc:"立即恢复 30 点装甲，此后每击破 5 个目标修复 5 点。"},armor:{name:"陶瓷装甲",en:"CERAMIC",cat:3,icon:"shield",cap:3,desc:"装甲上限提高 35 点，并修复 35 点装甲。"},reactor:{name:"不熄之火",en:"PHOENIX",cat:3,icon:"burst",cap:1,rare:!0,desc:"每次行动限一次。受到致命伤害时恢复 55% 装甲并清除弹幕。"},cache:{name:"前线补给",en:"RESUPPLY",cat:3,icon:"plus",cap:999,desc:"恢复所有装甲并获得 3,000 分。"},focus:{name:"火力校准",en:"CALIBER",cat:0,icon:"laser",cap:999,desc:"主炮、副武器和超载光束伤害提高 8%。"},over:{name:"满载出击",en:"FULL CHARGE",cat:2,icon:"bolt",cap:999,desc:"立即充满超载能量，获得 2,000 分。"}},Vc=[{name:"主炮",color:"#ff935f"},{name:"支援",color:"#60ddff"},{name:"超载",color:"#ceabff"},{name:"生存",color:"#68e6bf"}],hl=[{id:"fury",a:"barrel",b:"cycle",icon:"laser",name:"弹幕引擎",desc:"5 连击后主炮伤害提高 25%"},{id:"echo",a:"wing",b:"prism",icon:"drone",name:"镜像编队",desc:"僚机伤害提高 60%"},{id:"flux",a:"ghost",b:"blink",icon:"roll",name:"空中舞步",desc:"完美闪避额外获得 20 能量"},{id:"nova",a:"cell",b:"blaze",icon:"star",name:"恒星再生",desc:"释放超载时修复 18 点装甲"},{id:"bombard",a:"heat",b:"split",icon:"burst",name:"饱和打击",desc:"副武器的冷却时间缩短 25%"},{id:"bastion",a:"armor",b:"shield",icon:"shield",name:"不落要塞",desc:"受击后护盾提前 2.5 秒再生"}],od=["飞行技巧","航线挑战","机库精通","联队生涯"],cn=n=>t=>t?.stats?.[n]||0,rr=n=>(t,e)=>e?.totals?.[n]||0,Bc=n=>(t,e)=>e?.usage?.[n]?.filter(i=>i>0).length||0,ar=(n,t=0)=>e=>e?.mode===n&&e.difficulty>=t?e.stats.boss:0,zc=(n,t)=>e=>e?.craft===n&&e.stats[t]||0,Gi=[["first","初试锋芒","首次击破敌机","play",1,cn("kill")],["dodge","刹那之间","单次行动完美闪避 3 次","roll",3,cn("dodge")],["chain","长空连击","达成 15 连击","link",15,cn("combo")],["gates","穿针引线","单次行动穿过 8 道光环","wing",8,cn("ring")],["graze","贴地掠影","单次行动擦弹 20 次","bolt",20,cn("graze")],["clean","无瑕航迹","无伤击破一名首领","shield",1,cn("clean")],["solar","耀斑爆发","单次行动释放 5 次超载","star",5,cn("ult")],["ripper","制空权","达成 25 连击","aim",25,cn("combo")],["buster","破阵者","击破首个首领","burst",1,cn("boss")],["sun","逐日者","通关剧情战役","star",3,ar(0)],["ace","日蚀王牌","王牌及以上难度通关战役","trophy",3,ar(0,2)],["loop","无尽黎明","无尽巡猎单局击破 4 名首领","medal",4,ar(1)],["rush","势如破竹","通关首领连战","aim",3,ar(2)],["speed","闪电战","75 秒内通过首领连战","time",1,n=>+(n?.mode===2&&n.stats.boss===3&&n.stats.clear===1&&n.stats.time<=75)],["daily","今日之星","完成一次每日特训","time",1,ar(3)],["eclipse","逆日而行","极限难度通关剧情战役","trophy",3,ar(0,3)],["fleet","全员出击","用全部 6 款战机各击破敌机","hangar",6,Bc("craft")],["guns","枪炮大师","用全部 6 款主炮各击破敌机","laser",6,Bc("gun")],["pods","弹舱专家","用全部 3 款副武器各击破敌机","missile",3,Bc("payload")],["owl","暗夜舞者","夜鸮单次行动完美闪避 5 次","roll",5,zc(3,"dodge")],["pilot","青云之上","青鸾单次行动靠僚机击破 10 架","drone",10,zc(4,"assist")],["whale","深空巨兽","白鲸单次行动击破 4 个核心","burst",4,zc(5,"cores")],["fusion","协同效应","同时激活 2 组模块联动","link",2,cn("pairs")],["engineer","首席工程师","单次行动装配 10 个模块","settings",10,n=>Object.values(n?.modules||{}).reduce((t,e)=>t+e,0)],["century","百战飞将","累计击破 100 架敌机","aim",100,rr("kill")],["veteran","群星陨落","累计击破 1,000 架敌机","star",1e3,rr("kill")],["hunter","首领猎手","累计击破 15 名首领","trophy",15,rr("boss")],["wind","御风而行","累计完美闪避 50 次","roll",50,rr("dodge")],["rings","金色航道","累计穿过 50 道光环","wing",50,rr("ring")],["vigil","七日之约","完成 7 个不同日期的特训","time",7,(n,t)=>t?.dates?.length||0],["return","胜利归航","累计通关 5 次","medal",5,rr("clear")],["hundred","六位数","单次行动获得 100,000 分","chart",1e5,n=>n?.score||0]];function ld(n,t){return Gi.filter(([e,,,,i,s])=>s(n,t)>=i).map(e=>e[0])}function ul(n,t){let e=[];for(let[i,,,,s,r]of Gi){let a=n.badges.includes(i)?s:Math.min(s,Math.max(n.progress[i]||0,r(t,n)));n.progress[i]=a,a===s&&!n.badges.includes(i)&&(n.badges.push(i),e.push(i))}return e}var cd={scout:{name:"巡弋机",hp:52,wide:.154,r:.053,points:120},bomber:{name:"重型炮艇",hp:155,wide:.242,r:.081,points:270},sniper:{name:"狙击机",hp:82,wide:.176,r:.064,points:220},talon:{name:"扑翼机",hp:38,wide:.133,r:.051,points:150},relay:{name:"浮游母机",hp:263,wide:.268,r:.092,points:390},mine:{name:"拦截雷",hp:21,wide:.09,r:.034,points:60},shield:{name:"护盾核心",hp:235,wide:.126,r:.06,points:310},boss:{name:"日镜守卫",hp:2800,wide:.991,r:.175,points:3800}};var Si=[{name:"晨曦云海",en:"DAWN SEA",boss:"裂风者",bossEN:"GALE",objective:"穿越云海，摧毁拦截舰，重启第一座日镜。",brief:"这里是灯塔。第一座日镜失联，护航舰队需要一条通路。",outro:"第一座日镜重新上线。我们在雷暴里收到了幸存者的信号。"},{name:"雷暴浮城",en:"STORM CITY",boss:"鸣雷之眼",bossEN:"TEMPEST",objective:"突破雷幕，在浮城上空救出被困的运输船。",brief:"信号就在云层下方。小心，雷暴里藏着狙击机。",outro:"运输船已脱离风暴。最后的日镜正在吞噬整片天空。"},{name:"日蚀环带",en:"ECLIPSE",boss:"蚀日王冠",bossEN:"CORONA",objective:"突入轨道环，解除日镜封锁，点亮归途。",brief:"最后一道防线了。穿过日蚀，把大家带回家。",outro:"日镜全部复位。看到了吗？地平线的那一端，城市又亮起来了。"}],ci=[{name:"巡航",tip:"伤害减半，护盾更快恢复",atk:.5,hp:.76,pace:.85,regen:1.65,mult:.75},{name:"标准",tip:"火力与防护均衡，推荐初次体验",atk:1,hp:1,pace:1,regen:1,mult:1},{name:"王牌",tip:"弹幕更密集，首领更耐打",atk:1.29,hp:1.22,pace:1.16,regen:.82,mult:1.6},{name:"极限",tip:"追加侧翼轰炸，首领发动交叉攻击",atk:1.5,hp:1.36,pace:1.25,regen:.67,mult:2.2}],Hc={version:2,craft:0,paints:Jt.map(n=>n.skin),guns:Jt.map(n=>n.gun),payloads:Jt.map(n=>n.payload),difficulty:1,mode:0,options:{volume:.74,music:.54,fx:.74,mute:!1,quality:1,shake:.5,assist:!0,auto:!1,guide:!0,reduce:!1},best:[0,0,0,0],runCount:0,totals:{kill:0,dodge:0,time:0,boss:0,clear:0,combo:0,ring:0},progress:{},usage:{craft:Jt.map(()=>0),gun:si.map(()=>0),payload:Mi.map(()=>0)},dates:[],dailyBest:{seed:0,score:0},badges:[],recent:[],save:null},hd="suntrace.flier.v2",w1="suntrace.flier.v1",xs=(n,t=Number.MAX_SAFE_INTEGER)=>Number.isFinite(n)&&n>=0&&n<=t,Re=(n,t)=>Number.isInteger(n)&&xs(n,t),Gc=n=>!!n&&Re(n.craft,Jt.length-1)&&Re(n.mode,3)&&Re(n.difficulty,3),ud=n=>[n.gun,n.payload].every((t,e)=>t===void 0||Re(t,e?Mi.length-1:si.length-1)),T1=n=>Gc(n)&&ud(n)&&typeof n.date=="string"&&/^\d\d \/ \d\d$/.test(n.date)&&Re(n.score,1e12)&&Re(n.seed,2147483647)&&typeof n.win=="boolean";function E1(n){return!Gc(n)||!ud(n)||n.mode>1||!Re(n.seed,2147483647)||!Re(n.wave,3)||!Re(n.stage,n.mode?1e4:2)||!Re(n.score,1e12)||!n.stats||!n.modules||Array.isArray(n.modules)||typeof n.modules!="object"||!xs(n.energy,100)||!xs(n.armor,250)||n.armor<1||!Re(n.rerolls,4)||typeof n.usedLife!="boolean"||!["kill","dodge","graze","time","boss","clear","combo","ring","shots","hits","ult","damage"].every(t=>xs(n.stats[t],1e12))||!Object.values(n.stats).every(t=>xs(t,1e12))?!1:Object.entries(n.modules).every(([t,e])=>Object.prototype.hasOwnProperty.call(Le,t)&&Re(e,Le[t].cap===999?4e4:Le[t].cap))}function dd(){let n=structuredClone(Hc);try{let t=JSON.parse(localStorage.getItem(hd)||localStorage.getItem(w1));if(t?.version!==1&&t?.version!==2)return n;if(Gc(t))for(let e of["craft","mode","difficulty"])n[e]=t[e];n.mode===3&&(n.mode=0),Re(t.runCount,1e9)&&(n.runCount=t.runCount);for(let[e,i]of[["guns",si.length-1],["payloads",Mi.length-1],["best",1e12]])n[e]=n[e].map((s,r)=>Re(t[e]?.[r],i)?t[e][r]:s);for(let e in n.options){let i=t.options?.[e];(typeof n.options[e]=="boolean"?typeof i=="boolean":e==="quality"?Re(i,2):xs(i,1))&&(n.options[e]=i)}for(let e in n.totals)xs(t.totals?.[e])&&(n.totals[e]=t.totals[e]);for(let e in n.usage)n.usage[e]=n.usage[e].map((i,s)=>Re(t.usage?.[e]?.[s],1e12)?t.usage[e][s]:0);Array.isArray(t.dates)&&(n.dates=[...new Set(t.dates.filter(e=>Re(e,1e5)))].slice(-366)),Re(t.dailyBest?.seed,1e5)&&Re(t.dailyBest?.score,1e12)&&(n.dailyBest={seed:t.dailyBest.seed,score:t.dailyBest.score}),Array.isArray(t.recent)&&(n.recent=t.recent.filter(T1).slice(0,8).map(e=>({...e,...Me(e)}))),Array.isArray(t.badges)&&(n.badges=[...new Set(t.badges.filter(e=>Gi.some(i=>i[0]===e)))]);for(let[e,,,,i]of Gi)Re(t.progress?.[e],i)&&(n.progress[e]=t.progress[e]);E1(t.save)&&(n.save={...t.save,...Me(t.save)}),n.progress.chain=Math.min(15,Math.max(n.progress.chain||0,n.totals.combo)),n.progress.ripper=Math.min(25,Math.max(n.progress.ripper||0,n.totals.combo)),n.totals.kill>0&&(n.progress.first=1),n.totals.boss>0&&(n.progress.buster=1),ul(n,n.save),n.paints=n.paints.map((e,i)=>{let s=t.paints?.[i];return Re(s,Li.length-1)&&(!je[s]||n.badges.includes(je[s]))?s:e})}catch{}return n}function fd(n){try{return localStorage.setItem(hd,JSON.stringify(n)),!0}catch{return!1}}var Wi="#62edff",Ge="#ffc064",Wc="#ff5931",pd="#ff4962",ce="#ffffff",jr="#b8cde2";var Xc='"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';function fl(n,t,e,i,s,r=ce,a="left"){n.font=s,n.fillStyle=r,n.textAlign=a,n.textBaseline="middle",n.fillText(t,e,i)}function Fe(n,t,e,i,s=16,r=ce,a="left",o=!0){fl(n,t,e,i,(o?"bold ":"")+s+"px "+Xc,r,a)}function ze(n,t,e,i,s=20,r=ce,a="left"){fl(n,t,e,i,s+"px num",r,a)}function hn(n,t,e,i,s=27,r=ce,a="left"){fl(n,t,e,i,s+"px display",r,a)}function dl(n,t,e,i,s,r=ce,a="left"){fl(n,t,e,i,s+"px cond",r,a)}function Yn(n,t,e,i,s,r){n.fillStyle=r,n.fillRect(t,e,i,s)}function Xi(n,t,e,i,s,r=0,a=0,o=Ht){n.beginPath(),n.arc(t,e,i,a,o),r?(n.strokeStyle=s,n.lineWidth=r,n.stroke()):(n.fillStyle=s,n.fill())}function We(n,t,e,i,s,r,a=5){n.fillStyle=r,n.beginPath(),n.moveTo(t+a,e),n.lineTo(t+i+a,e),n.lineTo(t+i,e+s),n.lineTo(t,e+s),n.closePath(),n.fill()}function In(n,t,e,i=0){n.beginPath(),n.moveTo(t[0],t[1]);for(let s=2;s<t.length;s+=2)n.lineTo(t[s],t[s+1]);i?(n.strokeStyle=e,n.lineWidth=i,n.stroke()):(n.fillStyle=e,n.fill())}function A1(n,t,e,i,s=14){n.font="bold "+s+"px "+Xc;let r=Math.max(24,n.measureText(t).width+14);n.fillStyle="#08182f9c",n.strokeStyle="#dae9fe91",n.lineWidth=1.14,n.beginPath(),n.roundRect?n.roundRect(e-r/2,i-11,r,22,4):n.rect(e-r/2,i-11,r,22),n.fill(),n.stroke(),Fe(n,t,e,i,s,ce,"center")}function vs(n,t,e,i,s,r=.8){let a=n.createLinearGradient(t-i/2,0,t+i/2,0);a.addColorStop(0,"#06142700"),a.addColorStop(.22,"#051328d7"),a.addColorStop(.78,"#051328d7"),a.addColorStop(1,"#06142700"),n.save(),n.globalAlpha*=r,Yn(n,t-i/2,e-s/2,i,s,a),n.restore()}function qn(n,t,e,i=9,s="#011224e6"){n.shadowColor=s,n.shadowOffsetX=t,n.shadowOffsetY=e,n.shadowBlur=i}function qc(n){n.shadowColor="transparent",n.shadowBlur=0,n.shadowOffsetX=n.shadowOffsetY=0}function C1(n,t,e,i){let s=t.p,r=t.s,a=Jt[r.craft],o=i?26:42,l=774,c=i?236:291;n.save(),n.translate(o,l);let h=s.frenzy>0?"火力强化 "+s.frenzy.toFixed(1)+"s":s.ambush>0?"影袭 "+s.ambush.toFixed(1)+"s":t.staticTime>0?"静电干扰 "+t.staticTime.toFixed(1)+"s":r.gun===5?"聚能 "+Math.round(s.focus*100)+"%":t.active.fury&&t.combo>=5?"弹幕引擎":"";if(qn(n,0,1,6),Fe(n,t.gun.name,0,-20,16,t.gun.color),h)Fe(n,h,c,-20,16,Ge,"right");else if(r.gun===0)for(let d=0;d<5;d++)We(n,c-62+d*13,-23,9,5,d<s.hits%5?Wi:"#cfecfa88",1.1);qn(n,0,2),In(n,[3,21,14,-2,25,21,14,16],ce),In(n,[9,22,14,20,19,22,14,26],Wc),hn(n,a.name,37,12,25),ze(n,a.id,104,14,15,jr),dl(n,Math.ceil(r.armor),c-48,15,36,r.armor/t.hpMax<.27?pd:ce,"right"),ze(n,"/ "+t.hpMax,c+5,18,14,jr,"right"),qc(n);let u=at(r.armor/t.hpMax);We(n,-2,36,c+6,16,"#061c32ca",4.6),u>0&&We(n,0,38,c*u,12,u<.28?pd:ce,3.7);for(let d=1;d<10;d++)We(n,d*c/10,38,2.25,12,"#06162dba",3.7);We(n,-2,55,c+3,10,"#061c32ef",3),s.shield>0&&We(n,0,57,c*at(s.shield/t.maxShield),6,Wi,2),qn(n,0,1,6),Fe(n,"装甲",0,81,14),Yn(n,46,74,1,13,"#ffffff6e"),Fe(n,"护盾",61,81,14,Wi),ze(n,Math.ceil(s.shield)+" / "+t.maxShield,105,82,15,Wi),s.noHeal<=0&&s.shield<t.maxShield?Fe(n,"充能中",c,81,13,Wi,"right"):s.noHeal>0&&ze(n,s.noHeal.toFixed(1)+"s",c,82,14,jr,"right"),n.restore()}function R1(n,t,e){if(t===0)In(n,[-2,-16,-9,-3,-9,7,-4,3,1,7,6,3,6,-4],e),In(n,[8,-10,12,-3,12,6,9,4],e),In(n,[-13,-7,-11,-3,-11,6,-15,9],e),Yn(n,-5,8,2.6,6.9,e),Yn(n,1,8,2.66,6.9,e);else if(t===1){for(let i=0;i<2;i++)Xi(n,0,0,12.4,e,3,-2.964,-.368),In(n,[6,-4,15,0,16,-10],e),n.rotate(Math.PI);In(n,[0,-7,5,5,0,3,-5,5],e)}else In(n,[4,-19,-11,3,-2,3,-5,18,12,-5,3,-5],e)}function I1(n,t){Xi(n,0,0,3.6,t);for(let e of[9,15])for(let i of[0,Math.PI])Xi(n,0,0,e,t,2.45,i-.986,i+.986)}function P1(n,t,e,i){let s=t.p,r=t.s,a=i?103:121,o=e-(i?68:88),l=[[t.payload.name,"右键",at(1-s.reload/t.reloadTime),s.reload,t.payload.color],["翻滚","空格",1-s.rollCD/t.rollTime,s.rollCD,ce],["日冕超载","E",t.boost?s.boost/t.burstTime:r.energy/100,t.boost?s.boost:0,Ge]];for(let c=0;c<3;c++){let[h,u,d,p,m]=l[c],x=d>=.999;n.save(),n.translate(o-c*a,796);let g=c===2?33:28;if(x&&c===2&&(n.shadowBlur=17,n.shadowColor=Ge),n.lineCap="butt",Xi(n,0,0,g+5,"#071629cc"),qc(n),Xi(n,0,0,g,"#c7d9e13f",3.2),Xi(n,0,0,g,m,3.5,-Math.PI*.5,at(d)*Ht-Math.PI*.5),c===2&&!x&&!t.boost?ze(n,Math.floor(r.energy)+"%",0,2,18,Ge,"center"):p>.016?dl(n,p.toFixed(1),0,0,27,c===2?Ge:ce,"center"):c===0&&r.payload===2?I1(n,m):c===0&&r.payload===1?(In(n,[0,-16,7,-4,7,11,0,6,-7,11,-7,-4],m),Yn(n,-1.67,9,3.34,7,m)):R1(n,c,m),t.touch||A1(n,t.pad?["RB","A","Y"][c]:t.keysOnly?["K","空格","E"][c]:u,0,-g-17,13),qn(n,0,1,7),Fe(n,c===2&&t.boost?"超载中":h,0,53,16,c===2?Ge:ce,"center"),c===0){let f=t.rack;for(let w=0;w<f;w++)We(n,-f*3+w*6,33,3.7,5,x?m:"#8aabbd74",1.6)}n.restore()}}function L1(n,t,e,i){let s=t.s,r=Si[t.level],a=i?25:41;if(n.save(),qn(n,0,2,8),We(n,a-1,40,6,32,Wc,8),t.trial)hn(n,"靶场试飞",a+28,56,33),ze(n,(30-t.elapsed).toFixed(1)+"s",a+182,57,24,Ge),Fe(n,t.trialPhase?"重装靶机 · 持续集火":"移动编队 · 多目标测试",a,97,17,ce),We(n,a,118,233,4,"#ccddee55",1),We(n,a,118,233*(1-t.elapsed/30),4,Wi,1);else{if(hn(n,r.name,a+28,56,33),ze(n," /  "+Ce(t.drill?t.level+1:s.stage+1),a+159,59,20,jr),Fe(n,t.drill?"特训":t.rush?"连战":s.mode?"无尽":ci[s.difficulty].name,a+222,56,16,Ge),s.wave!==3){Fe(n,"第 "+(s.wave+(t.drill?0:1))+" 波",a,95,17,ce);for(let l=t.drill?1:0;l<3;l++)We(n,a+77+39*(l-(t.drill?1:0)),91,32,6,l<=s.wave?l===s.wave?Wc:ce:"#cedcea50",3)}else Fe(n,t.rush?"首领连战   "+(s.stage+1)+" / 3":"首领拦截",a,95,17,"#ffcf99");if(ze(n,tl(s.stats.time),a+216,96,17,jr),t.challenge?.score){let l=s.score>t.challenge.score;Fe(n,l?"已超越好友":"挑战目标",a,132,16,l?Wi:Ge),ze(n,t.challenge.score.toLocaleString("en-US"),a+104,133,19,l?Wi:ce)}}let o=e-a-63;ze(n,t.trial?"DAMAGE":"SCORE",o-181,65,14,"#c4d9ed","right"),dl(n,Ce(t.trial?Math.round(t.totalDamage):s.score,8),o,64,41,ce,"right"),t.trial?ze(n,"DPS   "+Math.round(t.totalDamage/Math.max(.5,t.elapsed)),o,107,21,Wi,"right"):t.combo>=2&&(hn(n,"连击",o-48,113,18,Ge,"right"),dl(n,"×"+t.combo,o+3,111,31,Ge,"right"),We(n,o-116,135,114,4,"#ffffff42",1.4),We(n,o-116,135,114*at(t.streak/4.72),4,Ge,1.4)),Xi(n,e-a-12,59,23,"#091d39a8"),Xi(n,e-a-12,59,23,"#ffffff6e",1.23),Yn(n,e-a-18,51,4,16,ce),Yn(n,e-a-10,51,4,16,ce),n.restore()}function D1(n,t,e){let i=t.boss;if(!i||i.dead||t.state!=="fight")return;let s=Math.min(575,e*.384),r=53;n.save(),n.translate(e/2,r),vs(n,0,8,s*1.48,76);let a=i.phase2?"#ff692e":"#ff3557";qn(n,0,1,6),hn(n,Si[t.level].boss,0,-7,26,ce,"center"),ze(n,"BOSS   /   "+Ce(t.level+1),-s*.5,-4,15,"#ff9982"),ze(n,Math.ceil(i.hp/i.max*100)+"%",s*.5,-4,18,ce,"right"),qc(n),We(n,-s*.5-4,16,s+8,14,"#020c1dcf",4),We(n,-s*.5-1,19,s*at(i.hp/i.max),8,a,2.3);for(let o=1;o<10;o++)We(n,-s*.5+s/10*o,19,2.2,8,"#49172a99",2.3);if(t.protected())for(let[o,l]of i.nodes.entries())l.dead||We(n,o?4:-s*.5,33,(s*.5-4)*at(l.hp/l.max),3.2,Ge,1.3);n.restore()}function U1(n,t,e,i,s){let r=t.ft,a=t.state,o=Si[t.level],l=t.s;n.save();let c=l.wave===0&&l.stage===0&&t.settings.guide;if(a==="intro"||a==="bossin"){let p=a==="bossin",m=at(Math.min(r/.38,(t.introTime-r)/.32));n.globalAlpha=m;let x=p?516:l.wave===0?298:306,g=x-22*Ve(r/t.introTime);vs(n,i*.5,g,835,p?126:149,.772),t.trial?(ze(n,"T E S T   /   3 0 s",i*.5,g-44,17,Ge,"center"),hn(n,t.gun.name,i*.5,g+4,51,ce,"center"),Fe(n,"自动开火 · 先打编队，再集中攻击重装靶机",i*.5,g+55,18,ce,"center")):p?(ze(n,"W  A  R  N  I  N  G",i*.5,g-29,19,"#ff886a","center"),hn(n,o.boss,i*.5,g+24,55,ce,"center")):(ze(n,"S E C T O R    "+Ce(l.stage+1)+"    /    "+o.en,i*.5,g-44,17,Ge,"center"),hn(n,t.drill&&l.wave===1?gs[t.rule].name:l.wave===0?o.name:"第 "+(l.wave+(t.drill?0:1))+" 波",i*.5,g+4,56,ce,"center"),Fe(n,t.drill&&l.wave===1?gs[t.rule].desc:l.wave===0?o.objective:l.wave===1?"突破第二道拦截线，准备穿环补给。":"击退守卫编队，逼近首领。",i*.5,g+55,17,ce,"center"))}else a==="clear"?(n.globalAlpha=at(Math.min(r/.17,(1.25-r)/.24)),vs(n,i*.5,328,709,94,.833),ze(n,"W A V E   "+Ce(l.wave+(t.drill?0:1))+"   C L E A R",i*.5,304,16,Wi,"center"),hn(n,"空域肃清",i*.5,347,45,ce,"center")):a==="gates"?(vs(n,i/2,164,653,58),Fe(n,"穿过金色光环，修复装甲并补充能量",i/2,164,21,"#ffdb8c","center")):a==="explode"&&r>1.85&&(n.globalAlpha=at((r-1.85)*3),vs(n,i/2,351,832,147),ze(n,"S E C T O R    "+Ce(l.stage+1)+"    C L E A R",i*.5,314,17,Ge,"center"),hn(n,"日镜重启",i*.5,363,59,ce,"center"),Fe(n,o.boss+"已被击毁",i*.5,405,18,ce,"center"));n.restore();let h=e.message;h&&h.left>0&&a==="fight"&&(n.save(),n.globalAlpha=at(Math.min(h.left*3.6,(h.duration-h.left)*6)),vs(n,i*.5,149,552,46,.91),Fe(n,h.text,i*.5,149,18,h.color,"center"),n.restore());let u="",d=a==="fight"?t.waveTime:0;if(a==="intro"&&l.wave===0&&!c&&!t.trial&&(u=o.brief),t.trial&&a==="fight"&&d<6&&(u=t.touch?"右下角可试用副武器和超载":t.pad?"RB 副武器 · Y 超载 · 菜单暂停":"K 副武器 · E 超载 · Esc 暂停"),c&&(a==="intro"||a==="fight"&&d<14.3)&&(u=t.touch?d<5?"左手滑动控制战机  ·  右手拖动瞄准":"轻触右下角的技能按钮":t.pad?"左摇杆移动   右摇杆瞄准   RT 开火   A 翻滚":t.keysOnly?d<6?"方向键移动   ·   按住 J 自动瞄准并射击":"K 副武器   ·   空格翻滚   ·   E 超载":d<5.7?"WASD 移动   ·   鼠标瞄准   ·   按住左键射击":d<10?"右键使用副武器   ·   空格翻滚躲避":"擦弹积攒能量   ·   充满后按 E 超载"),t.settings.guide&&l.wave===1&&t.level===0&&a==="fight"&&d<4.3&&(u="贴近敌弹翻滚，触发完美闪避"),t.settings.guide&&l.wave===2&&t.level===0&&a==="fight"&&d<5.3&&(u="锁定圈收紧时立即离开，避开狙击光束"),t.settings.guide&&!l.wave&&a==="fight"&&d<4.234&&l.stage>0&&(u=o.brief),t.settings.guide&&a==="fight"&&t.pickups.length&&l.stage===0&&l.stats.pickups===0&&(u="飞近补给舱，拾取修复、弹药或火力强化"),!u&&a==="fight"&&l.energy>=100&&!t.boost&&(u=t.touch?"点击日冕超载，释放持续光束":t.pad?"Y   /   日冕超载已就绪":"E   /   日冕超载已就绪"),u){let p=s?16:18;n.font="bold "+p+"px "+Xc;let m=n.measureText(u).width+128;n.save();let x=s?708:831;vs(n,i/2,x,m,47,.941),qn(n,0,1,6),Fe(n,u,i/2,x,p,l.energy===100?Ge:ce,"center"),n.restore()}else a==="fight"&&t.settings.auto&&!t.touch&&(n.save(),qn(n,0,1),Fe(n,"自动开火  ·  F",i/2,855,15,Wi,"center"),n.restore())}function md(n,t,e,i){let s=e.w;if(t.stopped||t.state==="fall")return;n.save(),n.globalAlpha=at(i*1.34);let r=s<1280;n.lineJoin="round",n.lineCap="butt";let a=n.createLinearGradient(0,0,0,900);if(a.addColorStop(0,"#031329bd"),a.addColorStop(.2,"#0b1c3100"),a.addColorStop(.777,"#071b2f00"),a.addColorStop(1,"#00102bd3"),Yn(n,0,0,s,900,a),C1(n,t,s,r),P1(n,t,s,r),L1(n,t,s,r),D1(n,t,s),U1(n,t,e,s,r),t.touch&&t.stick){let o=t.stick;Xi(n,o.x*s,o.y*900,65,"#0a182e61"),Xi(n,o.x*s,o.y*900,65,"#ffffff77",2),Xi(n,o.x*s+o.dx*55,o.y*900+o.dy*55,26,"#dfeeffa5")}n.restore()}var Ie="#ffffff",Zn="#ffbc51",Xe="#68faff",Jn="#ff2854";var Jc="#091426",gd="#ff4167",Yc=new F,Zc=new Map;function N1(n){if(Zc.has(n))return Zc.get(n);let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,"ff"],[.074,"ee"],[.196,"ad"],[.36,"5b"],[.634,"18"],[1,"00"]])i.addColorStop(s,n+r);return e.fillStyle=i,e.fillRect(0,0,128,128),Zc.set(n,t),t}function se(n,t,e,i,s,r=1,a=1){n.globalAlpha=at(r),n.drawImage(N1(s),t-i*a,e-i,2*i*a,2*i),n.globalAlpha=1}function qt(n,t,e,i,s,r,a){n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()}function ie(n,t,e,i,s,r=0,a=0,o=Ht){n.beginPath(),n.arc(t,e,Math.max(0,i),a,o),r?(n.strokeStyle=s,n.lineWidth=r,n.stroke()):(n.fillStyle=s,n.fill())}function xd(n,t,e,i,s,r,a=!1){n.font="bold "+s+'px "Microsoft YaHei","PingFang SC",sans-serif',n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",a&&(n.lineWidth=3,n.strokeStyle="#10243e98",n.strokeText(t,e,i)),n.fillText(t,e,i)}function qi(n,t,e,i,s,r,a,o=2.4){for(let l=0;l<4;l++){let c=l*Ht/4+r;ie(n,t,e,i,a,o,c+s,c+Ht/4-s)}}function or(n,t,e,i,s,r,a=1){n.save(),n.globalCompositeOperation="lighter",qt(n,t,e,i,s,13*a,r+"36"),qt(n,t,e,i,s,6*a,r+"89"),qt(n,t,e,i,s,2.3*a,"#fff"),n.restore()}function F1(n,t,e,i,s,r=2.25,a=10){n.strokeStyle=s,n.lineWidth=r,n.beginPath();for(let o of[-1,1])for(let l of[-1,1])n.moveTo(t+o*(i-a),e+l*i),n.lineTo(t+o*i,e+l*i),n.lineTo(t+o*i,e+l*(i-a));n.stroke()}var Qr=class{constructor(t,e){this.el=t,this.c=t.getContext("2d",{alpha:!0}),this.view=e,this.random=zi(64217),this.wind=Array.from({length:92},(i,s)=>[this.random()*Ht,.36+this.random()*1.47,this.random(),this.random(),s%8===1]),this.embers=Array.from({length:62},()=>[this.random(),this.random(),this.random()]),this.clear()}clear(){this.sparks=[],this.rings=[],this.pops=[],this.shots=[],this.tails=[],this.shake=0,this.white=0,this.red=0,this.cold=0,this.message=null,this.confirm=0,this.solar=0,this.clock=0,this.last=0,this.lastPower=!1}resize(t,e,i){this.el.width=Math.round(t*i),this.el.height=Math.round(e*i),this.w=900*t/e,this.h=900,this.rx=this.el.width/this.w,this.ry=this.el.height/900,this.c.setTransform(this.rx,0,0,this.ry,0,0)}map(t,e,i){let s=this.view;return Yc.set(t,e,i).applyMatrix4(s.hero.matrixWorld).project(s.camera),[(Yc.x+.9999999)*.5*this.w,(1-Yc.y)*.5*900]}add(t,e,i){t.push({...i,left:e,life:e})}burst(t,e,i,s,r,a=!1){let o=this.random;for(let l=0;l<r;l++){let c=o()*Ht,h=(.21+o()*.928)*i,u=l%5===0&&a;this.add(this.sparks,(.211+o()*.573)*Math.min(1.24,i+.5),{x:t,y:e,vx:h*Math.cos(c)*(u?.2:.48),vy:h*Math.sin(c)*(u?.21:.396),color:u?Jc:l%4===0?Ie:s,size:(.783+o()*2.422)*Math.min(1.4,i),smoke:u,hot:a&&l%3===1})}this.sparks.length>780&&this.sparks.splice(0,this.sparks.length-780)}wave(t,e,i,s,r=.45,a=!1){this.add(this.rings,r,{x:t,y:e,size:i,color:s,fire:a})}events(t,e){for(let i of t){let{x:s,y:r,scale:a=1}=i;switch(i.type){case"shot":{let o=this.view,[l,c,h]=nl[o.type],u=o.gun!==o.type||o.type>2,d=i.drone?[i.x*this.w,i.y*900]:u?this.map(i.side*l,c+.101,h-[1.89,2.51,1.97,1.53,1.9,2.19][i.gun]):this.map(i.side*[1.481,2.03,2.741][o.type],.061,-2.38);this.add(this.shots,i.hit?.122:.179,{...i,x:d[0]/this.w,y:d[1]/900}),i.hit&&(this.confirm=.105);break}case"link":this.add(this.shots,.137,{...i,link:!0});break;case"emp":this.wave(s,r,1.15,Xe,.597),this.wave(s,r,.798,"#4aa1ff",.47),this.cold=.317,this.burst(s,r,1.31,Xe,38);break;case"supply":this.wave(s,r,.162,i.color,.46),this.burst(s,r,1.12,i.color,21);break;case"spark":this.burst(s,r,i.power*.592,i.color,5),this.wave(s,r,.037*i.power,i.color,.145);break;case"boom":this.burst(s,r,a,"#ff8627",Math.floor((17+a*28)*(e.settings.quality===0?.59:1)),!0),this.wave(s,r,.171*a,"#ff8a2d",.48+.118*a,!0),this.shake=Math.max(this.shake,1.4+a*4.68),a>1.31&&(this.white=Math.max(this.white,.185));break;case"shock":this.wave(s,r,a*1.3,i.gold?Zn:Jn,.271),this.shake=Math.max(this.shake,2.96);break;case"hurt":this.shake=Math.max(this.shake,i.shield?9:14),this.wave(s,r,.154,i.shield?Xe:Jn,.45),this.burst(s,r,.72,i.shield?Xe:"#ff774d",23),i.shield?this.cold=.239:this.red=.442;break;case"gate":this.wave(s,r,.337,Zn),this.burst(s,r,1.45,Zn,42);break;case"roll":this.wave(s,r,.171,Xe,.328);break;case"perfect":this.wave(s,r,.413,Xe),this.burst(s,r,1.769,Xe,37),this.cold=.273;break;case"charge":!i.enemy&&this.message?.text.startsWith("日冕超载就绪")&&(this.message=null),this.wave(s,r,.868,i.enemy?Jn:Zn,.711),this.burst(s,r,1.7,i.enemy?gd:Zn,67),this.white=.322,this.shake=13;break;case"popup":this.add(this.pops,i.big?1.037:.706,i);break;case"log":this.message={...i,left:i.duration};break}}}update(t,e){this.message&&(this.message.left-=t),this.red=Math.max(0,this.red-t),this.white=Math.max(0,this.white-t),this.cold=Math.max(0,this.cold-t),this.shake=Bi(this.shake,0,12.4,t),this.confirm-=t;let i=e?.settings.reduce?0:e?.settings.shake??0,s=this.el.parentElement;if(this.shake>.3&&i){let r=this.shake*i;s.style.transform="translate("+(Math.random()-.5)*r*1.3+"px,"+(Math.random()-.5)*r*1.3+"px) scale("+(1+r*.00251)+")"}else s.style.transform&&(s.style.transform="");this.clock+=t;for(let r of[this.pops,this.sparks,this.shots,this.rings,this.tails])for(let a=r.length-1;a>=0;a--){let o=r[a];if(o.left-=t,o.left<=0){r.splice(a,1);continue}r===this.sparks&&(o.vx*=Math.exp(-t*2.7),o.vy=o.vy*Math.exp(-t*2.7)+(o.smoke?-.061:.22)*t,o.x+=o.vx*t*900/this.w,o.y+=o.vy*t)}}drawWind(t,e){let i=this.w,s=this.clock,r=e.settings.reduce,a=e.boost?2.18:e.state==="gates"?2.51:e.p.roll>0?1.74:1;this.solar+=(s-(this.last||s))*a,this.last=s;let o=i*(.5+e.p.vx*.092),l=393-e.p.vy*47;t.save(),t.globalCompositeOperation="lighter";for(let[c,h,u,d,p]of this.wind){let m=(this.solar*h*.548+u)%1,x=.111+.963*m*m,g=Math.cos(c)*i*.768,f=Math.sin(c)*649,w=o+g*x,_=l+f*x;if(w<0||_<0||w>i||_>900)continue;let b=(.011+.071*d)*a*x;t.globalAlpha=at(m*.436*(r?.19:1)*a),qt(t,w,_,w+g*b,_+f*b,p?2.1:.46+d*.763,p?"#ffd056":Ie)}t.restore()}menu(t,e=0){let i=this.c,s=this.w,r=this.view;this.clock+=t,i.clearRect(0,0,s,900);let a=this.clock,[o,l,c]=an[r.type].tips;i.save(),i.globalCompositeOperation="lighter";for(let d of[-1,1]){let p=this.map(d*o,l,c),m=this.map(d*o,l,c+4.018),x=m[0]-p[0],g=m[1]-p[1],f=Math.hypot(x,g);if(!f||f>1e5)continue;let w=p[0],_=p[1],b=w+x/f*594,E=_+g/f*594,A=i.createLinearGradient(w,_,b,E);A.addColorStop(0,"#faffffb7"),A.addColorStop(.5,"#b2ddff42"),A.addColorStop(1,"#b2d7ff00"),i.globalAlpha=(1-e)*.51,qt(i,w,_,b,E,1.29,A),i.globalAlpha=(1-e)*.118,qt(i,w,_,b,E,5.1,A),Math.sin(a*2.376+d)>.72&&(se(i,w,_,18,d>0?"#ff4135":Xe,.324),se(i,w,_,4,Ie,.437,3.08))}for(let[d,p,m]of this.embers){let x=(d-a*(.02+.065*m)+100)%1,g=x*s,f=(p+(.486-x)*.573)%1*900;f<0&&(f+=900),!(f<177||g<s*.322)&&(i.globalAlpha=(.16+m*.38)*Math.min(1,(g-s*.322)/240),qt(i,g,f,g+1.84+m*m*15,f-.7-m*m*4.9,.77+m,m>.7?"#ffda8f":"#d2eaff"))}i.globalAlpha=1;let h=s*.5+900*.49,u=377;this.view.level===0&&(se(i,h,u,151,"#ff9748",.189),se(i,h,u,1.64,"#ffcc80",.142,91)),i.restore()}};function O1(n,t,e){let i=e.w,s=t.t,r=t.target&&!t.target.dead?t.target:null,a=t.aim.x*i,o=t.aim.y*900;if(r){let h=r.x*i,u=r.y*900,d=at(r.r*900*1.21,35,75)*(1+.055*Math.cos(s*8.166));n.save(),n.shadowBlur=5,n.shadowColor="#041425bb",F1(n,h,u,d,"#ffdb76",2,12),r.type!=="boss"&&r.type!=="shield"&&(n.fillStyle="#ffc151",n.beginPath(),n.moveTo(h-5,u-d-6),n.lineTo(h+5,u-d-6),n.lineTo(h,u-d-1),n.fill()),n.restore()}let l=r?"#ffe599":Ie;n.save(),n.translate(a,o),n.shadowBlur=4,n.shadowColor="#102238c7";let c=t.boost?29:19;qi(n,0,0,c,.24,0,"#0414269e",4.6),qi(n,0,0,c,.24,0,l,2.25);for(let h=0;h<4;h++)qt(n,c+6,0,c-6,0,4,"#061222b0"),qt(n,c+7,0,c-6,0,1.9,l),e.confirm>0&&qt(n,5,5,12,12,2.34,Ie),n.rotate(Math.PI/2);ie(n,0,0,3.11,Jc),ie(n,0,0,2.12,l),n.restore()}function k1(n,t,e){let i=t.t;for(let s of t.hazards){let r=s.x*e,a=s.y*900,o=s.r*900,l=at(s.age/s.warm),c=s.fired;if(n.save(),s.type==="beam"||s.type==="bomb"){let h=s.ex*e,u=s.ey*900;s.type==="beam"&&(c?(qt(n,h,u,r,a,o*.86,"#ff0c43ab"),or(n,h,u,r,a,Jn,4.86)):(n.setLineDash([11,6]),n.lineDashOffset=-i*133,qt(n,h,u,r,a,2.72,"#ff174bb8"),n.setLineDash([]))),ie(n,r,a,o,c?"#ff4465a8":"#da002f34"),ie(n,r,a,o,"#ff244c",2.7),c?(se(n,r,a,o*2.4,Jn,.97),se(n,r,a,o*1.1,Ie,.78)):(ie(n,r,a,o+5,"#ffede7",2.3,-Math.PI*.5,Ht*l-Math.PI*.5),qi(n,r,a,o*(1.48-.48*l),.588,i*1.7,"#fff3bb",3.88),n.font="bold 29px num",n.textAlign="center",n.textBaseline="middle",n.strokeStyle="#68192e",n.lineWidth=4,n.strokeText("!",r,a-3),n.fillStyle=Ie,n.fillText("!",r,a-3))}else if(s.type==="sweep"){let h=s.end>s.start?1:-1;c||(n.fillStyle="#e7244b26",n.fillRect(0,0,e,a-o),n.fillRect(0,a+o,e,900-a-o),xd(n,"横扫预警   /   进入青色通道",e*.5,a-5,18,Xe,!0)),n.setLineDash([18,12]),qt(n,0,a-o,e,a-o,2,Xe),qt(n,0,a+o,e,a+o,2,Xe),n.setLineDash([]);for(let[u,d]of[[0,a-o],[a+o,900]])qt(n,r,u,r,d,79,"#ff134352"),qt(n,r,u,r,d,62,"#ff194891"),or(n,r,u,r,d,Jn,c?4.6:1.33);for(let u of[a-o,a+o])se(n,r,u,63,"#ff4059"),ie(n,r,u,5,Ie)}else if(s.type==="cross"){for(let[h,u,d,p]of[[0,a,e,a],[r,0,r,900]])qt(n,h,u,d,p,2*o,c?"#ff003bb8":"#e701413b"),c?or(n,h,u,d,p,Jn,8):(n.setLineDash([12,9]),qt(n,h,u,d,p,2+4*l,"#ff3b47"),n.setLineDash([]));ie(n,r,a,48,Ie,2,-1.571,l*Ht-1.571)}n.restore()}}function B1(n,t,e){let i=e.w,s=e.clock,r=1+.16*Math.sin(s*16.1);for(let a of t.enemies){if(a.dead||!a.active)continue;let o=a.x*i,l=a.y*900,c=a.scale,h=a.r*c*900,u=a.type==="boss",d=a.type==="shield",p=a.type==="sniper"||(u||d)&&t.level===1?"#ed43ff":a.type==="bomber"||a.type==="talon"||d?"#ff5c18":"#ff2255";n.save(),n.globalCompositeOperation="lighter";let m=at(1-a.attack/.733)*.51;if(se(n,o,l,(u?.516:d?.7:.534)*h*r,p,.6+m),(a.recoil>0||m>.06||u||d)&&(se(n,o,l,Math.max(3,h*.123)*r,p,.59+m,6.6),se(n,o,l,Math.max(6,h*.231)*r,Ie,.338+m)),n.restore(),d)n.save(),n.shadowBlur=6,n.shadowColor=Jc,qi(n,o,l,h+5,.429,s*.824,"#ffe381",2.4),ie(n,o,l,h-5,"#4c1d2caa",4),ie(n,o,l,h-5,"#ffe391",3,-Math.PI*.5,Ht*at(a.hp/a.max)-Math.PI*.5),n.restore();else if(!u&&a.type!=="mine"&&(t.target===a||a.hp<a.max)){let x=a.type==="relay"||a.type==="bomber"?71:49,g=l-h*.91;n.fillStyle="#071424ce",n.fillRect(o-x*.5-1,g-1,x+2,6),n.fillStyle="#ff5c4c",n.fillRect(o-x*.5,g,x*at(a.hp/a.max),3.55)}if(a.strike){let x=a.strike.x*i,g=a.strike.y*900;n.save(),n.setLineDash([12,7]),qt(n,o,l,x,g,1.31,"#ff573585"),n.setLineDash([]),qi(n,x,g,64,.33,-s*1.6,"#ff4a26",2.56),ie(n,x,g,65,"#ff451f2d"),ie(n,x,g,68,"#fff7cd",2.4,-Math.PI*.5,a.dive*Ht-Math.PI*.5),n.restore()}}for(let a of t.bullets){let o=a.u,l=a.x*i,c=a.y*900,h=a.size*900*(.343+.55*o**1.7),u=o>.68,d=a.kind?"#ff4912":Jn;if(o>.066){let p=Ft(l,a.ox,.135),m=Ft(c,a.oy,.135);qt(n,p,m,l,c,h*1.051,"#ff0b4833"),qt(n,p,m,l,c,h*.494,d+"b4"),qt(n,p,m,l,c,h*.196,"#ffe3b7")}se(n,l,c,h*3.382,d,u?.942:.647),ie(n,l,c,h,"#ac0a38"),ie(n,l,c,h*.868,d),ie(n,l,c,h*.55,"#ffecb5"),ie(n,l,c,h*.35,Ie),u&&ie(n,l,c,h*1.269,"#ffd5c8",1.63)}}function z1(n,t,e){let i=e.w,s=t.gates.find(r=>!r.entered);for(let r=t.gates.length-1;r>=0;r--){let a=t.gates[r],o=a.x*i,l=a.y*900,c=a.r*900;if(a.t<0||a.t>1.21)continue;let h=at(a.t*3.3)*at((1.21-a.t)*5),u=a.win?Xe:Zn;n.save(),n.globalAlpha=h,ie(n,o,l,c,"#885322a4",15),ie(n,o,l,c,"#ffb638",9.3),ie(n,o,l,c+2.5,Ie,3),ie(n,o,l,c*.98,"#fff6b0",1.1),qi(n,o,l,c+9,.273,t.t*1.54,u,4.39);for(let d=0;d<12;d++){let p=d*Ht/12+t.t,m=o+Math.cos(p)*c,x=l+Math.sin(p)*c;se(n,m,x,c*.351,u,.434*h),ie(n,m,x,3,Ie)}s===a&&a.t<.92&&(xd(n,"+350",o,l-c-23,21,"#ffe899",!0),qi(n,a.target*i,a.alt*900,16,.28,0,"#fff6b2",2.5)),n.restore()}}function V1(n,t,e){for(let i of t.pickups){let s=i.x*e.w,r=i.y*900,a=t.t*2.4,o=["#78ffbb",Xe,"#ffb14d"][i.kind];if(n.save(),n.translate(s,r),se(n,0,0,64,o,.583),ie(n,0,0,24,"#081d31ed"),qi(n,0,0,27,.126,a,o,2.7),ie(n,0,0,21,o,1.23),n.strokeStyle=o,n.lineWidth=3.81,i.kind===0)qt(n,0,-10,0,10,5,o),qt(n,-10,0,10,0,5,o);else if(i.kind===1)ie(n,0,0,10,o,3.26,-1.39,3.63),qt(n,-5,-11,0,-9,3.65,o),qt(n,-4,-4,0,-9,3.65,o);else for(let l of[-8,1])qt(n,-9,l+6,0,l-1,3.35,o),qt(n,0,l-1,9,l+6,3.35,o);n.restore()}}function H1(n,t,e,i){let s=e.w,r=t.p,a=t.t;if(t.beam){let o=r.x*s,l=r.y*900-10,c=t.beam.tx*s,h=t.beam.ty*900;n.save(),qt(n,o,l,c,h,64,"#ff582738"),qt(n,o,l,c,h,31,"#ff8825de"),or(n,o,l,c,h,"#ffb021",6.22+1.418*Math.cos(a*35)),n.globalCompositeOperation="lighter";for(let u=0;u<6;u++){let d=(a*1.93+u*.167)%1;ie(n,Ft(o,c,d),Ft(l,h,d),32-16*d,Ie,1.9)}se(n,c,h,157,"#ff7318",.86),se(n,c,h,60,Ie),se(n,c,h,8.5,"#ffdc8e",.82,19),se(n,o,l,92,Zn,.93),n.restore()}if(t.lance&&t.lance.until>=t.t&&t.state==="fight"){let{tx:o,ty:l,power:c}=t.lance,h=o*s,u=l*900;n.save(),n.globalCompositeOperation="lighter";for(let d of[-1,1]){let[p,m,x]=nl[e.view.type],[g,f]=e.map(d*p,m+.113,x-2.19);or(n,g,f,h,u,"#ffb736",.44+c*.92),se(n,g,f,19+c*11,"#ffdd78",.68)}se(n,h,u,25+c*39,"#ffcb82",.797),qi(n,h,u,14+c*13,.35,a*4,"#ffdc90",1.1+c),n.restore()}for(let o of t.missiles){if(o.age<0)continue;let l=null;for(let u=0;u<o.track.length;u++){let[d,p]=o.track[u],m=d*s,x=p*900;l&&(n.globalAlpha=u/o.track.length,qt(n,...l,m,x,o.siege?6+u*.61:2.77+u*.361,o.siege?"#ff6034c2":"#fee2bfa1"),qt(n,...l,m,x,o.siege?4.17:1.57,Ie)),l=[m,x]}n.globalAlpha=1;let c=o.x*s,h=o.y*900;l&&qt(n,...l,c,h,4.21,Ie),se(n,c,h,o.siege?65:34,"#ff870c",.957),ie(n,c,h,o.siege?8.52:4.44,Ie),o.siege&&qi(n,c,h,16,.314,t.t*6.5,"#ffb077",2.7)}n.save(),n.globalCompositeOperation="lighter";for(let o of e.shots){let l=1-o.left/o.life,c=o.tx*s,h=o.ty*900,u=o.x*s,d=o.y*900;if(o.link){let A=u,I=d;for(let L=1;L<=8;L++){let S=Ft(u,c,L/8)+(L===8?0:Math.random()*13-6),v=Ft(d,h,L/8)+(L===8?0:Math.random()*23-11);or(n,A,I,S,v,o.arc?"#b57aff":"#84c8ff",(1-l+.38)*(o.arc?1.4:1)),A=S,I=v}continue}let p=o.hit?Math.min(1,l*1.56+.11):l*1.41+.11,m=Math.max(0,p-(o.gun===2?.357:.261)*(1.19-l*.77));o.hit&&(m=Math.max(m,l));let x=Ft(u,c,m),g=Ft(d,h,m),f=Ft(u,c,p),w=Ft(d,h,p),_=o.gun===3?"#ff6ea7":o.gun===2||o.crit?"#ff9732":o.gun===0?"#1fb8ff":"#4bfde8",b=o.gun===2||o.empowered?1.657:o.gun===1?.719:o.gun===3?.88:1;l<.48&&se(n,u,d,32*b,_,1-l),qt(n,x,g,f,w,14*b,_+"3d"),qt(n,x,g,f,w,6*b,_+"a1"),qt(n,x,g,f,w,2.45*b,Ie),se(n,f,w,22*b,_,.976)}n.restore()}function G1(n,t){let e=t.w;for(let i of t.sparks)if(i.smoke){let s=i.left/i.life;se(n,i.x*e,i.y*900,i.size*(11+12*(1-s)),"#31192d",s*.768)}n.save(),n.globalCompositeOperation="lighter";for(let i of t.rings){let s=i.left/i.life,r=i.fire,a=i.x*e,o=i.y*900,l=i.size*900*(1-s*s),c=i.color;n.globalAlpha=at(s*(r?.861:1.183)),ie(n,a,o,l,c,Math.max(1,s*3.416)),r?(ie(n,a,o,l*.881,"#ffd17b",1.33),se(n,a,o,l*1.394+15,"#ff4f18",.99*s),se(n,a,o,l*.673+9,"#ffad39",1.65*s*s),se(n,a,o,at(l*.294,7,75),Ie,2.37*s*s),se(n,a,o,3+i.size*76*s,"#ffae3e",s*.88,13)):se(n,a,o,33*s+11,c,s*.8)}for(let i of t.sparks){if(i.smoke)continue;let s=i.x*e,r=i.y*900,a=i.left/i.life;n.globalAlpha=at(a*1.43),qt(n,s,r,s-i.vx*64*a,r-i.vy*64*a,i.size*a+.47,i.color),i.hot&&se(n,s,r,(6+i.size*8)*a,"#ff681d",a)}n.restore()}function W1(n,t,e,i){let s=t.p,r=e.w,a=s.x*r,o=s.y*900,l=t.t;if(t.dead||t.state==="fall")return;let c=e.view,[h,u,d]=an[c.type].tips,p="#"+ni[c.paint][4].toString(16).padStart(6,"0");n.save(),n.globalCompositeOperation="lighter";for(let m of[-1,1]){let[x,g]=e.map(h*m,u,d),f=e.map(h*m,u,d+3);i>0&&t.t>.43&&e.add(e.tails,s.roll>0||t.boost?.394:.207,{x:x/r,y:g/900,v:(f[0]-x)*1.12,s:m});let w=[x,g];for(let _=e.tails.length-1;_>=0;_--){let b=e.tails[_];if(b.s!==m)continue;let E=b.life-b.left,A=b.left/b.life,I=b.x*r+b.v*E*2.67,L=b.y*900+E*382;n.globalAlpha=A*.493,qt(n,...w,I,L,s.roll>0?3.61:1.482,s.roll>0||c.paint>=6?p:"#d5eaff"),n.globalAlpha=A*.084,qt(n,...w,I,L,s.roll>0?17.25:7.25,p),w=[I,L]}n.globalAlpha=1}if(n.restore(),s.inv>0||t.boost||s.roll>0){let m=t.boost?Zn:s.roll>0||s.shield>0?Xe:gd;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.46+.14*Math.cos(24*l),qi(n,a,o,89,.415,2*l,m,2.4),ie(n,a,o,86,m,1.05),se(n,a,o,143,m,.27),n.restore()}t.state==="fight"&&t.bullets.length+t.hazards.length>0&&(ie(n,a,o,6,"#082e50eb"),ie(n,a,o,3.4,Ie),ie(n,a,o,7.75,Xe,1.21));for(let m=0;m<t.wingCount;m++){let x=t.wingman(m);n.save(),n.translate(x.x*r,x.y*900),n.rotate(-s.lean*.61),n.globalCompositeOperation="lighter";for(let g of[-8,8])se(n,g,9,14,Xe),n.save(),n.translate(g,13),n.scale(.36,1.81),se(n,0,0,9,"#35ceff"),n.restore();n.restore()}}function X1(n,t,e){let i=e.w;if(e.white>0&&!t.settings.reduce&&(n.fillStyle="#ffefdb",n.globalAlpha=e.white,n.fillRect(0,0,i,900),n.globalAlpha=1),e.red>0||e.cold>0||t.boost||t.s.armor/t.hpMax<.26){let s=e.red>0?"#ff1637":e.cold>0?"#13caff":t.boost?"#ffad36":"#ff1637",r=(e.red||e.cold||0)*2.16+(t.boost?.384:.162+.101*Math.sin(t.t*6)),a=n.createRadialGradient(i/2,450,i*.123,i/2,450,Math.hypot(i/2,450));a.addColorStop(0,s+"00"),a.addColorStop(.66,s+"16"),a.addColorStop(1,s),n.fillStyle=a,n.globalAlpha=at(r),n.fillRect(0,0,i,900),n.globalAlpha=1}for(let s of e.pops){let r=s.left/s.life,a=s.x*i,o=s.y*900-at((1-r)*1.2)*51;n.globalAlpha=at(r*2.49),n.font=(s.big?"28":"21")+"px cond,display",n.textAlign="center",n.textBaseline="middle",n.fillStyle=s.color,n.strokeStyle="#051224ba",n.lineWidth=3.16,n.strokeText(s.text,a,o),n.fillText(s.text,a,o)}n.globalAlpha=1}Qr.prototype.flight=function(n,t,e=!0,i=1){let s=this.c,r=this.w;this.update(n,t),s.clearRect(0,0,r,900),s.save(),s.lineJoin="round",s.lineCap="round",this.drawWind(s,t),t.state==="gates"&&z1(s,t,this),k1(s,t,r),B1(s,t,this),V1(s,t,this),H1(s,t,this,n),G1(s,this),i>=.99&&W1(s,t,this,n),X1(s,t,this),e&&(t.state==="fight"&&O1(s,t,this),md(s,t,this,i)),s.restore()};var vd={hover:[[850,1100,.053,.063],[1480,1580,.032,.041]],click:[[715,725,.12,.118],[1320,1335,.171,.055,0,.021],[2370,1333,.058,.083,2]],back:[[622,347,.144,.103],[370,247,.18,.061,0,.052]],select:[[880,890,.158,.107],[1320,1330,.19,.082,0,.067],[190,76,.182,.121,1]],switch:[[870,142,.192,.076,2],[212,96,.25,.06,3],[1180,740,.053,.096]],launch:[[82,43,1.376,.216],[491,2448,1.14,.186,2,.03,.149],[80,184,.876,.075,1,.03,.12],[360,79,1.2,.231,2,.14,.16]],engage:[[880,880,.231,.093],[1320,1320,.249,.056,0,.038],[122,58,.247,.1]],gun0:[[812,122,.132,.125,3],[176,47,.116,.216],[4612,1273,.103,.136,2],[1330,498,.064,.066,1]],gun1:[[1464,233,.109,.089,3],[177,83,.084,.132],[4612,1033,.072,.101,2]],gun2:[[543,56,.263,.194,3],[148,33,.277,.312],[6e3,354,.202,.178,2],[186,39,.32,.222,2,.029],[1528,71,.099,.112,1]],gun3:[[427,49,.2,.225,3],[112,39,.133,.293],[6287,843,.21,.265,2],[1167,175,.114,.104,2,.034]],gun4:[[2193,318,.115,.077,3],[6474,1566,.134,.197,2],[444,1563,.115,.086,1,.029],[185,52,.101,.138]],gun5:[[291,242,.136,.079],[552,489,.124,.078,1],[1627,1254,.089,.072,3],[1754,3467,.125,.071,2]],emp:[[432,83,.336,.206,3],[1655,226,.472,.16,1],[5345,841,.71,.29,2],[247,56,.755,.29],[102,656,.692,.12,1,.073]],torpedo:[[325,41,.426,.26,3],[152,23,.5,.34],[3887,329,.612,.316,2],[166,871,.681,.131,1,.072]],missile:[[125,54,.493,.223],[3207,412,.825,.261,2],[976,152,.466,.082,1],[2107,649,.6,.208,2,.156],[3008,1372,.482,.192,2,.263],[327,82,.31,.127,3]],boom:[[168,29,.544,.32],[3394,100,.588,.314,2],[803,61,.711,.415,2,.074],[7521,1972,.152,.149,2],[145,37,.34,.162,1]],crash:[[163,27,1.07,.351],[3336,97,1.452,.359,2],[679,54,1.874,.397,2,.071],[872,86,1.279,.274,2,.267],[93,37,1.866,.238,1],[5314,908,.252,.235,2]],roll:[[152,1053,.396,.106,1,0,.113],[432,3911,.353,.232,2,0,.093],[5045,132,.411,.228,2,.167],[195,41,.622,.149,0,.035,.061]],perfect:[[2190,604,.422,.103,3],[1047,1047,.638,.102,0,.062],[1568,1568,.583,.068,0,.094],[261,513,.295,.123,1]],shield:[[178,72,.3,.219,3],[1621,177,.298,.092,1],[2920,364,.214,.18,2],[196,173,.193,.067,0,.134]],hurt:[[143,53,.336,.221,1],[712,67,.318,.28,2],[230,115,.279,.118,3],[221,199,.226,.07,1,.13]],graze:[[592,1210,.118,.077],[4113,1843,.118,.093,2]],tick:[[762,380,.052,.07,2],[527,327,.046,.048,0]],wave:[[349,349,.88,.083],[440,440,.8,.093,0,.087],[523,523,.748,.092,0,.155],[1046,1046,.875,.059,0,.221]],reward:[[587,587,.321,.11],[740,740,.375,.09,0,.075],[880,880,.524,.106,0,.132],[1174,1174,.821,.094,0,.219],[2348,2348,.713,.054,0,.224]],ready:[[783,784,.368,.111],[987,988,.377,.077,0,.084],[1567,1568,.555,.065,0,.159]],combo:[[1046,1046,.269,.091],[1318,1318,.38,.067,0,.075]],burst:[[154,97,1.829,.35],[141,1243,1.245,.112,3,.012,.123],[307,1764,1.262,.158,2,.038,.184],[3522,183,1.68,.241,2,.32],[82,44,1.728,.326,1,.272],[1020,1811,.683,.059,1,.14],[2108,668,.856,.08,0,.436]],lock:[[1638,1578,.128,.068,1],[1638,1568,.171,.063,1,.139],[473,893,.685,.06,0,.094,.084]],danger:[[698,836,.184,.105,1],[698,835,.155,.086,1,.186]],alarm:[[190,93,.852,.16,1],[430,535,.412,.102,1],[430,535,.412,.099,1,.457],[430,535,.412,.095,1,.915],[907,965,.375,.06,0,.924]],bossfire:[[160,38,.548,.19,3],[235,68,.56,.156,2],[678,179,.388,.135,1,0,.028]],lance:[[2414,134,.564,.115,3],[142,48,.535,.249],[2171,130,.728,.21,2]],break:[[3345,431,.421,.246,2],[2854,741,.573,.063,3],[196,560,.515,.11,0],[148,36,.537,.251]],gate:[[556,784,.196,.131,3],[1046,1046,.409,.093,0,.049],[1568,1568,.526,.069,0,.117],[3304,1456,.143,.055,2]],victory:[[97,62,1.76,.244],[129,125,1.78,.071,1],[392,392,.917,.09],[523,523,.921,.097,0,.211],[659,659,1.387,.098,0,.372],[784,784,1.484,.093,0,.536],[1046,1046,1.923,.078,0,.804],[1568,1568,1.733,.041,0,.838]],loss:[[190,63,1.956,.234],[330,293,1.79,.116],[294,247,1.62,.093,0,.27],[220,147,1.676,.125,0,.62],[709,63,1.703,.096,2]]};function q1(n,t){let e=Math.max(...t.map(([l,c,h,u,d,p=0])=>h+p)),i=32e3,s=Math.ceil(e*i),r=n.createBuffer(1,s,i),a=r.getChannelData(0),o=zi(s);for(let[l,c,h,u,d=0,p=0,m=.0036]of t){let x=Math.floor(p*i),g=0,f=0,w=Math.log(c/l),_=Ht/i;for(let b=0;b<h*i;b++){let E=b/i,A=E/h,I=l*Math.exp(w*A),L=Math.min(1,E/m)*Math.pow(1-A,2.3);g+=I*_;let S=0;if(d===2){let v=at(I*_,.003,.98);f+=(o()*2-1-f)*v,S=f/Math.sqrt(v)}else d===1?S=.68*Math.sin(g)+.235*Math.sin(g*2)+.085*Math.sin(g*3):d===3?S=Math.sin(g+Math.sin(g*2.382)*1.545*(1-A)):S=Math.sin(g);a[x+b]+=S*L*u}}for(let l=0;l<s;l++)a[l]=Math.tanh(a[l]*1.22);return r}function Y1(n,t,e){let i=Math.floor(e*t.sampleRate),s=t.length-i,r=n.createBuffer(t.numberOfChannels,s,t.sampleRate);for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a),l=r.getChannelData(a);l.set(o.subarray(0,s));for(let c=0;c<i;c++){let h=Z1(c/(i-1))*Math.PI*.5;l[c]=o[s+c]*Math.cos(h)+o[c]*Math.sin(h)}}return r}function Z1(n){return n*n*(3-2*n)}var pl=class{constructor(t){this.loading=new Set,this.p=t,this.music="theme",this.samples={},this.last={},this.tracks={},this.now=null,this.duck=1}unlock(){if(this.ctx){(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&!document.hidden&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),e=this.master=t.createGain(),i=this.fx=t.createGain(),s=this.bus=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-10,r.knee.value=10,r.ratio.value=8,r.attack.value=.009,r.release.value=.17,i.connect(e),s.connect(e),e.connect(r),r.connect(t.destination),this.mix(),this.hum(),this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}mix(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.p;if(clearTimeout(this.loadTimer),!this.tracks[this.music]&&!e.mute&&e.volume>0&&e.music>0){let i=this.music;this.loadTimer=setTimeout(()=>this.load(i),i==="theme"?182:15)}this.master.gain.setTargetAtTime(e.mute?0:e.volume,t,.045),this.fx.gain.setTargetAtTime(e.fx*.768,t,.054),this.bus.gain.setTargetAtTime(e.music*.83*this.duck,t,.146)}hum(){let t=this.ctx,e=t.createOscillator(),i=t.createOscillator(),s=this.engine=t.createGain(),r=t.createBufferSource(),a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0),l=0;for(let u=0;u<o.length;u++){let d=Math.random()*2-1;l+=(d-l)*.16,o[u]=l}r.buffer=a,r.loop=!0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=923,this.filter=c,r.connect(c),r.start(),c.connect(s),this.air=e,this.ring=i,e.frequency.value=69,i.frequency.value=138;let h=t.createGain();h.gain.value=.19,e.connect(h),i.connect(h),h.connect(s),e.start(),i.start(),s.gain.value=0,s.connect(this.fx)}throttle(t=0,e=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.engine.gain.setTargetAtTime(t<=0?0:e?.244:.067+t*.034,i,.196),this.air.frequency.setTargetAtTime(e?95:59+t*12,i,.214),this.ring.frequency.setTargetAtTime(e?283:119+t*24,i,.215),this.filter.frequency.setTargetAtTime(e?2410:534+t*412,i,.154)}async load(t){if(!(!this.ctx||!RAW[t]||this.tracks[t]||this.loading.has(t)||this.p.mute)){this.loading.add(t);try{let e;if(RAW[t].startsWith("data:")){let s=atob(RAW[t].split(",")[1]),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);e=r.buffer}else{let s=await fetch(RAW[t],{credentials:"omit"});if(!s.ok)throw Error("Audio");e=await s.arrayBuffer()}if(this.music!==t)return;let i=await this.ctx.decodeAudioData(e);if(this.music!==t)return;for(let s in this.tracks)s!==this.now&&delete this.tracks[s];this.tracks[t]=Y1(this.ctx,i,t==="theme"?2.5:t==="danger"?1.5:1.6667),this.music===t&&this.switchTo(t,this.duck)}catch{console.warn("无法解码配乐",t)}finally{this.loading.delete(t)}}}switchTo(t,e=1){if(this.music=t,this.duck=e,!this.ctx||(this.mix(),this.now===t||!this.tracks[t]))return;let i=this.ctx,s=i.currentTime;if(this.playing){let{node:o,volume:l}=this.playing;l.gain.cancelScheduledValues(s),l.gain.setTargetAtTime(0,s,.235),o.stop(s+1.416)}let r=i.createBufferSource(),a=i.createGain();r.buffer=this.tracks[t],r.loop=!0,a.gain.value=0,r.connect(a),a.connect(this.bus),a.gain.setTargetAtTime(t==="danger"?1.13:1,s,.224),r.start(s,t==="theme"?2.507:t==="danger"?1.5:1.6667),this.playing={node:r,volume:a},this.now=t}play(t,e=.5,i=1){var u;let s=this.ctx;if(!s||this.p.mute||!vd[t])return;let r=s.currentTime,a=t==="boom"?.043:t==="hover"?.065:t==="tick"?.047:.016;if(this.last[t]!=null&&r-this.last[t]<a)return;this.last[t]=r;let o=(u=this.samples)[t]??(u[t]=q1(s,vd[t])),l=s.createBufferSource(),c=s.createGain(),h=s.createStereoPanner();l.buffer=o,c.gain.value=i,h.pan.value=at((e-.5)*1.238,-.82,.82),(t==="boom"||t.startsWith("gun"))&&(l.playbackRate.value=.92+Math.random()*.136),l.connect(c),c.connect(h),h.connect(this.fx),l.start()}hide(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}};var ml=class{constructor(t,e){this.app=t,this.root=e,this.x=0,this.y=0,this.aim=null,this.pad=null,this.btns=[],this.time=0,this.touch=matchMedia("(pointer:coarse)").matches,this.reset();let i={passive:!1};window.addEventListener("keydown",s=>this.key(s,!0),i),window.addEventListener("keyup",s=>this.key(s,!1),i),e.addEventListener("pointerdown",s=>this.down(s),i),e.addEventListener("pointermove",s=>this.move(s),i);for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,r=>this.up(r),i);window.addEventListener("pointerup",s=>this.up(s),i),e.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("blur",()=>{this.reset(),this.app.suspend()}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.reset(),this.app.suspend(),this.app.sound.hide()):this.app.sound.ctx&&this.app.sound.unlock()})}reset(){this.buttons=new Set,this.shot=!1,this.oneShot=!1,this.taps={},this.aim=null,this.stick=null,this.padMode=!1,this.finger=null,this.drag=null,this.shortcut=!1,this.lockedKeys=!1}key(t,e){if(t.target.closest?.("dialog")||this.app.portrait||document.getElementById("boot"))return;let i=t.code;if(!e){this.buttons.delete(i);return}if(t.altKey||t.metaKey||t.ctrlKey||i==="F5"||i==="F11"||i==="F12")return;let s=this.app;if(!s.flying){if(t.target.tagName==="INPUT"&&i.startsWith("Arrow"))return;["Enter","Space","ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Escape","KeyP","Backspace","KeyR","KeyM","KeyQ","KeyE","Digit1","Digit2","Digit3","Digit4"].includes(i)&&(t.preventDefault(),t.repeat||(s.sound.unlock(),s.nav(i)));return}if(["KeyW","KeyS","KeyA","KeyD","KeyK","KeyJ","KeyF","KeyL","KeyE","KeyM","KeyP","Space","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Enter","KeyH"].includes(i)&&t.preventDefault(),!this.buttons.has(i)){if(t.repeat){["KeyW","KeyS","KeyA","KeyD","KeyJ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i)&&this.buttons.add(i);return}s.sound.unlock(),this.padMode=!1,this.touch=!1,this.buttons.add(i),["KeyP","Escape"].includes(i)&&s.pause(),i==="KeyM"&&s.act("mute"),i==="KeyF"&&s.act("toggle:auto"),i==="KeyJ"&&(this.aim=null,this.lockedKeys=!0,this.oneShot=!0),(i==="Space"||i==="ShiftLeft"||i==="ShiftRight")&&(this.taps.roll=!0),i==="KeyK"&&(this.taps.missile=!0),(i==="KeyE"||i==="KeyL")&&(this.taps.burst=!0),i==="Enter"&&(this.taps.skip=!0)}}pos(t){let e=at(t.clientX/innerWidth),i=at(t.clientY/innerHeight);return this.app.sideways?{x:i,y:1-e}:{x:e,y:i}}down(t){let e=this.app,i=this.pos(t);if(e.sound.unlock(),e.screen==="hangar"&&t.target.id==="inspect"){t.preventDefault(),this.drag={id:t.pointerId,x:i.x,y:i.y,yaw:e.orbit.yaw,pitch:e.orbit.pitch},t.target.setPointerCapture(t.pointerId);return}if(!e.flying||t.target.closest("button"))return;t.preventDefault(),this.touch=t.pointerType==="touch"||t.pointerType==="pen",this.padMode=!1,this.lockedKeys=!1;let s=e.fx.w;if(i.x*s>s-96&&i.y*900<103){e.pause();return}if(this.touch){let r=s<1280?103:121,a=s-(s<1280?68:88),o=Math.round((a-i.x*s)/r);if(o>=0&&o<=2&&i.y*900>721&&Math.abs(a-i.x*s-o*r)<r*.54){this.taps[["missile","roll","burst"][o]]=!0;return}i.x<.48&&!this.stick?this.stick={...i,dx:0,dy:0,id:t.pointerId}:(this.finger=t.pointerId,this.aim={x:i.x,y:Math.max(0,i.y-.062)},this.oneShot=!0)}else this.aim=i,t.button===0&&(this.shot=!0,this.oneShot=!0),t.button===2&&(this.taps.missile=!0),t.button===1&&(this.taps.roll=!0);try{this.root.setPointerCapture(t.pointerId)}catch{}}move(t){let e=this.pos(t),i=this.app;if(t.pointerType==="mouse"&&(this.x=e.x-.5,this.y=e.y-.5),this.drag?.id===t.pointerId){let s=this.drag;i.orbit.yaw=s.yaw+(e.x-s.x)*6.28,i.orbit.pitch=at(s.pitch-(e.y-s.y)*3.762,-1.07,1.22);return}if(i.flying)if(this.stick?.id===t.pointerId){let s=this.stick,r=(e.x-s.x)*i.fx.w,a=(e.y-s.y)*900,o=Math.max(65,Math.hypot(r,a));s.dx=r/o,s.dy=a/o}else this.finger===t.pointerId?this.aim={x:e.x,y:at(e.y-.062)}:t.pointerType==="mouse"&&Math.abs(t.movementX)+Math.abs(t.movementY)>0&&(this.padMode=!1,this.touch=!1,this.aim=e,this.lockedKeys=!1,(t.buttons&1)===0&&(this.shot=!1))}up(t){t.pointerType==="mouse"&&(t.buttons&1)===0&&(this.shot=!1),this.stick?.id===t.pointerId&&(this.stick=null),this.finger===t.pointerId&&(this.finger=null,this.aim=null),this.drag?.id===t.pointerId&&(this.drag=null)}poll(t){if(document.querySelector("dialog[open]"))return;let e;try{e=navigator.getGamepads?.().find(u=>u&&u.connected)}catch{}if(!e){this.pad=null,this.btns=[],this.padMode=!1;return}let i=e.buttons.map(u=>u.pressed||u.value>.45),s=u=>i[u]&&!this.btns[u],r=u=>Math.abs(e.axes[u]||0)>.196?e.axes[u]:0,a=r(0),o=r(1),l=r(2),c=r(3);(a||o||l||c||i.some(Boolean))&&(this.padMode=!0,this.touch=!1),this.pad={dx:a,dy:o,fire:i[7]||i[2]};let h=this.app;if(h.flying)this.padMode&&(l||c?(this.aim??(this.aim={x:.5,y:.36}),this.aim.x=at(this.aim.x+l*t*.802,.01,.99),this.aim.y=at(this.aim.y+c*t*1.175,.036,.959),this.time=.52):(this.time-=t)<=0&&(this.aim=null),(s(0)||s(4))&&(this.taps.roll=!0),s(3)&&(this.taps.burst=!0),s(5)&&(this.taps.missile=!0),s(9)&&h.pause());else if(this.padMode){h.screen==="hangar"&&(s(4)||s(5))&&h.act(s(4)?"prev":"next");for(let[u,d]of[[0,"Enter"],[1,"Escape"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"],[2,"KeyR"],[9,"KeyP"]])if(s(u)){h.sound.unlock(),h.nav(d);break}}this.btns=i}take(t){let e=(...a)=>a.some(o=>this.buttons.has(o))?1:0,i=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),s=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");this.stick&&(i=this.stick.dx,s=this.stick.dy),this.padMode&&this.pad&&(i=this.pad.dx,s=this.pad.dy),t.keysOnly=this.lockedKeys||!!e("KeyJ"),t.touch=this.touch,t.stick=this.stick,t.pad=this.padMode;let r={...this.taps,dx:i,dy:s,aim:t.keysOnly?null:this.aim,fire:this.oneShot||this.shot||this.touch||!!e("KeyJ")||!!(this.padMode&&this.pad?.fire)};return this.taps={},this.oneShot=!1,r}};var J1={contact:'<path d="M21 10c0 4.3-4 7.5-9.2 7.5-1.1 0-2.2-.14-3.16-.43L4 19l.87-3.67C3.1 14 2 12.1 2 10c0-4.21 4.2-7.5 9.7-7.5C17 2.5 21 5.8 21 10Z"/><path d="M7 10h.08M11.5 10h.08M16 10h.08" stroke-width="2.7"/>',pay:'<path d="M12 21C9.8 18.9 2 13.51 2 8.73A5.43 5.43 0 0 1 12 5.7a5.43 5.43 0 0 1 10 3.03C22 13.52 14.2 18.96 12 21Z" fill="currentColor" stroke-width=".6"/>',save:'<path d="M12 2v13m-5-5 5 5 5-5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'},gl=n=>'<svg class="wxicon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+J1[n]+"</svg>",Kc={contact:{label:"添加微信",title:"添加作者微信",code:"好友码",intro:"网页定制、小游戏开发，欢迎加微信聊聊。",note:"<strong>申请添加好友时，请注明来意</strong><span>例如「来自《逐日航线》，想咨询小游戏定制」</span>"},pay:{label:"支持作者",title:"支持作者",code:"收款码",intro:"喜欢《逐日航线》的话，欢迎请作者喝杯咖啡。",note:"<strong>自愿支持，付款前请核对收款人和金额。</strong>"}},xl=()=>'<div class="wxlinks">'+Object.entries(Kc).map(([n,t])=>'<button type="button" class="wx-'+n+'" data-author="'+n+'" title="'+t.title+" · 微信"+t.code+'" aria-haspopup="dialog">'+gl(n)+t.label+"</button>").join("")+"</div>";function yd(){document.addEventListener("click",n=>{let t=n.target.closest("button[data-author]")?.dataset.author;if(!Object.prototype.hasOwnProperty.call(Kc,t)||document.querySelector("dialog[open]"))return;let e=Kc[t],i="wechat-"+t,s=RAW[i],r=document.createElement("dialog");r.className="wxpanel wx-"+t,r.setAttribute("aria-labelledby","wxtitle"),r.innerHTML='<div class="wxinner"><header><h2 id="wxtitle">'+gl(t)+e.title+'</h2><button class="wxx" type="button" autofocus aria-label="关闭弹窗">'+gl("close")+'</button></header><p class="wxintro">'+e.intro+'</p><div class="wxscan"><button class="wxzoom" type="button" aria-label="放大二维码" aria-expanded="false"><img alt="微信'+e.code+'" draggable="false"></button><span>微信扫一扫 · 点图放大</span></div><div class="wxnote">'+e.note+'</div><p class="wxhelp">手机可长按保存，再用微信「扫一扫」从相册选取。</p><footer><a download="'+i+'.png">'+gl("save")+"保存"+e.code+'</a><button type="button">关闭</button></footer></div>';let a=r.querySelector(".wxzoom"),o=a.querySelector("img");o.src=s,r.querySelector("a").href=s,o.onerror=()=>{r.querySelector(".wxscan span").textContent="二维码加载失败，请关闭后重试。"},a.onclick=()=>{let l=r.classList.toggle("enlarged");a.setAttribute("aria-expanded",String(l)),a.setAttribute("aria-label",l?"缩小二维码":"放大二维码"),r.querySelector(".wxscan span").textContent=l?"点图缩小":"微信扫一扫 · 点图放大",r.scrollTop=0},r.onclick=l=>{(l.target===r||l.target.closest(".wxx, footer button"))&&r.close()},r.addEventListener("close",()=>r.remove(),{once:!0}),document.body.append(r),r.showModal()})}var _d={share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',play:'<path d="M12 2 22 21 12 16 2 21Z"/><path d="M12 16v-6"/>',hangar:'<path d="m2 8 10-5 10 5v12h-4V10H6v10H2ZM9 14h6m-6 3h6M8 20h8"/>',route:'<path d="M5.5 17.5a2.5 2.5 0 1 0 .01 0m13-15a2.5 2.5 0 1 0 .01 0M8 20h9.5a4 4 0 0 0 0-8H7a3.5 3.5 0 0 1 0-7h9"/>',chart:'<path d="M3 21V4M3 21h18M8 17V9m5 8V5m5 12v-5"/>',book:'<path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15M6 9l3 .7m-3 3 3 .7m6-3.7 3-.7m-3 4.4 3-.7"/>',archive:'<path d="M4 19V4h16v16H4Zm4-11h8m-8 4h8m-8 4h4"/>',audio:'<path d="M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3Zm13 1 5 5m-5 0 5-5"/>',full:'<path d="M8 4H3v5M16 4h5v5M3 15v5h5m8 0h5v-5"/>',exitfull:'<path d="M3 9h5V4m8 0v5h5M3 15h5v5m8 0v-5h5"/>',settings:'<path d="m10 2-.65 2.75-2.35 1.36L4.3 5.3 2.3 8.7l2 2v2.6l-2 2 2 3.4 2.7-.81 2.35 1.36L10 22h4l.65-2.75L17 17.89l2.7.81 2-3.4-2-2v-2.6l2-2-2-3.4-2.7.81-2.35-1.36L14 2Z"/><circle cx="12" cy="12" r="3.5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',next:'<path d="m5 5 7 7-7 7m8-14 7 7-7 7"/>',back:'<path d="M21 12H3m8 8-8-8 8-8"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',retry:'<path d="M4 6v6h6M4 12a8.5 8.5 0 1 1 2 6"/>',home:'<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-8h4v8"/>',trophy:'<path d="M6 4h12v5c0 5-3 7-6 7s-6-2-6-7ZM6 6H2q0 6 5.5 6M18 6h4q0 6-5.5 6M12 16v5m-5 0h10"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',tick:'<path d="m3 12 6 6L21 6"/>',aim:'<circle cx="12" cy="12" r="7.6"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1"/>',shield:'<path d="M12 2 3 6q0 12 9 16 9-4 9-16Zm0 5v9M8 11h8"/>',missile:'<path d="m8 10 1-4 3-4 3 4 1 4v7H8Zm0 2-4 4v4l4-2m8-6 4 4v4l-4-2M10 20v2m4-2v2m-6-12h8"/>',bolt:'<path d="M13 2 4 14h7l-1 8 10-13h-8Z"/>',laser:'<path d="M9 21V9l3-6 3 6v12Zm-5-5V9m16 7V9m-8 12v-7"/>',fan:'<path d="M12 21V3m-3 3 3-3 3 3M9 21 3 8l-1 4m1-4 4 2m8 11 6-13 1 4m-1-4-4 2"/>',wing:'<path d="m3 18 5-9 14-6-5 7-6 2-3 6Zm8-3 8-3-4 5-6 3"/>',burst:'<path d="m12 2 2 6 7-3-4 6 5 3-7 1-1 7-4-6-6 4 3-7-5-3 7-1Z"/>',time:'<circle cx="12" cy="13.5" r="8.5"/><path d="M12 9v5l3 2M9 2h6m4 5 2-2"/>',link:'<path d="m10 9 4-4a4 4 0 0 1 6 6l-4 4M14 15l-4 4a4 4 0 0 1-6-6l4-4m0 7 8-8"/>',roll:'<path d="M4 12a8 8 0 0 1 14-5l2 3m0-6v6h-6m6 2a8 8 0 0 1-14 5l-2-3m0 6v-6h6"/>',plus:'<path d="M3 9h6V3h6v6h6v6h-6v6H9v-6H3Z"/>',drone:'<path d="M8 6 2 3l3 12 5 5M16 6l6-3-3 12-5 5M12 5l4 7-4 5-4-5Z"/>',star:'<path d="M12 2 15 9l7 .5-5.5 4.7L19 22l-7-4-7 4 1.5-7.8L1 9.5 9 9Z"/>',medal:'<circle cx="12" cy="9" r="6.5"/><path d="m8 14-2 8 6-3 6 3-2-8M10 9l1.5 1.5 3-3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',keyboard:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.5m3 0H9m3 0h.5m3 0h.5m3 0h.4M5 12h.5m3 0H9m3 0h.5m3 0h.5m3 0h.4M7 15h10"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M5 10h14M12 2v8"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>'},Et=(n,t="")=>'<svg class="ico '+t+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(_d[n]||_d.star)+"</svg>",vl='<svg class="mark" aria-hidden="true" viewBox="0 0 64 42" fill="currentColor"><path d="M0 22 63 1 41 18 24 21 45 12zM7 26l29-4-14 7H10zm7 8 17-7-11 12z"/><path fill="var(--hot)" d="m36 32 19-16-6 17-8-3z"/></svg>',lr='<i class="slashes"><i></i><i></i><i></i></i>';var ta=()=>/^https?:$/.test(location.protocol);function bd(n){let t=/^#vs=(\d{1,10})\.([0-5])\.([0-3])\.([0-3])\.([1-9]\d{0,11})(?:\.([0-5])\.([0-2]))?$/.exec(n);if(!t||Number(t[1])>2147483647)return null;let[e,i,s,r,a,o,l]=t.slice(1).map(Number),c={seed:e,craft:i,mode:s,difficulty:r,score:a};if(s===3){let h=Rn(e);if(e<1||e>1e5||h.craft!==i||h.gun!==o||h.payload!==l||r!==1)return null}return t[6]===void 0?c:{...c,gun:o,payload:l}}function K1(n){if(!ta())return"";let t=new URL(location.href);if(t.search="",t.hash="",n&&n.score>0){let{gun:e,payload:i}=Me(n);t.hash="vs="+[n.seed,n.craft,n.mode,n.difficulty,n.score,e,i].join(".")}return t.toString()}async function $c(n,t){let e=K1(t);if(!e)return;let i="逐日航线 · SUNTRACE",s=t?"来挑战我的 "+t.score.toLocaleString("en-US")+" 分！":"起飞，穿越云海。";if(n.controls.touch&&navigator.share)try{await navigator.share({url:e,title:i,text:s});return}catch(r){if(r.name==="AbortError")return}try{await navigator.clipboard.writeText(e),n.tip(t?"挑战链接已复制，发给好友即可比拼得分。":"游戏链接已复制。")}catch{let r=document.createElement("dialog");r.className="urlbox",r.innerHTML="<b>复制"+(t?"挑战":"游戏")+'链接</b><input readonly aria-label="分享链接"><p>长按链接或按 Ctrl + C 复制</p><button class="action primary">完成</button>',document.body.append(r);let a=r.querySelector("input");a.value=e,r.querySelector("button").onclick=()=>r.close(),r.addEventListener("close",()=>r.remove(),{once:!0}),r.showModal(),a.focus(),a.select(),a.addEventListener("click",()=>a.select())}}var $1=[["launch","play","开始行动"],["hangar","hangar","机库整备"],["routes","route","航线选择"],["records","medal","成就档案"]],jc=(n,t=!1)=>'<div class="tools">'+(t?xl():"")+[...t&&ta()?[["share","share","分享游戏"]]:[],["mute",n.options.mute?"mute":"audio",n.options.mute?"开启声音":"关闭声音"],["settings","settings","系统设置"],["fullscreen",document.fullscreenElement?"exitfull":"full","切换全屏"]].map(([e,i,s])=>'<button class="tool" data-act="'+e+'" aria-label="'+s+'" title="'+s+'">'+Et(i)+"</button>").join("")+"</div>",yl=n=>"<kbd>"+n+"</kbd>";function Md(n){let t=Jt[n.craft],e=cl(n),i=$1.map(([s,r,a],o)=>'<button class="navbtn '+(o===0?"primary":"")+'" data-act="'+s+'">'+Et(r)+"<b>"+(e&&o===0?"继续行动":a)+"</b>"+(o===0?Et("next","go"):Et("right","go"))+"</button>").join("");return'<div class="home enter"><div class="menuShading"></div><div class="topline"><div class="squad">'+vl+'<b>曙光联队</b><span class="barline"></span><span class="mono">SQUADRON &nbsp;07</span></div>'+jc(n,!0)+'</div><div class="titleblock"><div class="wordmark" aria-label="逐日航线"><h1>逐日航线</h1><i class="sunCut"></i></div><div class="submark">'+lr+'<span>SUNTRACE</span><i class="taper"></i></div></div><nav>'+i+'</nav><div class="footnote"><button class="footbtn" data-act="help">'+Et("book")+'操作指南</button><span class="barline"></span><button class="modebtn" data-act="routes"><i class="pip"></i>'+Cn[n.mode]+"  &nbsp;/&nbsp;  "+ci[n.difficulty].name+Et("right")+'</button></div><div class="craftpick"><button class="step" aria-label="上一架" data-act="prev">'+Et("left")+'</button><button class="airname" data-act="hangar"><span class="nameTop"><i class="orangeTag"></i>'+t.id+' &nbsp; <span class="enjet">'+t.en+"</span></span><b>"+t.name+"</b><i>"+t.type+'</i></button><button class="step" aria-label="下一架" data-act="next">'+Et("right")+'</button><div class="modelticks">'+Jt.map((s,r)=>'<i class="'+(r===n.craft?"on":"")+'"></i>').join("")+"</div></div></div>"}var Qc=new Map;function j1(n){let t=document.createElement("canvas"),e=n>=Jt.length,i=n-Jt.length,s=e?512:220;t.width=t.height=s;let r=t.getContext("2d"),a=e?ol("boss",i):sl(n,Jt[n].skin);e&&(a.rotateY(-.206),a.rotateX(-Math.PI*.5+[.415,.137,.271][i]),a.rotateY(-.131),a.computeBoundingBox());let o=a.attributes,l=o.position.array,c=o.normal.array,h=o.paint.array,u=[];for(let m=0;m<l.length;m+=9)u.push([l[m+1]+l[m+4]+l[m+7],m]);u.sort((m,x)=>m[0]-x[0]),r.translate(s/2,s/2);let d=e?a.boundingBox.max.x-a.boundingBox.min.x:an[n].w,p=s*.891/Math.max(d,a.boundingBox.max.z-a.boundingBox.min.z);if(r.scale(p,p),r.translate(0,-(a.boundingBox.min.z+a.boundingBox.max.z)*.5),r.lineWidth=e?.026:.043,r.lineJoin="round",e&&i){for(let m of[0,1,2]){let x=d*(.363+m*.044);r.strokeStyle=m===1?i===1?"#eaacff":"#ffa674":"#2e264b",r.lineWidth=m===1?.103:.208,r.beginPath(),r.arc(0,0,x,0,Math.PI*2),r.stroke()}r.lineWidth=.03}for(let[,m]of u){let x=m/3*4,g=h[x+3],f=c[m+1]>0?1:-1,w=g>2?1.5:.62+.45*Math.max(0,f*(.76*c[m+1]-.32*c[m]-.42*c[m+2])),_=[0,1,2].map(b=>Math.min(255,Math.round(255*h[x+b]*w+3*b)));r.fillStyle=r.strokeStyle=g===2?"#437697":"rgb("+_.join(",")+")",r.beginPath(),r.moveTo(l[m],l[m+2]),r.lineTo(l[m+3],l[m+5]),r.lineTo(l[m+6],l[m+8]),r.closePath(),r.fill(),r.stroke()}return a.dispose(),t}var th=n=>'<canvas width="220" height="220" class="mini" data-mini="'+n+'" aria-hidden="true"></canvas>',Sd=n=>'<canvas width="512" height="512" class="bossMini" data-mini="'+(n+Jt.length)+'" aria-hidden="true"></canvas>';function wd(n){for(let t of n.querySelectorAll("canvas[data-mini]")){let e=Number(t.dataset.mini);Qc.has(e)||Qc.set(e,j1(e)),t.getContext("2d").drawImage(Qc.get(e),0,0)}}var Qe=(n,t,e="next",i=!1)=>'<button class="action '+(i?"primary":"")+'" data-act="'+n+'">'+t+Et(e)+"</button>",hr=(n,t,e="back")=>'<button class="quiet" data-act="'+n+'">'+Et(e)+t+"</button>",Q1='<button class="tool" data-act="back" aria-label="返回">'+Et("close")+"</button>",Ad=(n,t)=>'<div class="tag">'+lr+"<h2>"+n+'</h2><span class="mono">'+t+"</span></div>",eh=(n,t,e)=>"<header><div>"+hr("back","返回")+'<i class="barline"></i>'+Ad(n,t)+"</div>"+jc(e)+"</header>",cr=(n,t,e,i="")=>'<div class="modal enter '+i+'"><div class="dialog"><div class="dialoghead">'+Ad(n,t)+Q1+"</div>"+e+"</div></div>",_l=(n,t,e)=>'<button class="linkbtn" data-act="'+n+'">'+Et(e)+t+"</button>",Td=(n,t)=>'<button class="step" data-act="'+n+'" aria-label="'+t+'">'+Et(n==="prev"?"left":"right")+"</button>",ys=(n,t)=>"<h3>"+n+'</h3><span class="mono">'+t+"</span>",ea=n=>"#"+n.toString(16).padStart(6,"0"),tx=n=>Object.keys(n.s.modules).filter(t=>Le[t]).map(t=>'<span class="mtag" title="'+Le[t].desc+'" style="--tint:'+Vc[Le[t].cat].color+'">'+Et(Le[t].icon)+Le[t].name+(n.mod(t)>1?" ×"+n.mod(t):"")+"</span>").join(""),ex=["机体","主炮","副武器","涂装"],ih=(n,t,e,i=[])=>'<div class="tabs">'+n.map((s,r)=>'<button class="tab '+(r===e?"on":"")+'" aria-pressed="'+(r===e)+'" data-act="'+t+":"+r+'">'+(i[r]?Et(i[r]):"")+s+"</button>").join("")+"</div>",ix=(n,t)=>'<div class="airid"><i class="orangeTag"></i>'+n.id+" &nbsp; "+n.en+'<span class="serial">'+Ce(t+1)+" <small>/ "+Ce(Jt.length)+"</small></span></div>",Ed=n=>Gi.find(t=>t[0]===je[n]);function Cd(n){let[,t,,e]=Gi.find(s=>s[0]===n),i=Li[je.indexOf(n)];return'<div class="prize">'+Et(e)+"<div><i>成就达成</i><b>"+t+"</b>"+(i?"<span>获得涂装 · "+i+"</span>":"")+"</div></div>"}function nx(n,t,e){let i=e===1,s=i?si:Mi,r=i?t.guns[t.craft]:t.payloads[t.craft],a=s[r],o=s.map((l,c)=>'<button class="pod '+(r===c?"on":"")+'" data-act="'+(i?"gun":"payload")+":"+c+'" style="--pod:'+l.color+'" aria-pressed="'+(r===c)+'">'+Et(l.icon)+"<div><b>"+l.name+"</b><small>"+l.role+(i?"":" &nbsp; · &nbsp; "+(n.reload*l.mult).toFixed(1)+" 秒冷却")+"</small></div>"+(r===c?Et("tick","pcheck"):"")+"</button>").join("");return'<div class="gearRack '+(i?"gunRack":"podRack")+'">'+o+'</div><div class="specDetail"><div class="unit">'+Et(a.icon)+a.name+"<small>"+(i?a.rate+" 次 / 秒":n.rack+" 格弹舱")+"</small></div><p>"+a.desc+"</p></div>"}function sx(n,t){let e=n.paints[n.craft],i=je[t]&&!n.badges.includes(je[t]),s=Ed(t),r=ni.map(([o,l,c,h,u],d)=>{let p=je[d]&&!n.badges.includes(je[d]),m=Li[d]+(p?" · "+Ed(d)[2]:"");return'<button data-act="skin:'+d+'" aria-label="'+m+'" title="'+m+'" class="paint '+(t===d?"on":"")+(p?" locked":"")+'" aria-pressed="'+(e===d)+'"><i style="--a:'+ea(o)+";--b:"+ea(c)+";--c:"+ea(u)+'"></i>'+(p?Et("lock"):d===e?Et("tick"):"")+"<b>"+Li[d]+"</b></button>"}).join(""),a=i?s[2]+" &nbsp; "+(n.progress[s[0]]||0)+" / "+s[4]:e===t?"已装备 · 仅改变外观与尾焰，性能保持不变。":"已解锁，点击色卡即可装备。";return'<div class="swatches">'+r+'</div><div class="specDetail"><div class="unit">'+Et(i?"lock":"wing")+Li[t]+"<small>"+(i?"预览 · 完成成就解锁":e===t?"已装备":"可装备")+"</small></div><p>"+a+"</p></div>"}function Rd(n,t=0,e=null){let i=n.craft,s=Jt[i],r=n.paints[i],a=Jt.map((h,u)=>'<button class="fleetJet '+(u===i?"on":"")+'" data-act="jet:'+u+'" aria-label="'+h.name+" "+h.type+'" aria-pressed="'+(u===i)+'">'+th(u)+"<span>"+h.name+"</span></button>").join(""),o=["火力","机动","防护"].map((h,u)=>'<div class="prow"><span>'+h+'</span><i class="meter"><i style="width:'+s.bars[u]+'%"></i></i><em>'+s.bars[u]+"</em></div>").join(""),l=t===0?'<div class="specDetail trait"><div class="unit">'+Et(s.icon)+s.skill+"<small>机体特性</small></div><p>"+s.desc+'</p></div><div class="meters">'+o+'</div><div class="flightStats"><span>装甲 <b>'+s.hp+"</b></span><span>护盾 <b>"+s.shield+"</b></span><span>翻滚 <b>"+s.roll.toFixed(2)+"s</b></span><span>弹舱 <b>"+s.rack+"</b></span></div>":t===3?sx(n,e??r):nx(s,n,t),c=[si[n.guns[i]],Mi[n.payloads[i]],{name:Li[r],icon:"wing"}].map((h,u)=>'<button data-act="pane:'+(u+1)+'" class="'+(u+1===t?"on":"")+'">'+Et(h.icon)+h.name+"</button>").join("");return'<div class="screen hangar enter"><div class="menuShading"></div>'+eh("机库整备","HANGAR",n)+'<div class="airinfo">'+ix(s,i)+'<div class="jetname"><h2>'+s.name+"</h2><b>"+s.type+"</b></div>"+ih(ex,"pane",t)+l+'</div><div id="inspect" aria-label="拖动旋转战机"></div><div class="inspectHint">'+Et("mouse")+'拖动旋转 · 双击复位<span> &nbsp; / &nbsp; Q E 换机 · 1–4 换页</span></div><div class="fleetRail">'+Td("prev","上一架")+a+Td("next","下一架")+'</div><div class="lower"><div class="quickKit">'+c+'</div><div class="row">'+hr("kitDefault","恢复原装","retry")+Qe("trial","靶场试飞","aim")+Qe("back","完成整备","tick",!0)+"</div></div></div>"}var rx=["依次挑战三片空域，击破首领，点亮归途。","每轮增强敌人，保留所有改装，挑战更高得分。","跳过编队战，连续迎战三名首领。速破有额外奖励。","每天同一配装与规则。北京时间零点更新。"],ax=["预判扇形弹幕，从两侧瓦解防线。","避开旋转的护盾，穿过扫射缺口。","当交叉警戒线亮起，斜向翻滚突围。"];function ox(n,t){let e=Jt[t.craft],i=Si[t.sector],s=gs[t.rule],r=new Date(t.seed*864e5),a=n.dailyBest.seed===t.seed?n.dailyBest.score:0;return'<div class="dailyPanel"><div class="zone"><div class="zoneArt" data-img="sky'+t.sector+'"></div><div class="zNum">'+Ce(r.getUTCMonth()+1)+" / "+Ce(r.getUTCDate())+'</div><div class="zoneInfo"><div class="mono">DAILY &nbsp; / &nbsp; '+i.en+"</div><h3>"+i.name+'</h3><div class="bossTag">'+Et("aim")+"两波编队 &nbsp; / &nbsp; 首领 · "+i.boss+'</div></div></div><div class="dailyRight"><div class="dailyRule"><div class="label">'+Et(s.icon)+ys(s.name,"FLIGHT RULE")+"</div><p>"+s.desc+'</p></div><div class="dailyGear">'+th(t.craft)+"<div><h3>"+e.name+'<span class="mono">'+e.id+"</span></h3><p>"+si[t.gun].name+" &nbsp; / &nbsp; "+Mi[t.payload].name+'</p></div><span>标准难度</span></div></div></div><div class="dailyScore"><div>'+Et("trophy")+"今日最佳 <b>"+$e(a)+"</b></div><div>"+Et("tick")+"累计完成 <b>"+n.dates.length+"</b> 天</div><span>"+(n.dates.includes(t.seed)?"今日已通关 · 可重复挑战":n.badges.includes("daily")?"今日航线已开放 · 冲击新纪录":"通关解锁「绯霞」涂装")+"</span></div>"}function Id(n,t=n.mode){let e=n.save,i=t===2,s=t===3,r=s?"":Si.map((l,c)=>'<div class="zone '+(i?"bossZone":"")+'"><div class="zoneArt" data-img="sky'+c+'"></div><div class="zNum">0'+(c+1)+"</div>"+(i?Sd(c):"")+'<div class="zoneInfo"><div class="mono">'+(i?l.bossEN:l.en)+"</div><h3>"+(i?l.boss:l.name)+"</h3><p>"+(i?ax[c]:l.objective)+"</p>"+(i?"":'<div class="bossTag">'+Et("aim")+"首领 &nbsp; / &nbsp; "+l.boss+"</div>")+"</div></div>").join(""),a=ci.map((l,c)=>'<button class="diff '+(c===n.difficulty?"on":"")+'" data-act="diff:'+c+'" aria-pressed="'+(c===n.difficulty)+'">'+l.name+"<em>×"+l.mult.toFixed(2)+"</em></button>").join(""),o=t>=2?"<b>独立挑战</b><span>保留战役和无尽存档</span>":e?"<b>自动存档</b><span>"+Jt[e.craft].name+" · "+si[Me(e).gun].name+" · "+(e.mode?"无尽":"战役")+" · "+ci[e.difficulty].name+" · "+Si[e.stage%3].name+" / "+(e.wave===3?"首领":"第 "+(e.wave+1)+" 波")+"</span>":"<span>每波开始时自动保存进度</span>";return'<div class="screen opaque enter">'+eh("航线选择","FLIGHT PLAN",n)+'<div class="routesWrap"><div class="config modeConfig">'+ih(Cn,"mode",t,kc)+"<p>"+rx[t]+"</p></div>"+(s?ox(n,Rn()):'<div class="zones">'+r+'</div><div class="config diffs"><b>战斗难度</b><div class="tabs">'+a+"</div><p>"+ci[n.difficulty].tip+"</p></div>")+'</div><div class="lower"><div class="saveInfo">'+o+'</div><div class="row">'+(e?Qe("resumeSave","载入存档","retry"):"")+Qe(s?"daily":"new",s?"开始特训":i?"挑战首领":"全新行动","next",!0)+"</div></div></div>"}function lx(n){let e=[["行动次数",n.runCount],["累计击破",n.totals.kill],["完美闪避",n.totals.dodge],["最高连击",n.totals.combo]].map(([s,r])=>"<div><strong>"+$e(r)+"</strong><span>"+s+"</span></div>").join(""),i=n.recent.map(s=>'<div class="historyline"><span>'+s.date+"</span><b>"+Jt[s.craft].name+"</b><span>"+si[Me(s).gun].name+"</span><span>"+ci[s.difficulty].name+"</span><span>"+Cn[s.mode]+'</span><b class="mono">'+$e(s.score)+"</b></div>").join("");return'<div class="logGrid"><section><div class="label">'+ys("个人最佳","PERSONAL BEST")+'</div><div class="bests">'+n.best.map((s,r)=>"<div><span>"+Et(kc[r])+Cn[r]+"</span><b>"+$e(s)+"</b></div>").join("")+'</div><div class="blocks">'+e+'</div></section><section><div class="label">'+ys("近期行动","SORTIES")+'</div><div class="hist">'+(i||'<div class="empty">'+Et("route")+"完成一次行动后，将在这里留下记录。</div>")+"</div></section></div>"}function cx(n,t){return'<div class="badges">'+Gi.slice(t*8,t*8+8).map(([e,i,s,r,a],o)=>{let l=n.badges.includes(e),c=je.indexOf(e),h=c>=0?"button":"div",u=l?a:n.progress[e]||0,d=c>=0?'<span class="rewardPaint" style="--a:'+ea(ni[c][0])+";--b:"+ea(ni[c][2])+'"><i></i>'+Li[c]+Et("right")+"</span>":'<span class="mono">'+Ce(t*8+o+1)+"</span>";return"<"+h+' class="badge '+(l?"won":"")+'" '+(c>=0?'data-act="reward:'+c+'" title="查看'+Li[c]+'涂装"':"")+'><div class="seal"><div class="seam">'+Et(r)+"</div><div><b>"+i+"</b>"+(l?"<small>"+Et("tick")+"已达成</small>":"<small>未达成</small>")+"</div>"+d+"</div><p>"+s+'</p><div class="measure"><i><i style="width:'+100*u/a+'%"></i></i><em>'+$e(u)+" / "+$e(a)+"</em></div></"+h+">"}).join("")+"</div>"}function Pd(n,t=0){let e=n.badges.length,i=je.filter(s=>!s||n.badges.includes(s)).length;return'<div class="screen opaque enter">'+eh("成就档案","FLIGHT LOG",n)+'<div class="records"><div class="logTabs">'+ih([...od,"飞行履历"],"logpage",t,["roll","route","hangar","trophy","chart"])+'<div class="badgeTotal">'+Et("medal")+"已获勋章 <b>"+Ce(e)+"</b> / "+Gi.length+"</div></div>"+(t===4?lx(n):cx(n,t))+'</div><div class="lower"><span class="faint">'+(t===4?"成绩和存档保存在当前浏览器中":"已解锁 "+i+" / "+Li.length+" 款涂装 &nbsp; · &nbsp; 点击带色卡的成就可预览奖励")+"</span>"+Qe("back","返回主界面","back",!0)+"</div></div>"}function Ld(n){let t=n.options,e=(r,a)=>'<label class="setting"><b>'+a+'</b><input type="range" data-key="'+r+'" aria-label="'+a+'" min="0" max="100" value="'+Math.round(t[r]*100)+'" style="--val:'+Math.round(t[r]*100)+'%"><output>'+Math.round(t[r]*100)+"</output></label>",i=(r,a)=>'<button class="setting" data-act="toggle:'+r+'" aria-pressed="'+t[r]+'"><b>'+a+'</b><i class="switch '+(t[r]?"active":"")+'"><i></i></i></button>',s='<div class="setting"><b>渲染精度</b><div class="tabs">'+["流畅","均衡","高清"].map((r,a)=>'<button data-act="quality:'+a+'" class="seg '+(t.quality===a?"on":"")+'">'+r+"</button>").join("")+"</div></div>";return cr("系统设置","SETTINGS",'<div class="setgrid"><div><div class="label">'+ys("声音","AUDIO")+"</div>"+e("volume","总音量")+e("music","背景音乐")+e("fx","游戏音效")+i("mute","全部静音")+'</div><div><div class="label">'+ys("画面","VIDEO")+"</div>"+s+e("shake","镜头震动")+i("reduce","减弱动态效果")+'<button class="setting" data-act="fullscreen"><b>全屏显示</b>'+Et(document.fullscreenElement?"exitfull":"full")+'</button></div></div><div class="label">'+ys("辅助功能","ASSISTS")+'</div><div class="assistRow">'+i("assist","辅助瞄准")+i("auto","自动开火")+i("guide","飞行提示")+'</div><div class="actions">'+hr("resetOptions","恢复默认","retry")+Qe("back","完成","tick",!0)+"</div>","settings")}function Dd(n=0){let e=[[["战机移动","WASD","方向键"],["瞄准射击","鼠标移动","按住左键"],["副武器","右键","K"],["无敌翻滚","空格"],["日冕超载","E"],["自动开火","F"],["智能锁定并射击","按住 J"],["暂停 / 继续","Esc","P"]],[["战机移动","左摇杆"],["瞄准","右摇杆"],["射击","RT"],["副武器","RB"],["无敌翻滚","A"],["日冕超载","Y"],["暂停 / 继续","菜单"],["菜单选择","方向键","A"]],[["战机移动","左半屏滑动"],["瞄准射击","右半屏滑动"],["副武器","点击右下图标"],["无敌翻滚","点击翻滚图标"],["日冕超载","点击超载图标"],["暂停 / 继续","右上角按钮"]]][n].map(([a,...o])=>'<div class="keyline"><span>'+a+"</span><span>"+o.map(yl).join("")+"</span></div>").join(""),i=["键鼠","手柄","触屏"].map((a,o)=>'<button class="seg '+(o===n?"on":"")+'" data-act="help:'+o+'">'+a+"</button>").join(""),r=[["aim","找准目标","准星靠近敌机时会出现锁定框。先拆首领两侧的金色核心，或用破城鱼雷直接穿盾。"],["roll","擦弹与翻滚","机身中心的白点是受击判定。贴近亮起的敌弹能蓄能，临近命中时翻滚可触发完美闪避。"],["bolt","日冕超载","能量达到 100% 后释放光束，清除弹幕、减慢敌人并免疫伤害。穿过金色光环能修复装甲并蓄能。"],["shield","存活与成长","避开攻击能恢复护盾。拾取补给可修复、装填或强化火力。战后选取成对模块可激活联动。"]].map(([a,o,l])=>'<div class="tip">'+Et(a)+"<div><b>"+o+"</b><p>"+l+"</p></div></div>").join("");return cr("操作指南","FIELD MANUAL",'<div class="manual"><div><div class="tabs">'+i+"</div>"+e+'<p class="hint">'+["按住 J 自动锁定。进入机库后，用 Q / E 换机，按 1 至 4 切换整备页。","松开右摇杆自动选取目标。机库中按 LB / RB 换机。","横屏游玩，松开右手即可自动锁定射击。"][n]+"</p></div><div>"+r+'</div></div><div class="actions"><p class="faint">红色预警区即将遭到攻击，青色通道可安全通过。</p>'+Qe("back","明白","tick",!0)+"</div>","help")}function Ud(n){let t=n.s,e=Si[n.level];return n.trial?cr("试飞暂停","TEST FLIGHT",'<p class="askbody">先用 18 秒迎击编队，再用 12 秒攻击重装靶机。试飞开启自动射击，可以用副武器和超载。试飞成绩独立计算。</p><div class="actions">'+hr("toHangar","返回机库")+Qe("unpause","继续试飞","play",!0)+"</div>","confirm"):cr("行动暂停","PAUSED",'<div class="pauseGrid"><div class="pauseMenu">'+Qe("unpause","继续飞行","next",!0)+_l("help","操作指南","book")+_l("settings","系统设置","settings")+_l("retryAsk",n.drill?"重开本次特训":"重新挑战本波","retry")+_l("home",n.temporary?"退出挑战":"保存并返回主界面","home")+'</div><div class="build"><div class="airid"><i class="orangeTag"></i>'+Cn[t.mode]+(n.drill?" · "+gs[n.rule].name:"")+"</div><h3>"+e.name+"<span>"+(t.wave===3?"首领战":"第 "+(t.wave+(n.drill?0:1))+" 波")+"</span></h3><p>"+Jt[t.craft].name+" &nbsp; / &nbsp; "+ci[t.difficulty].name+" &nbsp; / &nbsp; "+$e(t.score)+' 分</p><p class="flightKit">'+n.gun.name+" &nbsp; + &nbsp; "+n.payload.name+'</p><div class="label">'+ys("已装配模块","LOADOUT")+'</div><div class="equipped">'+(tx(n)||"<p>突破第一波后可获得改装模块。</p>")+'</div><div class="linkset">'+n.links.map(i=>'<span title="'+i.desc+'">'+Et("link")+i.name+"</span>").join("")+'</div></div></div><div class="saveHint">'+Et("info")+(n.temporary?"本次挑战独立进行，退出后将保留原有的航线存档。":"返回主界面后，可从本波开始时的存档继续。")+"</div>","pause")}function Nd(n){let t=Cn[n.mode],e=Me(n);return cr("好友挑战","RIVAL FLIGHT",'<div class="duelScore"><div>'+Et("trophy")+"目标分数</div><b>"+$e(n.score)+'</b></div><div class="matchRules"><b>'+Jt[n.craft].name+"</b><span>"+t+"</span><span>"+ci[n.difficulty].name+'难度</span></div><p class="askbody">装备'+si[e.gun].name+"和"+Mi[e.payload].name+'，试试能否超越好友。挑战独立进行，保留你的航线存档。</p><div class="actions">'+hr("back","返回主界面","back")+Qe("accept","接受挑战","play",!0)+"</div>","duel")}function Fd(n){let t=n==="retry"||n==="drill",e=n==="drill";return cr(e?"重新开始特训":t?"重新挑战本波":"开始全新行动","CONFIRM",'<p class="askbody">'+(e?"本次得分将重置，使用相同配装从头开始特训。":t?"本波击破和得分将重置，已装配的模块保留。":"将用新的出击进度替换当前自动存档。飞行档案、勋章和涂装都会保留。")+'</p><div class="actions">'+hr("back","取消")+Qe(t?"retry":"fresh",t?"确认重试":"确认出击","next",!0)+"</div>","confirm")}function Od(n){let t=n.choices,e=n.s,i=Si[n.level],s=e.wave===3,r=t.map((a,o)=>{let l=Le[a],c=Vc[l.cat],h=hl.find(g=>g.a===a||g.b===a),u=h&&(h.a===a?h.b:h.a),d=h&&n.mod(u)>0,p=h?'<div class="synergy '+(d?"joined":"")+'">'+Et("link")+(d?(n.mod(a)?"联动中":"激活")+" · "+h.name:"搭配"+Le[u].name+" · "+h.name)+"<small>"+h.desc+"</small></div>":"",m=Object.keys(Le).indexOf(a)%4,x='<div class="gear" data-img="gear'+l.cat+'" style="background-position:'+m%2*100+"% "+(m>>1)*100+'%"></div>';return'<button class="chip" data-act="choose:'+o+'" style="--tint:'+c.color+";--delay:"+o*.065+'s"><div class="chipTop">'+Et(l.icon)+"<span>"+c.name+(l.rare?" · 稀有":"")+"</span>"+yl(o+1)+"</div>"+x+'<div class="chipBody"><div class="chipName"><h3>'+l.name+'</h3><span class="mono">LV. '+(n.mod(a)+1)+"</span></div><p>"+l.desc+"</p></div>"+p+'<div class="install">装配模块'+Et("right")+"</div></button>"}).join("");return'<div class="modal choice enter"><div class="chooseHead"><span class="mono">'+(s?"S E C T O R &nbsp; "+Ce(e.stage+1):"W A V E &nbsp; "+Ce(e.wave+(n.drill?0:1)))+" &nbsp; / &nbsp; C L E A R</span><h2>战机改装</h2><p>"+(s?n.rush?"整备后直接迎战下一名首领，主炮与支援火力同步增强。":i.outro:"选择一项改装，本次行动持续生效。凑齐一对可激活联动。")+'</p></div><div class="chips">'+r+'</div><div class="chooseBottom"><span>'+Et("shield")+"装甲 &nbsp; "+Math.ceil(e.armor)+" / "+n.hpMax+'</span><button class="reroll" data-act="reroll" '+(e.rerolls?"":"disabled")+">"+Et("retry")+"重新抽取 &nbsp; × "+e.rerolls+yl("R")+"</button><span>"+Et("bolt")+"超载 &nbsp; "+Math.floor(e.energy)+'%</span></div><button class="choicePause tool" data-act="pause" title="暂停" aria-label="暂停">'+Et("pause")+"</button></div>"}function kd(n,t,e){let i=n.s,s=n.state==="victory",r=i.stats;if(n.trial)return hx(n);let a=i.score*(n.rush?3.56:n.drill?3.2:1),o=s?a>=89e3?"S+":a>=70500?"S":a>=52e3?"A":"B":i.stage>=3?"S":i.stage===2?"A":i.stage===1?"B":"C",l=[["击破目标",r.kill],["最高连击",r.combo],["完美闪避",r.dodge],["行动用时",tl(r.time)]],c=n.challenge?i.score-n.challenge.score:0,h=n.rush?"连战告捷":n.drill?"特训完成":"归途已亮",u=n.rush?"三名守卫全部击破 · "+ci[i.difficulty].name+"难度":n.drill?gs[n.rule].name+" · "+Si[n.level].boss+"已被击破":Si[2].outro,d=t.slice(-5).map(m=>"<span>"+Et("medal")+Gi.find(x=>x[0]===m)?.[1]+"</span>").join("")+(t.length>5?"<span>另有 "+(t.length-5)+" 枚勋章</span>":""),p=n.challenge?'<div class="delta">'+(c>0?"已超越好友 "+$e(c)+" 分":c?"距好友还差 "+$e(-c)+" 分":"与好友平分")+"</div>":"";return'<div class="modal summary enter '+(s?"wonFlight":"")+'"><div class="result"><span class="mono">'+(s?"M I S S I O N &nbsp; C O M P L E T E":i.mode?"F L I G H T &nbsp; R E P O R T":"S I G N A L &nbsp; L O S T")+"</span><h2>"+(s?h:i.mode===1?"巡猎结束":n.drill?"特训中断":n.rush?"连战中断":"战机失联")+'</h2><div class="story">'+(s?u:Cn[i.mode]+" &nbsp; · &nbsp; "+Si[n.level].name+" &nbsp; / &nbsp; "+(i.wave===3?"首领拦截":"第 "+(i.wave+(n.drill?0:1))+" 波"))+'</div><div class="scorebox"><div class="rank">'+o+'</div><div><div class="mono">SCORE &nbsp; '+(e?n.drill?" · &nbsp; 当日新纪录":" · &nbsp; 个人新纪录":"")+'</div><div class="total">'+$e(i.score)+"</div></div></div>"+p+'<div class="blocks">'+l.map(([m,x])=>"<div><strong>"+x+"</strong><span>"+m+"</span></div>").join("")+'</div><div class="honors">'+d+'</div><div class="row">'+Qe("home","主界面","home")+(ta()&&i.score>0?Qe("challenge","挑战好友","share"):"")+Qe(s?"fresh":"retry",s?"再次出击":n.drill?"再战特训":"重试本波","retry",!0)+"</div></div></div>"}function Bd(n){return'<div class="toast">'+Et("info")+n+"</div>"}function hx(n){let t=n.s,e=n.stats,i=n.comparison,s=i?t.score-i.score:0,r=i?"上次 · "+Jt[i.craft].name+" / "+si[i.gun].name+" / "+Mi[i.payload].name+" &nbsp; "+$e(i.score)+" &nbsp; "+(s===0?"持平":s>0?"本次 +"+$e(s):"本次 −"+$e(-s)):"换一套配装再试飞，可与本次伤害比较。",a=[["每秒伤害",Math.round(t.score/30)],["击破靶机",e.kill],["主炮命中率",(e.shots?Math.round(e.hits/e.shots*100):0)+"%"],["试飞秒数",30]];return'<div class="modal summary wonFlight enter"><div class="result trialResult"><span class="mono">F L I G H T &nbsp; T E S T</span><h2>试飞完成</h2><div class="story">'+Jt[t.craft].name+" &nbsp; / &nbsp; "+n.gun.name+" &nbsp; / &nbsp; "+n.payload.name+'</div><div class="scorebox"><div><div class="mono">靶场总伤害 &nbsp; / &nbsp; DAMAGE</div><div class="total">'+$e(t.score)+'</div></div></div><div class="delta">'+r+'</div><div class="blocks">'+a.map(([o,l])=>"<div><strong>"+l+"</strong><span>"+o+"</span></div>").join("")+'</div><div class="row">'+Qe("trial","再飞一次","retry")+Qe("toHangar","返回机库","hangar",!0)+"</div></div></div>"}var dx=[[[[.2,"vee","scout",3,.5,.33],[4.9,"line","scout",4,.46,.31],[10.7,"swoop","scout",3,.31,.38],[12.6,"swoop","scout",3,.7,.34],[17.6,"vee","scout",4,.5,.28],[19,"solo","bomber",1,.5,.46]],[[0,"line","scout",5,.53,.27],[2.6,"pair","bomber",2,.5,.415],[7.3,"dive","talon",3,.5,.24],[11.6,"swoop","scout",4,.34,.36],[13,"swoop","scout",3,.68,.25],[18.3,"vee","scout",5,.5,.34],[19.1,"solo","bomber",1,.5,.29]],[[.1,"pair","sniper",2,.5,.29],[1.6,"vee","scout",3,.5,.355],[5.1,"dive","talon",4,.5,.34],[10.3,"pair","bomber",2,.5,.35],[11.3,"line","scout",5,.5,.24],[17,"dive","talon",3,.5,.34],[19,"solo","relay",1,.5,.29],[21,"pair","scout",2,.5,.379]]],[[[.2,"swoop","scout",4,.35,.32],[1.1,"swoop","scout",4,.68,.395],[5,"pair","sniper",2,.5,.279],[6.5,"dive","talon",3,.5,.35],[11.3,"solo","relay",1,.425,.394],[14.2,"line","scout",5,.56,.258],[17.4,"solo","bomber",1,.616,.359],[20.1,"pair","sniper",2,.5,.323]],[[.1,"solo","relay",1,.5,.253],[.6,"pair","bomber",2,.5,.402],[4.5,"dive","talon",5,.5,.335],[9,"swoop","scout",4,.355,.228],[10.2,"swoop","scout",4,.695,.353],[14.6,"vee","sniper",3,.5,.28],[18.8,"pair","bomber",2,.5,.42],[19.6,"dive","talon",4,.5,.25]],[[.2,"dive","talon",5,.5,.24],[1.55,"solo","bomber",1,.43,.41],[4.1,"solo","sniper",1,.67,.236],[7,"pair","relay",2,.5,.342],[10.4,"line","scout",6,.5,.224],[14.8,"pair","sniper",2,.5,.41],[16,"dive","talon",4,.5,.195],[20.2,"vee","bomber",3,.5,.296]]],[[[.09,"line","scout",6,.5,.27],[.4,"solo","relay",1,.5,.424],[3.4,"pair","sniper",2,.5,.382],[7.7,"dive","talon",5,.5,.26],[10.5,"swoop","scout",4,.31,.329],[11.5,"swoop","scout",3,.69,.239],[15.3,"line","bomber",4,.5,.334],[18.6,"dive","talon",5,.5,.252],[20.7,"pair","sniper",2,.5,.402]],[[0,"pair","relay",2,.5,.41],[1,"vee","scout",4,.5,.22],[4,"dive","talon",4,.5,.283],[7.5,"line","sniper",4,.5,.255],[11.55,"swoop","scout",5,.335,.398],[12,"swoop","scout",5,.665,.287],[16.5,"solo","relay",1,.5,.38],[17.5,"pair","bomber",2,.5,.25],[20.1,"dive","talon",5,.5,.302]],[[.02,"vee","bomber",3,.5,.26],[1,"dive","talon",5,.5,.361],[5.6,"pair","sniper",2,.5,.267],[7.3,"line","scout",6,.5,.353],[10.1,"solo","relay",1,.5,.26],[12,"dive","talon",5,.5,.4],[15,"pair","bomber",2,.5,.33],[17,"vee","sniper",3,.5,.259],[20,"line","scout",6,.5,.356],[21,"dive","talon",4,.5,.25]]]];function zd(n,t,e,i){let s=dx[n][t],r=[],a=i()>.5?-1:1;for(let[o,l,c,h,u,d]of s){let p=i()<.5?-1:1;for(let m=0;m<h;m++){let x=(u>.5?1:-1)*a,g=m-(h-1)*.5,f=u+g*Math.min(.68/(h-1),l==="pair"?.455:l==="swoop"?.1:.176),w=d+Math.sin(m*2.8)*.024;if(l==="vee"&&(w+=.072*(h/4-Math.abs(g))),l==="swoop"&&(w+=g*.047),l==="dive"){let E=(m%2?1:-1)*Math.ceil(m/2);f=.5+E*.14*p,w+=Math.abs(E)*.031}f=.5+(f-.5)*a;let _=l==="dive"?.665:l==="swoop"?.294:.142,b=l==="swoop"?x*1.47:l==="pair"?f<.5?-1:1:p*(l==="line"||l==="vee"?.24:.55);r.push({time:(o+_*m)/(1+Math.min(.35,e*.092)),type:c,x:f,y:w,side:b,phase:i()*Math.PI*2})}}return r.sort((o,l)=>o.time-l.time)}var Gd={primary:0,secondary:0,assist:0,pairs:0,clean:0,cores:0,pickups:0},fx=n=>({...Me(n),stage:0,wave:n.mode===2?3:n.mode===3?1:0,score:0,modules:{},rerolls:2,usedLife:!1,energy:n.mode===2?85:30,armor:Jt[n.craft].hp,stats:{...Gd,kill:0,dodge:0,graze:0,time:0,boss:0,clear:0,combo:0,ring:0,shots:0,hits:0,ult:0,damage:0},difficulty:n.difficulty,mode:n.mode,craft:n.craft,seed:n.seed??Math.random()*2147483647|0}),Vd="#ff436f",ur="#67ebff",un="#ffb748",Hd="#7dffcd",bl=class{constructor(t,e=null){this.trial=!!t.trial,this.elapsed=0,this.totalDamage=0,this.trialPhase=0;let i=e||t;this.drill=i.mode===3?Rn(i.seed):null,this.s=e?structuredClone(e):fx(this.drill||t);let s=this.s;Object.assign(s,Me(s)),s.stats={...Gd,...s.stats},this.rule=this.drill?.rule??-1,e||(this.rush&&Object.assign(s.modules,{barrel:1,cycle:1}),this.drill&&(s.modules.barrel=1,this.rule===3&&(s.modules.prism=2),this.rule===4&&(s.modules.wing=2))),this.rebuild(),this.gun=si[s.gun],this.payload=Mi[s.payload],this.settings=t.settings||{},this.aspect=16/9,this.seq=0,this.t=0,this.events=[],this.toasts=[],this.combo=0,this.streak=0,this.hitslow=0,this.alerts=0,this.jet=Jt[this.s.craft],this.diff=ci[this.s.difficulty],this.p={x:.5,y:.733,vx:0,vy:0,lean:0,tilt:0,inv:0,cannon:0,reload:0,roll:0,rollCD:0,deflect:!1,boost:0,shield:0,noHeal:0,heat:0,flash:0,pulse:0,wingTime:0,blink:0,lastDir:1,engine:1},this.aim={x:.5,y:.35},this.manual=!1,this.target=null,this._lastTarget=0,this.latch=0,this.initWave(!0)}get level(){return this.drill?.sector??this.s.stage%3}get rush(){return this.s.mode===2}get temporary(){return!!(this.trial||this.challenge||this.s.mode>=2)}get wingCount(){return this.mod("wing")+(this.s.craft===4?1:0)}get rack(){return this.jet.rack+this.mod("split")*2}rebuild(){this.links=hl.filter(t=>this.mod(t.a)&&this.mod(t.b)),this.active=Object.fromEntries(this.links.map(t=>[t.id,!0])),this.stats.pairs=this.links.length}get loop(){return Math.floor(this.s.stage/3)}get hpMax(){return this.jet.hp+35*this.mod("armor")}get maxShield(){return Math.ceil((this.jet.shield+22*this.mod("shield"))*(this.rule===4?.5:1))}get rollTime(){return this.jet.roll*(1-.17*this.mod("blink"))*(this.rule===2?.5:1)}get reloadTime(){return this.jet.reload*this.payload.mult*(1-.16*this.mod("recycle"))*(this.active.bombard?.75:1)*(this.rule===1?.5:1)}get burstTime(){return 4.15+.6*this.mod("cell")}get multiplier(){return this.diff.mult*(1+Math.min(this.combo,40)*.05)*(1+.15*this.loop)}get boost(){return this.p.boost>0}get dead(){return this.state==="loss"}get stopped(){return["choice","victory","loss"].includes(this.state)}get damageScale(){return(1+this.mod("focus")*.08)*(this.rush?1+this.level*.265:this.drill?1+.22*this.level:1)}get power(){return this.gun.damage*this.jet.power*(1+.25*this.mod("barrel"))*(this.p.blink>0?1.45:1)*(this.p.ambush>0?1.35:1)*(this.p.frenzy>0?1.42:1)*(this.active.fury&&this.combo>=5?1.25:1)*(this.rule===5?1.6:1)*this.damageScale}get stats(){return this.s.stats}get pace(){return this.diff.pace*(1+Math.min(.35,this.loop*.095))*(this.rule===0?1.15:this.rule===3?1.2:1)}get strength(){return this.diff.hp*(this.rule===1?1.2:1)}mod(t){return this.s.modules[t]||0}uid(){return++this.seq}emit(t,e={}){this.events.push({type:t,...e})}sound(t,e=.5,i=1){this.emit("sound",{key:t,x:e,k:i})}log(t,e="#fff",i=2){this.emit("log",{text:t,color:e,duration:i})}popup(t,e,i,s="#fff",r=!1){this.emit("popup",{x:t,y:e,text:i,color:s,big:r})}enter(t){this.state=t,this.ft=0}get introTime(){return this.trial?1.64:this.s.wave===0?3.65:this.s.wave===3?3.1:1.67}initWave(t=!1){let e=this.s,i=this.p;this.checkpoint=structuredClone(e),this.random=zi(e.seed+e.stage*7613+e.wave*323),this.supply=zi(e.seed+e.stage*5371+e.wave*1681+17903),this.enemies=[],this.bullets=[],this.hazards=[],this.missiles=[],this.gates=[],this.pickups=[],this.scatter=null,this.staticTime=0,this.incursion=6.25,this.salvage=0,this.lance=null,this.boss=null,this.target=null,this.targetId=null,this.waveTime=0,this.waveGate=0,this.beam=null,this.quiet=0,this.eventCD=0,this.p.heat=0,this.latch=0,this.s.armor=Math.min(this.hpMax,this.s.armor),Object.assign(i,{shield:this.maxShield,reload:0,rollCD:0,roll:0,cannon:0,inv:0,flash:0,deflect:!1,boost:0,noHeal:0,blink:0,pulse:0,wingTime:0,ambush:0,frenzy:0,focusId:0,focus:0,hits:0}),this.trial?(this.plan=[],this.s.energy=0,this.formationClock=0):e.wave<3?this.plan=zd(this.level,e.wave,this.loop,this.random):(this.plan=[],this.spawnBoss()),this.enter(e.wave===3?"bossin":"intro"),t&&e.wave!==0&&e.wave!==3&&(this.ft=.13),this.emit("wave",{level:this.level,wave:e.wave}),this.sound(e.wave===3?"alarm":"launch")}setAspect(t){this.aspect=at(t,.55,3.8)}distance(t,e){return $u(t,e,this.aspect)}addEnergy(t){if(!this.boost){let e=this.s.energy;this.s.energy=Math.min(100,e+t*(1+.35*this.mod("cell"))*(this.rule===0?2:1)),this.s.energy===100&&e<100&&(this.sound("ready"),this.log("日冕超载就绪"+(this.touch?"":this.pad?"   ·   Y":"   ·   E"),un,2.3))}}heal(t){let e=Math.min(this.hpMax-this.s.armor,t);e>0&&(this.s.armor+=e,this.popup(this.p.x,this.p.y-.057,"装甲 +"+Math.round(e),Hd))}score(t){let e=Math.ceil(t*this.multiplier);return this.s.score+=e,e}spawn(t,e,i,s=0,r=null,a={}){let o=cd[t],l=this.uid(),c=this.random(),h=t==="bomber"||t==="relay",u=this.strength*(1.12+.331*this.level+.93*this.loop+this.loop*this.loop*.16),d=o.hp*u,p={id:l,type:t,hp:d,max:d,x:.5+.19*s,y:.41,z:13,sx:.5+.19*s,sy:h?.27:.399,tx:e,ty:i,side:s,age:0,phase:r??c*Ht,depth:h?4.7:3.83+.75*c,attack:(1.03+c*.84+(t==="relay"?.5:0))/this.pace,flash:0,bank:0,turn:0,wide:o.wide,r:o.r,scale:.19,active:!1,dead:!1,recoil:0,points:o.points,count:0,damageTaken:0,...a};return this.enemies.push(p),p}spawnBoss(){let t=this.level,e=[3020,5140,7620][t]*this.strength*(1+this.loop*1.05+this.loop**2*.22),i=Math.min(this.aspect*1.05,[.983,.694,1.062][t]),s=this.boss=this.spawn("boss",.5,.307,0,0,{x:.5,y:.26,z:15,wide:i,hp:e,max:e,r:t===1?.151:.139,phase2:!1,stage:t,attack:1.82,cycle:-1,nodes:[],move:0});for(let r of[-1,1]){let a=[221,344,511][t]*this.strength*(1+.74*this.loop),o=this.spawn("shield",.5,.31,r,0,{hp:a,max:a,wide:.118,r:.061});s.nodes.push(o)}this.moveBoss(0,0)}moveBoss(t,e=1){let i=this.boss;if(!i||i.dead)return;let s=i.move+=t,r=this.level,a=Ve(e),o=i.phase2?1.36:1,l=Math.min(.164,Math.max(.024,.457-i.wide*.468/this.aspect));i.x=.5+Math.sin(s*.575*o)*l*a,i.y=(r===0?.303:.389)+.036*Math.sin(s*.87+.2)-.144*(1-a),i.z=4.2+Math.sin(s*.685)*.34+(1-a)*9.3,i.bank=-.096*Math.sin(s*.89)-.068*Math.sin(s*.45),i.turn=.147*Math.cos(s*.58),i.scale=(.226+.774*a)*(1+.035*Math.sin(s*1.14)),i.active=e>=.99;for(let c of i.nodes){if(c.dead)continue;let h=r===1?s*.926+i.bank:i.bank,u=(r===1?.493:r===0?.326:.345)*i.wide*i.scale*c.side;c.x=i.x+Math.cos(h)*u/this.aspect,c.y=i.y-Math.sin(h)*u*(r===1?.676:1)+(r===1?0:.018),c.z=i.z-.917,c.bank=s*1.1*c.side,c.scale=i.scale,c.active=i.active}}moveEnemy(t,e){if(t.type==="boss"||t.type==="shield")return;let i=t.age,s=t.type==="talon",r=t.type==="mine",a=t.type==="bomber"||t.type==="relay",l=at(i/(s?.98:a?1.8:1.51)),c=1-(1-l)**2.35,h=i*(a?.68:1.05)+t.phase,u=t.x;if(r){let m=at(i/.676),x=.223*this.pace;if(t.active=!0,t.scale=.25+.75*m,t.x=Ft(t.sx,t.tx,Ve(m))+Math.sin(i*2.72+t.phase)*.018,t.y=Ft(t.sy,t.ty,Ve(m))+Math.max(i-.63,0)*x,t.z=Ft(3.4,1,at(i/2.34)),t.bank=i*1.5,t.y>.91||i>3.8){t.dead=!0;return}this.distance(t,this.p)<.076&&i>.64&&(this.contact(t,17),t.dead=!0);return}let d=t.tx+Math.sin(h)*(.04+.014*this.level)*Math.min(1,1.6/this.aspect),p=t.ty+Math.cos(h*1.24)*(a?.037:.06);if(Math.abs(t.side)>1&&(d+=Math.sin(i*.73)*t.side*.045),t.x=Ft(t.sx,at(d,.075,.925),c),t.y=Ft(t.sy,at(p,.16,.52),c)-Math.sin(l*Math.PI)*(s?.028:a?.038:.086),t.z=Ft(13,t.depth+Math.sin(h)*.452,c),t.scale=(.16+.84*Ve(l))*(1+Math.sin(h*.69)*.07),t.active=i>(s?.335:.517),s&&i>1.16){t.strike||(t.strike={x:this.p.x,y:this.p.y,fx:t.x,fy:t.y,z:t.z},this.alerts<=0&&(this.alerts=.59,this.sound("danger",t.x)));let m=t.strike,x=(i-1.16)/1.63,g=x**2.33;t.x=Ft(m.fx,m.x,g),t.y=Ft(m.fy,m.y,g),t.z=Ft(m.z,1,g),t.scale=.98+g*1.03,t.dive=x,x>.842&&this.distance(t,this.p)<.074&&(this.contact(t,18),t.dead=!0),x>=1.097&&(t.dead=!0)}t.bank=at(-((t.x-u)/(e||1))*.91+Math.sin(h)*.142,-.863,.863),t.turn=t.bank*-.52}contact(t,e){if(this.p.roll>0){this.perfect(t),this.kill(t);return}this.hit(e,t),this.emit("boom",{x:t.x,y:t.y,scale:.54})}orb(t,e=this.p,i=0,s=0,r=1.43,a=13,o=.021,l=0){let c=this.aspect,h={id:this.uid(),ox:t.x,oy:t.y,x:t.x,y:t.y,px:t.x,py:t.y,tx:e.x+i/c,ty:e.y+s,age:0,u:0,duration:r/this.pace,dmg:a,size:o,kind:l,passed:!1};this.bullets.push(h)}fan(t,e,i=.112,s=1.43,r=0){let a=(this.p.x-t.x)*this.aspect,o=this.p.y-t.y,l=Math.atan2(o,a)+r;for(let c=0;c<e;c++){let h=(c-(e-1)*.5)*i;this.orb(t,this.p,Math.sin(l)*h,-Math.cos(l)*h,s+Math.abs(h)*.24,13,.02)}}hazard(t,e,i,s,r,a,o,l){let c={id:this.uid(),type:e,ex:t.x,ey:t.y,source:t.id,x:i,y:s,r,warm:a/this.pace,duration:o,age:0,damage:l,hit:!1,fired:!1};return this.hazards.push(c),this.alerts<=0&&(this.sound(e==="beam"?"lock":"danger",t.x),this.alerts=.6),c}hostile(t){if(!t.active||t.dead||t.attack>0)return;let e=this.random(),i=this.level,s=t.type;if(t.recoil=.43,t.count++,s==="scout"){let r=i===2&&e<.5||this.s.difficulty>=2&&e<.44?3:1;this.fan(t,r,.117,1.605-i*.127),t.attack=(3.21+e*.964)/this.pace}if(s==="bomber"&&(this.fan(t,5+2*(i===2),.134,1.75),t.attack=(3.24+e*.678)/this.pace),s==="sniper"&&(this.hazard(t,"beam",this.p.x,this.p.y,.088,1.51,.246,23),t.attack=(4.13+.2*e)/this.pace),s==="relay"){for(let r of[-1,1])this.spawn("mine",at(this.p.x+r*(.094+.08*e),.06,.94),.474,0,null,{sx:t.x,sy:t.y,x:t.x,y:t.y});this.orb(t,this.p,0,0,1.73,16,.028,1),t.attack=3.33/this.pace}s==="boss"&&this.bossAttack(t)}bossAttack(t){let e=this.level,i=t.phase2,s=++t.cycle%6,r=[[0,1,3,0,2,4],[3,2,5,1,2,6],[4,5,1,6,2,7]][e][s];i&&e===0&&s===3&&(r=6),i&&e===1&&s===1&&(r=7);let a=i?1.545:1.96;this.sound("bossfire",t.x);let o=l=>({x:t.x+l*t.wide*.31/this.aspect,y:t.y+.013});if(r===0)for(let l of[-1,1])this.fan(o(l),3+2*+i,.113,1.64);else if(r===1){for(let l=-1;l<2;l++){let c=this.p.x+l*.191/this.aspect,h=this.p.y+(l?.07:0);this.hazard(t,"bomb",c,h,.109,1.41+Math.abs(l)*.28,.38,21)}i&&this.fan(t,3,.22,1.856)}else if(r===2){let l=this.hazard(t,"beam",this.p.x,this.p.y,.109,1.385,.458,26);l.boss=!0;for(let c of[-1,1]){let h=this.p.x+c*(i?.19:.222)/this.aspect;h>.02&&h<.98&&this.hazard(o(c),"beam",h,this.p.y,.087,1.42,.48,20)}a+=.39}else if(r===3){for(let l=0;l<11;l++){let c=l/11*Ht;this.orb(t,this.p,.245*Math.cos(c),.245*Math.sin(c),1.72+.36*Math.cos(c),15,.021,1)}this.orb(t,this.p,0,0,1.61,17,.027)}else if(r===4){for(let l of[-1,1])this.spawn(i?"sniper":"scout",.5+l*.338,.361,l*.836),this.orb(o(l),this.p,0,0,1.51,13,.019);a+=.58}else if(r===5){let l=this.random()>.5?-1:1,c=at(this.p.y+(this.p.y<.61?.085:-.115),.437,.779),h=this.hazard(t,"sweep",l<0?.96:.04,c,.095,1.04,1.984,24);h.start=h.x,h.end=1-h.start,i&&this.fan(t,5,.145,1.56),a+=.78}else if(r===6){for(let l=-2;l<=2;l++)this.hazard(o(l*.43),"bomb",at(this.p.x+.131*l,.038,.962),this.p.y+Math.sin(l*1.235)*.083,.116,1.225+(l+2)*.204,.32,22);i&&this.orb(t,this.p,0,0,1.825,17,.029,1)}else if(r===7){let l=this.hazard(t,"cross",this.p.x,this.p.y,.063,1.537,.398,26);for(let c of[-1,1])this.fan(o(c),3,.215,1.677);a+=.295}this.s.difficulty===3&&s%3===0&&(this.hazard(t,"cross",this.p.x,this.p.y,.042,i?1.55:1.93,.29,19),a+=.35),t.attack=a/this.pace}processThreats(t){let e=this.p;for(let i of this.bullets){i.age+=t,i.u=i.age/i.duration;let s=.63*i.u+.37*i.u**2;if(i.px=i.x,i.py=i.y,i.x=Ft(i.ox,i.tx,s),i.y=Ft(i.oy,i.ty,s),i.u>.72&&i.u<1.175){let r=this.distance(i,e);r<i.size+.023?(e.roll>0?this.perfect(i):this.hit(i.dmg,i),i.dead=!0):r<.105&&(i.near=!0,e.roll>0&&(this.perfect(i),i.dead=!0))}i.u>=1.175&&!i.dead&&(i.dead=!0,i.near&&e.inv<=0&&!this.boost&&(this.stats.graze++,this.addEnergy(5*this.jet.gain),this.score(31),this.eventCD<=0&&(this.sound("graze"),this.popup(e.x,e.y-.06,"擦弹  +"+Math.round(5*this.jet.gain*(1+.35*this.mod("cell"))),ur),this.eventCD=.37)))}this.bullets=this.bullets.filter(i=>!i.dead);for(let i of this.hazards){i.age+=t;let s=this.enemies.find(o=>o.id===i.source);if(i.type==="beam"){if(s&&!s.dead)i.ex=s.x,i.ey=s.y;else if(i.source&&!i.fired){i.dead=!0;continue}i.source&&i.age<i.warm*.439&&(i.x=Ft(i.x,e.x,t*10),i.y=Ft(i.y,e.y,t*10))}if(i.age<i.warm)continue;i.fired||(i.fired=!0,this.sound(i.type==="bomb"?"boom":"lance",i.x,.55),this.emit("shock",{x:i.x,y:i.y,scale:i.r}));let r=(i.age-i.warm)/i.duration,a=this.distance(i,e)<i.r+.014;i.type==="sweep"&&(i.x=Ft(i.start,i.end,r),a=Math.abs(i.x-e.x)*this.aspect<.046&&Math.abs(i.y-e.y)>i.r-.017),i.type==="cross"&&(a=Math.min(Math.abs(i.x-e.x)*this.aspect,Math.abs(i.y-e.y))<i.r+.011),a&&!i.hit&&(e.roll>0?this.perfect(i):this.hit(i.damage,i),i.hit=!0),r>1&&(i.dead=!0)}this.hazards=this.hazards.filter(i=>!i.dead)}hit(t,e){let i=this.p;if(i.inv>0||this.boost||this.state!=="fight"||this.trial)return;let s=Math.floor(t*this.diff.atk*(1+this.loop*.095)*(this.rule===5?1.4:1)*(this.s.craft===2&&i.shield<=0?.8:1)+.5),r=Math.min(i.shield,s);i.shield-=r,this.s.armor=Math.max(0,this.s.armor-(s-r)),i.noHeal=(this.s.difficulty===0?3.8:5.4)-(this.active.bastion?2.5:0),i.inv=.729,i.flash=.42,this.combo=0,this.streak=0,this.stats.damage+=s,this.emit("hurt",{x:i.x,y:i.y,shield:s<=r}),this.sound(r>=s?"shield":"hurt",i.x),this.popup(i.x,i.y-.061,"−"+s,r>=s?ur:"#ff8067",!0),this.s.armor<=0&&(this.mod("reactor")&&!this.s.usedLife?(this.s.usedLife=!0,this.s.armor=Math.ceil(this.hpMax*.55),i.inv=2.8,this.purge(),this.log("不熄之火   ·   装甲重构",un,2.4),this.sound("ready")):(this.enter("fall"),this.emit("boom",{x:i.x,y:i.y,scale:1.45}),this.sound("crash"),this.beam=null))}perfect(t){this.p.deflect||(this.p.deflect=!0,this.stats.dodge++,this.addEnergy(17*this.jet.gain+(this.active.flux?20:0)),this.s.craft===3&&(this.p.reload=0),this.score(this.rule===2?675:175),this.hitslow=.21,this.popup(this.p.x,this.p.y-.082,"完美闪避",ur,!0),this.sound("perfect"),this.emit("perfect",{x:this.p.x,y:this.p.y}),this.mod("ghost")&&(this.p.shield=Math.min(this.maxShield,this.p.shield+8*this.mod("ghost")),this.volley(4*this.mod("ghost"),!0)))}purge(){for(let t of this.bullets)this.emit("spark",{x:t.x,y:t.y,color:un,power:.48});this.bullets=[],this.hazards=[]}move(t,e){let i=this.p,s=e.dx||0,r=e.dy||0,a=Math.max(Math.hypot(s,r),1);if(s/=a,r/=a,e.goal){let c=(e.goal.x-i.x)*this.aspect,h=e.goal.y-i.y,u=Math.max(.065,Math.hypot(c,h));s=c/u,r=h/u}if(e.roll&&i.rollCD<=0&&!this.boost){let c=s||r?Math.hypot(s,r):0;i.ux=c>.1?s/c:i.x>=.76?-1:i.x<=.24?1:i.lastDir,i.uy=c>.1?r/c:0,Math.abs(i.ux)>.75&&(i.x<.118&&i.ux<0||i.x>.882&&i.ux>0)&&(i.ux=-i.ux),i.lastDir=i.ux>.05?1:i.ux<-.05?-1:i.lastDir,i.roll=.436,i.rollCD=this.rollTime,i.deflect=!1,i.inv=Math.max(.46,i.inv),this.mod("blink")&&(i.blink=1.42),this.s.craft===3&&(i.ambush=1.2),this.sound("roll",i.x),this.emit("roll",{x:i.x,y:i.y})}let o=this.jet.velocity;i.vx=Bi(i.vx,s*o,13.8,t),i.vy=Bi(i.vy,r*o*.858,13.8,t),Math.abs(s)>.21&&i.roll<=0&&(i.lastDir=Math.sign(s));let l=i.roll>0?.99*Math.sin((1-i.roll/.436)*Math.PI):0;i.x=at(i.x+(i.vx+(i.ux||0)*l)*t/this.aspect,Math.min(.164,.183/this.aspect),1-Math.min(.164,.183/this.aspect)),i.y=at(i.y+(i.vy+(i.uy||0)*l)*t,.334,.813),i.lean=Bi(i.lean,at(-i.vx*1.01,-.713,.713),10.7,t),i.tilt=Bi(i.tilt,at(-i.vy*.45,-.326,.326),11,t),i.noHeal<=0&&(i.shield=Math.min(this.maxShield,i.shield+t*5.25*this.diff.regen*(1+.5*this.mod("shield"))))}candidates(){return this.enemies.filter(t=>t.active&&!t.dead)}priority(t){return(t.type==="mine"?-.23:t.type==="talon"&&t.strike?-.42:t.type==="shield"?-.3:t.type==="boss"&&this.protected()?1.1:0)+this.distance(t,this.p)*.72+t.hp/t.max*.138-(this._lastTarget===t.id?.163:0)}protected(){return!!this.boss?.nodes.some(t=>!t.dead)}acquire(t){let e=this.candidates(),i=t.aim;this.manual=!!i;let s=null,r=1/0;for(let a of e){let o=this.distance(a,i||this.p),l=this.settings.assist!==!1,c=a.r*at(a.scale,.76,1.4)+(l?.065:.008),h=i?o/c+(a.type==="boss"&&this.protected()?.11:0):this.priority(a);h<r&&(!i||o<c)&&(r=h,s=a)}this.target=s,this._lastTarget=s?.id||0,i?(this.aim.x=i.x,this.aim.y=i.y):s?(this.aim.x=s.x,this.aim.y=s.y):(this.aim.x=this.p.x,this.aim.y=at(this.p.y-.352,.15,.44))}hurtEnemy(t,e,i=!1,s="gun"){if(!t||t.dead||this.state!=="fight")return;t.type==="boss"&&this.protected()&&s!=="torpedo"&&(e*=.48);let a=Math.min(t.hp,e);if(this.trial&&(this.totalDamage+=a),t.hp-=e,t.flash=Math.max(t.flash,i?.132:.078),t.damageTaken+=a,s==="gun"&&(this.stats.hits++,this.addEnergy(a*.019),this.emit("spark",{x:t.x,y:t.y,color:i?un:"#e9fbff",power:i?1.2:.67}),i?this.popup(t.x+.036,t.y-.055,Math.round(a)+"!",un):this.emit("tick",{x:t.x,y:t.y})),t.hp<=0){this.kill(t,s);return}t.type==="boss"&&!t.phase2&&t.hp/t.max<.52&&(t.phase2=!0,t.attack=Math.max(t.attack,.94),this.purge(),this.log("警告   /   首领进入超频状态",Vd,2.3),this.sound("alarm"),this.emit("charge",{x:t.x,y:t.y,enemy:!0}))}kill(t,e="contact"){if(t.dead||this.state!=="fight")return;t.dead=!0,t.hp=0,this.stats.kill++,this.combo++,this.streak=4.72,this.stats.combo=Math.max(this.stats.combo,this.combo);let i=this.score(t.points),s=t.type==="boss",r=t.type==="shield";if(["gun","chain","aoe"].includes(e)?(this.stats.primary++,this.s.gun===1&&(this.p.reload=Math.max(0,this.p.reload-.3))):["missile","torpedo","emp"].includes(e)?this.stats.secondary++:e==="assist"&&this.stats.assist++,r&&(this.stats.cores++,this.s.craft===5&&(this.p.shield=Math.min(this.maxShield,this.p.shield+20))),!this.trial&&!s&&(r&&!this.salvage||!this.boss&&this.stats.kill%7===0)&&this.drop(t),this.s.energy=Math.min(100,this.s.energy),this.addEnergy(t.type==="mine"?2:r?13:4.2),this.p.reload=Math.max(0,this.p.reload-.2*this.mod("recycle")),this.stats.kill%5===0&&this.mod("repair")&&this.heal(5*this.mod("repair")),this.emit("boom",{x:t.x,y:t.y,scale:s?1.86:r?1:t.wide*4.26}),this.sound(s?"crash":"boom",t.x,s?1.67:r?1.2:.81),this.popup(t.x,t.y-.035,"+"+i,this.combo>=8?un:"#fff",s||r),this.combo%10===0&&this.sound("combo"),r&&!this.protected()&&this.boss&&!this.boss.dead&&(this.log("护盾瓦解   /   集火中央核心",ur),this.sound("break")),s){if(this.stats.boss++,this.purge(),this.stats.damage===this.checkpoint.stats.damage&&this.stats.clean++,this.rush){let a=this.score(Math.max(0,Math.ceil(65-(this.stats.time-this.checkpoint.stats.time))*58));a&&this.log("速破奖励  +"+a,un,2.45)}this.lance=null,this.pickups=[];for(let a of this.enemies)a.dead||(this.emit("boom",{x:a.x,y:a.y,scale:.51}),a.dead=!0);this.missiles=[],this.beam=null,this.p.boost=0,this.enter("explode"),this.hitslow=.52,this.lastBurst=-1}}splash(t,e,i,s="aoe"){for(let r of this.candidates())r!==t&&this.distance(r,t)<i+r.r&&this.hurtEnemy(r,e,!1,s)}drop(t){let e=this.s.armor<this.hpMax*.46?0:(this.s.seed+this.stats.kill+this.s.stage+this.s.wave)%3;this.salvage++;let i=at(t.x,.16,.84);this.pickups.push({id:this.uid(),x:i,y:t.y,sx:i,age:0,kind:e})}supplies(t){for(let e of this.pickups)if(e.age+=t,e.x=e.sx+.035*Math.sin(e.age*2.7),e.y+=t*.161,e.age>.16&&this.distance(e,this.p)<.109){let i=this.p;e.dead=!0,this.stats.pickups++;let s="装甲修复",r=Hd;e.kind===0?(this.s.armor=Math.min(this.hpMax,this.s.armor+18),i.shield=Math.min(this.maxShield,i.shield+20)):e.kind===1?(i.reload=0,this.addEnergy(22),r=ur,s="装填完成"):(i.frenzy=6,r=un,s="火力强化 6s"),this.score(160),this.sound("gate",e.x),this.popup(e.x,e.y-.07,s,r,!0),this.emit("supply",{x:e.x,y:e.y,color:r})}this.pickups=this.pickups.filter(e=>!e.dead&&e.y<.919)}crossfire(t){if(this.s.difficulty!==3||!this.candidates().length||(this.incursion-=t,this.incursion>0))return;this.incursion=this.boss?8.5:7.2;let e=this.p.x>.5?1:-1,i=this.p.x,s=this.p.y,r={x:e===1?.975:.025,y:.274};for(let a=-1;a<=1;a++)this.hazard(r,"bomb",at(i+a*.226/this.aspect,.058,.942),s,.086,1.6+.3*a*e,.3,17);this.log("侧翼轰炸   /   上下机动",Vd,1.41)}shoot(){let t=this.p,e=this.target&&!this.target.dead?this.target:null,i=this.s.gun;this.stats.shots++;let s=e?.x??this.aim.x,r=e?.y??this.aim.y,a=this.stats.shots%2?1:-1,o=e&&(!this.manual||this.distance(e,this.aim)<e.r*.61),l=e&&this.random()<.07+this.mod("crit")*.17+(o&&this.s.craft===1?.17:0);t.focusId!==e?.id&&(t.focus=0,t.hits=0,t.focusId=e?.id||0),e&&t.hits++;let c=i===0&&e&&t.hits%5===0,h=this.power*(l?2:1)*(c?2:1);if(e&&this.s.craft===5&&["boss","shield"].includes(e.type)&&(h*=1.25),i===5?(h*=1+t.focus,this.lance={x:t.x,y:t.y,tx:s,ty:r,power:t.focus,until:this.t+.109}):i===4?this.emit("link",{x:t.x,y:t.y,tx:s,ty:r,arc:!0}):this.emit("shot",{x:t.x,y:t.y,side:a,tx:s,ty:r,hit:!!e,gun:i,crit:l,empowered:c}),this.sound("gun"+i,t.x),t.heat=.065,i===3){e&&(h*=1+.75*at((.79-this.distance(t,e))/.59));let u=Math.atan2(r-t.y,(s-t.x)*this.aspect),d=Math.max(.49,Math.hypot((s-t.x)*this.aspect,r-t.y)),p=new Set([e]);for(let m of[-1,1,-2,2]){let x=u+m*.142,g=this.candidates().find(f=>{if(p.has(f))return!1;let w=(f.x-t.x)*this.aspect,_=f.y-t.y,b=w*Math.cos(x)+_*Math.sin(x);return b>.05&&b<d+.195&&Math.abs(_*Math.cos(x)-w*Math.sin(x))<f.r+.034});this.emit("shot",{x:t.x,y:t.y,side:a,tx:g?.x??s+d*(Math.cos(x)-Math.cos(u))/this.aspect,ty:g?.y??r+d*(Math.sin(x)-Math.sin(u)),hit:!!g,gun:i}),g&&(p.add(g),this.hurtEnemy(g,h*.47,!1,"aoe"))}}if(e){if(this.hurtEnemy(e,h,l||c),i===2)this.splash(e,h*.55,.203),this.emit("shock",{x:e.x,y:e.y,scale:.096,gold:!0});else if(i===4){let u=new Set([e]),d=e;for(let p of[.75,.5,.35]){let m=this.candidates().filter(x=>!u.has(x)&&this.distance(x,d)<.565).sort((x,g)=>this.distance(x,d)-this.distance(g,d))[0];if(!m)break;this.emit("link",{x:d.x,y:d.y,tx:m.x,ty:m.y,arc:!0}),this.hurtEnemy(m,h*p,!1,"chain"),d=m,u.add(m)}}if(this.mod("prism")){let u=this.candidates().filter(d=>d!==e).sort((d,p)=>this.distance(d,e)-this.distance(p,e))[0];u&&(this.emit("link",{x:e.x,y:e.y,tx:u.x,ty:u.y}),this.hurtEnemy(u,h*.38*this.mod("prism"),!1,"chain"))}}}wingman(t){if(t===2)return{x:this.p.x+.052*Math.sin(this.t*2)/this.aspect,y:this.p.y-.112+.009*Math.cos(this.t*3.3)};let e=t===0?-1:1;return{x:this.p.x+e*(.139+Math.sin(this.t*2.8)*.009)/this.aspect,y:this.p.y+.009+.025*Math.cos(this.t*3.25+e)}}volley(t,e=!1){let i=this.candidates().sort((r,a)=>(r===this.target?-2:this.priority(r))-(a===this.target?-2:this.priority(a)));if(!e&&this.s.payload===2){if(!i.length&&!this.bullets.length&&!this.hazards.length)return!1;this.p.reload=this.reloadTime,this.staticTime=1.8,this.purge(),this.sound("emp",this.p.x),this.emit("emp",{x:this.p.x,y:this.p.y});for(let r of i){let a=t*19*(1+this.mod("heat")*.4)*this.damageScale;this.emit("link",{x:this.p.x,y:this.p.y,tx:r.x,ty:r.y}),this.hurtEnemy(r,a,!1,"emp")}return!0}if(!i.length)return!1;let s=!e&&this.s.payload===1;for(let r=0;r<(s?1:t);r++){let a=this.p,o=r%2?1:-1,l=i[r%i.length],c=a.x+.033*o/this.aspect,h=a.y+.001;this.missiles.push({id:this.uid(),x:c,y:h,sx:c,sy:h,tx:l.x,ty:l.y,to:l.id,side:o,i:r,siege:s,units:s?t:1,bend:s?.076:(.128+this.random()*.188)*o,hump:s?-.102:this.random()*.276-.125,age:-.058*r,duration:s?.694:.51+.043*(r%4),track:[]})}return this.sound(s?"torpedo":"missile",this.p.x),e||(this.p.reload=this.reloadTime),!0}updateMissiles(t){for(let e of this.missiles){if(e.age+=t,e.age<0)continue;let i=this.enemies.find(a=>a.id===e.to&&!a.dead);if(!i){let a=this.candidates();a.length&&(i=a[e.i%a.length],e.to=i.id)}i&&(e.tx=i.x,e.ty=i.y);let s=at(e.age/e.duration),r=s*s*(2-s);if(e.track.push([e.x,e.y]),e.track.length>14&&e.track.shift(),e.x=Ft(e.sx,e.tx,r)+Math.sin(Math.PI*s)*e.bend*(1-s*.49)/this.aspect,e.y=Ft(e.sy,e.ty,r)+Math.sin(Math.PI*s)*e.hump,s>=1){e.dead=!0;let a=(e.siege?46:38)*e.units*(1+this.mod("heat")*.4)*this.damageScale;this.emit("boom",{x:e.x,y:e.y,scale:e.siege?.92:.36}),this.sound("boom",e.x,e.siege?1.2:.398),this.hurtEnemy(i,a,!1,e.siege?"torpedo":"missile"),e.siege?(this.emit("shock",{x:e.x,y:e.y,scale:.261,gold:!0}),i&&this.splash(i,a*.43,.273,"torpedo")):i&&this.mod("heat")&&this.splash(i,a*.42,.163,"missile")}}this.missiles=this.missiles.filter(e=>!e.dead)}weapons(t,e){let i=this.p;if(e.burst&&this.s.energy>=100&&!this.boost&&(this.active.nova&&this.heal(18),this.s.energy=0,i.boost=this.burstTime,this.stats.ult++,i.pulse=0,this.purge(),this.emit("charge",{x:i.x,y:i.y}),this.sound("burst")),e.missile&&i.reload<=0&&this.volley(this.rack),this.updateMissiles(t),this.state!=="fight")return;let s=(e.fire||this.settings.auto)&&(!this.settings.auto||e.fire||this.target);if((!s||this.boost||this.target?.id!==i.focusId)&&(i.focus=i.hits=i.focusId=0,this.lance=null),this.boost){let r=this.target&&!this.target.dead?this.target:this.candidates().sort((a,o)=>this.priority(a)-this.priority(o))[0];if(this.beam={x:i.x,y:i.y,tx:r?.x??this.aim.x,ty:r?.y??this.aim.y,t:this.burstTime-i.boost},r){let a=261*t*(1+.45*this.mod("blaze"))*this.damageScale;this.hurtEnemy(r,a,!1,"sun"),this.mod("blaze")&&this.splash(r,a*.41,.336),i.pulse<=0&&(i.pulse=.06,this.emit("spark",{x:r.x,y:r.y,color:"#ffb13f",power:1.4}))}}else this.beam=null,s&&this.s.gun===5&&this.target&&this.target.id===i.focusId&&(i.focus=at(i.focus+t/1.5)),s&&i.cannon<=0?(this.shoot(),i.cannon+=1/(this.gun.rate*(1+.2*this.mod("cycle")))):!e.fire&&!this.settings.auto&&(i.cannon=Math.max(0,i.cannon));if(i.wingTime<=0&&this.wingCount){for(let r=0;r<this.wingCount;r++){let a=this.wingman(r),o=this.candidates().sort((l,c)=>this.priority(l)-this.priority(c))[0];o&&(this.emit("shot",{...a,side:0,gun:1,tx:o.x,ty:o.y,hit:!0,drone:!0}),this.hurtEnemy(o,7.6*this.damageScale*(this.active.echo?1.6:1),!1,"assist"))}i.wingTime=.305}}beginClear(){this.state==="fight"&&(this.enter("clear"),this.sound("wave"),this.purge(),this.p.boost=0,this.beam=null,this.missiles=[],this.target=null,this.pickups=[],this.lance=null)}beginFlight(){this.enter("gates"),this.sound("launch");let t=this.supply()<.5?-1:1,e=[[[-.17,.61],[.028,.466],[.204,.624],[-.035,.762],[-.22,.502]],[[.21,.65],[.047,.779],[-.174,.527],[-.059,.413],[.197,.684]],[[-.205,.467],[.091,.706],[.232,.465],[-.085,.652],[-.238,.439]]][this.level];this.gates=e.map(([i,s],r)=>({id:this.uid(),target:.5+i*t,alt:s,pass:2.26+1.58*r,age:0,x:.5,y:.45,r:.1,t:0,entered:!1,win:!1}))}gatesTick(t){let e=!0;for(let i of this.gates){let s=this.ft-i.pass;if(i.t=1+s/2.34,i.age+=t,i.x=Ft(.5,i.target,at(i.t)),i.y=Ft(.435,i.alt,at(i.t)),i.r=.035+.137*at(i.t)**1.67+Math.max(s,0)*.89,s>=-.102&&!i.entered&&s<=.169&&this.distance(i,this.p)<=.171){i.entered=i.win=!0,this.stats.ring++;let r=this.score(350);this.addEnergy(8),this.s.armor=Math.min(this.hpMax,this.s.armor+5),this.popup(i.target,i.alt-.11,"穿环  +"+r,un,!0),this.sound("gate",i.x),this.emit("gate",{x:i.x,y:i.y})}s<.169&&(e=!1),s>.169&&!i.entered&&(i.entered=!0)}e&&this.ft>this.gates[this.gates.length-1].pass+.73&&(this.gates=[],this.toChoice())}offer(t=[]){let e=Object.keys(Le).filter(o=>Le[o].cap!==999&&this.mod(o)<Le[o].cap),i=e.filter(o=>!t.includes(o));i.length<3&&(i=e);let s=ju(i,this.supply);if(this.s.armor<this.hpMax*.387){let o=s.find(l=>["repair","armor","reactor"].includes(l));o&&(s=[o,...s.filter(l=>l!==o)])}else if(this.s.wave===3){let o=s.find(l=>Le[l].rare);o&&(s=[o,...s.filter(l=>l!==o)])}let r=[],a=[];for(let o of s)r.some(l=>Le[l].cat===Le[o].cat)?a.push(o):r.push(o);this.choices=[...r,...a,"cache","focus","over"].slice(0,3)}reroll(){return this.state!=="choice"||!this.s.rerolls?!1:(this.s.rerolls--,this.offer(this.choices),this.sound("select"),!0)}toChoice(){this.enter("choice"),this.sound("reward"),this.offer(),this.purge()}choose(t){let e=this.choices?.[t];return this.state!=="choice"||!e?!1:(this.s.modules[e]=this.mod(e)+1,this.rebuild(),e==="repair"&&(this.s.armor+=30),e==="armor"&&(this.s.armor+=35),e==="cache"&&(this.s.armor=this.hpMax,this.s.score+=3e3),e==="over"&&(this.s.energy=100,this.s.score+=2e3),this.s.wave===3?(this.s.wave=this.rush?3:0,this.s.stage++,this.s.armor+=27,this.s.rerolls=Math.min(4,this.s.rerolls+2),this.s.energy=Math.min(this.s.energy+18,100)):(this.s.wave++,this.s.armor+=6),this.combo=0,this.streak=0,this.s.armor=Math.min(this.s.armor,this.hpMax),this.choices=null,this.initWave(),!0)}end(t){t&&(this.stats.clear=1),this.enter(t?"victory":"loss"),this.sound(t?"victory":"loss"),this.emit("finished",{won:t,medals:ld(this.s)})}range(t){if(this.elapsed=Math.min(30,this.elapsed+t),this.elapsed>29.9999){this.elapsed=30,this.s.score=Math.round(this.totalDamage),this.end(!0);return}if(this.elapsed<18){if(this.formationClock-=t,this.formationClock<=0){let e=[.5,.34,.66,.192,.808];for(let i=0;i<e.length;i++)this.enemies.some(s=>!s.dead&&s.slot===i)||this.spawn(i===0?"bomber":"scout",e[i],i===0?.26:i<3?.334:.394,i%2?-1:1,i*1.62,{slot:i,attack:1/0});this.formationClock=1.32}}else this.trialPhase===0&&(this.trialPhase=1,this.enemies=[],this.missiles=[],this.purge(),this.target=null,this.spawn("bomber",.5,.288,0,0,{hp:1e6,max:1e6,wide:.342,r:.119,attack:1/0}),this.log("重装靶机   /   持续集火测试",ur,2.8),this.p.reload=0,this.sound("ready"))}step(t,e={}){if(this.stopped)return;t=Math.min(.05,Math.max(1e-5,t));let i=this.p;this.t+=t,this.ft+=t,this.stats.time+=t,this.hitslow=Math.max(0,this.hitslow-t),this.alerts-=t,this.eventCD-=t,this.staticTime=Math.max(0,this.staticTime-t);let s=t*(this.hitslow>0?.32:this.boost?.516:1)*(this.staticTime>0?.45:1);for(let r of["noHeal","inv","roll","rollCD","blink","reload","boost","flash","pulse","wingTime","heat","ambush","frenzy"])i[r]=Math.max(0,i[r]-t);if(i.cannon=Math.max(-t,i.cannon-t),this.state==="fall"){this.ft>1.44&&this.end(!1);return}if(this.state==="intro"||this.state==="bossin"){this.move(t,e),this.boss&&this.moveBoss(t,at(this.ft/this.introTime)),(this.ft>=this.introTime||e.skip)&&(this.boss&&(this.moveBoss(0,1),this.log("先摧毁两侧的护盾核心",un,2.8)),this.enter("fight"),this.sound("engage")),this.acquire(e);return}if(this.state==="clear"){this.ft>1.26&&(this.s.wave===1?this.beginFlight():this.toChoice());return}if(this.state==="gates"){this.move(t,e),this.gatesTick(t);return}if(this.state==="explode"){let r=Math.floor(this.ft*5.42),a=this.boss;r!==this.lastBurst&&this.ft<1.8&&(this.lastBurst=r,this.emit("boom",{x:a.x+(this.random()-.5)*a.wide*.81/this.aspect,y:a.y+(this.random()-.5)*.18,scale:.54+this.random()*.66}),this.sound("boom",a.x,.69)),this.ft>1.8&&this.lastBurst!==-2&&(this.lastBurst=-2,this.emit("boom",{x:a.x,y:a.y,scale:2.23}),this.sound("crash")),this.ft>3.37&&(this.drill||this.level===2&&this.s.mode!==1?this.end(!0):this.toChoice());return}if(!(this.trial&&(this.range(t),this.stopped))){for(this.waveTime+=s,this.streak-=s,this.streak<0&&(this.combo=0);this.plan.length&&this.plan[0].time<=this.waveTime&&this.enemies.length<12;){let r=this.plan.shift();this.spawn(r.type,r.x,r.y,r.side,r.phase)}this.move(t,e),this.boss&&this.moveBoss(s);for(let r of this.enemies)if(!r.dead){if(r.age+=s,r.attack-=s,r.recoil=Math.max(0,r.recoil-t),r.flash=Math.max(0,r.flash-t),this.moveEnemy(r,s),this.state!=="fight")return;r.type!=="mine"&&r.type!=="talon"&&r.type!=="shield"&&this.hostile(r)}this.acquire(e),this.weapons(t,e),this.state==="fight"&&(this.supplies(t),this.crossfire(s),this.processThreats(s),this.enemies=this.enemies.filter(r=>!r.dead),this.state==="fight"&&(this.trial||(this.enemies.length?this.quiet=0:(this.quiet+=t,this.plan.length?this.plan[0].time-this.waveTime>.74&&(this.waveTime=this.plan[0].time-.74):this.quiet>.54&&this.beginClear()))))}}};typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=n=>JSON.parse(JSON.stringify(n)));var hi=document.getElementById("game"),wi=document.getElementById("ui"),sa=document.createElement("div");sa.className="rotate";sa.innerHTML='<div class="portmark">'+vl+'曙光联队 <span>SQUADRON 07</span></div><div class="porttitle"><b>逐日航线</b><div>'+lr+' SUNTRACE</div></div><div class="portfoot"><div class="portHint"><i class="device"></i>横放手机，进入驾驶舱</div><button id="turn" class="action primary">切换横屏'+Et("next")+"</button><p>已锁定竖屏时可直接点击切换</p>"+xl()+"</div>";document.body.append(sa);yd();var Ml=document.createElement("div");Ml.className="status";hi.append(Ml);var Pn=document.createElement("div");Pn.setAttribute("aria-live","polite");Pn.className="awardflash";hi.append(Pn);var na=document.getElementById("boot"),ia=()=>({yaw:-1.294,pitch:.325,roll:-.36}),nh=class{constructor(){this.p=dd(),this.sound=new pl(this.p.options),this.pane=0,this.preview=null,this.page=0,this.route=this.p.mode,this.awardQueue=[],this.screen="home",this.stack=[],this.b=null,this.awarded=[],this.record=!1,this.view=new al(document.getElementById("gl")),this.fx=new Qr(document.getElementById("fx"),this.view),this.air=new ll(this.view),this.controls=new ml(this,hi),this.accum=0,this.last=0,this.frames=0,this.ratio=1,this.timer=0,this.startTime=0,this.swap=0,this.zoom=0,this.orbit=ia(),this.mx=0,this.my=0,this.helpTab=this.controls.touch?2:0,this.quiet=!1,this.navigation=0,this.disabled=!1,this.setCraft(),this.resize(),this.show("home"),this.checkLink(),this.bind(),this.onFrame=e=>this.refresh(e),requestAnimationFrame(this.onFrame);let t=Promise.race([document.fonts.ready,new Promise(e=>setTimeout(e,3200))]);Promise.all([this.view.ready,t]).then(()=>{requestAnimationFrame(()=>{na.classList.add("gone"),setTimeout(()=>na.remove(),360)})}).catch(()=>{this.disabled=!0,na.remove(),wi.innerHTML='<div class="modal error"><h2>未能载入云海</h2><p>请检查网络连接后重试，飞行档案会保留。</p><button class="action primary">重新载入</button></div>',wi.querySelector("button").onclick=()=>location.reload()})}get flying(){return this.screen==="play"&&!!this.b}get stopped(){return!!this.b&&this.screen!=="play"}persist(){!fd(this.p)&&!this.storageWarned&&(this.storageWarned=!0,this.tip("浏览器存储不可用，本次进度仅在窗口中保留。"))}tip(t){Ml.innerHTML=Bd(t),clearTimeout(this.tipT),this.tipT=setTimeout(()=>Ml.innerHTML="",2600)}setCraft(){this.preview=null;let t=this.p.craft;this.view.setCraft(t,this.p.paints[t],Me(this.p)),this.view.hero.visible=!0}changeCraft(t){this.p.craft=(this.p.craft+t+Jt.length)%Jt.length,this.setCraft(),this.orbit=ia(),this.swap=.42,this.persist(),this.render(!0)}resize(){if(innerWidth<1||innerHeight<1)return;innerWidth/innerHeight>1.13&&(this.sideways=!1),this.portrait=innerWidth/innerHeight<=1.13&&!this.sideways,document.documentElement.classList.toggle("sideways",!!this.sideways),document.documentElement.classList.toggle("portrait",!!this.portrait);let t=this.sideways?innerHeight:innerWidth,e=this.sideways?innerWidth:innerHeight;this.portrait&&this.controls.reset(),hi.inert=this.portrait,sa.inert=!this.portrait,sa.classList.toggle("returning",!!this.b&&this.b.state!=="victory");let i=this.p.options.quality,s=[.97,2.19,4.15][i]*1e6,r=window.devicePixelRatio||1;this.ratio=Math.min(Math.sqrt(s/(t*e)),i===0?.9:i===1?Math.min(r,1.5):Math.min(2,Math.max(1.32,r))),this.view.resize(t,e,this.ratio),this.fx.resize(t,e,at(r,1,2)),this.b&&this.b.setAspect(t/e),this.still=!0,this.portrait&&this.flying&&this.pause()}checkLink(){let t=bd(location.hash);!t||this.screen!=="home"||(this.rival=t,this.view.setCraft(t.craft,this.p.paints[t.craft],Me(t)),this.show("duel",!0))}closeLink(){try{history.replaceState(null,"",location.pathname+location.search)}catch{}this.rival=null,this.setCraft()}bind(){document.getElementById("turn").addEventListener("click",()=>{this.sideways=!0,this.sound.unlock(),this.sound.play("switch"),this.resize()}),window.addEventListener("hashchange",()=>this.checkLink()),window.addEventListener("resize",()=>this.resize()),window.addEventListener("pagehide",()=>{this.flying&&this.save()}),document.addEventListener("fullscreenchange",()=>{this.flying||this.render(!0),this.resize()}),hi.addEventListener("dblclick",t=>{this.screen==="hangar"&&t.target.id==="inspect"&&(this.orbit=ia())}),wi.addEventListener("pointerover",t=>{let e=t.target.closest("button");e&&!e.contains(t.relatedTarget)&&!e.disabled&&t.pointerType==="mouse"&&this.sound.play("hover")}),wi.addEventListener("click",t=>{let e=t.target.closest("button[data-act]");!e||e.disabled||this.disabled||(this.sound.unlock(),this.act(e.dataset.act))}),wi.addEventListener("input",t=>{let e=t.target;if(!e.dataset.key)return;let i=Number(e.value);this.p.options[e.dataset.key]=i/100,e.nextElementSibling.textContent=i,e.style.setProperty("--val",i+"%"),this.sound.mix(),this.persist()}),hi.querySelector("#gl").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.disabled=!0,this.suspend(),this.tip("显卡连接中断，恢复后将重新载入。")}),hi.querySelector("#gl").addEventListener("webglcontextrestored",()=>location.reload())}render(t=!1){let e=this.screen,i=this.p,s=this.b,r="";e==="home"&&(r=Md(i)),e==="duel"&&(r=Nd(this.rival)),e==="hangar"&&(r=Rd(i,this.pane,this.preview)),e==="routes"&&(this.openDay=$r(),r=Id(i,this.route)),e==="records"&&(r=Pd(i,this.page)),e==="settings"&&(r=Ld(i)),e==="help"&&(r=Dd(this.helpTab)),e==="pause"&&(r=Ud(s)),e==="confirm"&&(r=Fd(this.ask)),e==="choice"&&(r=Od(s)),e==="summary"&&(r=kd(s,this.awarded,this.record));let a=t&&(this.controls.padMode||document.activeElement?.matches(":focus-visible"))&&document.activeElement?.dataset?.act;wi.innerHTML=r,(e==="hangar"||e==="routes")&&wd(wi),a&&Array.from(wi.querySelectorAll("[data-act]")).find(o=>o.dataset.act===a)?.focus({preventScroll:!0}),hi.classList.toggle("playing",e==="play"),hi.classList.toggle("reduced",!!i.options.reduce),t&&wi.firstElementChild?.classList.remove("enter");for(let o of wi.querySelectorAll("[data-img]")){let l=RAW[o.dataset.img];l&&(o.style.backgroundImage='url("'+l+'")')}}show(t,e=!1){e&&this.stack.push(this.screen),t==="home"&&(this.stack=[]),this.controls?.reset(),this.screen=t,this.timer=0,this.render(),this.flying?(this.sound.switchTo(this.b.s.wave===3?"danger":"flight",1),this.startTime=performance.now(),this.accum=0):(this.sound.throttle(0),this.sound.switchTo(this.b&&this.screen!=="summary"?this.b.s.wave===3?"danger":"flight":"theme",t==="pause"||t==="settings"||t==="help"?.54:t==="choice"?.714:1)),this.still=!0}back(){if(this.screen==="pause"){this.unpause();return}if(this.screen==="choice"){this.pause();return}if(this.screen==="summary"){this.b?.trial?this.act("toHangar"):this.home();return}if(this.screen==="home")return;this.screen==="duel"&&this.closeLink(),this.screen==="hangar"&&this.setCraft();let t=this.stack.pop()||"home";if(t==="home"&&this.b){this.home();return}this.show(t)}matches(){return cl(this.p)}start(t=null,e=null,i=!1){let s=this.p;if(t&&!e&&t.mode<2){s.craft=t.craft,s.difficulty=t.difficulty,s.mode=t.mode;let o=Me(t);s.guns[s.craft]=o.gun,s.payloads[s.craft]=o.payload}!t&&!i&&s.runCount++,this.awarded=[],this.stack=[],this.record=!1,this.awardQueue=[],Pn.innerHTML="",this.noteUntil=0;let r=i?{...s,mode:0,difficulty:1}:t||e||s,a=i?this.preview:null;this.view.setCraft(r.craft,a??s.paints[r.craft],Me(r)),this.view.hero.visible=!0,this.air.clear(),this.fx.clear(),this.disabled=!1,this.b=new bl({craft:r.craft,mode:r.mode,difficulty:r.difficulty,settings:i?{...s.options,auto:!0,guide:!1}:s.options,trial:i,seed:i?1947:e?.seed,...Me(r)},t),this.b.challenge=e?.score?e:null,i&&(this.b.comparison=this.lastTrial),this.b.drill&&this.view.loadSky(this.b.level),this.b.setAspect(this.view.aspect),this.logged={...this.b.stats},this.b.level===0&&!i&&this.view.loadSky(1),this.b.level===1&&this.view.loadSky(2),this.view.setLevel(this.b.level),this.boot=0,this.swap=0,this.save(),this.show("play")}unlocks(t=!0){let e=ul(this.p,this.b.s);return this.awarded.push(...e),t&&this.awardQueue.push(...e),e.length}tally(t=!1){let e=this.b,i=this.p,s=e.s,r=this.logged;if(e.trial)return;this.logged={...s.stats};let a=o=>Math.max(0,s.stats[o]-(r?.[o]||0));for(let o of["kill","dodge","time","boss","clear","ring"])i.totals[o]+=a(o);i.totals.combo=Math.max(i.totals.combo,e.stats.combo),i.usage.craft[s.craft]+=a("kill"),i.usage.gun[s.gun]+=a("primary"),i.usage.payload[s.payload]+=a("secondary"),this.unlocks()&&!t&&this.persist()}save(){let t=this.b;t.trial||(this.tally(!0),t.temporary||(this.p.save=structuredClone(t.checkpoint)),this.persist())}finish(){let t=this.b,e=this.p,i=t.s,s=t.state==="victory";if(t.trial){this.lastTrial={...Me(i),craft:i.craft,score:i.score},this.air.clear(),this.fx.clear(),this.view.setLevel(0),this.view.hero.visible=!0,hi.style.transform="",this.show("summary");return}let r=new Date;if(this.save(),s&&(t.temporary||(e.save=null),this.air.clear(),this.fx.clear(),this.view.setLevel(0),this.view.hero.visible=!0,hi.style.transform=""),Pn.innerHTML="",this.awardQueue=[],this.record=i.score>e.best[i.mode],e.best[i.mode]=Math.max(e.best[i.mode],i.score),t.drill&&i.seed===$r()){let o=e.dailyBest.seed===i.seed?e.dailyBest.score:0;this.record=i.score>o,e.dailyBest={seed:i.seed,score:Math.max(o,i.score)},s&&!e.dates.includes(i.seed)&&(e.dates.push(i.seed),this.unlocks(!1))}let a={date:Ce(r.getMonth()+1)+" / "+Ce(r.getDate()),seed:i.seed,mode:i.mode,craft:i.craft,win:s,score:i.score,difficulty:i.difficulty,stage:i.stage,...Me(i)};e.recent=e.recent.filter(o=>o.seed!==i.seed||o.mode!==i.mode||t.drill),e.recent.unshift(a),e.recent=e.recent.slice(0,8),e.totals.combo=Math.max(e.totals.combo,t.stats.combo),this.persist(),this.show("summary")}home(){Pn.innerHTML="",this.awardQueue=[],this.b=null,this.air.clear(),this.fx.clear(),this.view.setLevel(0),this.setCraft(),hi.style.transform="",this.stack=[],this.show("home")}suspend(){this.flying&&!this.b.stopped&&this.pause(),this.last=0}pause(){!this.b||this.b.state==="fall"||this.screen==="summary"||(this.flying||this.screen==="choice")&&(this.save(),this.sound.play("back"),this.show("pause",!0),hi.style.transform="")}unpause(){let t=this.stack.pop();this.show(t==="choice"?"choice":"play")}choose(t){if(this.screen!=="choice"||this.timer<.16)return;let e=this.b;e.choose(t)&&(this.fx.clear(),this.air.clear(),this.boot=e.s.wave===0?0:1,this.view.setLevel(e.level),e.level===1&&this.view.loadSky(2),this.save(),this.show("play"))}act(t){let[e,i]=t.split(":"),s=Number(i),r=this.p;switch(["choose","reroll","back","prev","next","unpause","pause"].includes(e)||this.sound.play("click"),e){case"launch":this.matches()?this.start(r.save):this.act("new");break;case"new":r.save&&r.mode<2?(this.ask="overwrite",this.show("confirm",!0)):this.start();break;case"share":$c(this,null);break;case"challenge":this.b&&$c(this,this.b.s);break;case"accept":{let a=this.rival;this.closeLink(),a&&this.start(null,a);break}case"trial":this.start(null,null,!0);break;case"toHangar":this.home(),this.show("hangar",!0);break;case"daily":this.start(null,Rn());break;case"fresh":this.start(null,this.b?.challenge||this.b?.drill||null);break;case"retry":this.b.drill?this.act("fresh"):this.start(this.b.checkpoint,this.b.challenge);break;case"resumeSave":r.save&&this.start(r.save);break;case"pause":this.pause();break;case"unpause":this.sound.play("select"),this.unpause();break;case"retryAsk":this.ask=this.b.drill?"drill":"retry",this.show("confirm",!0);break;case"home":this.home();break;case"back":this.sound.play("back"),this.back();break;case"prev":case"next":this.sound.play("switch"),this.changeCraft(e==="prev"?-1:1);break;case"hangar":this.orbit=ia(),this.pane=0,this.preview=null,this.show("hangar",!0);break;case"jet":this.sound.play("switch"),this.changeCraft(s-r.craft);break;case"pane":this.setCraft(),this.pane=s,this.render(!0);break;case"gun":case"payload":r[e==="gun"?"guns":"payloads"][r.craft]=s,this.setCraft(),this.sound.play(e==="gun"?"gun"+s:["missile","torpedo","emp"][s],.5,.58),this.persist(),this.render(!0);break;case"kitDefault":{let a=Jt[r.craft];r.guns[r.craft]=a.gun,r.payloads[r.craft]=a.payload,r.paints[r.craft]=a.skin,this.setCraft(),this.persist(),this.render(!0);break}case"reward":this.orbit=ia(),this.pane=3,this.preview=s,this.view.setCraft(r.craft,s,Me(r)),this.show("hangar",!0);break;case"skin":if(je[s]&&!r.badges.includes(je[s])){this.preview=s,this.view.setCraft(r.craft,s,Me(r)),this.render(!0);break}r.paints[r.craft]=s,this.setCraft(),this.persist(),this.render(!0);break;case"routes":this.route=r.mode,this.show(e,!0);break;case"logpage":this.page=s,this.render(!0);break;case"records":case"settings":this.show(e,!0);break;case"help":this.screen==="help"?(this.helpTab=s,this.render(!0)):(this.helpTab=this.controls.touch?2:this.controls.padMode?1:0,this.show("help",!0));break;case"mode":this.route=s,s!==3&&(r.mode=s,this.persist()),s===3&&this.view.loadSky(Rn().sector),this.render(!0);break;case"diff":r.difficulty=s,this.persist(),this.render(!0);break;case"quality":r.options.quality=s,this.persist(),this.resize(),this.render(!0);break;case"resetOptions":Object.assign(r.options,Hc.options),this.sound.mix(),this.resize(),this.persist(),this.render(!0);break;case"mute":case"toggle":{let a=e==="mute"?"mute":i;if(this.b?.trial&&this.flying&&a==="auto"){this.b.settings.auto=!this.b.settings.auto,this.b.log("自动开火"+(this.b.settings.auto?"已开启":"已关闭"));break}r.options[a]=!r.options[a],this.b?.trial&&(this.b.settings[a]=r.options[a]),this.sound.mix(),this.persist(),this.flying&&a==="auto"&&this.b.log("自动开火"+(r.options.auto?"已开启":"已关闭")),this.render(!0);break}case"fullscreen":this.toggleFull();break;case"choose":this.sound.play("select"),this.choose(s);break;case"reroll":this.screen==="choice"&&this.b.reroll()&&this.render(!0);break}}async toggleFull(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.tip("当前窗口不支持全屏。可在浏览器中按 F11。")}}nav(t){let e=this.screen;if(t==="Escape"||t==="Backspace"){this.act("back");return}if(t==="KeyP"&&e==="pause"){this.act("unpause");return}if(t==="KeyM"){this.act("mute");return}if(t==="KeyR"&&e==="choice"){this.act("reroll");return}if(t.startsWith("Digit")&&e==="hangar"){let p=Number(t.slice(5))-1;p>=0&&p<4&&this.act("pane:"+p);return}if(e==="hangar"&&(t==="KeyQ"||t==="KeyE")){this.act(t==="KeyQ"?"prev":"next");return}if(t.startsWith("Digit")&&e==="choice"){this.act("choose:"+(Number(t.slice(5))-1));return}let i=t==="ArrowUp"||t==="ArrowLeft"?-1:1,s=document.activeElement,r=[...wi.querySelectorAll("button:not(:disabled),input")],a=r.indexOf(s),o={duel:"accept",home:"launch",hangar:"back",routes:this.route===3?"daily":"new",pause:"unpause",help:"back",choice:"choose:0",summary:this.b?.trial?"toHangar":"home",confirm:"back",settings:"back",records:"back"},l=r.find(p=>p.dataset.act===o[e])||r[0],c=a<0?l:s;if(!c)return;if(t==="Enter"||t==="Space"){c.tagName!=="INPUT"&&c.click();return}if(!t.startsWith("Arrow"))return;if(e==="hangar"&&a>=0&&(t==="ArrowLeft"||t==="ArrowRight")){let p=c.closest(".tabs,.gearRack,.swatches,.quickKit,.row");if(p){let m=[...p.querySelectorAll("button")];m[(m.indexOf(c)+i+m.length)%m.length]?.focus({preventScroll:!0}),this.sound.play("hover");return}}if(["home","hangar"].includes(e)&&(t==="ArrowLeft"||t==="ArrowRight")){this.act(i===1?"next":"prev");return}let h=r;e==="home"&&(a<0||c.classList.contains("navbtn"))&&(h=r.filter(p=>p.classList.contains("navbtn"))),e==="choice"&&(t==="ArrowLeft"||t==="ArrowRight")&&(h=r.filter(p=>p.classList.contains("chip")));let u=h.indexOf(c),d=h[(u+i+h.length)%h.length];d&&(d.focus({preventScroll:!0}),this.sound.play("hover"))}drawHome(t){let e=this.view,i=this.controls,s=this.orbit,r=this.screen==="hangar"||this.stack.includes("hangar"),a=this.p.options.reduce?0:1;this.mx=Bi(this.mx,i.x*a,4.7,t),this.my=Bi(this.my,i.y*a,4.7,t),this.zoom=Bi(this.zoom,r?1:0,7.14,t),this.swap=Math.max(0,this.swap-t);let o=Ve(this.swap/.42)*a,l=this.zoom,c=e.elapsed;if(this.portrait){e.menu(t*(a?1:.06),{x:.516,y:.482+Math.cos(c*.75)*.013,yaw:-1.066+Math.sin(c*.37)*.118,pitch:.31+Math.sin(c*.48)*.017,roll:-.462,scale:e.type===1?1.146:1.29,portrait:!0}),this.fx.menu(t*(a?1:.05),0);return}let h=-1.184+Math.sin(c*.26)*.057+this.mx*.112,u=.217+Math.sin(c*.424)*.019-this.my*.061,d=-.366+Math.sin(c*.327)*.042-this.mx*.034,p=this.screen==="summary",m=e.type,x=p?.755:e.aspect<1.38?.709:.674;m===1&&(x-=.024);let g=e.aspect<1.396?.836:e.aspect<1.61?.949:1;e.menu(t*(a?.99:.065),{mouseX:this.mx,mouseY:this.my,hangar:l,x:Ft(x,.689,l)+o*.042+Math.sin(c*.278)*.0041,y:Ft(.51+this.my*.014,.418,l)+Math.cos(c*.653)*.011,yaw:Ft(h,s.yaw,l)+o*.407,pitch:Ft(u,s.pitch,l)+o*.114,roll:Ft(d,s.roll,l)-o*.274,scale:(p?.778:1)*g*[1,.914,.979,1.03,.957,.954][m]*(1-o*.248)*(1-l*.038)}),this.fx.menu(t*(a?1:.05),l)}deliver(){let t=this.b;for(let e of t.events)e.type==="sound"&&this.sound.play(e.key,e.x,e.k),e.type==="tick"&&this.sound.play("tick",e.x,.597);this.fx.events(t.events,t),t.events.length=0}flight(t){let e=this.b;this.boot=Math.min(1,this.boot+t/(this.p.options.reduce?.18:1.407)),this.accum+=t;let i=0;for(;this.accum>=1/60&&i<5&&(this.accum-=1/60,i++,e.step(1/60,this.controls.take(e)),!e.stopped););if((e.state!=="intro"||this.p.options.reduce)&&(this.boot=1),this.frames%18===0&&e.state==="fight"&&this.tally(),this.noteUntil<e.t){let s=this.awardQueue.splice(0,2);s.length?(Pn.innerHTML=s.map(r=>Cd(r)).join(""),this.noteUntil=e.t+2.86,this.sound.play("select",.5,.66)):Pn.firstChild&&(Pn.innerHTML="")}this.air.show(e,t,this.boot),this.deliver(),this.fx.flight(t,e,!0,this.boot),this.frames%7===0&&this.sound.throttle(.374+Math.hypot(e.p.vx,e.p.vy),e.boost),e.state==="choice"&&(this.save(),this.show("choice")),(e.dead||e.state==="victory")&&this.finish()}refresh(t){let e=at(this.last?(t-this.last)/1e3:.01666,0,.08);if(this.last&&this.view.renderer.software&&e<.021&&!this.still){requestAnimationFrame(this.onFrame);return}this.last=t,this.frames++,this.timer+=e,!document.hidden&&!this.disabled&&(this.screen==="routes"&&this.route===3&&this.frames%30===0&&this.openDay!==$r()&&this.render(!0),!this.portrait&&!na.isConnected&&this.controls.poll(e),this.flying?(this.still=!1,this.flight(e)):!this.b||this.b.state==="victory"?(this.still=!1,this.drawHome(e)):this.still?(this.air.show(this.b,0,this.boot),this.fx.flight(0,this.b,!1,this.boot),this.still=!1,hi.style.transform=""):this.b.events.length&&this.deliver()),requestAnimationFrame(this.onFrame)}};try{let n=new nh}catch(n){na.remove(),console.error(n),wi.innerHTML='<div class="modal error"><h2>无法启动 3D 引擎</h2><p>请在 Chrome 或 Edge 中打开游戏，并启用硬件加速。</p><button class="action primary">重新载入</button></div>',wi.querySelector("button").onclick=()=>location.reload()}})();

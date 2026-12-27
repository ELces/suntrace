const RAW={"wechat-contact":"./assets/wechat-contact.png?v=f0de395cff","wechat-pay":"./assets/wechat-pay.png?v=933bf5e4e1","sky0":"./assets/backdrops/sky0.webp?v=01764ea1db","sky1":"./assets/backdrops/sky1.webp?v=6de4f6e423","sky2":"./assets/backdrops/sky2.webp?v=5811196533","gear0":"./assets/backdrops/gear0.webp?v=761729c001","gear1":"./assets/backdrops/gear1.webp?v=26c855a4ec","gear2":"./assets/backdrops/gear2.webp?v=1eb078da4e","gear3":"./assets/backdrops/gear3.webp?v=74ac7d5749","theme":"./assets/audio/theme.mp3?v=32ded0f355","flight":"./assets/audio/flight.mp3?v=d7f814c5a4","danger":"./assets/audio/danger.mp3?v=0c16852838"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sh=0,Ul=1,rh=2;var Nl=1,ah=2,Vi=3,an=0,Xe=1,je=2,ln=0,Wn=1,Os=2,Fl=3,Ol=4,oh=5,Sn=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,fa=204,pa=205,gh=206,xh=207,vh=208,_h=209,yh=210,Mh=211,bh=212,Sh=213,wh=214,ka=0,za=1,Va=2,Xn=3,Ha=4,Ga=5,Wa=6,Xa=7,Bl=0,Th=1,Eh=2,cn=0,Ah=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,Dh=7;var kl=300,Zn=301,Jn=302,qa=303,Ya=304,Sr=306,As=1e3,Mn=1001,ma=1002,$e=1003,Uh=1004;var wr=1005;var li=1006,Za=1007;var Hi=1008;var Gi=1009,zl=1010,Vl=1011,Bs=1012,Ja=1013,Cn=1014,Wi=1015,ks=1016,Ka=1017,$a=1018,zs=1020,Hl=35902,Gl=35899,Wl=1021,Xl=1022,xi=1023,Cs=1026,Vs=1027,Tr=1028,ja=1029,ql=1030,Qa=1031;var to=1033,Er=33776,Ar=33777,Cr=33778,Rr=33779,eo=35840,io=35841,no=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,vo=37817,_o=37818,yo=37819,Mo=37820,bo=37821,So=36492,wo=36494,To=36495,Eo=36283,Ao=36284,Co=36285,Ro=36286;var nr=2300,ga=2301,ua=2302,Rl=2400,Il=2401,Pl=2402;var Nh=3200,Fh=3201;var Oh=0,Bh=1,hn="",ai="srgb",qn="srgb-linear",sr="linear",ne="srgb";var Gn=7680;var Ll=519,kh=512,zh=513,Vh=514,Yl=515,Hh=516,Gh=517,Wh=518,Xh=519,xa=35044;var Zl="300 es",Ti=2e3,rr=2001;var on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,va=180/Math.PI;function bn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Yt(n,t,e){return Math.max(t,Math.min(e,n))}function _d(n,t){return(n%t+t)%t}function al(n,t,e){return(1-e)*n+e*t}function Oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,p*E);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let S=o*E;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new F,kc=new Ei,Bt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],E=s[1],y=s[4],S=s[7],R=s[2],A=s[5],P=s[8];return r[0]=a*x+o*E+l*R,r[3]=a*m+o*y+l*A,r[6]=a*p+o*S+l*P,r[1]=c*x+h*E+u*R,r[4]=c*m+h*y+u*A,r[7]=c*p+h*S+u*P,r[2]=d*x+f*E+g*R,r[5]=d*m+f*y+g*A,r[8]=d*p+f*S+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ll.makeScale(t,e)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Bt;function Jl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qh(){let n=Rs("canvas");return n.style.display="block",n}var zc={};function Is(n){n in zc||(zc[n]=!0,console.warn(n))}function Yh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let n={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=rn(s.r),s.g=rn(s.g),s.b=rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qn]:{primaries:t,whitePoint:i,transfer:sr,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var $t=yd();function rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=Rs("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,hl=new F,ke=class n extends on{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mn,s=Mn,r=li,a=Hi,o=xi,l=Gi,c=n.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=bn(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=kl;ke.DEFAULT_ANISOTROPY=1;var Me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,S=(f+1)/2,R=(p+1)/2,A=(h+d)/4,P=(u+x)/4,T=(g+m)/4;return y>S&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=T/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new ke(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ar=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Xr.subVectors(this.max,Ks),hs.subVectors(t.a,Ks),us.subVectors(t.b,Ks),ds.subVectors(t.c,Ks),mn.subVectors(us,hs),gn.subVectors(ds,us),kn.subVectors(hs,ds);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-kn.z,kn.y,mn.z,0,-mn.x,gn.z,0,-gn.x,kn.z,0,-kn.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-kn.y,kn.x,0];return!ul(e,hs,us,ds,Xr)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,hs,us,ds,Xr))?!1:(qr.crossVectors(mn,gn),e=[qr.x,qr.y,qr.z],ul(e,hs,us,ds,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new F,new F,new F,new F,new F,new F,new F,new F],bi=new F,Wr=new wn,hs=new F,us=new F,ds=new F,mn=new F,gn=new F,kn=new F,Ks=new F,Xr=new F,qr=new F,zn=new F;function ul(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zn.fromArray(n,r);let o=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=i.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sd=new wn,$s=new F,dl=new F,Ls=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(dl)),this.expandByPoint($s.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qi=new F,fl=new F,Yr=new F,xn=new F,pl=new F,Zr=new F,ml=new F,ba=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),xn.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=xn.dot(this.direction),l=-xn.dot(Yr),c=xn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fl).addScaledVector(Yr,d),f}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,s,r){pl.subVectors(e,t),Zr.subVectors(i,t),ml.crossVectors(pl,Zr);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xn.subVectors(this.origin,t);let l=o*this.direction.dot(Zr.crossVectors(xn,Zr));if(l<0)return null;let c=o*this.direction.dot(pl.cross(xn));if(c<0||l+c>a)return null;let h=-o*xn.dot(ml);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Td)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),vn.crossVectors(i,si),vn.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),vn.crossVectors(i,si)),vn.normalize(),Jr.crossVectors(si,vn),s[0]=vn.x,s[4]=Jr.x,s[8]=si.x,s[1]=vn.y,s[5]=Jr.y,s[9]=si.y,s[2]=vn.z,s[6]=Jr.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],E=i[3],y=i[7],S=i[11],R=i[15],A=s[0],P=s[4],T=s[8],M=s[12],b=s[1],I=s[5],O=s[9],k=s[13],H=s[2],q=s[6],G=s[10],K=s[14],B=s[3],et=s[7],st=s[11],ht=s[15];return r[0]=a*A+o*b+l*H+c*B,r[4]=a*P+o*I+l*q+c*et,r[8]=a*T+o*O+l*G+c*st,r[12]=a*M+o*k+l*K+c*ht,r[1]=h*A+u*b+d*H+f*B,r[5]=h*P+u*I+d*q+f*et,r[9]=h*T+u*O+d*G+f*st,r[13]=h*M+u*k+d*K+f*ht,r[2]=g*A+x*b+m*H+p*B,r[6]=g*P+x*I+m*q+p*et,r[10]=g*T+x*O+m*G+p*st,r[14]=g*M+x*k+m*K+p*ht,r[3]=E*A+y*b+S*H+R*B,r[7]=E*P+y*I+S*q+R*et,r[11]=E*T+y*O+S*G+R*st,r[15]=E*M+y*k+S*K+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,S=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*E+i*y+s*S+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=E*P,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*P,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*P,t[4]=y*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=S*P,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*P,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*P,t[12]=R*P,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*P,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,E=l*c,y=l*h,S=l*u,R=i.x,A=i.y,P=i.z;return s[0]=(1-(x+p))*R,s[1]=(f+S)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+y)*P,s[9]=(m-E)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/r,h=1/a,u=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===rr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===rr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new F,Si=new xe,wd=new F(0,0,0),Td=new F(1,1,1),vn=new F,Jr=new F,si=new F,Gc=new xe,Wc=new Ei,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ed=0,Xc=new F,ps=new Ei,tn=new xe,Kr=new F,js=new F,Ad=new F,Cd=new Ei,qc=new F(1,0,0),Yc=new F(0,1,0),Zc=new F(0,0,1),Jc={type:"added"},Rd={type:"removed"},ms={type:"childadded",child:null},gl={type:"childremoved",child:null},ci=class n extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new gi,i=new Ei,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Bt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(js,Kr,this.up):tn.lookAt(Kr,js,this.up),this.quaternion.setFromRotationMatrix(tn),s&&(tn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(tn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ci.DEFAULT_UP=new F(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new F,en=new F,xl=new F,nn=new F,gs=new F,xs=new F,Kc=new F,vl=new F,_l=new F,yl=new F,Ml=new Me,bl=new Me,Sl=new Me,sn=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),en.subVectors(i,e),xl.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(en),l=wi.dot(xl),c=en.dot(en),h=en.dot(xl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,i),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),en.subVectors(t,e),wi.cross(en).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),en.subVectors(this.a,this.b),wi.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),xs.subVectors(r,i),vl.subVectors(t,i);let l=gs.dot(vl),c=xs.dot(vl);if(l<=0&&c<=0)return e.copy(i);_l.subVectors(t,s);let h=gs.dot(_l),u=xs.dot(_l);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(gs,a);yl.subVectors(t,r);let f=gs.dot(yl),g=xs.dot(yl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(xs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Kc,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},$r={h:0,s:0,l:0};function wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=$t.workingColorSpace){if(t=_d(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wl(a,r,t+1/3),this.g=wl(a,r,t),this.b=wl(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Zh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return $t.workingToColorSpace(Oe.copy(this),t),Math.round(Yt(Oe.r*255,0,255))*65536+Math.round(Yt(Oe.g*255,0,255))*256+Math.round(Yt(Oe.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Oe.copy(this),e);let i=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ai){$t.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,i=Oe.g,s=Oe.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL($r);let i=al(_n.h,$r.h,e),s=al(_n.s,$r.s,e),r=al(_n.l,$r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Zt;Zt.NAMES=Zh;var Id=0,Tn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=Wn,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=Sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wn&&(i.blending=this.blending),this.side!==an&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==Sn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lr=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new F,jr=new zt,Pd=0,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xa,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}};var cr=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var hr=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oi=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ld=0,mi=new xe,Tl=new ci,vs=new F,ri=new wn,Qs=new wn,Ce=new F,Ai=class n extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oi(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(ri.min,Qs.min),ri.expandByPoint(Ce),Ce.addVectors(ri.max,Qs.max),ri.expandByPoint(Ce)):(ri.expandByPoint(Qs.min),ri.expandByPoint(Qs.max))}ri.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Ce.add(vs)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new F,l[T]=new F;let c=new F,h=new F,u=new F,d=new zt,f=new zt,g=new zt,x=new F,m=new F;function p(T,M,b){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[T].add(x),o[M].add(x),o[b].add(x),l[T].add(m),l[M].add(m),l[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,M=E.length;T<M;++T){let b=E[T],I=b.start,O=b.count;for(let k=I,H=I+O;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new F,S=new F,R=new F,A=new F;function P(T){R.fromBufferAttribute(s,T),A.copy(R);let M=o[T];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),S.crossVectors(A,M);let I=S.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,I)}for(let T=0,M=E.length;T<M;++T){let b=E[T],I=b.start,O=b.count;for(let k=I,H=I+O;k<H;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new xe,Vn=new ba,Qr=new Ls,jc=new F,ta=new F,ea=new F,ia=new F,El=new F,na=new F,Qc=new F,sa=new F,we=class extends ci{constructor(t=new Ai,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,t),a?na.addScaledVector(El,h):na.addScaledVector(El.sub(e),h))}e.add(na)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(Qr.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(Qr,jc)===null||Vn.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Vn.copy(t.ray).applyMatrix4($c),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,R=y;S<R;S+=3){let A=o.getX(S),P=o.getX(S+1),T=o.getX(S+2);s=ra(this,p,t,i,c,h,u,A,P,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);s=ra(this,a,t,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,R=y;S<R;S+=3){let A=S,P=S+1,T=S+2;s=ra(this,p,t,i,c,h,u,A,P,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=m,y=m+1,S=m+2;s=ra(this,a,t,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dd(n,t,e,i,s,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===an,o),l===null)return null;sa.copy(o),sa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:n}}function ra(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ta),n.getVertexPosition(l,ea),n.getVertexPosition(c,ia);let h=Dd(n,t,e,i,ta,ea,ia,Qc);if(h){let u=new F;sn.getBarycoord(Qc,ta,ea,ia,u),s&&(h.uv=sn.getInterpolatedAttribute(s,o,l,c,u,new zt)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,u,new zt)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};sn.getNormal(ta,ea,ia,d.normal),h.face=d,h.barycoord=u}return h}var Ds=class n extends Ai{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oi(c,3)),this.setAttribute("normal",new oi(h,3)),this.setAttribute("uv",new oi(u,2));function g(x,m,p,E,y,S,R,A,P,T,M){let b=S/P,I=R/T,O=S/2,k=R/2,H=A/2,q=P+1,G=T+1,K=0,B=0,et=new F;for(let st=0;st<G;st++){let ht=st*I-k;for(let Lt=0;Lt<q;Lt++){let Xt=Lt*b-O;et[x]=Xt*E,et[m]=ht*y,et[p]=H,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(Lt/P),u.push(1-st/T),K+=1}}for(let st=0;st<T;st++)for(let ht=0;ht<P;ht++){let Lt=d+ht+q*st,Xt=d+ht+q*(st+1),qt=d+(ht+1)+q*(st+1),Jt=d+(ht+1)+q*st;l.push(Lt,Xt,Jt),l.push(Xt,qt,Jt),B+=6}o.addGroup(f,B,M),f+=B,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Kn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ze(n){let t={};for(let e=0;e<n.length;e++){let i=Kn(n[e]);for(let s in i)t[s]=i[s]}return t}function Ud(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Jh={clone:Kn,merge:ze},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ur=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yn=new F,th=new zt,eh=new zt,Be=class extends ur{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,ys=1,Sa=class extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(_s,ys,t,e);s.layers=this.layers,this.add(s);let r=new Be(_s,ys,t,e);r.layers=this.layers,this.add(r);let a=new Be(_s,ys,t,e);a.layers=this.layers,this.add(a);let o=new Be(_s,ys,t,e);o.layers=this.layers,this.add(o);let l=new Be(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new Be(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dr=class extends ke{constructor(t=[],e=Zn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ln});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=li),new Sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Bi=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var fr=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},We=new F,pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ns=class extends Tn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,tr=new F,bs=new F,Ss=new F,ws=new zt,er=new zt,Kh=new xe,aa=new F,ir=new F,oa=new F,ih=new zt,Al=new zt,nh=new zt,mr=class extends ci{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Ai;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ta(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new pr(i,3,0,!1)),Ms.setAttribute("uv",new pr(i,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;la(aa.set(-.5,-.5,0),Ss,a,bs,s,r),la(ir.set(.5,-.5,0),Ss,a,bs,s,r),la(oa.set(.5,.5,0),Ss,a,bs,s,r),ih.set(0,0),Al.set(1,0),nh.set(1,1);let o=t.ray.intersectTriangle(aa,ir,oa,!1,tr);if(o===null&&(la(ir.set(-.5,.5,0),Ss,a,bs,s,r),Al.set(0,1),o=t.ray.intersectTriangle(aa,oa,ir,!1,tr),o===null))return;let l=t.ray.origin.distanceTo(tr);l<t.near||l>t.far||e.push({distance:l,point:tr.clone(),uv:sn.getInterpolation(tr,aa,ir,oa,ih,Al,nh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function la(n,t,e,i,s,r){ws.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(er.x=r*ws.x-s*ws.y,er.y=s*ws.x+r*ws.y):er.copy(ws),n.copy(t),n.x+=er.x,n.y+=er.y,n.applyMatrix4(Kh)}var gr=class extends ke{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cl=new F,Bd=new F,kd=new Bt,Fi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cl.subVectors(i,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kd.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hn=new Ls,zd=new zt(.5,.5),ca=new F,xr=class{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],E=r[12],y=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,p-g,R-E).normalize(),s[1].setComponents(c+a,f+h,p+g,R+E).normalize(),s[2].setComponents(c+o,f+u,p+x,R+y).normalize(),s[3].setComponents(c-o,f-u,p-x,R-y).normalize(),i)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,p-m,R-S).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-S).normalize(),e===Ti)s[5].setComponents(c+l,f+d,p+m,R+S).normalize();else if(e===rr)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);let e=zd.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends ke{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends ke{constructor(t,e,i=Cn,s,r,a,o=$e,l=$e,c,h=Cs,u=1){if(h!==Cs&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yr=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zi=class n extends Ai{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let y=0;y<c;y++){let S=y*u-r;g.push(S,-E,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let y=E+c*p,S=E+c*(p+1),R=E+1+c*(p+1),A=E+1+c*p;f.push(y,S,A),f.push(S,R,A)}this.setIndex(f),this.setAttribute("position",new oi(g,3)),this.setAttribute("normal",new oi(x,3)),this.setAttribute("uv",new oi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ea=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Yn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Il:r=t,o=2*e-i;break;case Pl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:a=t,l=2*i-e;break;case Pl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+E*a[c+R]+y*a[l+R]+S*a[u+R];return r}},Ra=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ia=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ga;var En=class extends hi{constructor(t,e,i){super(t,e,i)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=nr;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Pa.prototype.ValueTypeName="color";var La=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="number";var Da=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mr=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends hi{constructor(t,e,i){super(t,e,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=nr;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="vector";var da={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Na=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$h=new Na,Fs=class{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Fa=class extends Fs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ts.get(a);u===void 0&&(u=[],Ts.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Rs("img");function l(){h(),e&&e(this);let u=Ts.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),da.remove(`image:${t}`);let d=Ts.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),da.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var br=class extends Fs{constructor(t){super(t)}load(t,e,i,s){let r=new ke,a=new Fa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Oa=class extends ur{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ba=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $l="\\[\\]\\.:\\/",Hd=new RegExp("["+$l+"]","g"),jl="[^"+$l+"]",Gd="[^"+$l.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",jl),Xd=/(WCOD+)?/.source.replace("WCOD",Gd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Jd=["material","materials","bones","map"],Dl=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){let e=Zd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Dl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);function Ql(n,t,e,i){let s=Kd(i);switch(e){case Wl:return n*t;case Tr:return n*t/s.components*s.byteLength;case ja:return n*t/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case Qa:return n*t*2/s.components*s.byteLength;case Xl:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case to:return n*t*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case io:case so:return Math.max(n,16)*Math.max(t,8)/4;case eo:case no:return Math.max(n,8)*Math.max(t,8)/2;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case So:case wo:case To:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Eo:case Ao:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Co:case Ro:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kd(n){switch(n){case Gi:case zl:return{byteLength:1,components:1};case Bs:case Vl:case ks:return{byteLength:2,components:1};case Ka:case $a:return{byteLength:2,components:4};case Cn:case Ja:case Wi:return{byteLength:4,components:1};case Hl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jd(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,jf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Qd,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:vf,color_fragment:_f,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:bf,common:Sf,cube_uv_reflection_fragment:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Cf,emissivemap_pars_fragment:Rf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Uf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:kf,fog_pars_fragment:zf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:$f,lights_physical_pars_fragment:jf,lights_fragment_begin:Qf,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:vp,normal_pars_fragment:_p,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ep,opaque_fragment:Ap,packing:Cp,premultiplied_alpha_fragment:Rp,project_vertex:Ip,dithering_fragment:Pp,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:kp,skinning_pars_vertex:zp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Kp,uv_vertex:$p,worldpos_vertex:jp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:im,cube_vert:nm,cube_frag:sm,depth_vert:rm,depth_frag:am,distanceRGBA_vert:om,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:xm,meshmatcap_frag:vm,meshnormal_vert:_m,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:bm,meshphysical_vert:Sm,meshphysical_frag:wm,meshtoon_vert:Tm,meshtoon_frag:Em,points_vert:Am,points_frag:Cm,shadow_vert:Rm,shadow_frag:Im,sprite_vert:Pm,sprite_frag:Lm},ot={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Xi={basic:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ze([ot.points,ot.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ze([ot.common,ot.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ze([ot.sprite,ot.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:ze([ot.common,ot.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:ze([ot.lights,ot.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Xi.physical={uniforms:ze([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Io={r:0,b:0,g:0},$n=new gi,Dm=new xe;function Um(n,t,e,i,s,r,a){let o=new Zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function x(y){let S=!1,R=g(y);R===null?p(o,l):R&&R.isColor&&(p(R,1),S=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,S){let R=g(S);R&&(R.isCubeTexture||R.mapping===Sr)?(h===void 0&&(h=new we(new Ds(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Kn(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$n.copy(S.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler($n)),h.material.toneMapped=$t.getTransfer(R.colorSpace)!==ne,(u!==R||d!==R.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new we(new zi(2,2),new Re({name:"BackgroundMaterial",uniforms:Kn(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=$t.getTransfer(R.colorSpace)!==ne,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Io,Kl(n)),i.buffers.color.setClear(Io.r,Io.g,Io.b,S,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m,dispose:E}}function Nm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,I,O,k,H){let q=!1,G=u(k,O,I);r!==G&&(r=G,c(r.object)),q=f(b,k,O,H),q&&g(b,k,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(b,I,O,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,I,O){let k=O.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let q=H[I.id];q===void 0&&(q={},H[I.id]=q);let G=q[k];return G===void 0&&(G=d(l()),q[k]=G),G}function d(b){let I=[],O=[],k=[];for(let H=0;H<e;H++)I[H]=0,O[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,I,O,k){let H=r.attributes,q=I.attributes,G=0,K=O.getAttributes();for(let B in K)if(K[B].location>=0){let st=H[B],ht=q[B];if(ht===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(b,I,O,k){let H={},q=I.attributes,G=0,K=O.getAttributes();for(let B in K)if(K[B].location>=0){let st=q[B];st===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));let ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),H[B]=ht,G++}r.attributes=H,r.attributesNum=G,r.index=k}function x(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let O=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;O[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),H[b]!==I&&(n.vertexAttribDivisor(b,I),H[b]=I)}function E(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,k=I.length;O<k;O++)I[O]!==b[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function y(b,I,O,k,H,q,G){G===!0?n.vertexAttribIPointer(b,I,O,H,q):n.vertexAttribPointer(b,I,O,k,H,q)}function S(b,I,O,k){x();let H=k.attributes,q=O.getAttributes(),G=I.defaultAttributeValues;for(let K in q){let B=q[K];if(B.location>=0){let et=H[K];if(et===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){let st=et.normalized,ht=et.itemSize,Lt=t.get(et);if(Lt===void 0)continue;let Xt=Lt.buffer,qt=Lt.type,Jt=Lt.bytesPerElement,Y=qt===n.INT||qt===n.UNSIGNED_INT||et.gpuType===Ja;if(et.isInterleavedBufferAttribute){let $=et.data,dt=$.stride,Pt=et.offset;if($.isInstancedInterleavedBuffer){for(let pt=0;pt<B.locationSize;pt++)p(B.location+pt,$.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<B.locationSize;pt++)m(B.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let pt=0;pt<B.locationSize;pt++)y(B.location+pt,ht/B.locationSize,qt,st,dt*Jt,(Pt+ht/B.locationSize*pt)*Jt,Y)}else{if(et.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)p(B.location+$,et.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let $=0;$<B.locationSize;$++)y(B.location+$,ht/B.locationSize,qt,st,ht*Jt,ht/B.locationSize*$*Jt,Y)}}else if(G!==void 0){let st=G[K];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(B.location,st);break;case 3:n.vertexAttrib3fv(B.location,st);break;case 4:n.vertexAttrib4fv(B.location,st);break;default:n.vertexAttrib1fv(B.location,st)}}}}E()}function R(){T();for(let b in i){let I=i[b];for(let O in I){let k=I[O];for(let H in k)h(k[H].object),delete k[H];delete I[O]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let O in I){let k=I[O];for(let H in k)h(k[H].object),delete k[H];delete I[O]}delete i[b.id]}function P(b){for(let I in i){let O=i[I];if(O[b.id]===void 0)continue;let k=O[b.id];for(let H in k)h(k[H].object),delete k[H];delete O[b.id]}}function T(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Fm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Om(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==xi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let T=P===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Gi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Wi&&!T)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:R,maxSamples:A}}function Bm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fi,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,y=E*4,S=p.clippingState||null;l.value=S,S=h(g,d,y,f);for(let R=0;R!==y;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,S=f;y!==x;++y,S+=4)a.copy(u[y]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function km(n){let t=new WeakMap;function e(a,o){return o===qa?a.mapping=Zn:o===Ya&&(a.mapping=Jn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qa||o===Ya)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wa(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Gs=4,jh=[.125,.215,.35,.446,.526,.582],ts=20,tc=new Oa,Qh=new Zt,ec=null,ic=0,nc=0,sc=!1,Qn=(1+Math.sqrt(5))/2,Hs=1/Qn,tu=[new F(-Qn,Hs,0),new F(Qn,Hs,0),new F(-Hs,0,Qn),new F(Hs,0,Qn),new F(0,Qn,-Hs),new F(0,Qn,Hs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],zm=new F,Do=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=zm}=r;ec=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,ic,nc),this._renderer.xr.enabled=sc,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zn||t.mapping===Jn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:ks,format:xi,colorSpace:qn,depthBuffer:!1},s=eu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Hm(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,i,s,r){let l=new Be(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Qh),u.toneMapping=cn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new lr({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new we(new Ds,x),p=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,p=!0):(x.color.copy(Qh),p=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):S===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;Po(s,S*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Zn||t.mapping===Jn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Po(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,tc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let p=[],E=0;for(let P=0;P<ts;++P){let T=P/x,M=Math.exp(-T*T/2);p.push(M),P===0?E+=M:P<m&&(E+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let S=this._sizeLods[s],R=3*S*(s>y-Gs?s-y+Gs:0),A=4*(this._cubeSize-S);Po(e,R,A,3*S,2*S),l.setRenderTarget(e),l.render(u,tc)}};function Vm(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+jh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Gs?l=jh[a-n+Gs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*f),y=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,T=A>2?0:-1,M=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];E.set(M,x*g*A),y.set(d,m*g*A);let b=[A,A,A,A,A,A];S.set(b,p*g*A)}let R=new Ai;R.setAttribute("position",new Ke(E,x)),R.setAttribute("uv",new Ke(y,m)),R.setAttribute("faceIndex",new Ke(S,p)),t.push(R),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eu(n,t,e){let i=new ki(n,t,e);return i.texture.mapping=Sr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Hm(n,t,e){let i=new Float32Array(ts),s=new F(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function iu(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function nu(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function Gm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qa||l===Ya,h=l===Zn||l===Jn;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Do(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Do(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Wm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xm(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let y=0,S=E.length;y<S;y+=3){let R=E[y+0],A=E[y+1],P=E[y+2];d.push(R,A,A,P,P,R)}}else if(g!==void 0){let E=g.array;x=g.version;for(let y=0,S=E.length/3-1;y<S;y+=3){let R=y+0,A=y+1,P=y+2;d.push(R,A,A,P,P,R)}}else return;let m=new(Jl(d)?hr:cr)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function qm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*x[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let S=o.attributes.position.count*y,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*R*4*u),P=new ar(A,S,R,u);P.type=Wi,P.needsUpdate=!0;let T=y*4;for(let b=0;b<u;b++){let I=m[b],O=p[b],k=E[b],H=S*R*4*b;for(let q=0;q<I.count;q++){let G=q*T;f===!0&&(s.fromBufferAttribute(I,q),A[H+G+0]=s.x,A[H+G+1]=s.y,A[H+G+2]=s.z,A[H+G+3]=0),g===!0&&(s.fromBufferAttribute(O,q),A[H+G+4]=s.x,A[H+G+5]=s.y,A[H+G+6]=s.z,A[H+G+7]=0),x===!0&&(s.fromBufferAttribute(k,q),A[H+G+8]=s.x,A[H+G+9]=s.y,A[H+G+10]=s.z,A[H+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new zt(S,R)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Jm(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var bu=new ke,su=new _r(1,1),Su=new ar,wu=new Ma,Tu=new dr,ru=[],au=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Xs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function No(n,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Km(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function Qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function t0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),Ee(e,i)}}function e0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;lu.set(i),n.uniformMatrix3fv(this.addr,!1,lu),Ee(e,i)}}function i0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;ou.set(i),n.uniformMatrix4fv(this.addr,!1,ou),Ee(e,i)}}function n0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function s0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function r0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function o0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function h0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function u0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=Yl,r=su):r=bu,e.setTexture2D(t||r,s)}function d0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wu,s)}function f0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tu,s)}function p0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Su,s)}function m0(n){switch(n){case 5126:return Km;case 35664:return $m;case 35665:return jm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return i0;case 5124:case 35670:return n0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(n,t){n.uniform1fv(this.addr,t)}function x0(n,t){let e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function v0(n,t){let e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function _0(n,t){let e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function y0(n,t){let e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function M0(n,t){let e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b0(n,t){let e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S0(n,t){n.uniform1iv(this.addr,t)}function w0(n,t){n.uniform2iv(this.addr,t)}function T0(n,t){n.uniform3iv(this.addr,t)}function E0(n,t){n.uniform4iv(this.addr,t)}function A0(n,t){n.uniform1uiv(this.addr,t)}function C0(n,t){n.uniform2uiv(this.addr,t)}function R0(n,t){n.uniform3uiv(this.addr,t)}function I0(n,t){n.uniform4uiv(this.addr,t)}function P0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bu,r[a])}function L0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wu,r[a])}function D0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tu,r[a])}function U0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Su,r[a])}function N0(n){switch(n){case 5126:return g0;case 35664:return x0;case 35665:return v0;case 35666:return _0;case 35674:return y0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return U0}}var ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}},oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},rc=/(\w+)(\])?(\[|\.)?/g;function hu(n,t){n.seq.push(t),n.map[t.id]=t}function F0(n,t,e){let i=n.name,s=i.length;for(rc.lastIndex=0;;){let r=rc.exec(i),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hu(e,c===void 0?new ac(o,n,t):new oc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new lc(o),hu(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);F0(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var O0=37297,B0=0;function k0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var du=new Bt;function z0(n){$t._getMatrix(du,$t.workingColorSpace,n);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case sr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k0(n.getShaderSource(t),o)}else return r}function V0(n,t){let e=z0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H0(n,t){let e;switch(t){case Ah:e="Linear";break;case Ch:e="Reinhard";break;case Rh:e="Cineon";break;case Ih:e="ACESFilmic";break;case Lh:e="AgX";break;case Dh:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new F;function G0(){$t.getLuminanceCoefficients(Lo);let n=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function X0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function q0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ir(n){return n!==""}function pu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(n){return n.replace(Y0,J0)}var Z0=new Map;function J0(n,t){let e=Vt[t];if(e===void 0){let i=Z0.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cc(e)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(n){return n.replace(K0,$0)}function $0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function j0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Q0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zn:case Jn:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Jn:t="ENVMAP_MODE_REFRACTION";break}return t}function eg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case Th:t="ENVMAP_BLENDING_MIX";break;case Eh:t="ENVMAP_BLENDING_ADD";break}return t}function ig(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ng(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=j0(e),c=Q0(e),h=tg(e),u=eg(e),d=ig(e),f=W0(e),g=X0(r),x=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==cn?H0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=cc(a),a=pu(a,e),a=mu(a,e),o=cc(o),o=pu(o,e),o=mu(o,e),a=gu(a),o=gu(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=E+m+a,S=E+p+o,R=uu(s,s.VERTEX_SHADER,y),A=uu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,R),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(R)||"",H=s.getShaderInfoLog(A)||"",q=O.trim(),G=k.trim(),K=H.trim(),B=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,A);else{let st=fu(s,R,"vertex"),ht=fu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+st+`
`+ht)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||K==="")&&(et=!1);et&&(I.diagnostics={runnable:B,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(R),s.deleteShader(A),T=new Ws(s,x),M=q0(s,x)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,O0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var sg=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uc(t),e.set(t,i)),i}},uc=class{constructor(t){this.id=sg++,this.code=t,this.usedTimes=0}};function rg(n,t,e,i,s,r,a){let o=new or,l=new hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,O,k){let H=O.fog,q=k.geometry,G=M.isMeshStandardMaterial?O.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),B=K&&K.mapping===Sr?K.image.height:null,et=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=st!==void 0?st.length:0,Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let Xt,qt,Jt,Y;if(et){let ee=Xi[et];Xt=ee.vertexShader,qt=ee.fragmentShader}else Xt=M.vertexShader,qt=M.fragmentShader,l.update(M),Jt=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let $=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,pt=k.isBatchedMesh===!0,Ft=!!M.map,ge=!!M.matcap,C=!!K,ue=!!M.aoMap,xt=!!M.lightMap,Rt=!!M.bumpMap,vt=!!M.normalMap,de=!!M.displacementMap,_t=!!M.emissiveMap,Ot=!!M.metalnessMap,Kt=!!M.roughnessMap,te=M.anisotropy>0,w=M.clearcoat>0,v=M.dispersion>0,N=M.iridescence>0,W=M.sheen>0,Z=M.transmission>0,X=te&&!!M.anisotropyMap,gt=w&&!!M.clearcoatMap,nt=w&&!!M.clearcoatNormalMap,St=w&&!!M.clearcoatRoughnessMap,yt=N&&!!M.iridescenceMap,j=N&&!!M.iridescenceThicknessMap,at=W&&!!M.sheenColorMap,Et=W&&!!M.sheenRoughnessMap,wt=!!M.specularMap,lt=!!M.specularColorMap,kt=!!M.specularIntensityMap,L=Z&&!!M.transmissionMap,it=Z&&!!M.thicknessMap,rt=!!M.gradientMap,mt=!!M.alphaMap,Q=M.alphaTest>0,J=!!M.alphaHash,bt=!!M.extensions,Nt=cn;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let fe={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:qt,defines:M.defines,customVertexShaderID:Jt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:pt,batchingColor:pt&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:qn,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:ge,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:B,aoMap:ue,lightMap:xt,bumpMap:Rt,normalMap:vt,displacementMap:d&&de,emissiveMap:_t,normalMapObjectSpace:vt&&M.normalMapType===Bh,normalMapTangentSpace:vt&&M.normalMapType===Oh,metalnessMap:Ot,roughnessMap:Kt,anisotropy:te,anisotropyMap:X,clearcoat:w,clearcoatMap:gt,clearcoatNormalMap:nt,clearcoatRoughnessMap:St,dispersion:v,iridescence:N,iridescenceMap:yt,iridescenceThicknessMap:j,sheen:W,sheenColorMap:at,sheenRoughnessMap:Et,specularMap:wt,specularColorMap:lt,specularIntensityMap:kt,transmission:Z,transmissionMap:L,thicknessMap:it,gradientMap:rt,opaque:M.transparent===!1&&M.blending===Wn&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:Q,alphaHash:J,combine:M.combine,mapUv:Ft&&x(M.map.channel),aoMapUv:ue&&x(M.aoMap.channel),lightMapUv:xt&&x(M.lightMap.channel),bumpMapUv:Rt&&x(M.bumpMap.channel),normalMapUv:vt&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:_t&&x(M.emissiveMap.channel),metalnessMapUv:Ot&&x(M.metalnessMap.channel),roughnessMapUv:Kt&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(M.sheenRoughnessMap.channel),specularMapUv:wt&&x(M.specularMap.channel),specularColorMapUv:lt&&x(M.specularColorMap.channel),specularIntensityMapUv:kt&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:it&&x(M.thicknessMap.channel),alphaMapUv:mt&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(vt||te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ft||mt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:_t&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===je,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&M.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(E(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function E(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let b=g[M.type],I;if(b){let O=Xi[b];I=Jh.clone(O.uniforms)}else I=M.uniforms;return I}function R(M,b){let I;for(let O=0,k=h.length;O<k;O++){let H=h[O];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new ng(n,b,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:T}}function ag(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function og(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function vu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _u(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||og),i.length>1&&i.sort(d||vu),s.length>1&&s.sort(d||vu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new _u,n.set(i,[a])):s>=r.length?(a=new _u,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function cg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Zt};break;case"SpotLight":e={position:new F,direction:new F,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function hg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ug=0;function dg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fg(n){let t=new cg,e=hg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new xe,a=new xe;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,E=0,y=0,S=0,R=0,A=0,P=0;c.sort(dg);for(let M=0,b=c.length;M<b;M++){let I=c[M],O=I.color,k=I.intensity,H=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],k);P++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,B=e.get(I);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=I.shadow.matrix,E++}i.directional[f]=G,f++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;let K=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,K.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=q,S++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let K=I.shadow,B=e.get(I);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(k),G.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==E||T.numPointShadows!==y||T.numSpotShadows!==S||T.numSpotMaps!==R||T.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=S+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,T.directionalLength=f,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=E,T.numPointShadows=y,T.numSpotShadows=S,T.numSpotMaps=R,T.numLightProbes=P,i.version=ug++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let y=c[p];if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function yu(n){let t=new fg(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yu(n),t.set(s,[o])):r>=a.length?(o=new yu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function xg(n,t,e){let i=new xr,s=new zt,r=new zt,a=new Me,o=new Ea({depthPacking:Fh}),l=new Aa,c={},h=e.maxTextureSize,u={[an]:Xe,[Xe]:an,[je]:je},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ai;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(A,P,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ln),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==Vi&&this.type===Vi,H=p===Vi&&this.type!==Vi;for(let q=0,G=A.length;q<G;q++){let K=A[q],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||k===!0||H===!0){let ht=this.type!==Vi?{minFilter:$e,magFilter:$e}:{};B.map!==null&&B.map.dispose(),B.map=new ki(s.x,s.y,ht),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let st=B.getViewportCount();for(let ht=0;ht<st;ht++){let Lt=B.getViewport(ht);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),O.viewport(a),B.updateMatrices(K,ht),i=B.getFrustum(),S(P,T,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===Vi&&E(B,T),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,I)};function E(A,P){let T=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ki(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,T,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,T,f,x,null)}function y(A,P,T,M){let b=null,I=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=T.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=b.uuid,k=P.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let q=H[k];q===void 0&&(q=b.clone(),H[k]=q,P.addEventListener("dispose",R)),b=q}if(b.visible=P.visible,b.wireframe=P.wireframe,M===Vi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=T}return b}function S(A,P,T,M,b){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Vi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let k=t.update(A),H=A.material;if(Array.isArray(H)){let q=k.groups;for(let G=0,K=q.length;G<K;G++){let B=q[G],et=H[B.materialIndex];if(et&&et.visible){let st=y(A,et,M,b);A.onBeforeShadow(n,A,P,T,k,st,B),n.renderBufferDirect(T,null,k,st,A,B),A.onAfterShadow(n,A,P,T,k,st,B)}}}else if(H.visible){let q=y(A,H,M,b);A.onBeforeShadow(n,A,P,T,k,q,null),n.renderBufferDirect(T,null,k,q,A,null),A.onAfterShadow(n,A,P,T,k,q,null)}}let O=A.children;for(let k=0,H=O.length;k<H;k++)S(O[k],P,T,M,b)}function R(A){A.target.removeEventListener("dispose",R);for(let T in c){let M=c[T],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var vg={[ka]:za,[Va]:Wa,[Ha]:Xa,[Xn]:Ga,[za]:ka,[Wa]:Va,[Xa]:Ha,[Ga]:Xn};function _g(n,t){function e(){let L=!1,it=new Me,rt=null,mt=new Me(0,0,0,0);return{setMask:function(Q){rt!==Q&&!L&&(n.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){L=Q},setClear:function(Q,J,bt,Nt,fe){fe===!0&&(Q*=Nt,J*=Nt,bt*=Nt),it.set(Q,J,bt,Nt),mt.equals(it)===!1&&(n.clearColor(Q,J,bt,Nt),mt.copy(it))},reset:function(){L=!1,rt=null,mt.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,rt=null,mt=null,Q=null;return{setReversed:function(J){if(it!==J){let bt=t.get("EXT_clip_control");J?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),it=J;let Nt=Q;Q=null,this.setClear(Nt)}},getReversed:function(){return it},setTest:function(J){J?$(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(J){rt!==J&&!L&&(n.depthMask(J),rt=J)},setFunc:function(J){if(it&&(J=vg[J]),mt!==J){switch(J){case ka:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Xn:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Wa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=J}},setLocked:function(J){L=J},setClear:function(J){Q!==J&&(it&&(J=1-J),n.clearDepth(J),Q=J)},reset:function(){L=!1,rt=null,mt=null,Q=null,it=!1}}}function s(){let L=!1,it=null,rt=null,mt=null,Q=null,J=null,bt=null,Nt=null,fe=null;return{setTest:function(ee){L||(ee?$(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(ee){it!==ee&&!L&&(n.stencilMask(ee),it=ee)},setFunc:function(ee,$i,Ni){(rt!==ee||mt!==$i||Q!==Ni)&&(n.stencilFunc(ee,$i,Ni),rt=ee,mt=$i,Q=Ni)},setOp:function(ee,$i,Ni){(J!==ee||bt!==$i||Nt!==Ni)&&(n.stencilOp(ee,$i,Ni),J=ee,bt=$i,Nt=Ni)},setLocked:function(ee){L=ee},setClear:function(ee){fe!==ee&&(n.clearStencil(ee),fe=ee)},reset:function(){L=!1,it=null,rt=null,mt=null,Q=null,J=null,bt=null,Nt=null,fe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,y=null,S=null,R=null,A=null,P=new Zt(0,0,0),T=0,M=!1,b=null,I=null,O=null,k=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=K>=2);let et=null,st={},ht=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),Xt=new Me().fromArray(ht),qt=new Me().fromArray(Lt);function Jt(L,it,rt,mt){let Q=new Uint8Array(4),J=n.createTexture();n.bindTexture(L,J),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<rt;bt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(it+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return J}let Y={};Y[n.TEXTURE_2D]=Jt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Xn),Rt(!1),vt(Ul),$(n.CULL_FACE),ue(ln);function $(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function dt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Pt(L,it){return u[L]!==it?(n.bindFramebuffer(L,it),u[L]=it,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function pt(L,it){let rt=f,mt=!1;if(L){rt=d.get(it),rt===void 0&&(rt=[],d.set(it,rt));let Q=L.textures;if(rt.length!==Q.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,bt=Q.length;J<bt;J++)rt[J]=n.COLOR_ATTACHMENT0+J;rt.length=Q.length,mt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,mt=!0);mt&&n.drawBuffers(rt)}function Ft(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let ge={[Sn]:n.FUNC_ADD,[lh]:n.FUNC_SUBTRACT,[ch]:n.FUNC_REVERSE_SUBTRACT};ge[hh]=n.MIN,ge[uh]=n.MAX;let C={[dh]:n.ZERO,[fh]:n.ONE,[ph]:n.SRC_COLOR,[fa]:n.SRC_ALPHA,[yh]:n.SRC_ALPHA_SATURATE,[vh]:n.DST_COLOR,[gh]:n.DST_ALPHA,[mh]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[_h]:n.ONE_MINUS_DST_COLOR,[xh]:n.ONE_MINUS_DST_ALPHA,[Mh]:n.CONSTANT_COLOR,[bh]:n.ONE_MINUS_CONSTANT_COLOR,[Sh]:n.CONSTANT_ALPHA,[wh]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(L,it,rt,mt,Q,J,bt,Nt,fe,ee){if(L===ln){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),L!==oh){if(L!==m||ee!==M){if((p!==Sn||S!==Sn)&&(n.blendEquation(n.FUNC_ADD),p=Sn,S=Sn),ee)switch(L){case Wn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,y=null,R=null,A=null,P.set(0,0,0),T=0,m=L,M=ee}return}Q=Q||it,J=J||rt,bt=bt||mt,(it!==p||Q!==S)&&(n.blendEquationSeparate(ge[it],ge[Q]),p=it,S=Q),(rt!==E||mt!==y||J!==R||bt!==A)&&(n.blendFuncSeparate(C[rt],C[mt],C[J],C[bt]),E=rt,y=mt,R=J,A=bt),(Nt.equals(P)===!1||fe!==T)&&(n.blendColor(Nt.r,Nt.g,Nt.b,fe),P.copy(Nt),T=fe),m=L,M=!1}function xt(L,it){L.side===je?dt(n.CULL_FACE):$(n.CULL_FACE);let rt=L.side===Xe;it&&(rt=!rt),Rt(rt),L.blending===Wn&&L.transparent===!1?ue(ln):ue(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;o.setTest(mt),mt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_t(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(L){b!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),b=L)}function vt(L){L!==sh?($(n.CULL_FACE),L!==I&&(L===Ul?n.cullFace(n.BACK):L===rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),I=L}function de(L){L!==O&&(G&&n.lineWidth(L),O=L)}function _t(L,it,rt){L?($(n.POLYGON_OFFSET_FILL),(k!==it||H!==rt)&&(n.polygonOffset(it,rt),k=it,H=rt)):dt(n.POLYGON_OFFSET_FILL)}function Ot(L){L?$(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Kt(L){L===void 0&&(L=n.TEXTURE0+q-1),et!==L&&(n.activeTexture(L),et=L)}function te(L,it,rt){rt===void 0&&(et===null?rt=n.TEXTURE0+q-1:rt=et);let mt=st[rt];mt===void 0&&(mt={type:void 0,texture:void 0},st[rt]=mt),(mt.type!==L||mt.texture!==it)&&(et!==rt&&(n.activeTexture(rt),et=rt),n.bindTexture(L,it||Y[L]),mt.type=L,mt.texture=it)}function w(){let L=st[et];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(L){Xt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Xt.copy(L))}function Et(L){qt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),qt.copy(L))}function wt(L,it){let rt=c.get(it);rt===void 0&&(rt=new WeakMap,c.set(it,rt));let mt=rt.get(L);mt===void 0&&(mt=n.getUniformBlockIndex(it,L.name),rt.set(L,mt))}function lt(L,it){let mt=c.get(it).get(L);l.get(it)!==mt&&(n.uniformBlockBinding(it,mt,L.__bindingPointIndex),l.set(it,mt))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,st={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,y=null,S=null,R=null,A=null,P=new Zt(0,0,0),T=0,M=!1,b=null,I=null,O=null,k=null,H=null,Xt.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:dt,bindFramebuffer:Pt,drawBuffers:pt,useProgram:Ft,setBlending:ue,setMaterial:xt,setFlipSided:Rt,setCullFace:vt,setLineWidth:de,setPolygonOffset:_t,setScissorTest:Ot,activeTexture:Kt,bindTexture:te,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:N,texImage2D:yt,texImage3D:j,updateUBOMapping:wt,uniformBlockBinding:lt,texStorage2D:nt,texStorage3D:St,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:gt,scissor:at,viewport:Et,reset:kt}}function yg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Rs("canvas")}function x(w,v,N){let W=1,Z=te(w);if((Z.width>N||Z.height>N)&&(W=N/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(W*Z.width),gt=Math.floor(W*Z.height);u===void 0&&(u=g(X,gt));let nt=v?g(X,gt):u;return nt.width=X,nt.height=gt,nt.getContext("2d").drawImage(w,0,0,X,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+gt+")."),nt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,v,N,W,Z=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=v;if(v===n.RED&&(N===n.FLOAT&&(X=n.R32F),N===n.HALF_FLOAT&&(X=n.R16F),N===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.R8UI),N===n.UNSIGNED_SHORT&&(X=n.R16UI),N===n.UNSIGNED_INT&&(X=n.R32UI),N===n.BYTE&&(X=n.R8I),N===n.SHORT&&(X=n.R16I),N===n.INT&&(X=n.R32I)),v===n.RG&&(N===n.FLOAT&&(X=n.RG32F),N===n.HALF_FLOAT&&(X=n.RG16F),N===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RG8UI),N===n.UNSIGNED_SHORT&&(X=n.RG16UI),N===n.UNSIGNED_INT&&(X=n.RG32UI),N===n.BYTE&&(X=n.RG8I),N===n.SHORT&&(X=n.RG16I),N===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RGB8UI),N===n.UNSIGNED_SHORT&&(X=n.RGB16UI),N===n.UNSIGNED_INT&&(X=n.RGB32UI),N===n.BYTE&&(X=n.RGB8I),N===n.SHORT&&(X=n.RGB16I),N===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),N===n.UNSIGNED_INT&&(X=n.RGBA32UI),N===n.BYTE&&(X=n.RGBA8I),N===n.SHORT&&(X=n.RGBA16I),N===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){let gt=Z?sr:$t.getTransfer(W);N===n.FLOAT&&(X=n.RGBA32F),N===n.HALF_FLOAT&&(X=n.RGBA16F),N===n.UNSIGNED_BYTE&&(X=gt===ne?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function S(w,v){let N;return w?v===null||v===Cn||v===zs?N=n.DEPTH24_STENCIL8:v===Wi?N=n.DEPTH32F_STENCIL8:v===Bs&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===zs?N=n.DEPTH_COMPONENT24:v===Wi?N=n.DEPTH_COMPONENT32F:v===Bs&&(N=n.DEPTH_COMPONENT16),N}function R(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==$e&&w.minFilter!==li?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){let v=w.target;v.removeEventListener("dispose",A),T(v),v.isVideoTexture&&h.delete(v)}function P(w){let v=w.target;v.removeEventListener("dispose",P),b(v)}function T(w){let v=i.get(w);if(v.__webglInit===void 0)return;let N=w.source,W=d.get(N);if(W){let Z=W[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(w),Object.keys(W).length===0&&d.delete(N)}i.remove(w)}function M(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let N=w.source,W=d.get(N);delete W[v.__cacheKey],a.memory.textures--}function b(w){let v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let Z=0;Z<v.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)n.deleteFramebuffer(v.__webglFramebuffer[W]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=w.textures;for(let W=0,Z=N.length;W<Z;W++){let X=i.get(N[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(N[W])}i.remove(w)}let I=0;function O(){I=0}function k(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function H(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function q(w,v){let N=i.get(w);if(w.isVideoTexture&&Ot(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let W=w.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,w,v);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+v)}function G(w,v){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Y(N,w,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+v)}function K(w,v){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Y(N,w,v);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+v)}function B(w,v){let N=i.get(w);if(w.version>0&&N.__version!==w.version){$(N,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+v)}let et={[As]:n.REPEAT,[Mn]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},st={[$e]:n.NEAREST,[Uh]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},ht={[kh]:n.NEVER,[Xh]:n.ALWAYS,[zh]:n.LESS,[Yl]:n.LEQUAL,[Vh]:n.EQUAL,[Wh]:n.GEQUAL,[Hh]:n.GREATER,[Gh]:n.NOTEQUAL};function Lt(w,v){if(v.type===Wi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===li||v.magFilter===Za||v.magFilter===wr||v.magFilter===Hi||v.minFilter===li||v.minFilter===Za||v.minFilter===wr||v.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,et[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,et[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,et[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,st[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,st[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==wr&&v.minFilter!==Hi||v.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Xt(w,v){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));let W=v.source,Z=d.get(W);Z===void 0&&(Z={},d.set(W,Z));let X=H(v);if(X!==w.__cacheKey){Z[X]===void 0&&(Z[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[X].usedTimes++;let gt=Z[w.__cacheKey];gt!==void 0&&(Z[w.__cacheKey].usedTimes--,gt.usedTimes===0&&M(v)),w.__cacheKey=X,w.__webglTexture=Z[X].texture}return N}function qt(w,v,N){return Math.floor(Math.floor(w/N)/v)}function Jt(w,v,N,W){let X=w.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,N,W,v.data);else{X.sort((j,at)=>j.start-at.start);let gt=0;for(let j=1;j<X.length;j++){let at=X[gt],Et=X[j],wt=at.start+at.count,lt=qt(Et.start,v.width,4),kt=qt(at.start,v.width,4);Et.start<=wt+1&&lt===kt&&qt(Et.start+Et.count-1,v.width,4)===lt?at.count=Math.max(at.count,Et.start+Et.count-at.start):(++gt,X[gt]=Et)}X.length=gt+1;let nt=n.getParameter(n.UNPACK_ROW_LENGTH),St=n.getParameter(n.UNPACK_SKIP_PIXELS),yt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let j=0,at=X.length;j<at;j++){let Et=X[j],wt=Math.floor(Et.start/4),lt=Math.ceil(Et.count/4),kt=wt%v.width,L=Math.floor(wt/v.width),it=lt,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),e.texSubImage2D(n.TEXTURE_2D,0,kt,L,it,rt,N,W,v.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,St),n.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function Y(w,v,N){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);let Z=Xt(w,v),X=v.source;e.bindTexture(W,w.__webglTexture,n.TEXTURE0+N);let gt=i.get(X);if(X.version!==gt.__version||Z===!0){e.activeTexture(n.TEXTURE0+N);let nt=$t.getPrimaries($t.workingColorSpace),St=v.colorSpace===hn?null:$t.getPrimaries(v.colorSpace),yt=v.colorSpace===hn||nt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let j=x(v.image,!1,s.maxTextureSize);j=Kt(v,j);let at=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),wt=y(v.internalFormat,at,Et,v.colorSpace,v.isVideoTexture);Lt(W,v);let lt,kt=v.mipmaps,L=v.isVideoTexture!==!0,it=gt.__version===void 0||Z===!0,rt=X.dataReady,mt=R(v,j);if(v.isDepthTexture)wt=S(v.format===Vs,v.type),it&&(L?e.texStorage2D(n.TEXTURE_2D,1,wt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,wt,j.width,j.height,0,at,Et,null));else if(v.isDataTexture)if(kt.length>0){L&&it&&e.texStorage2D(n.TEXTURE_2D,mt,wt,kt[0].width,kt[0].height);for(let Q=0,J=kt.length;Q<J;Q++)lt=kt[Q],L?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,lt.width,lt.height,at,Et,lt.data):e.texImage2D(n.TEXTURE_2D,Q,wt,lt.width,lt.height,0,at,Et,lt.data);v.generateMipmaps=!1}else L?(it&&e.texStorage2D(n.TEXTURE_2D,mt,wt,j.width,j.height),rt&&Jt(v,j,at,Et)):e.texImage2D(n.TEXTURE_2D,0,wt,j.width,j.height,0,at,Et,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,wt,kt[0].width,kt[0].height,j.depth);for(let Q=0,J=kt.length;Q<J;Q++)if(lt=kt[Q],v.format!==xi)if(at!==null)if(L){if(rt)if(v.layerUpdates.size>0){let bt=Ql(lt.width,lt.height,v.format,v.type);for(let Nt of v.layerUpdates){let fe=lt.data.subarray(Nt*bt/lt.data.BYTES_PER_ELEMENT,(Nt+1)*bt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Nt,lt.width,lt.height,1,at,fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,j.depth,at,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,wt,lt.width,lt.height,j.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,j.depth,at,Et,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,wt,lt.width,lt.height,j.depth,0,at,Et,lt.data)}else{L&&it&&e.texStorage2D(n.TEXTURE_2D,mt,wt,kt[0].width,kt[0].height);for(let Q=0,J=kt.length;Q<J;Q++)lt=kt[Q],v.format!==xi?at!==null?L?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,lt.width,lt.height,at,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,wt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,lt.width,lt.height,at,Et,lt.data):e.texImage2D(n.TEXTURE_2D,Q,wt,lt.width,lt.height,0,at,Et,lt.data)}else if(v.isDataArrayTexture)if(L){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,wt,j.width,j.height,j.depth),rt)if(v.layerUpdates.size>0){let Q=Ql(j.width,j.height,v.format,v.type);for(let J of v.layerUpdates){let bt=j.data.subarray(J*Q/j.data.BYTES_PER_ELEMENT,(J+1)*Q/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,j.width,j.height,1,at,Et,bt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,at,Et,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,j.width,j.height,j.depth,0,at,Et,j.data);else if(v.isData3DTexture)L?(it&&e.texStorage3D(n.TEXTURE_3D,mt,wt,j.width,j.height,j.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,at,Et,j.data)):e.texImage3D(n.TEXTURE_3D,0,wt,j.width,j.height,j.depth,0,at,Et,j.data);else if(v.isFramebufferTexture){if(it)if(L)e.texStorage2D(n.TEXTURE_2D,mt,wt,j.width,j.height);else{let Q=j.width,J=j.height;for(let bt=0;bt<mt;bt++)e.texImage2D(n.TEXTURE_2D,bt,wt,Q,J,0,at,Et,null),Q>>=1,J>>=1}}else if(kt.length>0){if(L&&it){let Q=te(kt[0]);e.texStorage2D(n.TEXTURE_2D,mt,wt,Q.width,Q.height)}for(let Q=0,J=kt.length;Q<J;Q++)lt=kt[Q],L?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,at,Et,lt):e.texImage2D(n.TEXTURE_2D,Q,wt,at,Et,lt);v.generateMipmaps=!1}else if(L){if(it){let Q=te(j);e.texStorage2D(n.TEXTURE_2D,mt,wt,Q.width,Q.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Et,j)}else e.texImage2D(n.TEXTURE_2D,0,wt,at,Et,j);m(v)&&p(W),gt.__version=X.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function $(w,v,N){if(v.image.length!==6)return;let W=Xt(w,v),Z=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+N);let X=i.get(Z);if(Z.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+N);let gt=$t.getPrimaries($t.workingColorSpace),nt=v.colorSpace===hn?null:$t.getPrimaries(v.colorSpace),St=v.colorSpace===hn||gt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let yt=v.isCompressedTexture||v.image[0].isCompressedTexture,j=v.image[0]&&v.image[0].isDataTexture,at=[];for(let J=0;J<6;J++)!yt&&!j?at[J]=x(v.image[J],!0,s.maxCubemapSize):at[J]=j?v.image[J].image:v.image[J],at[J]=Kt(v,at[J]);let Et=at[0],wt=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),kt=y(v.internalFormat,wt,lt,v.colorSpace),L=v.isVideoTexture!==!0,it=X.__version===void 0||W===!0,rt=Z.dataReady,mt=R(v,Et);Lt(n.TEXTURE_CUBE_MAP,v);let Q;if(yt){L&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,kt,Et.width,Et.height);for(let J=0;J<6;J++){Q=at[J].mipmaps;for(let bt=0;bt<Q.length;bt++){let Nt=Q[bt];v.format!==xi?wt!==null?L?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt,0,0,Nt.width,Nt.height,wt,Nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt,kt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt,0,0,Nt.width,Nt.height,wt,lt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt,kt,Nt.width,Nt.height,0,wt,lt,Nt.data)}}}else{if(Q=v.mipmaps,L&&it){Q.length>0&&mt++;let J=te(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,kt,J.width,J.height)}for(let J=0;J<6;J++)if(j){L?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,at[J].width,at[J].height,wt,lt,at[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,at[J].width,at[J].height,0,wt,lt,at[J].data);for(let bt=0;bt<Q.length;bt++){let fe=Q[bt].image[J].image;L?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt+1,0,0,fe.width,fe.height,wt,lt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt+1,kt,fe.width,fe.height,0,wt,lt,fe.data)}}else{L?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt,lt,at[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,wt,lt,at[J]);for(let bt=0;bt<Q.length;bt++){let Nt=Q[bt];L?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt+1,0,0,wt,lt,Nt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,bt+1,kt,wt,lt,Nt.image[J])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),X.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function dt(w,v,N,W,Z,X){let gt=r.convert(N.format,N.colorSpace),nt=r.convert(N.type),St=y(N.internalFormat,gt,nt,N.colorSpace),yt=i.get(v),j=i.get(N);if(j.__renderTarget=v,!yt.__hasExternalTextures){let at=Math.max(1,v.width>>X),Et=Math.max(1,v.height>>X);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,St,at,Et,v.depth,0,gt,nt,null):e.texImage2D(Z,X,St,at,Et,0,gt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),_t(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,j.__webglTexture,0,de(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,j.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(w,v,N){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let W=v.depthTexture,Z=W&&W.isDepthTexture?W.type:null,X=S(v.stencilBuffer,Z),gt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=de(v);_t(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,X,v.width,v.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,w)}else{let W=v.textures;for(let Z=0;Z<W.length;Z++){let X=W[Z],gt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),St=y(X.internalFormat,gt,nt,X.colorSpace),yt=de(v);N&&_t(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,St,v.width,v.height):_t(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,St,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,St,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let Z=W.__webglTexture,X=de(v);if(v.depthTexture.format===Cs)_t(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(v.depthTexture.format===Vs)_t(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ft(w){let v=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let W=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=W}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let W=w.texture.mipmaps;W&&W.length>0?pt(v.__webglFramebuffer[0],w):pt(v.__webglFramebuffer,w)}else if(N){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),Pt(v.__webglDepthbuffer[W],w,!1);else{let Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}else{let W=w.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Pt(v.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(w,v,N){let W=i.get(w);v!==void 0&&dt(W.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ft(w)}function C(w){let v=w.texture,N=i.get(w),W=i.get(v);w.addEventListener("dispose",P);let Z=w.textures,X=w.isWebGLCubeRenderTarget===!0,gt=Z.length>1;if(gt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[nt]=[];for(let St=0;St<v.mipmaps.length;St++)N.__webglFramebuffer[nt][St]=n.createFramebuffer()}else N.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let nt=0;nt<v.mipmaps.length;nt++)N.__webglFramebuffer[nt]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(gt)for(let nt=0,St=Z.length;nt<St;nt++){let yt=i.get(Z[nt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&_t(w)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let nt=0;nt<Z.length;nt++){let St=Z[nt];N.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[nt]);let yt=r.convert(St.format,St.colorSpace),j=r.convert(St.type),at=y(St.internalFormat,yt,j,St.colorSpace,w.isXRRenderTarget===!0),Et=de(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,at,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,N.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,v);for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)dt(N.__webglFramebuffer[nt][St],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St);else dt(N.__webglFramebuffer[nt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let nt=0,St=Z.length;nt<St;nt++){let yt=Z[nt],j=i.get(yt),at=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(at=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),Lt(at,yt),dt(N.__webglFramebuffer,w,yt,n.COLOR_ATTACHMENT0+nt,at,0),m(yt)&&p(at)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(nt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,W.__webglTexture),Lt(nt,v),v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)dt(N.__webglFramebuffer[St],w,v,n.COLOR_ATTACHMENT0,nt,St);else dt(N.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,nt,0);m(v)&&p(nt),e.unbindTexture()}w.depthBuffer&&Ft(w)}function ue(w){let v=w.textures;for(let N=0,W=v.length;N<W;N++){let Z=v[N];if(m(Z)){let X=E(w),gt=i.get(Z).__webglTexture;e.bindTexture(X,gt),p(X),e.unbindTexture()}}}let xt=[],Rt=[];function vt(w){if(w.samples>0){if(_t(w)===!1){let v=w.textures,N=w.width,W=w.height,Z=n.COLOR_BUFFER_BIT,X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(w),nt=v.length>1;if(nt)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let St=w.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let j=i.get(v[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,N,W,0,0,N,W,Z,n.NEAREST),l===!0&&(xt.length=0,Rt.length=0,xt.push(n.COLOR_ATTACHMENT0+yt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(xt.push(X),Rt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let j=i.get(v[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function de(w){return Math.min(s.maxSamples,w.samples)}function _t(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Kt(w,v){let N=w.colorSpace,W=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==qn&&N!==hn&&($t.getTransfer(N)===ne?(W!==xi||Z!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=ge,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t}function Mg(n,t){function e(i,s=hn){let r,a=$t.getTransfer(s);if(i===Gi)return n.UNSIGNED_BYTE;if(i===Ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zl)return n.BYTE;if(i===Vl)return n.SHORT;if(i===Bs)return n.UNSIGNED_SHORT;if(i===Ja)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===ks)return n.HALF_FLOAT;if(i===Wl)return n.ALPHA;if(i===Xl)return n.RGB;if(i===xi)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Tr)return n.RED;if(i===ja)return n.RED_INTEGER;if(i===ql)return n.RG;if(i===Qa)return n.RG_INTEGER;if(i===to)return n.RGBA_INTEGER;if(i===Er||i===Ar||i===Cr||i===Rr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===io||i===no||i===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===So||i===wo||i===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===So)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eo||i===Ao||i===Co||i===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:bg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends on{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new dc,p={},E=e.getContextAttributes(),y=null,S=null,R=[],A=[],P=new zt,T=null,M=new Be;M.viewport=new Me;let b=new Be;b.viewport=new Me;let I=[M,b],O=new Ba,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=R[Y];return $===void 0&&($=new Us,R[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=R[Y];return $===void 0&&($=new Us,R[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=R[Y];return $===void 0&&($=new Us,R[Y]=$),$.getHandSpace()};function q(Y){let $=A.indexOf(Y.inputSource);if($===-1)return;let dt=R[$];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||a),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<R.length;Y++){let $=A[Y];$!==null&&(A[Y]=null,R[Y].disconnect($))}k=null,H=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(y),f=null,d=null,u=null,s=null,S=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Pt=null,pt=null;E.depth&&(pt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=E.stencil?Vs:Cs,Pt=E.stencil?zs:Cn);let Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ki(d.textureWidth,d.textureHeight,{format:xi,type:Gi,depthTexture:new _r(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ki(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let $=0;$<Y.removed.length;$++){let dt=Y.removed[$],Pt=A.indexOf(dt);Pt>=0&&(A[Pt]=null,R[Pt].disconnect(dt))}for(let $=0;$<Y.added.length;$++){let dt=Y.added[$],Pt=A.indexOf(dt);if(Pt===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=A.length){A.push(dt),Pt=Ft;break}else if(A[Ft]===null){A[Ft]=dt,Pt=Ft;break}if(Pt===-1)break}let pt=R[Pt];pt&&pt.connect(dt)}}let B=new F,et=new F;function st(Y,$,dt){B.setFromMatrixPosition($.matrixWorld),et.setFromMatrixPosition(dt.matrixWorld);let Pt=B.distanceTo(et),pt=$.projectionMatrix.elements,Ft=dt.projectionMatrix.elements,ge=pt[14]/(pt[10]-1),C=pt[14]/(pt[10]+1),ue=(pt[9]+1)/pt[5],xt=(pt[9]-1)/pt[5],Rt=(pt[8]-1)/pt[0],vt=(Ft[8]+1)/Ft[0],de=ge*Rt,_t=ge*vt,Ot=Pt/(-Rt+vt),Kt=Ot*-Rt;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Kt),Y.translateZ(Ot),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),pt[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let te=ge+Ot,w=C+Ot,v=de-Kt,N=_t+(Pt-Kt),W=ue*C/w*te,Z=xt*C/w*te;Y.projectionMatrix.makePerspective(v,N,W,Z,te,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),O.near=b.near=M.near=$,O.far=b.far=M.far=dt,(k!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,H=O.far),O.layers.mask=Y.layers.mask|6,M.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Pt=Y.parent,pt=O.cameras;ht(O,Pt);for(let Ft=0;Ft<pt.length;Ft++)ht(pt[Ft],Pt);pt.length===2?st(O,M,b):O.projectionMatrix.copy(M.projectionMatrix),Lt(Y,O,Pt)};function Lt(Y,$,dt){dt===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=va*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let Xt=null;function qt(Y,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Pt=!1;dt.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let C=0;C<dt.length;C++){let ue=dt[C],xt=null;if(f!==null)xt=f.getViewport(ue);else{let vt=u.getViewSubImage(d,ue);xt=vt.viewport,C===0&&(t.setRenderTargetTextures(S,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(S))}let Rt=I[C];Rt===void 0&&(Rt=new Be,Rt.layers.enable(C),Rt.viewport=new Me,I[C]=Rt),Rt.matrix.fromArray(ue.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(ue.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(xt.x,xt.y,xt.width,xt.height),C===0&&(O.matrix.copy(Rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(Rt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(dt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<dt.length;C++){let ue=dt[C].camera;if(ue){let xt=p[ue];xt||(xt=new yr,p[ue]=xt);let Rt=u.getCameraImage(ue);xt.sourceTexture=Rt}}}}for(let dt=0;dt<R.length;dt++){let Pt=A[dt],pt=R[dt];Pt!==null&&pt!==void 0&&pt.update(Pt,$,c||a)}Xt&&Xt(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let Jt=new Mu;Jt.setAnimationLoop(qt),this.setAnimationLoop=function(Y){Xt=Y},this.dispose=function(){}}},jn=new gi,wg=new xe;function Tg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Kl(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,y,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),y=E.envMap,S=E.envMapRotation;y&&(m.envMap.value=y,jn.copy(S),jn.x*=-1,jn.y*=-1,jn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),m.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(jn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Eg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){let S=y.program;i.uniformBlockBinding(E,S)}function c(E,y){let S=s[E.id];S===void 0&&(g(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));let R=y.program;i.updateUBOMapping(E,R);let A=t.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let y=u();E.__bindingPointIndex=y;let S=n.createBuffer(),R=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=s[E.id],S=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=S.length;A<P;A++){let T=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,b=T.length;M<b;M++){let I=T[M];if(f(I,A,M,R)===!0){let O=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],H=0;for(let q=0;q<k.length;q++){let G=k[q],K=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+H,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,y,S,R){let A=E.value,P=y+"_"+S;if(R[P]===void 0)return typeof A=="number"||typeof A=="boolean"?R[P]=A:R[P]=A.clone(),!0;{let T=R[P];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return R[P]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(E){let y=E.uniforms,S=0,R=16;for(let P=0,T=y.length;P<T;P++){let M=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,I=M.length;b<I;b++){let O=M[b],k=Array.isArray(O.value)?O.value:[O.value];for(let H=0,q=k.length;H<q;H++){let G=k[H],K=x(G),B=S%R,et=B%K.boundary,st=B+et;S+=et,st!==0&&R-st<K.storage&&(S+=R-st),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=K.storage}}}let A=S%R;return A>0&&(S+=R-A),E.__size=S,E.__cache={},this}function x(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){let y=E.target;y.removeEventListener("dispose",m);let S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Uo=class{constructor(t={}){let{canvas:e=qh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1;this._outputColorSpace=ai;let A=0,P=0,T=null,M=-1,b=null,I=new Me,O=new Me,k=null,H=new Zt(0),q=0,G=e.width,K=e.height,B=1,et=null,st=null,ht=new Me(0,0,G,K),Lt=new Me(0,0,G,K),Xt=!1,qt=new xr,Jt=!1,Y=!1,$=new xe,dt=new F,Pt=new Me,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function ge(){return T===null?B:1}let C=i;function ue(_,D){return e.getContext(_,D)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),C===null){let D="webgl2";if(C=ue(D,_),C===null)throw ue(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let xt,Rt,vt,de,_t,Ot,Kt,te,w,v,N,W,Z,X,gt,nt,St,yt,j,at,Et,wt,lt,kt;function L(){xt=new Wm(C),xt.init(),wt=new Mg(C,xt),Rt=new Om(C,xt,t,wt),vt=new _g(C,xt),Rt.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),de=new Ym(C),_t=new ag,Ot=new yg(C,xt,vt,_t,Rt,wt,de),Kt=new km(S),te=new Gm(S),w=new jd(C),lt=new Nm(C,w),v=new Xm(C,w,de,lt),N=new Jm(C,v,w,de),j=new Zm(C,Rt,Ot),nt=new Bm(_t),W=new rg(S,Kt,te,xt,Rt,lt,nt),Z=new Tg(S,_t),X=new lg,gt=new pg(xt),yt=new Um(S,Kt,te,vt,N,f,l),St=new xg(S,N,Rt),kt=new Eg(C,de,Rt,vt),at=new Fm(C,xt,de),Et=new qm(C,xt,de),de.programs=W.programs,S.capabilities=Rt,S.extensions=xt,S.properties=_t,S.renderLists=X,S.shadowMap=St,S.state=vt,S.info=de}L();let it=new fc(S,C);this.xr=it,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let _=xt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=xt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(_){_!==void 0&&(B=_,this.setSize(G,K,!1))},this.getSize=function(_){return _.set(G,K)},this.setSize=function(_,D,z=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,K=D,e.width=Math.floor(_*B),e.height=Math.floor(D*B),z===!0&&(e.style.width=_+"px",e.style.height=D+"px"),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(G*B,K*B).floor()},this.setDrawingBufferSize=function(_,D,z){G=_,K=D,B=z,e.width=Math.floor(_*z),e.height=Math.floor(D*z),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(ht)},this.setViewport=function(_,D,z,V){_.isVector4?ht.set(_.x,_.y,_.z,_.w):ht.set(_,D,z,V),vt.viewport(I.copy(ht).multiplyScalar(B).round())},this.getScissor=function(_){return _.copy(Lt)},this.setScissor=function(_,D,z,V){_.isVector4?Lt.set(_.x,_.y,_.z,_.w):Lt.set(_,D,z,V),vt.scissor(O.copy(Lt).multiplyScalar(B).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(_){vt.setScissorTest(Xt=_)},this.setOpaqueSort=function(_){et=_},this.setTransparentSort=function(_){st=_},this.getClearColor=function(_){return _.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,z=!0){let V=0;if(_){let U=!1;if(T!==null){let tt=T.texture.format;U=tt===to||tt===Qa||tt===ja}if(U){let tt=T.texture.type,ut=tt===Gi||tt===Cn||tt===Bs||tt===zs||tt===Ka||tt===$a,Mt=yt.getClearColor(),ft=yt.getClearAlpha(),It=Mt.r,Dt=Mt.g,Tt=Mt.b;ut?(g[0]=It,g[1]=Dt,g[2]=Tt,g[3]=ft,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=It,x[1]=Dt,x[2]=Tt,x[3]=ft,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}D&&(V|=C.DEPTH_BUFFER_BIT),z&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),yt.dispose(),X.dispose(),gt.dispose(),_t.dispose(),Kt.dispose(),te.dispose(),N.dispose(),lt.dispose(),kt.dispose(),W.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ni),it.removeEventListener("sessionend",Dc),On.stop()};function rt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let _=de.autoReset,D=St.enabled,z=St.autoUpdate,V=St.needsUpdate,U=St.type;L(),de.autoReset=_,St.enabled=D,St.autoUpdate=z,St.needsUpdate=V,St.type=U}function Q(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function J(_){let D=_.target;D.removeEventListener("dispose",J),bt(D)}function bt(_){Nt(_),_t.remove(_)}function Nt(_){let D=_t.get(_).programs;D!==void 0&&(D.forEach(function(z){W.releaseProgram(z)}),_.isShaderMaterial&&W.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,z,V,U,tt){D===null&&(D=pt);let ut=U.isMesh&&U.matrixWorld.determinant()<0,Mt=fd(_,D,z,V,U);vt.setMaterial(V,ut);let ft=z.index,It=1;if(V.wireframe===!0){if(ft=v.getWireframeAttribute(z),ft===void 0)return;It=2}let Dt=z.drawRange,Tt=z.attributes.position,Wt=Dt.start*It,re=(Dt.start+Dt.count)*It;tt!==null&&(Wt=Math.max(Wt,tt.start*It),re=Math.min(re,(tt.start+tt.count)*It)),ft!==null?(Wt=Math.max(Wt,0),re=Math.min(re,ft.count)):Tt!=null&&(Wt=Math.max(Wt,0),re=Math.min(re,Tt.count));let ye=re-Wt;if(ye<0||ye===1/0)return;lt.setup(U,V,Mt,z,ft);let pe,le=at;if(ft!==null&&(pe=w.get(ft),le=Et,le.setIndex(pe)),U.isMesh)V.wireframe===!0?(vt.setLineWidth(V.wireframeLinewidth*ge()),le.setMode(C.LINES)):le.setMode(C.TRIANGLES);else if(U.isLine){let At=V.linewidth;At===void 0&&(At=1),vt.setLineWidth(At*ge()),U.isLineSegments?le.setMode(C.LINES):U.isLineLoop?le.setMode(C.LINE_LOOP):le.setMode(C.LINE_STRIP)}else U.isPoints?le.setMode(C.POINTS):U.isSprite&&le.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))le.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let At=U._multiDrawStarts,ve=U._multiDrawCounts,Qt=U._multiDrawCount,ii=ft?w.get(ft).bytesPerElement:1,ls=_t.get(V).currentProgram.getUniforms();for(let ni=0;ni<Qt;ni++)ls.setValue(C,"_gl_DrawID",ni),le.render(At[ni]/ii,ve[ni])}else if(U.isInstancedMesh)le.renderInstances(Wt,ye,U.count);else if(z.isInstancedBufferGeometry){let At=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ve=Math.min(z.instanceCount,At);le.renderInstances(Wt,ye,ve)}else le.render(Wt,ye)};function fe(_,D,z){_.transparent===!0&&_.side===je&&_.forceSinglePass===!1?(_.side=Xe,_.needsUpdate=!0,Gr(_,D,z),_.side=an,_.needsUpdate=!0,Gr(_,D,z),_.side=je):Gr(_,D,z)}this.compile=function(_,D,z=null){z===null&&(z=_),p=gt.get(z),p.init(D),y.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),_!==z&&_.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let V=new Set;return _.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let tt=U.material;if(tt)if(Array.isArray(tt))for(let ut=0;ut<tt.length;ut++){let Mt=tt[ut];fe(Mt,z,U),V.add(Mt)}else fe(tt,z,U),V.add(tt)}),p=y.pop(),V},this.compileAsync=function(_,D,z=null){let V=this.compile(_,D,z);return new Promise(U=>{function tt(){if(V.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){U(_);return}setTimeout(tt,10)}xt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ee=null;function $i(_){ee&&ee(_)}function Ni(){On.stop()}function Dc(){On.start()}let On=new Mu;On.setAnimationLoop($i),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(_){ee=_,it.setAnimationLoop(_),_===null?On.stop():On.start()},it.addEventListener("sessionstart",Ni),it.addEventListener("sessionend",Dc),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,D,T),p=gt.get(_,y.length),p.init(D),y.push(p),$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),qt.setFromProjectionMatrix($,Ti,D.reversedDepth),Y=this.localClippingEnabled,Jt=nt.init(this.clippingPlanes,Y),m=X.get(_,E.length),m.init(),E.push(m),it.enabled===!0&&it.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&nl(tt,D,-1/0,S.sortObjects)}nl(_,D,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(et,st),Ft=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ft&&yt.addToRenderList(m,_),this.info.render.frame++,Jt===!0&&nt.beginShadows();let z=p.state.shadowsArray;St.render(z,_,D),Jt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let tt=D.cameras;if(U.length>0)for(let ut=0,Mt=tt.length;ut<Mt;ut++){let ft=tt[ut];Nc(V,U,_,ft)}Ft&&yt.render(_);for(let ut=0,Mt=tt.length;ut<Mt;ut++){let ft=tt[ut];Uc(m,_,ft,ft.viewport)}}else U.length>0&&Nc(V,U,_,D),Ft&&yt.render(_),Uc(m,_,D);T!==null&&P===0&&(Ot.updateMultisampleRenderTarget(T),Ot.updateRenderTargetMipmap(T)),_.isScene===!0&&_.onAfterRender(S,_,D),lt.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Jt===!0&&nt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function nl(_,D,z,V){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||qt.intersectsSprite(_)){V&&Pt.setFromMatrixPosition(_.matrixWorld).applyMatrix4($);let ut=N.update(_),Mt=_.material;Mt.visible&&m.push(_,ut,Mt,z,Pt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||qt.intersectsObject(_))){let ut=N.update(_),Mt=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pt.copy(_.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Pt.copy(ut.boundingSphere.center)),Pt.applyMatrix4(_.matrixWorld).applyMatrix4($)),Array.isArray(Mt)){let ft=ut.groups;for(let It=0,Dt=ft.length;It<Dt;It++){let Tt=ft[It],Wt=Mt[Tt.materialIndex];Wt&&Wt.visible&&m.push(_,ut,Wt,z,Pt.z,Tt)}}else Mt.visible&&m.push(_,ut,Mt,z,Pt.z,null)}}let tt=_.children;for(let ut=0,Mt=tt.length;ut<Mt;ut++)nl(tt[ut],D,z,V)}function Uc(_,D,z,V){let U=_.opaque,tt=_.transmissive,ut=_.transparent;p.setupLightsView(z),Jt===!0&&nt.setGlobalState(S.clippingPlanes,z),V&&vt.viewport(I.copy(V)),U.length>0&&Hr(U,D,z),tt.length>0&&Hr(tt,D,z),ut.length>0&&Hr(ut,D,z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Nc(_,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new ki(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?ks:Gi,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let tt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||I;tt.setSize(ut.z*S.transmissionResolutionScale,ut.w*S.transmissionResolutionScale);let Mt=S.getRenderTarget(),ft=S.getActiveCubeFace(),It=S.getActiveMipmapLevel();S.setRenderTarget(tt),S.getClearColor(H),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Ft&&yt.render(z);let Dt=S.toneMapping;S.toneMapping=cn;let Tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Jt===!0&&nt.setGlobalState(S.clippingPlanes,V),Hr(_,z,V),Ot.updateMultisampleRenderTarget(tt),Ot.updateRenderTargetMipmap(tt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let re=0,ye=D.length;re<ye;re++){let pe=D[re],le=pe.object,At=pe.geometry,ve=pe.material,Qt=pe.group;if(ve.side===je&&le.layers.test(V.layers)){let ii=ve.side;ve.side=Xe,ve.needsUpdate=!0,Fc(le,z,V,At,ve,Qt),ve.side=ii,ve.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ot.updateMultisampleRenderTarget(tt),Ot.updateRenderTargetMipmap(tt))}S.setRenderTarget(Mt,ft,It),S.setClearColor(H,q),Tt!==void 0&&(V.viewport=Tt),S.toneMapping=Dt}function Hr(_,D,z){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,tt=_.length;U<tt;U++){let ut=_[U],Mt=ut.object,ft=ut.geometry,It=ut.group,Dt=ut.material;Dt.allowOverride===!0&&V!==null&&(Dt=V),Mt.layers.test(z.layers)&&Fc(Mt,D,z,ft,Dt,It)}}function Fc(_,D,z,V,U,tt){_.onBeforeRender(S,D,z,V,U,tt),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),U.onBeforeRender(S,D,z,V,_,tt),U.transparent===!0&&U.side===je&&U.forceSinglePass===!1?(U.side=Xe,U.needsUpdate=!0,S.renderBufferDirect(z,D,V,U,_,tt),U.side=an,U.needsUpdate=!0,S.renderBufferDirect(z,D,V,U,_,tt),U.side=je):S.renderBufferDirect(z,D,V,U,_,tt),_.onAfterRender(S,D,z,V,U,tt)}function Gr(_,D,z){D.isScene!==!0&&(D=pt);let V=_t.get(_),U=p.state.lights,tt=p.state.shadowsArray,ut=U.state.version,Mt=W.getParameters(_,U.state,tt,D,z),ft=W.getProgramCacheKey(Mt),It=V.programs;V.environment=_.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(_.isMeshStandardMaterial?te:Kt).get(_.envMap||V.environment),V.envMapRotation=V.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,It===void 0&&(_.addEventListener("dispose",J),It=new Map,V.programs=It);let Dt=It.get(ft);if(Dt!==void 0){if(V.currentProgram===Dt&&V.lightsStateVersion===ut)return Bc(_,Mt),Dt}else Mt.uniforms=W.getUniforms(_),_.onBeforeCompile(Mt,S),Dt=W.acquireProgram(Mt,ft),It.set(ft,Dt),V.uniforms=Mt.uniforms;let Tt=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Tt.clippingPlanes=nt.uniform),Bc(_,Mt),V.needsLights=md(_),V.lightsStateVersion=ut,V.needsLights&&(Tt.ambientLightColor.value=U.state.ambient,Tt.lightProbe.value=U.state.probe,Tt.directionalLights.value=U.state.directional,Tt.directionalLightShadows.value=U.state.directionalShadow,Tt.spotLights.value=U.state.spot,Tt.spotLightShadows.value=U.state.spotShadow,Tt.rectAreaLights.value=U.state.rectArea,Tt.ltc_1.value=U.state.rectAreaLTC1,Tt.ltc_2.value=U.state.rectAreaLTC2,Tt.pointLights.value=U.state.point,Tt.pointLightShadows.value=U.state.pointShadow,Tt.hemisphereLights.value=U.state.hemi,Tt.directionalShadowMap.value=U.state.directionalShadowMap,Tt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Tt.spotShadowMap.value=U.state.spotShadowMap,Tt.spotLightMatrix.value=U.state.spotLightMatrix,Tt.spotLightMap.value=U.state.spotLightMap,Tt.pointShadowMap.value=U.state.pointShadowMap,Tt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Dt,V.uniformsList=null,Dt}function Oc(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Ws.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Bc(_,D){let z=_t.get(_);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function fd(_,D,z,V,U){D.isScene!==!0&&(D=pt),Ot.resetTextureUnits();let tt=D.fog,ut=V.isMeshStandardMaterial?D.environment:null,Mt=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qn,ft=(V.isMeshStandardMaterial?te:Kt).get(V.envMap||ut),It=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Dt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!z.morphAttributes.position,Wt=!!z.morphAttributes.normal,re=!!z.morphAttributes.color,ye=cn;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ye=S.toneMapping);let pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=pe!==void 0?pe.length:0,At=_t.get(V),ve=p.state.lights;if(Jt===!0&&(Y===!0||_!==b)){let Ge=_===b&&V.id===M;nt.setState(V,_,Ge)}let Qt=!1;V.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ve.state.version||At.outputColorSpace!==Mt||U.isBatchedMesh&&At.batching===!1||!U.isBatchedMesh&&At.batching===!0||U.isBatchedMesh&&At.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&At.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&At.instancing===!1||!U.isInstancedMesh&&At.instancing===!0||U.isSkinnedMesh&&At.skinning===!1||!U.isSkinnedMesh&&At.skinning===!0||U.isInstancedMesh&&At.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&At.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&At.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&At.instancingMorph===!1&&U.morphTexture!==null||At.envMap!==ft||V.fog===!0&&At.fog!==tt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==It||At.vertexTangents!==Dt||At.morphTargets!==Tt||At.morphNormals!==Wt||At.morphColors!==re||At.toneMapping!==ye||At.morphTargetsCount!==le)&&(Qt=!0):(Qt=!0,At.__version=V.version);let ii=At.currentProgram;Qt===!0&&(ii=Gr(V,D,U));let ls=!1,ni=!1,Js=!1,_e=ii.getUniforms(),fi=At.uniforms;if(vt.useProgram(ii.program)&&(ls=!0,ni=!0,Js=!0),V.id!==M&&(M=V.id,ni=!0),ls||b!==_){vt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),_e.setValue(C,"projectionMatrix",_.projectionMatrix),_e.setValue(C,"viewMatrix",_.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(C,dt.setFromMatrixPosition(_.matrixWorld)),Rt.logarithmicDepthBuffer&&_e.setValue(C,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_e.setValue(C,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,ni=!0,Js=!0)}if(U.isSkinnedMesh){_e.setOptional(C,U,"bindMatrix"),_e.setOptional(C,U,"bindMatrixInverse");let Ge=U.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),_e.setValue(C,"boneTexture",Ge.boneTexture,Ot))}U.isBatchedMesh&&(_e.setOptional(C,U,"batchingTexture"),_e.setValue(C,"batchingTexture",U._matricesTexture,Ot),_e.setOptional(C,U,"batchingIdTexture"),_e.setValue(C,"batchingIdTexture",U._indirectTexture,Ot),_e.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&_e.setValue(C,"batchingColorTexture",U._colorsTexture,Ot));let pi=z.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&j.update(U,z,ii),(ni||At.receiveShadow!==U.receiveShadow)&&(At.receiveShadow=U.receiveShadow,_e.setValue(C,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(fi.envMap.value=ft,fi.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(fi.envMapIntensity.value=D.environmentIntensity),ni&&(_e.setValue(C,"toneMappingExposure",S.toneMappingExposure),At.needsLights&&pd(fi,Js),tt&&V.fog===!0&&Z.refreshFogUniforms(fi,tt),Z.refreshMaterialUniforms(fi,V,B,K,p.state.transmissionRenderTarget[_.id]),Ws.upload(C,Oc(At),fi,Ot)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ws.upload(C,Oc(At),fi,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_e.setValue(C,"center",U.center),_e.setValue(C,"modelViewMatrix",U.modelViewMatrix),_e.setValue(C,"normalMatrix",U.normalMatrix),_e.setValue(C,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ge=V.uniformsGroups;for(let Je=0,sl=Ge.length;Je<sl;Je++){let Bn=Ge[Je];kt.update(Bn,ii),kt.bind(Bn,ii)}}return ii}function pd(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function md(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(_,D,z){let V=_t.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),_t.get(_.texture).__webglTexture=D,_t.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let z=_t.get(_);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0};let gd=C.createFramebuffer();this.setRenderTarget=function(_,D=0,z=0){T=_,A=D,P=z;let V=!0,U=null,tt=!1,ut=!1;if(_){let ft=_t.get(_);if(ft.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(_);else if(ft.__hasExternalTextures)Ot.rebindTextures(_,_t.get(_.texture).__webglTexture,_t.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Tt=_.depthTexture;if(ft.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(_.width!==Tt.image.width||_.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(_)}}let It=_.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);let Dt=_t.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?U=Dt[D][z]:U=Dt[D],tt=!0):_.samples>0&&Ot.useMultisampledRTT(_)===!1?U=_t.get(_).__webglMultisampledFramebuffer:Array.isArray(Dt)?U=Dt[z]:U=Dt,I.copy(_.viewport),O.copy(_.scissor),k=_.scissorTest}else I.copy(ht).multiplyScalar(B).floor(),O.copy(Lt).multiplyScalar(B).floor(),k=Xt;if(z!==0&&(U=gd),vt.bindFramebuffer(C.FRAMEBUFFER,U)&&V&&vt.drawBuffers(_,U),vt.viewport(I),vt.scissor(O),vt.setScissorTest(k),tt){let ft=_t.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,z)}else if(ut){let ft=D;for(let It=0;It<_.textures.length;It++){let Dt=_t.get(_.textures[It]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+It,Dt.__webglTexture,z,ft)}}else if(_!==null&&z!==0){let ft=_t.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(_,D,z,V,U,tt,ut,Mt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=_t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft){vt.bindFramebuffer(C.FRAMEBUFFER,ft);try{let It=_.textures[Mt],Dt=It.format,Tt=It.type;if(!Rt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-V&&z>=0&&z<=_.height-U&&(_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt),C.readPixels(D,z,V,U,wt.convert(Dt),wt.convert(Tt),tt))}finally{let It=T!==null?_t.get(T).__webglFramebuffer:null;vt.bindFramebuffer(C.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(_,D,z,V,U,tt,ut,Mt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=_t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft)if(D>=0&&D<=_.width-V&&z>=0&&z<=_.height-U){vt.bindFramebuffer(C.FRAMEBUFFER,ft);let It=_.textures[Mt],Dt=It.format,Tt=It.type;if(!Rt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Wt),C.bufferData(C.PIXEL_PACK_BUFFER,tt.byteLength,C.STREAM_READ),_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt),C.readPixels(D,z,V,U,wt.convert(Dt),wt.convert(Tt),0);let re=T!==null?_t.get(T).__webglFramebuffer:null;vt.bindFramebuffer(C.FRAMEBUFFER,re);let ye=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Yh(C,ye,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Wt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,tt),C.deleteBuffer(Wt),C.deleteSync(ye),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,z=0){let V=Math.pow(2,-z),U=Math.floor(_.image.width*V),tt=Math.floor(_.image.height*V),ut=D!==null?D.x:0,Mt=D!==null?D.y:0;Ot.setTexture2D(_,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,ut,Mt,U,tt),vt.unbindTexture()};let xd=C.createFramebuffer(),vd=C.createFramebuffer();this.copyTextureToTexture=function(_,D,z=null,V=null,U=0,tt=null){tt===null&&(U!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=U,U=0):tt=0);let ut,Mt,ft,It,Dt,Tt,Wt,re,ye,pe=_.isCompressedTexture?_.mipmaps[tt]:_.image;if(z!==null)ut=z.max.x-z.min.x,Mt=z.max.y-z.min.y,ft=z.isBox3?z.max.z-z.min.z:1,It=z.min.x,Dt=z.min.y,Tt=z.isBox3?z.min.z:0;else{let pi=Math.pow(2,-U);ut=Math.floor(pe.width*pi),Mt=Math.floor(pe.height*pi),_.isDataArrayTexture?ft=pe.depth:_.isData3DTexture?ft=Math.floor(pe.depth*pi):ft=1,It=0,Dt=0,Tt=0}V!==null?(Wt=V.x,re=V.y,ye=V.z):(Wt=0,re=0,ye=0);let le=wt.convert(D.format),At=wt.convert(D.type),ve;D.isData3DTexture?(Ot.setTexture3D(D,0),ve=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),ve=C.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),ve=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let Qt=C.getParameter(C.UNPACK_ROW_LENGTH),ii=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ls=C.getParameter(C.UNPACK_SKIP_PIXELS),ni=C.getParameter(C.UNPACK_SKIP_ROWS),Js=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,It),C.pixelStorei(C.UNPACK_SKIP_ROWS,Dt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Tt);let _e=_.isDataArrayTexture||_.isData3DTexture,fi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let pi=_t.get(_),Ge=_t.get(D),Je=_t.get(pi.__renderTarget),sl=_t.get(Ge.__renderTarget);vt.bindFramebuffer(C.READ_FRAMEBUFFER,Je.__webglFramebuffer),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let Bn=0;Bn<ft;Bn++)_e&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(_).__webglTexture,U,Tt+Bn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(D).__webglTexture,tt,ye+Bn)),C.blitFramebuffer(It,Dt,ut,Mt,Wt,re,ut,Mt,C.DEPTH_BUFFER_BIT,C.NEAREST);vt.bindFramebuffer(C.READ_FRAMEBUFFER,null),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||_.isRenderTargetTexture||_t.has(_)){let pi=_t.get(_),Ge=_t.get(D);vt.bindFramebuffer(C.READ_FRAMEBUFFER,xd),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,vd);for(let Je=0;Je<ft;Je++)_e?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pi.__webglTexture,U,Tt+Je):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pi.__webglTexture,U),fi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.__webglTexture,tt,ye+Je):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ge.__webglTexture,tt),U!==0?C.blitFramebuffer(It,Dt,ut,Mt,Wt,re,ut,Mt,C.COLOR_BUFFER_BIT,C.NEAREST):fi?C.copyTexSubImage3D(ve,tt,Wt,re,ye+Je,It,Dt,ut,Mt):C.copyTexSubImage2D(ve,tt,Wt,re,It,Dt,ut,Mt);vt.bindFramebuffer(C.READ_FRAMEBUFFER,null),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else fi?_.isDataTexture||_.isData3DTexture?C.texSubImage3D(ve,tt,Wt,re,ye,ut,Mt,ft,le,At,pe.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(ve,tt,Wt,re,ye,ut,Mt,ft,le,pe.data):C.texSubImage3D(ve,tt,Wt,re,ye,ut,Mt,ft,le,At,pe):_.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,tt,Wt,re,ut,Mt,le,At,pe.data):_.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,tt,Wt,re,pe.width,pe.height,le,pe.data):C.texSubImage2D(C.TEXTURE_2D,tt,Wt,re,ut,Mt,le,At,pe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ii),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ls),C.pixelStorei(C.UNPACK_SKIP_ROWS,ni),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Js),tt===0&&D.generateMipmaps&&C.generateMipmap(ve),vt.unbindTexture()},this.initRenderTarget=function(_){_t.get(_).__webglFramebuffer===void 0&&Ot.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ot.setTextureCube(_,0):_.isData3DTexture?Ot.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ot.setTexture2DArray(_,0):Ot.setTexture2D(_,0),vt.unbindTexture()},this.resetState=function(){A=0,P=0,T=null,vt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Ht=Math.PI*2,ct=(n,t=0,e=1)=>Math.max(t,Math.min(n,e)),Ut=(n,t,e)=>n+(t-n)*e,Ci=(n,t,e,i)=>Ut(n,t,1-Math.exp(-e*i)),Le=n=>(n=ct(n),n*n*(3-2*n));var Eu=(n,t,e=1)=>Math.hypot((n.x-t.x)*e,n.y-t.y),Ve=(n,t=2)=>(""+n).padStart(t,"0"),Oo=n=>Ve(Math.floor(n/60))+":"+Ve(Math.floor(n%60)),un=n=>Math.floor(n).toLocaleString("en-US");function Ri(n){let t=n|0,e=()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296);return e.state=()=>t,e}function Au(n,t){n=n.slice();for(let e=n.length-1;e>0;e--){let i=t()*(e+1)|0;[n[e],n[i]]=[n[i],n[e]]}return n}var Ag=`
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
  }`,Cg=`
  varying vec4 coat;
  varying vec3 N,P,model;
  uniform vec3 sunlight, skyLight, fogColor, sunDir;
  uniform float hit, mist, phase, fade,ground;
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
    float grain=hash(floor((model.xz+model.y*vec2(.709,.61))*175.))-.5;
    base+=.029*grain;
    base=mix(base,fogColor,mist);
    base+=vec3(.96,.79,.56)*hit;
    float fall=ground*smoothstep(2.,8.,-P.y);
    base=mix(base,fogColor,fall*.45);
    gl_FragColor=vec4(base,fade*(1.-fall));
  }`;function Cu(){return{sunlight:{value:new F(1,.8,.57)},skyLight:{value:new F(.78,.87,1)},fogColor:{value:new F(.77,.74,.78)},sunDir:{value:new F(.56,.8,-.43)},phase:{value:0}}}function Rn(n,t,e=!1){let i=new Re({vertexShader:Ag,fragmentShader:Cg,uniforms:{...t,ground:{value:0},hit:{value:0},mist:{value:0},fade:{value:1}},side:je,transparent:e,depthWrite:!e}),s=new we(n,i);return s.frustumCulled=!1,s}var Lr=(n,t=0)=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255,t],De=n=>Lr(n,3),vi=n=>Lr(n,1),Pr=new F,Rg=new F,Ii=class{constructor(){this.v=[],this.c=[],this.a=new xe,this.sign=1}both(t){let e=this.a;for(let i of[1,-1])this.a=e.clone().scale(new F(i,1,1)),t(i);this.a=e}at(t,e,i,s,r,a,o){let l=this.a,c=new xe().makeRotationFromEuler(new gi(s,r,a,"YXZ")).setPosition(t,e,i);this.a=l.clone().multiply(c),o(),this.a=l}tri(t,e,i,s){typeof s=="number"&&(s=Lr(s));let r=this.v,a=this.c,o=this.a;for(let l of[t,e,i])Pr.set(...l).applyMatrix4(o),r.push(Pr.x,Pr.y,Pr.z),a.push(...s)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(t,i,s,r)}fan(t,e){for(let i=2;i<t.length;i++)this.tri(t[0],t[i-1],t[i],e)}bridge(t,e,i){for(let s=0;s<t.length;s++){let r=(s+1)%t.length;this.quad(t[s],t[r],e[r],e[s],typeof i=="function"?i(s):i)}}plate(t,e,i,s,r=s,a=.05){let o=t.reduce((d,f)=>d+f[0],0)/t.length,l=t.reduce((d,f)=>d+f[1],0)/t.length,c=t.map(([d,f,g=0])=>[d,e+g-i*.32,f]),h=t.map(([d,f,g=0])=>[d+(o-d)*a,e+g,f+(l-f)*a]),u=c.map(([d,f,g])=>[d,f-i*.68,g]);this.fan(h,s),this.fan(u,r),this.bridge(h,c,s),this.bridge(c,u,r)}decal(t,e,i){this.fan(t.map(([s,r,a=0])=>[s,e+a,r]),i)}box(t,e,i,s,r,a,o,l=o,c=.08){this.plate([[t-s/2,i-a/2],[t+s/2,i-a/2],[t+s/2,i+a/2],[t-s/2,i+a/2]],e+r/2,r,o,l,c)}loft(t,e,i=e,s=e,r=8){let a=t.map(([o,l,c,h,u=0])=>{let d=(c+h)*.5,f=(c-h)*.5;return Array.from({length:r},(g,x)=>{let m=(x+.5)*Ht/r,p=1/Math.cos(Math.PI/r);return[u+l*Math.sin(m)*p,d+f*Math.cos(m)*p,o]})});this.fan(a[0],e),this.fan(a[a.length-1],s);for(let o=1;o<a.length;o++)this.bridge(a[o-1],a[o],l=>{let c=Math.cos((l+1)*Ht/r);return c<-.25?i:c>.25?e:s})}tube(t,e,i,s,r,a,o,l=12,c=o){let h=(f,g)=>Array.from({length:l},(x,m)=>[t+g*Math.sin(m*Ht/l),e+g*Math.cos(m*Ht/l),f]),u=h(i,r),d=h(s,a);this.bridge(u,d,o),this.fan(u,o),this.fan(d,c)}hoop(t,e,i,s,r,a,o,l=32,c=0,h=Ht){let u=(g,x,m)=>[t+Math.cos(g)*x,e+Math.sin(g)*x,i+m];function d(g){return[u(g,s-r,-a),u(g,s,-a),u(g,s,a),u(g,s-r,a)]}let f=d(c);this.fan(f,o);for(let g=1;g<=l;g++){let x=d(c+(h-c)*g/l);this.bridge(f,x,o),f=x}this.fan(f,o)}rod(t,e,i,s,r=6){let a=Pr.set(...e).sub(Rg.set(...t)),o=a.length(),l=new Ei().setFromUnitVectors(new F(0,0,1),a.normalize()),c=this.a;this.a=c.clone().multiply(new xe().makeRotationFromQuaternion(l).setPosition(...t)),this.tube(0,0,0,o,i,i,s,r),this.a=c}end(){let t=new Ai;return t.setAttribute("position",new oi(this.v,3)),t.setAttribute("paint",new oi(this.c,4)),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere(),t}};var Ie=1383466,oe=3160910,Ue=2239548,ui=vi(5265515),Bo=vi(10069425),Ig=vi(11780042),Dr=vi(14256957),Ru=16755250,Iu=Lr(1588059,2),es=15922687,qi=[[15264753,11648719,16005141,9637642,5369087,31999],[1846603,4611712,1953001,349066,16759875,16663312],[15261387,10854297,16096274,11879185,11075517,57296],[1908270,4867167,15673199,7474752,6880255,7352319],[15071231,10335688,2380472,992112,10223591,948223],[1316896,4933970,14853971,8471835,16744499,16720916]],is=[{w:9.76,l:9.35,thrusters:[[-1.02,-.045,3.03,.34],[1.02,-.045,3.03,.34]],tips:[4.86,0,2.65]},{w:10.1,l:9.9,thrusters:[[0,.02,3.34,.46],[-2.01,.02,1.92,.25],[2.01,.02,1.92,.25]],tips:[4.99,.08,-1.75]},{w:10.4,l:8.6,thrusters:[[-1.2,0,3.06,.46],[1.2,0,3.06,.46],[-2.7,0,2.21,.29],[2.7,0,2.21,.29]],tips:[5.07,0,1.25]}];function Pu(n=0,t=n){let e=new Ii,[i,s,r,a,o,l]=qi[t],c=De(o),h=De(15138815),u=i,d=s,f=r,g=a,x=t==1||t==3||t==5?es:2108217,m=n===1,p=n===2;function E(A,P,T,M){function b(I,O,k,H,q,G,K=16){e.tube(A,P,T+I*M,T+O*M,k*M,H*M,q,K,G)}b(-3,-1,1.26,1.15,Ie),b(-2.36,-2.09,1.28,1.25,Ig),b(-2.07,-1.39,1.24,1.09,ui),b(-1.54,-1.28,1.19,1.15,Dr),b(-1.31,-.06,1.12,.98,oe,Ie),b(-.05,.015,.91,.88,Bo,De(l)),b(.017,.042,.74,.72,c,h);for(let I=0;I<12;I++)e.at(A,P,T,0,0,I*Ht/12,()=>{let O=M;e.plate([[-O*.29,-O*1.27,O*1.13],[O*.29,-O*1.27,O*1.13],[O*.232,0,O*.98],[-O*.232,0,O*.98]],0,O*.115,I%3?ui:Bo,Ie,.13)})}let y=m?-5.95:p?-4.48:-5.55,S=p?.86:1,R=[[y,.03,.021,-.038],[(y-3.1)/2,.26,.168,-.153],[-3.1,.435,.285,-.28],[-2.23,.532,.453,-.343],[-1.07,.692,.536,-.436],[.42,.785,.436,-.386],[1.6,.675,.341,-.268],[2.77,.345,.211,-.21],[3.32,.205,.058,-.095]];e.loft(R,u,d,d),e.loft([[y-.12,.014,.01,-.014],[(y-3.1)/2-.18,.245,.167,-.148]],m?f:oe,Ue,ui),e.loft([[(y-3.1)/2-.18,.247,.17,-.153],[(y-3.1)/2-.14,.251,.174,-.157]],Dr),e.loft([[-3.36,.16,.288,.16],[-2.55,.369,.573,.231],[-1.62,.454,.728,.34],[-.62,.422,.713,.341],[.67,.267,.57,.31],[1.91,.083,.392,.222]],Ie,Ie,oe),e.loft([[-3.19,.089,.322,.217],[-2.42,.331,.627,.32],[-1.55,.395,.838,.444],[-.9,.37,.806,.453],[-.45,.325,.708,.41]],Iu,Ie,Iu,12),e.loft([[-.48,.331,.717,.484],[.24,.305,.655,.381],[1.25,.173,.503,.317],[2.44,.087,.291,.212]],u,d,oe),e.loft([[-.511,.338,.74,.42],[-.439,.334,.728,.437]],ui),e.loft([[-2.452,.34,.635,.31],[-2.417,.339,.641,.31]],Ie,oe,Ie,12),e.loft([[-.12,.102,.696,.55],[1.47,.087,.48,.305],[2.71,.023,.243,.038]],f,g,g),e.tube(0,.113,2.23,3.49,.19,.089,oe,8,c),e.both(A=>{if(e.rod([.228,.03,(y-3.1)/2-.29],[.435,.068,-3.03],.029,f,5),e.rod([.435,.068,-3.03],[.555,.097,-2.17],.03,f,5),e.rod([.049,.049,y+.14],[.049,.05,y-.21],.012,Bo,6),e.plate([[.34,-3.08],[.631,-2.69],[1.88,-1.55],[1.83,-1.38],[.79,-1.72],[.416,-1.86]],.095,.104,m?f:u,Ue),e.decal([[1.56,-1.83],[1.844,-1.564],[1.781,-1.41],[1.537,-1.5]],.099,m?u:f),e.decal([[.664,-2.567],[1.421,-1.882],[1.363,-1.827],[.64,-2.38]],.099,oe),e.rod([.32,.282,-2.93],[.477,.372,-2.08],.015,x),e.rod([.477,.372,-2.08],[.58,.387,-.78],.015,x),e.plate([[.45,-2.43],[.928,-1.91],[1.64,-1.23],[1.783,.42],[1.382,1.92],[.432,2.51]],.138,.36,d,oe,.1),!m){let T=p?1.2:1.02;e.loft([[-1.943,.357,.139,-.299,T],[-1.12,.465,.357,-.398,T],[.62,.528,.48,-.51,T],[1.87,.465,.339,-.383,T],[2.356,.411,.301,-.384,T]],oe,Ue,ui),e.loft([[-1.927,.303,.103,-.24,T],[-1.518,.339,.139,-.249,T]],Ie),e.plate([[T-.415,-1.699],[T+.466,-1.345],[T+.521,.596],[T+.438,1.514],[T+.16,1.965],[T-.414,1.57]],.366,.292,f,g,.12),e.plate([[T-.422,-1.645],[T-.186,-1.59],[T+.34,-.855],[T+.357,.008],[T-.026,.804],[T-.446,.369]],.405,.19,u,d,.08),e.plate([[T-.433,.008],[T+.162,.157],[T+.396,.678],[T+.318,1.606],[T+.101,2.238],[T-.417,1.832]],.46,.278,u,d,.15),e.plate([[T-.242,.474],[T+.034,.508],[T+.084,1.574],[T-.204,1.829]],.467,.046,oe,Ue);for(let M=0;M<7;M++)e.box(T-.085,.493,.673+M*.122,.242,.045,.057,M==1?c:ui,Ue);e.decal([[T+.163,.687],[T+.213,.687],[T+.19,1.223],[T+.137,1.216]],.463,f),e.box(T+.465,.045,-1.65,.106,.17,.813,oe,Ie),e.tube(T+.469,.063,-2.47,-1.954,.053,.073,ui,8,Ie),e.tube(T+.469,.063,-2.52,-2.38,.058,.062,Ie,8,Ie)}if(!m&&!p){e.plate([[.679,-1.913],[1.466,-1.263],[4.887,2.215],[4.838,2.847],[2.914,2.145],[1.417,1.771],[.67,1.243]],.075,.191,oe,Ue),e.plate([[1.206,-1.466],[1.632,-1.056],[4.819,2.24],[4.809,2.646],[3.664,2.118],[1.378,.752]],.146,.144,u,d,.026),e.plate([[1.41,.68],[3.104,1.569],[3.317,2.12],[1.36,1.603]],.111,.167,u,d,.033),e.plate([[3.167,1.619],[4.806,2.385],[4.791,2.793],[3.362,2.147]],.106,.134,f,g,.038),e.decal([[1.533,-1.143],[1.989,-.682],[3.794,1.216],[3.688,1.259],[1.533,-.905]],.15,f),e.decal([[2.209,-.104],[4.772,2.263],[4.758,2.56],[4.304,2.341],[2.215,.231]],.152,f),e.decal([[2.22,.348],[3.669,1.91],[3.293,1.654],[2.22,.543]],.153,x),e.decal([[3.784,1.538],[4.068,1.81],[4.067,2.194],[3.787,2.011]],.154,es),e.decal([[3.926,1.687],[3.979,1.737],[3.977,2.135],[3.92,2.087]],.155,x),e.plate([[1.433,-1.176],[1.908,-.605],[2.402,.431],[2.162,1.528],[1.378,1.196]],.207,.119,d,ui,.072),e.decal([[1.648,-.549],[2.207,.372],[2.089,1.172],[1.642,.779]],.211,oe);for(let T=0;T<5;T++)e.decal([[1.69,.049+T*.15],[2.123,.44+T*.123],[2.109,.506+T*.123],[1.69,.112+T*.15]],.216,T===0?Ru:ui);e.plate([[2.037,.056],[2.32,.404],[2.382,2.083],[2.295,2.414],[2.098,2.03]],.188,.261,u,oe),e.box(2.236,.211,1.406,.123,.057,1.199,f,g),e.box(2.236,.215,1.04,.127,.057,.102,es),e.box(2.236,.215,1.184,.127,.057,.05,Ru),e.plate([[.921,1.145],[1.437,1.398],[2.752,3.556],[2.695,3.788],[1.026,2.884]],.082,.159,d,oe),e.plate([[1.156,1.296],[1.465,1.479],[2.697,3.538],[2.61,3.616],[1.359,2.725]],.132,.07,u,d),e.decal([[1.532,2.05],[2.292,2.913],[2.646,3.517],[2.59,3.576],[1.735,2.936]],.135,f),e.decal([[1.381,2.343],[1.83,2.936],[1.581,2.776]],.137,oe),e.tube(4.796,.031,1.968,2.821,.04,.063,oe,8,c),e.box(4.809,.072,2.337,.12,.085,.273,A>0?De(16723217):c);for(let T of[1.845,2.504])e.box(T,-.169,.955,.129,.19,.91,ui,Ie),e.loft([[-.053,.013,-.234,-.252,T],[.236,.099,-.164,-.354,T],[1.757,.1,-.164,-.354,T]],es,d,d),e.tube(T,-.259,1.433,1.83,.119,.096,oe,8,Dr),e.tube(T,-.259,.492,.59,.102,.102,f,8)}if(m){e.plate([[.578,-1.74],[2.204,-.532],[3.232,.712],[2.912,1.873],[.717,2.254]],.132,.301,u,oe),e.plate([[2.054,.095],[4.959,-1.78],[4.758,-.937],[2.837,1.769],[1.882,1.31]],.139,.2,u,d),e.decal([[2.285,.031],[4.868,-1.65],[4.787,-1.386],[2.342,.431]],.145,f),e.decal([[2.468,1.139],[4.533,-.868],[4.384,-.598],[2.787,1.632]],.147,d),e.decal([[2.676,.515],[4.289,-.979],[3.648,-.279],[2.72,.718]],.147,x),e.plate([[4.686,-1.524],[5.018,-2.399],[4.878,-.531],[4.552,-.431]],.161,.193,f,g),e.rod([4.935,.134,-2.57],[4.826,.143,-.758],.044,c),e.plate([[.391,.684],[1.109,.372],[2.213,3.433],[1.883,3.547],[.482,2.816]],.256,.264,d,Ue),e.decal([[.684,1.417],[1.939,3.071],[2.125,3.384],[1.892,3.445],[.911,2.515]],.259,f),e.loft([[-1.549,.112,.159,-.16,1.991],[-.837,.376,.27,-.267,2],[1.484,.313,.249,-.27,2.01]],u,Ue,oe),e.loft([[-1.337,.121,.189,-.03,1.993],[-.682,.223,.322,.183,2],[1.257,.154,.279,.157,2.01]],f,g,oe),e.tube(2,.04,-2.357,-.918,.073,.106,d,8,Ie),e.tube(2,.04,-2.439,-2.076,.055,.093,Bo,8),e.plate([[.515,-1.375],[1.54,-.711],[1.752,.053],[.915,1.525],[.363,.432]],.399,.347,u,d),e.decal([[.841,-.706],[1.433,-.411],[1.432,.033],[.894,.854]],.411,d);for(let T=0;T<5;T++)e.box(1.094,.431,-.226+.104*T,.348,.053,.045,T%2?oe:c,Ue);e.loft([[.183,.346,.443,-.161],[.926,.634,.61,-.517],[2.371,.584,.49,-.505]],u,d,Ie),e.rod([.293,.552,1.301],[.273,.441,2.171],.056,c)}else if(p){e.plate([[.639,-1.746],[2.8,-.962],[5.14,.509],[5.075,1.366],[2.063,1.738],[.815,1.61]],.155,.366,u,Ue,.028),e.plate([[2.957,-.847],[5.111,.557],[5.069,1.147],[3.17,.32]],.177,.134,f,g),e.decal([[3.484,-.395],[4.411,.208],[4.282,.299],[3.487,-.153]],.179,x),e.decal([[3.206,.413],[4.921,1.196],[3.301,1.067]],.161,d),e.decal([[4.372,.121],[4.781,.388],[4.757,.922],[4.339,.756]],.183,es),e.plate([[1.083,1.063],[1.866,.825],[4.102,2.654],[3.754,2.963],[1.232,2.515]],.172,.253,d,Ue),e.decal([[1.919,1.319],[3.946,2.658],[3.701,2.857],[2.832,2.631]],.183,f),e.decal([[1.977,1.527],[2.632,2.613],[2.37,2.536]],.185,x),e.loft([[-1.462,.242,.204,-.162,2.7],[-.653,.487,.388,-.392,2.7],[.753,.463,.385,-.402,2.7],[1.771,.368,.288,-.317,2.7]],u,d,oe),e.plate([[2.438,-.869],[2.937,-.628],[2.964,1.028],[2.486,1.484]],.415,.176,oe,Ue);for(let T=0;T<6;T++)e.box(2.7,.442,.001+T*.157,.373,.067,.084,T==0?c:ui);e.box(2.385,.37,.326,.092,.086,1.731,f,g),e.box(3.007,.37,.326,.092,.086,1.731,f,g);for(let T of[2.561,2.834])e.tube(T,0,-2.383,-.886,.136,.168,oe,8),e.tube(T,0,-2.854,-1.291,.093,.107,ui,8),e.tube(T,0,-2.996,-2.568,.138,.123,Ie,8),e.tube(T,0,-2.882,-2.793,.146,.146,Dr,8);e.box(4.941,0,.664,.199,.376,1.603,oe,Ue),e.box(4.947,.176,.342,.126,.119,.846,c,Ue),e.plate([[1.337,-1.14],[2.53,-.986],[2.453,1.268],[1.425,1.931]],.327,.214,u,Ue),e.decal([[1.774,-.982],[2.075,-.9],[2.098,1.241],[1.798,1.456]],.331,f),e.box(1.927,.32,-.542,.381,.074,.098,Ie)}let P=m?.914:p?1.715:1.177;e.at(P,.242,m?.45:.74,0,m?-.112:.035,m?.77:p?1.178:1.037,()=>{let T=m?1.91:p?1.4:1.65;e.plate([[0,-.27],[T,1.547],[T,2.111],[.451,1.602],[.022,1.516]],.055,.119,u,oe,.034);for(let M of[.058,-.066]){e.decal([[.19,.054],[T-.039,1.568],[T-.039,2.064],[T*.653,1.808]],M,f),e.decal([[.185,.315],[T*.627,1.769],[.247,1.511]],M,x),e.decal([[T*.777,1.272],[T*.86,1.364],[T*.86,1.977],[T*.777,1.931]],M+(M>0?.004:-.004),es),e.decal([[T*.9,1.455],[T*.925,1.484],[T*.925,1.979],[T*.9,1.971]],M+(M>0?.004:-.004),x);let b=M+(M>0?.007:-.007);e.decal([[T*.32,1.23],[T*.529,1.643],[T*.439,1.598],[T*.355,1.45]],b,es),e.decal([[T*.285,1.219],[T*.314,1.423],[T*.372,1.563],[T*.292,1.535]],b,f)}e.rod([T,.018,1.555],[T,.018,1.793],.023,c)}),e.box(.323,.39,1.177,.063,.146,.939,ui,Ue),e.box(.326,.463,1.046,.044,.055,.457,c),e.box(.239,.286,2.137,.193,.067,.653,oe,Ue);for(let T=0;T<3;T++)e.box(.241,.329,1.981+T*.093,.186,.048,.027,Dr)});for(let A of is[n].thrusters)E(...A);return e.end()}var Ne=new F,Pg=(n,t,e,i)=>Math.max(0,Math.min(255,n))|Math.max(0,Math.min(255,t))<<8|Math.max(0,Math.min(255,e))<<16|i<<24,Lu=n=>"#"+n.toString(16).padStart(6,"0"),ko=class{constructor(t,e){this.software=!0,this.view=e,this.canvas=t,this.c=t.getContext("2d",{alpha:!1}),this.layer=document.createElement("canvas"),this.out=this.layer.getContext("2d"),this.draw=i=>{i.isMesh&&i.geometry?.attributes.paint&&this.drawMesh(i)}}setClearColor(){}setPixelRatio(t){this.ratio=t}setSize(t,e){let i=Math.min(this.ratio,Math.sqrt(97e4/(t*e)));this.w=this.canvas.width=this.layer.width=Math.ceil(t*i),this.h=this.canvas.height=this.layer.height=Math.ceil(e*i),this.depth=new Float32Array(this.w*this.h),this.img=this.out.createImageData(this.w,this.h),this.rgba=new Uint32Array(this.img.data.buffer)}render(t,e){let{c:i,w:s,h:r,view:a}=this;t.updateMatrixWorld(!0),e.updateMatrixWorld(!0);let o=a.sky.material.uniforms,l=o.sky.value?.image;if(l?.naturalWidth){let c=o.scale.value,h=o.offset.value;i.save(),i.translate(.5*s,.5*r),i.rotate(-o.bank.value),i.drawImage(l,(-.5-h.x)*s/c.x,(-.5+h.y)*r/c.y,s/c.x,r/c.y),i.restore(),o.combat.value&&(i.fillStyle=o.boost.value?"#09386063":"#1020352e",i.fillRect(0,0,s,r))}else i.fillStyle="#071427",i.fillRect(0,0,s,r);this.rgba.fill(0),this.depth.fill(0),t.traverseVisible(this.draw),this.out.putImageData(this.img,0,0),i.drawImage(this.layer,0,0),a.hero.visible&&this.engines()}engines(){let{c:t,w:e,h:i,view:s}=this,r=qi[s.paint],a=Lu(r[4]),o=Lu(r[5]),l=s.hero.matrixWorld;if(!(l.elements[10]<0)){t.save(),t.globalCompositeOperation="lighter";for(let c of s.thrusters){Ne.set(c.x,c.y,c.z).applyMatrix4(l);let h=.5*e-i*Ne.x/Ne.z,u=.5*i+i*Ne.y/Ne.z,d=Math.max(1,i*c.r*s.hero.scale.x/-Ne.z);Ne.set(c.x,c.y,c.z+c.jet.scale.y*.85).applyMatrix4(l);let f=.5*e-i*Ne.x/Ne.z-h,g=.5*i+i*Ne.y/Ne.z-u,x=Math.max(2*d,Math.hypot(f,g));t.save(),t.translate(h,u),t.rotate(Math.atan2(g,f));let m=t.createLinearGradient(0,0,x,0);m.addColorStop(0,"#fff"),m.addColorStop(.24,a+"f2"),m.addColorStop(.69,o+"5b"),m.addColorStop(1,o+"00"),t.fillStyle=m,t.beginPath(),t.moveTo(0,-d*.92),t.lineTo(x,0),t.lineTo(0,d*.92),t.closePath(),t.fill();let p=t.createRadialGradient(0,0,0,0,0,d*3.53);p.addColorStop(0,"white"),p.addColorStop(.29,a+"a6"),p.addColorStop(.53,o+"44"),p.addColorStop(1,o+"00"),t.fillStyle=p,t.fillRect(-d*4,-d*4,d*8,d*8),t.restore()}t.restore()}}drawMesh(t){let e=t.material.uniforms,i=e.fade.value;if(i<.03)return;let{w:s,h:r}=this,a=t.matrixWorld.elements,o=1/Math.hypot(a[0],a[1],a[2]),l=t.geometry.boundingSphere;Ne.copy(l.center).applyMatrix4(t.matrixWorld);let c=l.radius/o;if(-Ne.z+c<=.03||Math.abs(Ne.x)>c+(c-Ne.z)*.5*s/r||Math.abs(Ne.y)>c+(c-Ne.z)*.5)return;let h=t.geometry.attributes,u=h.position.array,d=h.normal.array,f=h.paint.array,g=e.sunlight.value,x=e.sunDir.value,m=e.skyLight.value,p=e.fogColor.value,E=1/Math.hypot(x.x,x.y,x.z),y=x.x*E,S=x.y*E,R=x.z*E,A=e.ground.value,P=e.mist.value,T=e.hit.value,M=this.rgba,b=this.depth;for(let I=0,O=0;I<u.length;I+=9,O+=12){let k=u[I],H=u[I+1],q=u[I+2],G=-(a[2]*k+a[6]*H+a[10]*q+a[14]);if(G<=.031)continue;G=1/G;let K=.5*s-.5+(a[0]*k+a[4]*H+a[8]*q+a[12])*r*G,B=.5*r-.5-(a[1]*k+a[5]*H+a[9]*q+a[13])*r*G;k=u[I+3],H=u[I+4],q=u[I+5];let et=-(a[2]*k+a[6]*H+a[10]*q+a[14]);if(et<=.031)continue;et=1/et;let st=.5*s-.5+(a[0]*k+a[4]*H+a[8]*q+a[12])*r*et,ht=.5*r-.5-(a[1]*k+a[5]*H+a[9]*q+a[13])*r*et;k=u[I+6],H=u[I+7],q=u[I+8];let Lt=-(a[2]*k+a[6]*H+a[10]*q+a[14]);if(Lt<=.031)continue;Lt=1/Lt;let Xt=.5*s-.5+(a[0]*k+a[4]*H+a[8]*q+a[12])*r*Lt,qt=.5*r-.5-(a[1]*k+a[5]*H+a[9]*q+a[13])*r*Lt;if(Math.max(K,st,Xt)<0||Math.min(K,st,Xt)>=s||Math.max(B,ht,qt)<0||Math.min(B,ht,qt)>=r)continue;let Jt=(st-K)*(qt-B)-(Xt-K)*(ht-B);if(Math.abs(Jt)<.25)continue;let Y=((et-G)*(qt-B)-(Lt-G)*(ht-B))/Jt,$=((st-K)*(Lt-G)-(Xt-K)*(et-G))/Jt,dt=f[O+3],Pt=A?ct(((B/r-.5)/G-2)/6):0,pt=f[O],Ft=f[O+1],ge=f[O+2];if(dt<2.5){k=d[I],H=d[I+1],q=d[I+2];let Kt=(a[0]*k+a[4]*H+a[8]*q)*o,te=(a[1]*k+a[5]*H+a[9]*q)*o,w=(a[2]*k+a[6]*H+a[10]*q)*o,v=(.5*s-K)/r,N=B/r-.5,W=(v*Kt+N*te+w)/Math.sqrt(1+v*v+N*N);W<0&&(Kt=-Kt,te=-te,w=-w,W=-W);let Z=Math.max(0,Kt*y+te*S+w*R),X=te*.5+.5,gt=(1-W)**3,nt=2*W*te-N,yt=ct(2*W*Z-(y*v+S*N+R))**24*(dt?.62:.34)+gt*(.12+Z*.49),j=.328*(1-X),at=(nt>.02?dt?.068:.019:0)+gt*.106;if(pt=pt*(j+m.x*X+Z*.58)+yt+m.x*at+.044*Z,Ft=Ft*(j+m.y*X+Z*g.y*.57)+yt*g.y+m.y*at,ge=ge*(j+.061+m.z*X+Z*g.z*.5)+yt*g.z+m.z*at,dt>1.5){let Et=Math.max(0,1-Math.abs(nt-.14))**12;pt=pt*.29+.06+Et*.77+gt*.36,Ft=Ft*.36+(nt>.02?.26:.1)+Et*.51+gt*.47,ge=ge*.47+(nt>.02?.4:.17)+Et*.31+gt*.38}}else pt+=.06,Ft+=.06,ge+=.06;let C=Math.min(.96,P+Pt*.37),ue=Pg(255*(pt+(p.x-pt)*C+T),255*(Ft+(p.y-Ft)*C+T*.79),255*(ge+(p.z-ge)*C+T*.56),Math.round(255*i*(1-Pt))),xt;ht<B&&(xt=K,K=st,st=xt,xt=B,B=ht,ht=xt,xt=G,G=et,et=xt),qt<ht&&(xt=st,st=Xt,Xt=xt,xt=ht,ht=qt,qt=xt,xt=et,et=Lt,Lt=xt),ht<B&&(xt=K,K=st,st=xt,xt=B,B=ht,ht=xt,xt=G,G=et,et=xt);let Rt=Math.max(0,Math.ceil(B)),vt=Math.min(r-1,Math.floor(qt)),de=(Xt-K)/(qt-B),_t=(st-K)/(ht-B||1),Ot=(Xt-st)/(qt-ht||1);for(let Kt=Rt;Kt<=vt;Kt++){let te=K+de*(Kt-B),w=Kt<ht?K+_t*(Kt-B):st+Ot*(Kt-ht),v=Math.max(0,Math.ceil(Math.min(te,w))),N=Kt*s+Math.min(s-1,Math.floor(Math.max(te,w))),W=G+(v-K)*Y+(Kt-B)*$;for(let Z=Kt*s+v;Z<=N;Z++,W+=Y)W>=b[Z]&&(b[Z]=W,M[Z]=ue)}}}};var Lg=`
  varying vec2 u;
  void main(){u=uv;gl_Position=vec4(position.xy,.999,1.);}
`,Dg=`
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
 }`,Ug=[{sun:[1,.77,.55],ambient:[.744,.83,.99],fog:[.96,.724,.533],dir:[.74,.81,-.47],star:[.765,.582],flare:.41},{sun:[.99,.572,.69],ambient:[.517,.67,.98],fog:[.456,.375,.772],dir:[-.91,.64,-.21],star:[.489,.523],flare:.18},{sun:[1,.53,.31],ambient:[.689,.682,.817],fog:[.989,.415,.25],dir:[.14,1.1,-.47],star:[.5,.765],flare:0}],xy=new F,qs=(n,t,e,i,s=new F)=>s.set((n-.5)*i*e,(.5-t)*e,-e),Ng=`
  varying vec2 shUV;
  void main(){
    shUV=uv;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Fg=`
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
  }`;function Du(n){let t=new zi(1,1),e=new Re({vertexShader:Ng,fragmentShader:Fg,uniforms:{tint:{value:new Zt(n[5]).convertLinearToSRGB()},whitecore:{value:new Zt(n[4]).convertLinearToSRGB()},tick:{value:0},power:{value:1}},side:je,transparent:!0,blending:Os,depthWrite:!1});return new we(t,e)}var Og=()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.085,.92],[.21,.439],[.42,.136],[.7,.043],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new vr(n)};function mc(n,t,e,i,s,r,a){let o=new Ns({map:t,color:e,blending:Os,depthWrite:!1,transparent:!0}),l=new mr(o);return l.position.set(s,r,a),l.scale.set(i,i,1),n.add(l),l}var zo=class{constructor(t){let e={antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1},i;try{i=t.getContext("webgl2",e),i&&(this.renderer=new Uo({canvas:t,context:i,...e}))}catch{}if(!this.renderer){if(i){let s=t.cloneNode(!1);t.replaceWith(s),t=s}this.renderer=new ko(t,this)}this.renderer.setClearColor(463909),this.scene=new fr,this.camera=new Be(2*Math.atan(.5)*180/Math.PI,1,.03,180),this.env=Cu(),this.elapsed=0,this.models=new Map,this.nebula=Og(),this.textures=[],this.waiting=[],this.ready=this.loadSky(0),this.sky=new we(new zi(2,2),new Re({vertexShader:Lg,fragmentShader:Dg,depthTest:!1,depthWrite:!1,uniforms:{sky:{value:this.textures[0]},scale:{value:new zt},offset:{value:new zt},bank:{value:0},aspect:{value:1},phase:this.env.phase,boost:{value:0},combat:{value:0},night:{value:0},star:{value:new zt},flare:{value:.4}}})),this.sky.renderOrder=-999,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.setLevel(0),this.setCraft(0,0)}loadSky(t,e=0){if(this.waiting[t]&&!e)return this.waiting[t];let i=RAW["sky"+t],s=new Promise((r,a)=>{new br().load(i,o=>{this.textures[t]=o,this.level===t&&this.sky&&(this.sky.material.uniforms.sky.value=o),r(o)},void 0,()=>{if(e<1){setTimeout(()=>this.loadSky(t,1).then(r,a),720);return}this.waiting[t]=null,t===0?a(new Error("Missing first sky")):r(null)})});return this.waiting[t]=s,s}setLevel(t){this.level=t,this.textures[t]||this.loadSky(t);let e=Ug[t],i=this.sky.material.uniforms;this.env.skyLight.value.set(...e.ambient),this.env.sunlight.value.set(...e.sun),this.env.sunDir.value.set(...e.dir),this.env.fogColor.value.set(...e.fog),i.sky.value=this.textures[t]||this.textures[0]||null,i.star.value.set(...e.star),i.night.value=+(t===1),i.flare.value=e.flare}setCraft(t,e){if(this.type===t&&this.paint===e)return;this.type=t,this.paint=e,this.hero&&this.scene.remove(this.hero);let i=t+"-"+e;if(!this.models.has(i)){let r=Rn(Pu(t,e),this.env),a=[];for(let[h,u,d,f]of is[t].thrusters){let g=mc(r,this.nebula,qi[e][4],f*6.6,h,u,d+.055),x=mc(r,this.nebula,qi[e][5],f*12,h,u,d+.14);x.scale.y=f*2.1;let m=Du(qi[e]);r.add(m);let p=Du(qi[e]);r.add(p),a.push({jet:m,jet2:p,x:h,y:u,z:d,r:f,sprite:g,streak:x})}let[o,l,c]=is[t].tips;for(let h of[-1,1])mc(r,this.nebula,h>0?16728865:4907007,.635,h*o,l+.059,c-.124);this.models.set(i,{model:r,thrusters:a})}let s=this.models.get(i);this.hero=s.model,this.thrusters=s.thrusters,this.scene.add(this.hero)}resize(t,e,i){this.width=t,this.height=e,this.aspect=t/e,this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}showSky(t=0,e=0,i=0,s=0,r=0){let a=this.sky.material.uniforms,o=this.aspect/(16/9),l=1-.039-.087*r-.044*s;a.aspect.value=this.aspect,a.bank.value=t,a.scale.value.set(Math.min(1,o)*l,Math.min(1,1/o)*l),a.offset.value.set(e,i),a.boost.value=s,a.combat.value=r}soot(t,e=1,i=0){for(let{jet:s,jet2:r,r:a,x:o,y:l,z:c,sprite:h,streak:u}of this.thrusters){let d=a*e*(i===1?5.3:i===2?24:18)*(1+.048*Math.sin(52*t+o)+.026*Math.cos(71*t));for(let f of[s,r])f.rotation.set(Math.PI*.5,f===s?0:Math.PI*.5,0,"XYZ"),f.position.set(o,l,c+.012+d*.5),f.scale.set(a*3.95,d,1),f.material.uniforms.tick.value=t,f.material.uniforms.power.value=Math.min(2,e*(i===1?.66:.71));u.material.opacity=.44*e,h.material.opacity=.62*e+.18*Math.sin(t*48+o)}}menu(t,e={}){let i=this.elapsed+=t,s=e.mouseX||0,r=e.mouseY||0,a=1.8,o=this.hero,l=e.hangar||0,c=this.aspect,h=(e.scale||1)*Math.min(1,c/1.68)*(1-.114*l),u=e.x??.676+Math.cos(i*.291)*.005+s*.012,d=e.y??.519+Math.sin(i*.741)*.011+r*.014,f=e.yaw??-1.21+Math.sin(i*.23)*.065+s*.091,g=e.pitch??.227+Math.cos(i*.45)*.021-r*.062,x=e.roll??-.33+Math.sin(i*.312)*.039-s*.03;qs(u,d,a,c,o.position),o.rotation.set(g,f,x,"YXZ"),o.scale.setScalar(.077*a*h),o.material.uniforms.hit.value=0,this.soot(i,1-.52*l,l>.65?1:0),this.showSky(Math.sin(i*.163)*.004,(e.portrait?.177:0)+.006*s+Math.sin(i*.083)*.004,-.008*r+Math.cos(i*.091)*.004),this.env.phase.value=i,this.renderer.render(this.scene,this.camera)}};var Ct=1250594,di=593691,Yi=13572148,Uu=16724771,Nu=7344934,Pi=4267314,ce=vi(4277334),ns=vi(8819366),Pe=vi(14261841),gc=13947091,_i=De(16719958),fn=De(16736291),xc=De(16771796),dn=De(11224063),Ur=6437294;function Zi(n,t,e,i,s,r,a=ce){n.tube(t,e,i-s*1.356,i,s*1.15,s*1.2,Ct,14),n.tube(t,e,i-.09*s,i+.24*s,s*1.234,s*1.016,a,14,di),n.tube(t,e,i+.255*s,i+.4*s,s*.795,s*.72,r,14,xc),n.hoop(t,e,i+.37*s,s*.897,s*.14,s*.057,r,14)}function Fu(){let n=new Ii,t=15922683,e=vi(5268868),i=De(2345471),s=16732699;return n.loft([[-1.98,.049,.12,-.07],[-.65,.49,.42,-.23],[.42,.558,.49,-.31],[1.09,.28,.195,-.17]],t,Ct,e),n.loft([[-1.58,.078,.195,.13],[-.51,.31,.549,.285],[.5,.29,.532,.247],[.79,.11,.42,.218]],ce,di,Ct),n.rod([0,.557,-.38],[0,.526,.464],.065,i),n.both(()=>{n.at(.23,0,0,0,0,.07,()=>{n.plate([[.03,-1.26],[2.12,.672],[2.326,1.275],[.54,.508],[.04,.916]],.14,.36,t,e),n.plate([[1.421,.08],[2.15,.693],[2.307,1.343],[1.603,1.017]],.177,.144,s,Ct),n.plate([[.644,-.53],[1.936,.863],[.529,.425]],.193,.194,e,Ct)}),n.tube(.594,0,-.897,.779,.142,.337,Ct,8),n.tube(.594,0,.42,1.102,.344,.301,e,8,di),n.tube(.594,0,1.117,1.194,.22,.176,i,8,xc),n.at(.761,.255,.345,0,0,.665,()=>{n.plate([[0,-.4],[.476,.326],[.51,.936],[.013,.551]],.053,.14,s,Ct)})}),n.end()}function Ou(n,t=0){let e=new Ii;if(n==="scout"||n==="talon"){let i=n==="talon",s=i?16736288:Yi,r=i?fn:_i;e.loft([[-1.88,.18,.24,-.18],[-.548,.731,.548,-.451],[.671,.618,.551,-.361],[1.448,.24,.081,-.119]],ce,Ct,Ct),Zi(e,0,.09,1.412,.398,r,Ct),e.both(a=>{e.at(.242,0,0,0,0,i?.657:.253,()=>{e.plate([[.014,-.846],[1.818,-1.543],[2.54,-1.561],[1.839,.179],[.565,.818]],.157,.486,Ct,di),e.plate([[.286,.058],[1.929,-1.051],[2.556,-1.57],[1.88,.256],[.562,.957]],.265,.459,s,Nu),e.rod([1.112,.025,.73],[2.062,.048,.07],.066,r),e.plate([[.356,.084],[1.776,-.684],[1.36,.205],[.546,1.015]],.342,.432,ce,Ct)}),e.at(.43,0,0,0,0,i?-.96:-.294,()=>{e.plate([[.02,-.16],[1.601,-.89],[1.336,.023],[.46,1.507]],.012,.364,s,Ct),e.tube(.78,-.125,-.794,1.453,.187,.123,ce,7,r)}),e.box(.462,.282,.466,.163,.279,1.46,s,Ct)})}else if(n==="bomber")e.loft([[-2.3,.59,.35,-.48],[-.84,1.626,.886,-1.088],[.996,1.432,.755,-.824],[1.965,.786,.422,-.594]],ce,Ct,Pi),e.both(i=>{e.at(.926,.24,0,0,0,.164,()=>{e.plate([[.093,-1.143],[2.638,-1.207],[3.605,.332],[3.716,1.219],[.159,.648]],.162,.733,13131554,Ct),e.box(1.463,.18,-.358,.114,.472,1.86,ns,Ct),e.box(2.425,.126,-.214,.12,.438,1.8,Ct),e.box(2.338,-.121,.72,2.168,.174,.322,fn,Uu)}),e.tube(1.985,-.199,-1.85,.923,.93,.82,Ct,8),e.tube(1.985,-.199,-1.482,.579,1.02,.854,ce,8);for(let s of[-1.11,-.7,-.29,.22])e.tube(1.985,-.199,s,s+.182,1-s*.1,1-s*.1,Pe,8);Zi(e,1.985,-.199,1.292,.588,fn),e.tube(.71,-.539,.627,2.421,.266,.261,Ct,7,_i),e.box(.858,.529,.03,.67,.479,2.28,13072181,Pi)}),Zi(e,0,.083,1.89,.604,_i);else if(n==="sniper"||n==="relay"){let i=n==="relay",s=i?fn:dn,r=i?14306614:Ur;e.tube(0,0,-1.266,.643,.886,.975,ce,8),e.tube(0,0,.515,.808,1.047,.823,Ct,8),Zi(e,0,0,.919,.58,s,r);for(let a=0;a<(i?4:3);a++)e.at(0,0,0,0,0,a*Ht/(i?4:3)+(i?.785:-.52),()=>{e.plate([[.634,-.589],[1.68,-1.117],[2.343,-1.032],[1.354,.67],[.58,.729]],.136,.475,r,Ct),e.box(1.545,.017,.16,.307,.465,1.655,ce,Ct),e.box(1.545,.016,.992,.232,.195,.274,s,s),e.tube(1.732,.026,-1.114,i?1.114:2.019,.138,.094,ns,6,s)});i&&e.hoop(0,0,0,1.917,.167,.226,ce,12),e.hoop(0,0,.487,1.126,.128,.113,s,16)}else if(n==="mine"||n==="shield"){let i=n==="shield",s=i?t===1?dn:fn:_i;e.tube(0,0,-.684,.636,.833,.898,Ct,8),Zi(e,0,0,.696,.637,s,i?Pe:Pi);for(let r=0;r<(i?6:4);r++)e.at(0,0,0,0,0,r*Ht/(i?6:4),()=>{e.plate([[.51,-.626],[1.6,-.165],[1.627,.115],[.709,.691]],.21,.42,i?ns:Yi,Ct),e.box(1.061,0,.43,.241,.335,.282,s)});i&&e.hoop(0,0,.258,1.441,.109,.124,Pe,24)}else n==="boss"?t===0?Bg(e):t===1?kg(e):zg(e):n==="ring"&&Vg(e,t);return e.end()}function Bg(n){n.loft([[-3.776,.89,.382,-.419],[-2.207,2.318,1.23,-.757],[.675,2.423,1.246,-1.168],[2.672,1.464,.794,-.903],[3.737,.79,.234,-.35]],ce,Ct,Pi),n.loft([[-1.915,.46,1.614,.413],[.562,.896,1.473,.77],[2.489,.342,1.066,.5]],gc,Ct,ce),n.loft([[-.943,.327,1.734,1.386],[.782,.593,1.62,1.32],[1.14,.284,1.46,1.275]],Uu,Ct,di),n.both(t=>{n.at(1.331,-.159,0,0,0,.091,()=>{n.plate([[.43,-1.65],[2.974,-3.348],[8.753,-2.52],[7.25,.095],[.368,1.756]],.411,1.259,Ct,di),n.plate([[1.137,-1.097],[5.361,-2.717],[8.731,-2.538],[7.125,.124],[1.013,1.57]],.58,.943,ce,Ct),n.plate([[3.73,-1.352],[7.574,-2.486],[8.811,-2.541],[7.111,.051],[4.626,.576]],.636,.76,Yi,Pi),n.plate([[1.284,-1.925],[5.933,-3.618],[6.666,-3.653],[5.364,-1.157],[1.36,-.181]],.734,.773,gc,ce),n.rod([1.644,-.111,1.398],[7.409,-.056,.094],.119,_i),n.rod([5.503,-.19,.512],[8.207,-.145,-.204],.154,di),n.box(6.41,.224,-.925,.43,.851,3.983,Ct),n.box(6.41,.335,.749,.277,.413,.82,_i),n.box(3.574,.466,-.967,.693,.823,3.567,Yi,Pi);for(let e=0;e<6;e++)n.box(4.747+e*.317,.767,-1.013,.123,.088,1.416,di)}),n.at(1.03,.362,-.005,0,-.044,.911,()=>{n.plate([[0,-2.564],[2.502,-3.978],[2.425,-2.256],[.062,1.183]],.24,.534,ce,Ct),n.plate([[.636,-.483],[2.237,-2.354],[2.626,-1.978],[.403,1.36]],.326,.371,Yi,Pi)}),n.loft([[-3.783,.743,.386,-.514,3.55],[-1.32,1.334,1.046,-1.11,3.379],[1.35,1.058,.707,-.935,3.315],[2.142,.69,.724,-.774,3.284]],gc,Ct,ce),n.tube(3.377,-.071,-.53,2.088,1.127,.923,Ct,10);for(let e of[.001,.466,.934,1.39])n.tube(3.38,-.052,e,e+.214,1.146,1.134,Yi,10);n.hoop(3.378,-.062,2.157,.97,.127,.079,Pe,12),n.hoop(3.378,-.062,2.192,.708,.086,.073,_i,12);for(let e of[1.211,1.67])n.tube(e,-.553,1.052,3.24,.41,.296,Ct,8),n.tube(e,-.553,2.582,3.53,.3,.285,ce,8,_i);n.box(1.226,.816,1.501,.711,.658,2.113,Yi,Ct);for(let e=0;e<3;e++)n.box(1.283,.79,2.614,.437,.088,.27,e===0?_i:ns);n.plate([[.622,1.974],[1.351,.694],[2.27,-.551],[1.538,2.648],[.685,3.914]],.414,.676,Yi,Pi)}),Zi(n,0,.018,3.71,.724,_i,Pe)}function kg(n){n.tube(0,0,-3.55,1.28,1.745,3.11,ce,12),n.tube(0,0,-2.814,.88,2.83,3.44,Ct,12),n.hoop(0,0,.766,3.313,.441,.773,ce,12),n.hoop(0,0,1.641,2.951,.206,.115,Ur,24),n.hoop(0,0,1.799,2.756,.079,.12,dn,24);for(let t=0;t<8;t++)n.at(0,0,0,0,0,t*Ht/8,()=>{n.box(2.87,0,1.135,.842,1.077,1.798,Ct,di),n.box(2.82,0,1.866,.364,.854,.744,t%2===0?ns:Ur,ce),n.box(2.81,0,2.28,.146,.52,.248,dn),n.tube(1.944,0,1.127,2.767,.393,.264,Ct,8,dn)});Zi(n,0,0,2.261,1.495,dn,Pe),n.tube(0,0,2.774,3.24,1.023,.822,di,16),n.tube(0,0,3.253,3.57,.783,.522,dn,16,xc),n.both(()=>{n.at(2.172,-.861,0,0,0,-.382,()=>{n.plate([[0,-1.92],[2.14,-1.61],[4.472,.627],[1.82,.76],[.1,.2]],.542,.86,ce,Ur),n.tube(2.335,0,-.217,2.257,.764,.542,ce,8),Zi(n,2.335,0,2.328,.439,dn)})})}function zg(n){n.loft([[-3.64,.4,.984,-.921],[-1.92,1.809,1.985,-1.861],[.582,1.614,1.764,-1.926],[2.751,.843,.878,-1.037]],Ct,di,ce);for(let t=0;t<8;t++)n.at(0,0,0,0,0,t*Ht/8,()=>{n.plate([[.087,-.487],[2.326,-2.117],[2.023,.226],[.864,2.128]],.63,1.266,t%2?Pi:Pe,Ct),n.box(1.233,0,1.72,.427,.691,1.114,Ct),n.rod([1.065,0,2.32],[1.496,0,2.367],.065,fn)});n.both(()=>{for(let t=0;t<3;t++)n.at(1.221,(1-t)*.742,-t*.338,0,.083-t*.085,(1-t)*.481-.092,()=>{let e=[7.387,9.653,7.48][t];n.plate([[.03,-1.017],[e-.04,-3.873],[e,-2.58],[e*.788,-.015],[2.54,1.41],[.284,1.733]],.446,.917,Ct,di),n.plate([[.214,-.336],[e*.951,-3.638],[e-.22,-2.892],[e*.793,-.419],[2.58,1.29],[.421,1.218]],.491,.587,t===1?Pi:ce,Ct),n.plate([[2.072,-.371],[e*1.012,-3.923],[e*.708,-.135],[2.563,.879]],.558,.511,Yi,Nu),n.rod([.648,.02,1.696],[2.815,.02,1.223],.119,Pe),n.rod([2.694,.02,1.214],[e*.788,.039,-.015],.091,fn),n.rod([e*.797,0,-.048],[e*.962,0,-2.694],.132,Pe),n.rod([1.73,.426,-.226],[e,-.267,-3.727],.065,Pe);for(let i=0;i<5;i++)n.box(2.441+i*.772,.057,.39-i*.176,.257,1.084,2.175,i===0?Pe:Ct,di);n.tube(1.641,0,-.357,2.051,.441,.254,ce,7,_i)});n.at(.727,1.14,.334,0,0,1.167,()=>{n.plate([[0,-.752],[3.473,-2.33],[2.363,.21],[.071,1.191]],.187,.456,Pe,Ct),n.plate([[.315,-.161],[3.272,-1.935],[2.276,-.014],[.394,.892]],.221,.281,Ct,ce)}),Zi(n,3.517,-.082,1.152,.971,_i,Pe),n.rod([.639,-1.516,.82],[1.733,-3.47,-1.376],.24,Pe),n.rod([1.229,-1.827,.09],[2.77,-3.37,-1.629],.145,Pi)}),Zi(n,0,0,2.811,1.037,fn,Pe)}function Vg(n,t){let e=t===1,i=e?dn:fn;n.hoop(0,0,-.246,5.702,.31,.279,Ct,56),n.hoop(0,0,-.044,5.545,.098,.176,i,56),n.hoop(0,0,-.288,4.611,.097,.156,e?ns:Pe,48);for(let s=0;s<12;s++){let r=s*Ht/12;n.hoop(0,0,-.184,5.629,.712,.355,s%2===0?ce:Ct,5,r+.035,r+.468),n.hoop(0,0,.187,5.496,.22,.098,s%2===0?i:Pe,5,r+.061,r+.436),n.at(0,0,0,0,0,r,()=>{n.box(5.104,0,.01,1.55,.405,.949,e?ns:Pe,Ct),n.box(5.504,0,.585,.854,.182,.483,i),(s%2===0||!e)&&n.at(5.528,0,-.23,0,0,.234,()=>{n.plate([[0,-.389],[e?1.732:2.28,-1.57],[1.037,0],[0,.162]],.25,.458,e?Ur:Yi,Ct),n.rod([.124,0,.188],[1.255,0,-.204],.073,i)})})}}function Hg(n){let t=new Ii,e=12700631,i=5071742,s=3685714,r=15087137,a=De(16731947),o=vi(14123337),l=n%3,c=[e,2435394,3287352][l],h=[i,1317677,1446946][l],u=[r,6776481,o][l],d=[a,De(4446463),De(16742693)][l];return t.at(0,0,0,-Math.PI/2,0,0,()=>{t.tube(0,0,-10,.39,1.178,.72,c,7,h),t.tube(0,0,.41,2.94,.717,.348,c,7,h),t.tube(0,0,2.96,4.544,.307,.097,c,7,d),t.tube(0,0,4.442,5.6,.072,.017,h,6,a),t.tube(0,0,5.516,5.61,.063,.035,d,6);for(let f=0;f<5;f++){let g=-2.93+f*.96,x=.9-f*.037;t.tube(0,0,g,g+.236,x,x,h,7),t.tube(0,0,g+.232,g+.31,x-.042,x-.042,d,7)}for(let f=0;f<3;f++)t.tube(0,0,2.87+f*.365,3.088+f*.365,.415-f*.043,.336-f*.043,u,7);for(let f=0;f<4;f++)t.at(0,0,0,0,0,f*Ht/4+1.09,()=>{t.plate([[.513,-3.67],[1.436,-5.984],[1.216,1.172],[.608,2.766]],.094,.236,c,h),t.rod([1.209,0,1.063],[1.29,0,-1.227],.061,u),t.box(1.053,0,-2.022,.384,.674,.867,h),l===1&&t.rod([1.177,0,.54],[1.01,0,3.153],.083,d)});l===1&&(t.hoop(0,0,2.284,2.169,.136,.053,u,26),t.hoop(0,0,2.473,2.069,.061,.033,d,26),t.hoop(0,0,.122,2.293,.21,.135,h,26))}),t.end()}function Gg(n){let t=new Ii,e=n===0?12167837:3158086,i=n===0?14867154:4080465,s=3687264,r=n===0?14181688:n===1?10960817:15415332,a=De(n===0?16762719:n===1?8363775:16741152);for(let o=0;o<20;o++){if((o+6*n)%13===0||o===4&&n===2)continue;let l=o*Ht/20,c=l+Ht/20;t.hoop(0,0,0,1.072,.072,.084,s,4,l+.002,c-.005),t.hoop(0,0,.067,1.112,.098,.069,o%3===1?i:e,5,l+.019,c-.016),t.hoop(0,0,.122,1.024,.025,.041,o%3===1?r:s,5,l+.033,c-.033),t.hoop(0,0,.138,1.067,.012,.018,a,5,l+.063,c-.068),t.hoop(0,0,.121,1.164,.122,.044,o%4?s:r,2,l+.011,l+.041)}return t.end()}function Wg(n){let t=new Ii,e=Ri(n*63213);for(let i=0;i<7;i++){let s=.09+e()*.63;t.at(i===0?0:e()*5-2.5,i===0?0:e()*6-3,e()*3,e()*6.28,e()*6.28,e()*6.28,()=>{t.box(0,0,0,s*.89,s*1.693,s*.403,i%2?3680575:5652562,1973552),i===0&&t.box(0,s*.437,0,s*.92,s*.19,s*.481,De(16730648))})}return t.end()}var Vo=class{constructor(t){this.view=t,this.env=t.env,this.group=new Bi,t.scene.add(this.group),this.group.visible=!1,this.geometry=new Map,this.live=new Map,this.pool={},this.scroll=0,this.level=-1,this.random=Ri(557371);let e=Fu();this.escorts=[Rn(e,this.env),Rn(e,this.env)],this.group.add(...this.escorts),this.road=new Bi,this.group.add(this.road),this.path=[],this.clouds=Xg(),this.group.add(this.clouds)}getGeo(t){let e=t+(t==="boss"||t==="ring"||t==="shield"?this.level:"");return this.geometry.has(e)||this.geometry.set(e,Ou(t,this.level)),this.geometry.get(e)}setLevel(t){if(t===this.level)return;for(let r of this.live.values())this.release(r);this.live.clear(),this.level=t,this.road.clear();let e=new Set;for(let r of this.path)r.mesh.material.dispose(),e.add(r.mesh.geometry);e.forEach(r=>r.dispose()),this.path=[],this.scroll=0;let i=[Hg(t),Gg(t),Wg(t+1)],s=(r,a,o,l,c,h=0)=>{let u=Rn(i[r],this.env,!0);u.material.depthWrite=!0,u.renderOrder=-200,this.road.add(u),u.scale.setScalar(c),u.material.uniforms.ground.value=r===0?1:0,this.path.push({mesh:u,type:r,x:a,y:o,z:l,scale:c,roll:h})};for(let r=0;r<13;r++){let a=this.random,o=r%2?-1:1;s(t===2?2:0,o*(7.56+a()*20.8),t===2?(a()-.5)*21:-3.05-a()*3.5,5+r*5.865,.525+a()*.794,t===0?-.08+a()*.16:(a()-.5)*.5)}if(t!==1)for(let r=0;r<2;r++)s(1,0,0,33+r*38.5,6.115+r*1.55,this.random()*Ht);if(t!==0)for(let r=0;r<12;r++)s(2,(r%2?1:-1)*(5+this.random()*12),(this.random()-.5)*15,7+r*5.97,.482+this.random()*.61,this.random()*5);i.forEach(r=>{this.path.some(a=>a.mesh.geometry===r)||r.dispose()})}travel(t,e){let i=this.view,s=t.p,r=i.aspect,a=t.state==="gates"?12:t.boost?3.61:t.state==="bossin"||t.boss?3.4:6.223;this.scroll+=e*a;let o=this.clouds.material.uniforms;o.texShift.value=this.scroll*.029,o.level.value=this.level,o.aspect.value=r,o.bank.value=s.lean*.084,o.pan.value=s.x;let l=(s.x-.5)*-.94,c=(s.y-.611)*.626;this.road.rotation.z=.116*s.lean;for(let h of this.path){let{mesh:u,type:d,scale:f,roll:g}=h,x=((h.z-this.scroll)%77+77)%77;if(u.visible=x>1.863,!u.visible)continue;let m=Le((76.8-x)/33.7)*Le((x-1.87)/(d===1?3.05:3.827));u.position.set(h.x+l,h.y+c,-x),u.rotation.set(d===2?g+t.t*.092:0,d===1?.029*Math.sin(g):g+t.t*.014,g+(d===2?t.t*.071:0));let p=u.material.uniforms;p.mist.value=ct(.13+x*.015,0,.89),p.fade.value=m*(d===1?.79:.932),u.renderOrder=-10-Math.round(x*4)}}make(t){var o;let e=t+"-"+this.level,i=(o=this.pool)[e]||(o[e]=[]);if(i.length)return i.pop();let s=this.getGeo(t),r=Rn(s,this.env),a={key:e,main:r,width:s.boundingBox.max.x-s.boundingBox.min.x};return t==="boss"&&this.level>0&&(a.ring=Rn(this.getGeo("ring"),this.env)),a}release(t){this.group.remove(t.main),t.ring&&this.group.remove(t.ring),this.pool[t.key].push(t)}clear(){for(let t of this.live.values())this.release(t);this.live.clear(),this.group.visible=!1}show(t,e,i=1){let s=this.view,r=t.p,a=s.elapsed+=e,o=t.settings.reduce?.22:1;this.setLevel(t.level),this.group.visible=!0,this.travel(t,e);let l=s.aspect,c=s.hero;s.env.phase.value=a,s.showSky(r.lean*.059*o,(r.x-.5)*.054*o,(.61-r.y)*.044*o,t.boost?1:0,1),this.group.position.y=0,this.group.scale.setScalar(1);let h=new Set;for(let y of t.enemies){let S=y===t.boss&&t.state==="explode"&&t.ft<1.864;if(y.dead&&!S)continue;let R=this.live.get(y.id);R||(R=this.make(y.type),this.group.add(R.main),R.ring&&this.group.add(R.ring),this.live.set(y.id,R)),h.add(y.id);let{main:A,ring:P,width:T}=R,M=y.type==="boss",b=y.type==="shield",I=y.z,O=I*y.wide*y.scale/T;qs(y.x,y.y,I,l,A.position);let k=(y.x-.5)*l,H=M?[.412,.087,.226][t.level]+.046*Math.sin(t.t*1.37):.248+Math.sin(a*3.13+y.phase)*.113;b&&(H=0),A.rotation.set(H+(.5-y.y)*.65,-Math.atan(k)*.79+y.turn,y.bank,"YXZ"),S&&(A.rotation.z+=t.ft*.35,A.position.y-=t.ft*t.ft*.118),A.scale.setScalar(O),A.material.uniforms.hit.value=S?.26+.209*Math.cos(t.ft*45):y.flash*3.87,A.material.uniforms.mist.value=Bu(y.z),P&&(P.position.copy(A.position),P.position.z-=O*.51,P.rotation.copy(A.rotation),P.rotation.z+=a*(y.phase2?.71:.38),P.scale.setScalar(t.level===1?O*.779:O*.835),P.material.uniforms.hit.value=y.flash*1.28,P.material.uniforms.mist.value=Bu(y.z))}for(let[y,S]of this.live)h.has(y)||(this.release(S),this.live.delete(y));let u=r.roll>0?1.467:t.boost?1.43:1,d=Ht*r.lastDir*(r.roll>0?Le(r.roll/.436):0),f=r.x,g=r.y,x=1;c.visible=t.state!=="fall"&&!t.dead,qs(f,g,x,l,c.position);let m=ct(-(t.aim.x-r.x)*l*.328-r.vx*.16,-.517,.517),p=.052+(g-t.aim.y)*.264+r.tilt;c.rotation.set(p,m,r.lean+d,"YXZ");let E=[.0203,.0196,.0215][s.type]*(t.boost?.95:1);if(c.scale.setScalar(E),c.material.uniforms.hit.value=r.flash*.97+(r.inv>0?Math.max(0,Math.cos(a*49)*.31):0),i<1){let y=Le(i);c.rotation.set(Ut(.27,p,y),Ut(-1.235,m,y),Ut(-.414,r.lean,y)+Math.sin(Math.PI*y)*.347,"YXZ"),qs(Ut(.664,f,y),Ut(.519,g,y),1,l,c.position),c.scale.setScalar(Ut(.077*Math.min(1.006,l/1.68),E,y)),u+=Math.sin(Math.PI*y)*.66}for(let y=0;y<2;y++){let S=this.escorts[y];if(S.visible=y<t.mod("wing")&&c.visible&&i>.87,!S.visible)continue;let R=t.wingman(y);qs(R.x,R.y,1.08,l,S.position),S.rotation.set(p+.184+Math.sin(a*4+y)*.046,m*.632+.113*(y===0?-1:1),r.lean*.738,"YXZ"),S.scale.setScalar(.0158*Le((i-.87)/.13))}s.soot(a,u,r.roll>0||t.boost?2:0),s.renderer.render(s.scene,s.camera)}};function Bu(n){return ct((n-3.25)*.042,0,.406)}function Xg(){let t=Ri(9022),e=new Uint8Array(256*256),i=new Float32Array(256*256);for(let a=0;a<6;a++){let o=8<<a,l=Float32Array.from({length:o*o},()=>t()),c=.45*Math.pow(.544,a);for(let h=0;h<256;h++){let u=h*o/256|0,d=Le(h*o/256-u),f=(u+1)%o;for(let g=0;g<256;g++){let x=g*o/256|0,m=Le(g*o/256-x),p=(x+1)%o;i[h*256+g]+=c*Ut(Ut(l[u*o+x],l[u*o+p],m),Ut(l[f*o+x],l[f*o+p],m),d)}}}for(let a=0;a<256*256;a++)e[a]=ct(i[a])*255;let s=new gr(e,256,256,Tr);s.wrapS=s.wrapT=As,s.minFilter=Hi,s.magFilter=li,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new we(new zi(2,2),new Re({uniforms:{field:{value:s},texShift:{value:0},level:{value:0},aspect:{value:1},bank:{value:0},pan:{value:.5}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}",fragmentShader:`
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
   `,transparent:!0,depthWrite:!1,depthTest:!0}));return r.frustumCulled=!1,r.renderOrder=2,r}var Ae={barrel:{name:"钨芯弹头",en:"TUNGSTEN",cat:0,icon:"laser",cap:4,desc:"主炮伤害提高 25%。"},cycle:{name:"极速供弹",en:"OVERCLOCK",cat:0,icon:"fan",cap:3,desc:"主炮射速提高 20%。"},prism:{name:"折射棱镜",en:"PRISM",cat:0,icon:"link",cap:3,desc:"命中后向另一目标折射，造成 38% 主炮伤害。叠加可强化折射。"},crit:{name:"鹰眼阵列",en:"HAWKEYE",cat:0,icon:"aim",cap:3,desc:"主炮暴击率提高 17 个百分点。暴击造成双倍伤害。"},split:{name:"蜂群弹舱",en:"HIVE",cat:1,icon:"missile",cap:3,desc:"每轮齐射多发射 2 枚导弹。"},heat:{name:"红莲战部",en:"WILDFIRE",cat:1,icon:"burst",cap:3,desc:"导弹伤害提高 40%，爆炸同时波及附近目标。"},recycle:{name:"弹舱回路",en:"RELOAD",cat:1,icon:"time",cap:3,desc:"导弹冷却缩短 16%，每次击破再缩短 0.2 秒。"},wing:{name:"僚机支援",en:"WINGMAN",cat:1,icon:"drone",cap:2,rare:!0,desc:"部署 1 架自主攻击的僚机，自动瞄准并射击。"},cell:{name:"聚日透镜",en:"SUN CELL",cat:2,icon:"bolt",cap:3,desc:"能量获取提高 35%，超载额外持续 0.6 秒。"},blaze:{name:"日冕风暴",en:"SOLAR FLARE",cat:2,icon:"star",cap:3,rare:!0,desc:"超载光束伤害提高 45%，持续灼烧周围敌机。"},blink:{name:"相位引擎",en:"PHASE",cat:2,icon:"roll",cap:3,desc:"翻滚冷却缩短 17%。翻滚后主炮强化 45%，持续 1 秒。"},ghost:{name:"余晖反击",en:"AFTERGLOW",cat:2,icon:"wing",cap:2,rare:!0,desc:"完美闪避时额外发射 4 枚追踪导弹，并恢复 8 点护盾。"},shield:{name:"偏转护盾",en:"AEGIS",cat:3,icon:"shield",cap:3,desc:"护盾上限提高 22 点，护盾再生速度提高 50%。"},repair:{name:"纳米修复",en:"REPAIR",cat:3,icon:"plus",cap:3,desc:"立即恢复 30 点装甲，此后每击破 5 个目标修复 5 点。"},armor:{name:"陶瓷装甲",en:"CERAMIC",cat:3,icon:"shield",cap:3,desc:"装甲上限提高 35 点，并修复 35 点装甲。"},reactor:{name:"不熄之火",en:"PHOENIX",cat:3,icon:"burst",cap:1,rare:!0,desc:"每次行动限一次。受到致命伤害时恢复 55% 装甲并清除弹幕。"},cache:{name:"前线补给",en:"RESUPPLY",cat:3,icon:"plus",cap:999,desc:"恢复所有装甲并获得 3,000 分。"},focus:{name:"火力校准",en:"CALIBER",cat:0,icon:"laser",cap:999,desc:"主炮、导弹和超载光束伤害提高 8%。"},over:{name:"满载出击",en:"FULL CHARGE",cat:2,icon:"bolt",cap:999,desc:"立即充满超载能量，获得 2,000 分。"}},vc=[{name:"主炮",color:"#ff935f"},{name:"支援",color:"#60ddff"},{name:"超载",color:"#ceabff"},{name:"生存",color:"#68e6bf"}],Ji=[["first","初试锋芒","首次击破敌机","play"],["dodge","刹那之间","单次行动完美闪避 3 次","roll"],["chain","长空连击","达成 15 连击","link"],["gates","穿针引线","单次行动穿过 8 道光环","wing"],["buster","破阵者","击毁首个首领 · 解锁夜樱涂装","burst"],["sun","逐日者","通关剧情战役 · 解锁极地涂装","star"],["ace","日蚀王牌","王牌难度通关 · 解锁曜金涂装","trophy"],["loop","无尽黎明","无尽巡猎中击毁 4 个首领","medal"]],In=["","","","buster","sun","ace"];function Ho(n){let t=n.stats;return[t.kill>=1,t.dodge>=3,t.combo>=15,t.ring>=8,t.boss>=1,!n.mode&&t.boss>=3,!n.mode&&n.difficulty===2&&t.boss>=3,!!n.mode&&t.boss>=4].flatMap((e,i)=>e?[Ji[i][0]]:[])}var ku={scout:{name:"巡弋机",hp:52,wide:.154,r:.053,points:120},bomber:{name:"重型炮艇",hp:155,wide:.242,r:.081,points:270},sniper:{name:"狙击机",hp:82,wide:.176,r:.064,points:220},talon:{name:"扑翼机",hp:38,wide:.133,r:.051,points:150},relay:{name:"浮游母机",hp:263,wide:.268,r:.092,points:390},mine:{name:"拦截雷",hp:21,wide:.09,r:.034,points:60},shield:{name:"护盾核心",hp:235,wide:.126,r:.06,points:310},boss:{name:"日镜守卫",hp:2800,wide:.991,r:.175,points:3800}};var Qe=[{name:"赤隼",id:"XF-07",en:"FALCON",type:"均衡型战机",weapon:"双联脉冲炮",desc:"双炮交替射击，火力和机动性均衡。擦弹时额外获得 30% 能量。",hp:110,shield:32,rate:10,damage:10,velocity:.69,roll:1.65,reload:5.6,rack:5,gain:1.3,bars:[77,78,76]},{name:"蓝闪",id:"VX-12",en:"SWIFT",type:"高速截击机",weapon:"高频磁轨炮",desc:"高速连射，精准命中核心时伤害更高。翻滚冷却短，适合贴近弹幕飞行。",hp:82,shield:24,rate:16,damage:6.6,velocity:.86,roll:1.08,reload:5.1,rack:4,gain:1,bars:[83,98,54]},{name:"金砧",id:"HB-26",en:"ANVIL",type:"重装歼击机",weapon:"爆裂重炮",desc:"重炮命中后对附近敌人造成溅射伤害。配备重型装甲和七联装导弹。",hp:145,shield:44,rate:4.5,damage:20.5,velocity:.574,roll:1.98,reload:6.2,rack:7,gain:1,bars:[96,58,99]}],_c=["熔岩白","深海蓝","砂岩金","夜樱","极地","曜金"],Li=[{name:"晨曦云海",en:"DAWN SEA",boss:"裂风者",bossEN:"GALE",objective:"穿越云海，摧毁拦截舰，重启第一座日镜。",brief:"这里是灯塔。第一座日镜失联，护航舰队需要一条通路。",outro:"第一座日镜重新上线。我们在雷暴里收到了幸存者的信号。"},{name:"雷暴浮城",en:"STORM CITY",boss:"鸣雷之眼",bossEN:"TEMPEST",objective:"突破雷幕，在浮城上空救出被困的运输船。",brief:"信号就在云层下方。小心，雷暴里藏着狙击机。",outro:"运输船已脱离风暴。最后的日镜正在吞噬整片天空。"},{name:"日蚀环带",en:"ECLIPSE",boss:"蚀日王冠",bossEN:"CORONA",objective:"突入轨道环，解除日镜封锁，点亮归途。",brief:"最后一道防线了。穿过日蚀，把大家带回家。",outro:"日镜全部复位。看到了吗？地平线的那一端，城市又亮起来了。"}],Di=[{name:"巡航",tip:"伤害降低，自动修复更快",atk:.65,hp:.78,pace:.88,regen:1.42,mult:.75},{name:"标准",tip:"推荐初次飞行，均衡挑战",atk:1,hp:1,pace:1,regen:1,mult:1},{name:"王牌",tip:"更密集的弹幕，更高的得分",atk:1.32,hp:1.28,pace:1.19,regen:.75,mult:1.6}],yc={version:1,craft:0,paints:[0,1,2],difficulty:1,mode:0,options:{volume:.74,music:.54,fx:.74,mute:!1,quality:1,shake:.5,assist:!0,auto:!1,guide:!0,reduce:!1},best:[0,0],runCount:0,totals:{kill:0,dodge:0,time:0,boss:0,clear:0,combo:0,ring:0},badges:[],recent:[],save:null},zu="suntrace.flier.v1",Ys=(n,t=Number.MAX_SAFE_INTEGER)=>Number.isFinite(n)&&n>=0&&n<=t,qe=(n,t)=>Number.isInteger(n)&&Ys(n,t),Mc=n=>!!n&&qe(n.craft,2)&&qe(n.mode,1)&&qe(n.difficulty,2),qg=n=>Mc(n)&&typeof n.date=="string"&&/^\d\d \/ \d\d$/.test(n.date)&&qe(n.score,1e12)&&qe(n.seed,2147483647)&&typeof n.win=="boolean";function Yg(n){return!Mc(n)||!qe(n.seed,2147483647)||!qe(n.wave,3)||!qe(n.stage,n.mode?1e4:2)||!qe(n.score,1e12)||!n.stats||!n.modules||Array.isArray(n.modules)||typeof n.modules!="object"||!Ys(n.energy,100)||!Ys(n.armor,250)||n.armor<1||!qe(n.rerolls,4)||typeof n.usedLife!="boolean"||!["kill","dodge","graze","time","boss","clear","combo","ring","shots","hits","ult","damage"].every(t=>Ys(n.stats[t],1e12))?!1:Object.entries(n.modules).every(([t,e])=>Object.prototype.hasOwnProperty.call(Ae,t)&&qe(e,Ae[t].cap===999?4e4:Ae[t].cap))}function Vu(){let n=structuredClone(yc);try{let t=JSON.parse(localStorage.getItem(zu));if(t?.version!==1)return n;if(Mc(t))for(let e of["craft","mode","difficulty"])n[e]=t[e];qe(t.runCount,1e9)&&(n.runCount=t.runCount),n.paints=n.paints.map((e,i)=>qe(t.paints?.[i],5)?t.paints[i]:e),n.best=n.best.map((e,i)=>qe(t.best?.[i],1e12)?t.best[i]:e);for(let e in n.options){let i=t.options?.[e];(typeof n.options[e]=="boolean"?typeof i=="boolean":e==="quality"?qe(i,2):Ys(i,1))&&(n.options[e]=i)}for(let e in n.totals)Ys(t.totals?.[e])&&(n.totals[e]=t.totals[e]);Array.isArray(t.recent)&&(n.recent=t.recent.filter(qg).slice(0,8)),Array.isArray(t.badges)&&(n.badges=Ji.map(e=>e[0]).filter(e=>t.badges.includes(e))),Yg(t.save)&&(n.save=t.save)}catch{}return n}function Hu(n){try{return localStorage.setItem(zu,JSON.stringify(n)),!0}catch{return!1}}var Ki="#62edff",ti="#ffc064",bc="#ff5931",Gu="#ff4962",he="#ffffff",Nr="#b8cde2";var Sc='"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';function Wo(n,t,e,i,s,r=he,a="left"){n.font=s,n.fillStyle=r,n.textAlign=a,n.textBaseline="middle",n.fillText(t,e,i)}function Ye(n,t,e,i,s=16,r=he,a="left",o=!0){Wo(n,t,e,i,(o?"bold ":"")+s+"px "+Sc,r,a)}function Ze(n,t,e,i,s=20,r=he,a="left"){Wo(n,t,e,i,s+"px num",r,a)}function Ln(n,t,e,i,s=27,r=he,a="left"){Wo(n,t,e,i,s+"px display",r,a)}function Go(n,t,e,i,s,r=he,a="left"){Wo(n,t,e,i,s+"px cond",r,a)}function rs(n,t,e,i,s,r){n.fillStyle=r,n.fillRect(t,e,i,s)}function pn(n,t,e,i,s,r=0,a=0,o=Ht){n.beginPath(),n.arc(t,e,i,a,o),r?(n.strokeStyle=s,n.lineWidth=r,n.stroke()):(n.fillStyle=s,n.fill())}function ei(n,t,e,i,s,r,a=5){n.fillStyle=r,n.beginPath(),n.moveTo(t+a,e),n.lineTo(t+i+a,e),n.lineTo(t+i,e+s),n.lineTo(t,e+s),n.closePath(),n.fill()}function Pn(n,t,e,i=0){n.beginPath(),n.moveTo(t[0],t[1]);for(let s=2;s<t.length;s+=2)n.lineTo(t[s],t[s+1]);i?(n.strokeStyle=e,n.lineWidth=i,n.stroke()):(n.fillStyle=e,n.fill())}function Zg(n,t,e,i,s=14){n.font="bold "+s+"px "+Sc;let r=Math.max(24,n.measureText(t).width+14);n.fillStyle="#08182f9c",n.strokeStyle="#dae9fe91",n.lineWidth=1.14,n.beginPath(),n.roundRect?n.roundRect(e-r/2,i-11,r,22,4):n.rect(e-r/2,i-11,r,22),n.fill(),n.stroke(),Ye(n,t,e,i,s,he,"center")}function ss(n,t,e,i,s,r=.8){let a=n.createLinearGradient(t-i/2,0,t+i/2,0);a.addColorStop(0,"#06142700"),a.addColorStop(.22,"#051328d7"),a.addColorStop(.78,"#051328d7"),a.addColorStop(1,"#06142700"),n.save(),n.globalAlpha*=r,rs(n,t-i/2,e-s/2,i,s,a),n.restore()}function as(n,t,e,i=9,s="#011224e6"){n.shadowColor=s,n.shadowOffsetX=t,n.shadowOffsetY=e,n.shadowBlur=i}function wc(n){n.shadowColor="transparent",n.shadowBlur=0,n.shadowOffsetX=n.shadowOffsetY=0}function Jg(n,t,e,i){let s=t.p,r=t.s,a=Qe[r.craft],o=i?26:42,l=774,c=i?236:291;n.save(),n.translate(o,l),as(n,0,2),Pn(n,[3,21,14,-2,25,21,14,16],he),Pn(n,[9,22,14,20,19,22,14,26],bc),Ln(n,a.name,37,12,25),Ze(n,a.id,104,14,15,Nr),Go(n,Math.ceil(r.armor),c-48,15,36,r.armor/t.hpMax<.27?Gu:he,"right"),Ze(n,"/ "+t.hpMax,c+5,18,14,Nr,"right"),wc(n);let h=ct(r.armor/t.hpMax);ei(n,-2,36,c+6,16,"#061c32ca",4.6),h>0&&ei(n,0,38,c*h,12,h<.28?Gu:he,3.7);for(let u=1;u<10;u++)ei(n,u*c/10,38,2.25,12,"#06162dba",3.7);ei(n,-2,55,c+3,10,"#061c32ef",3),s.shield>0&&ei(n,0,57,c*ct(s.shield/t.maxShield),6,Ki,2),as(n,0,1,6),Ye(n,"装甲",0,81,14),rs(n,46,74,1,13,"#ffffff6e"),Ye(n,"护盾",61,81,14,Ki),Ze(n,Math.ceil(s.shield)+" / "+t.maxShield,105,82,15,Ki),s.noHeal<=0&&s.shield<t.maxShield?Ye(n,"充能中",c,81,13,Ki,"right"):s.noHeal>0&&Ze(n,s.noHeal.toFixed(1)+"s",c,82,14,Nr,"right"),n.restore()}function Kg(n,t,e){if(t===0)Pn(n,[-2,-16,-9,-3,-9,7,-4,3,1,7,6,3,6,-4],e),Pn(n,[8,-10,12,-3,12,6,9,4],e),Pn(n,[-13,-7,-11,-3,-11,6,-15,9],e),rs(n,-5,8,2.6,6.9,e),rs(n,1,8,2.66,6.9,e);else if(t===1){for(let i=0;i<2;i++)pn(n,0,0,12.4,e,3,-2.964,-.368),Pn(n,[6,-4,15,0,16,-10],e),n.rotate(Math.PI);Pn(n,[0,-7,5,5,0,3,-5,5],e)}else Pn(n,[4,-19,-11,3,-2,3,-5,18,12,-5,3,-5],e)}function $g(n,t,e,i){let s=t.p,r=t.s,a=i?103:121,o=e-(i?68:88),l=[["追踪导弹","右键",ct(1-s.reload/t.reloadTime),s.reload,Ki],["翻滚","空格",1-s.rollCD/t.rollTime,s.rollCD,he],["日冕超载","E",t.boost?s.boost/t.burstTime:r.energy/100,t.boost?s.boost:0,ti]];for(let c=0;c<3;c++){let[h,u,d,f,g]=l[c],x=d>=.999;n.save(),n.translate(o-c*a,796);let m=c===2?33:28;if(x&&c===2&&(n.shadowBlur=17,n.shadowColor=ti),n.lineCap="butt",pn(n,0,0,m+5,"#071629cc"),wc(n),pn(n,0,0,m,"#c7d9e13f",3.2),pn(n,0,0,m,g,3.5,-Math.PI*.5,ct(d)*Ht-Math.PI*.5),c===2&&!x&&!t.boost?Ze(n,Math.floor(r.energy)+"%",0,2,18,ti,"center"):f>.016?Go(n,f.toFixed(1),0,0,27,c===2?ti:he,"center"):Kg(n,c,g),t.touch||Zg(n,t.pad?["RB","A","Y"][c]:t.keysOnly?["K","空格","E"][c]:u,0,-m-17,13),as(n,0,1,7),Ye(n,c===2&&t.boost?"超载中":h,0,53,16,c===2?ti:he,"center"),c===0){let p=t.jet.rack+2*t.mod("split");for(let E=0;E<p;E++)ei(n,-p*3+E*6,33,3.7,5,x?Ki:"#8aabbd74",1.6)}n.restore()}}function jg(n,t,e,i){let s=t.s,r=Li[t.level],a=i?25:41;if(n.save(),as(n,0,2,8),ei(n,a-1,40,6,32,bc,8),Ln(n,r.name,a+28,56,33),Ze(n," /  "+Ve(s.stage+1),a+171,59,20,Nr),s.mode&&Ye(n,"无尽",a+245,56,16,ti),s.wave!==3){Ye(n,"第 "+(s.wave+1)+" 波",a,95,17,he);for(let l=0;l<3;l++)ei(n,a+77+39*l,91,32,6,l<=s.wave?l===s.wave?bc:he:"#cedcea50",3)}else Ye(n,"首领拦截",a,95,17,"#ffcf99");if(Ze(n,Oo(s.stats.time),a+216,96,17,Nr),t.challenge){let l=s.score>t.challenge.score;Ye(n,l?"已超越好友":"挑战目标",a,132,16,l?Ki:ti),Ze(n,t.challenge.score.toLocaleString("en-US"),a+104,133,19,l?Ki:he)}let o=e-a-63;Ze(n,"SCORE",o-181,65,14,"#c4d9ed","right"),Go(n,Ve(s.score,8),o,64,41,he,"right"),t.combo>=2&&(Ln(n,"连击",o-48,113,18,ti,"right"),Go(n,"×"+t.combo,o+3,111,31,ti,"right"),ei(n,o-116,135,114,4,"#ffffff42",1.4),ei(n,o-116,135,114*ct(t.streak/4.72),4,ti,1.4)),pn(n,e-a-12,59,23,"#091d39a8"),pn(n,e-a-12,59,23,"#ffffff6e",1.23),rs(n,e-a-18,51,4,16,he),rs(n,e-a-10,51,4,16,he),n.restore()}function Qg(n,t,e){let i=t.boss;if(!i||i.dead||t.state!=="fight")return;let s=Math.min(575,e*.384),r=53;n.save(),n.translate(e/2,r),ss(n,0,8,s*1.48,76);let a=i.phase2?"#ff692e":"#ff3557";as(n,0,1,6),Ln(n,Li[t.level].boss,0,-7,26,he,"center"),Ze(n,"BOSS   /   "+Ve(t.level+1),-s*.5,-4,15,"#ff9982"),Ze(n,Math.ceil(i.hp/i.max*100)+"%",s*.5,-4,18,he,"right"),wc(n),ei(n,-s*.5-4,16,s+8,14,"#020c1dcf",4),ei(n,-s*.5-1,19,s*ct(i.hp/i.max),8,a,2.3);for(let o=1;o<10;o++)ei(n,-s*.5+s/10*o,19,2.2,8,"#49172a99",2.3);if(t.protected())for(let[o,l]of i.nodes.entries())l.dead||ei(n,o?4:-s*.5,33,(s*.5-4)*ct(l.hp/l.max),3.2,ti,1.3);n.restore()}function t1(n,t,e,i,s){let r=t.ft,a=t.state,o=Li[t.level],l=t.s;n.save();let c=l.wave===0&&l.stage===0&&t.settings.guide;if(a==="intro"||a==="bossin"){let f=a==="bossin",g=ct(Math.min(r/.38,(t.introTime-r)/.32));n.globalAlpha=g;let x=f?516:l.wave===0?298:306,m=x-22*Le(r/t.introTime);ss(n,i*.5,m,835,f?126:149,.772),f?(Ze(n,"W  A  R  N  I  N  G",i*.5,m-29,19,"#ff886a","center"),Ln(n,o.boss,i*.5,m+24,55,he,"center")):(Ze(n,"S E C T O R    "+Ve(l.stage+1)+"    /    "+o.en,i*.5,m-44,17,ti,"center"),Ln(n,l.wave===0?o.name:"第 "+(l.wave+1)+" 波",i*.5,m+4,56,he,"center"),Ye(n,l.wave===0?o.objective:l.wave===1?"突破第二道拦截线，准备穿环补给。":"击退守卫编队，逼近首领。",i*.5,m+55,17,he,"center"))}else a==="clear"?(n.globalAlpha=ct(Math.min(r/.17,(1.25-r)/.24)),ss(n,i*.5,328,709,94,.833),Ze(n,"W A V E   "+Ve(l.wave+1)+"   C L E A R",i*.5,304,16,Ki,"center"),Ln(n,"空域肃清",i*.5,347,45,he,"center")):a==="gates"?(ss(n,i/2,164,653,58),Ye(n,"穿过金色光环，修复装甲并补充能量",i/2,164,21,"#ffdb8c","center")):a==="explode"&&r>1.85&&(n.globalAlpha=ct((r-1.85)*3),ss(n,i/2,351,832,147),Ze(n,"S E C T O R    "+Ve(l.stage+1)+"    C L E A R",i*.5,314,17,ti,"center"),Ln(n,"日镜重启",i*.5,363,59,he,"center"),Ye(n,o.boss+"已被击毁",i*.5,405,18,he,"center"));n.restore();let h=e.message;h&&h.left>0&&a==="fight"&&(n.save(),n.globalAlpha=ct(Math.min(h.left*3.6,(h.duration-h.left)*6)),ss(n,i*.5,149,552,46,.91),Ye(n,h.text,i*.5,149,18,h.color,"center"),n.restore());let u="",d=a==="fight"?t.waveTime:0;if(a==="intro"&&l.wave===0&&!c&&(u=o.brief),c&&(a==="intro"||a==="fight"&&d<14.3)&&(u=t.touch?d<5?"左手滑动控制战机  ·  右手拖动瞄准":"轻触右下角的技能按钮":t.pad?"左摇杆移动   右摇杆瞄准   RT 开火   A 翻滚":t.keysOnly?d<6?"方向键移动   ·   按住 J 自动瞄准并射击":"K 齐射   ·   空格翻滚   ·   E 超载":d<5.7?"WASD 移动   ·   鼠标瞄准   ·   按住左键射击":d<10?"右键发射追踪导弹   ·   空格翻滚躲避":"擦弹积攒能量   ·   充满后按 E 超载"),t.settings.guide&&l.wave===1&&t.level===0&&a==="fight"&&d<4.3&&(u="贴近敌弹翻滚，触发完美闪避"),t.settings.guide&&l.wave===2&&t.level===0&&a==="fight"&&d<5.3&&(u="锁定圈收紧时立即离开，避开狙击光束"),t.settings.guide&&!l.wave&&a==="fight"&&d<4.234&&l.stage>0&&(u=o.brief),!u&&a==="fight"&&l.energy>=100&&!t.boost&&(u=t.touch?"点击日冕超载，释放持续光束":t.pad?"Y   /   日冕超载已就绪":"E   /   日冕超载已就绪"),u){let f=s?16:18;n.font="bold "+f+"px "+Sc;let g=n.measureText(u).width+128;n.save();let x=s?708:831;ss(n,i/2,x,g,47,.941),as(n,0,1,6),Ye(n,u,i/2,x,f,l.energy===100?ti:he,"center"),n.restore()}else a==="fight"&&t.settings.auto&&!t.touch&&(n.save(),as(n,0,1),Ye(n,"自动开火  ·  F",i/2,855,15,Ki,"center"),n.restore())}function Wu(n,t,e,i){let s=e.w;if(t.stopped||t.state==="fall")return;n.save(),n.globalAlpha=ct(i*1.34);let r=s<1280;n.lineJoin="round",n.lineCap="butt";let a=n.createLinearGradient(0,0,0,900);if(a.addColorStop(0,"#031329bd"),a.addColorStop(.2,"#0b1c3100"),a.addColorStop(.777,"#071b2f00"),a.addColorStop(1,"#00102bd3"),rs(n,0,0,s,900,a),Jg(n,t,s,r),$g(n,t,s,r),jg(n,t,s,r),Qg(n,t,s),t1(n,t,e,s,r),t.touch&&t.stick){let o=t.stick;pn(n,o.x*s,o.y*900,65,"#0a182e61"),pn(n,o.x*s,o.y*900,65,"#ffffff77",2),pn(n,o.x*s+o.dx*55,o.y*900+o.dy*55,26,"#dfeeffa5")}n.restore()}var be="#ffffff",Dn="#ffbc51",He="#68faff",Un="#ff2854";var Ac="#091426",Xu="#ff4167",Tc=new F,Ec=new Map;function e1(n){if(Ec.has(n))return Ec.get(n);let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,"ff"],[.074,"ee"],[.196,"ad"],[.36,"5b"],[.634,"18"],[1,"00"]])i.addColorStop(s,n+r);return e.fillStyle=i,e.fillRect(0,0,128,128),Ec.set(n,t),t}function se(n,t,e,i,s,r=1,a=1){n.globalAlpha=ct(r),n.drawImage(e1(s),t-i*a,e-i,2*i*a,2*i),n.globalAlpha=1}function jt(n,t,e,i,s,r,a){n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()}function ie(n,t,e,i,s,r=0,a=0,o=Ht){n.beginPath(),n.arc(t,e,Math.max(0,i),a,o),r?(n.strokeStyle=s,n.lineWidth=r,n.stroke()):(n.fillStyle=s,n.fill())}function qu(n,t,e,i,s,r,a=!1){n.font="bold "+s+'px "Microsoft YaHei","PingFang SC",sans-serif',n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",a&&(n.lineWidth=3,n.strokeStyle="#10243e98",n.strokeText(t,e,i)),n.fillText(t,e,i)}function Nn(n,t,e,i,s,r,a,o=2.4){for(let l=0;l<4;l++){let c=l*Ht/4+r;ie(n,t,e,i,a,o,c+s,c+Ht/4-s)}}function Fr(n,t,e,i,s,r,a=1){n.save(),n.globalCompositeOperation="lighter",jt(n,t,e,i,s,13*a,r+"36"),jt(n,t,e,i,s,6*a,r+"89"),jt(n,t,e,i,s,2.3*a,"#fff"),n.restore()}function i1(n,t,e,i,s,r=2.25,a=10){n.strokeStyle=s,n.lineWidth=r,n.beginPath();for(let o of[-1,1])for(let l of[-1,1])n.moveTo(t+o*(i-a),e+l*i),n.lineTo(t+o*i,e+l*i),n.lineTo(t+o*i,e+l*(i-a));n.stroke()}var Or=class{constructor(t,e){this.el=t,this.c=t.getContext("2d",{alpha:!0}),this.view=e,this.random=Ri(64217),this.wind=Array.from({length:92},(i,s)=>[this.random()*Ht,.36+this.random()*1.47,this.random(),this.random(),s%8===1]),this.embers=Array.from({length:62},()=>[this.random(),this.random(),this.random()]),this.clear()}clear(){this.sparks=[],this.rings=[],this.pops=[],this.shots=[],this.tails=[],this.shake=0,this.white=0,this.red=0,this.cold=0,this.message=null,this.confirm=0,this.solar=0,this.clock=0,this.last=0,this.lastPower=!1}resize(t,e,i){this.el.width=Math.round(t*i),this.el.height=Math.round(e*i),this.w=900*t/e,this.h=900,this.rx=this.el.width/this.w,this.ry=this.el.height/900,this.c.setTransform(this.rx,0,0,this.ry,0,0)}map(t,e,i){let s=this.view;return Tc.set(t,e,i).applyMatrix4(s.hero.matrixWorld).project(s.camera),[(Tc.x+.9999999)*.5*this.w,(1-Tc.y)*.5*900]}add(t,e,i){t.push({...i,left:e,life:e})}burst(t,e,i,s,r,a=!1){let o=this.random;for(let l=0;l<r;l++){let c=o()*Ht,h=(.21+o()*.928)*i,u=l%5===0&&a;this.add(this.sparks,(.211+o()*.573)*Math.min(1.24,i+.5),{x:t,y:e,vx:h*Math.cos(c)*(u?.2:.48),vy:h*Math.sin(c)*(u?.21:.396),color:u?Ac:l%4===0?be:s,size:(.783+o()*2.422)*Math.min(1.4,i),smoke:u,hot:a&&l%3===1})}this.sparks.length>780&&this.sparks.splice(0,this.sparks.length-780)}wave(t,e,i,s,r=.45,a=!1){this.add(this.rings,r,{x:t,y:e,size:i,color:s,fire:a})}events(t,e){for(let i of t){let{x:s,y:r,scale:a=1}=i;switch(i.type){case"shot":{let o=this.view,l=i.drone?[i.x*this.w,i.y*900]:this.map(i.side*[1.481,2.03,2.741][o.type],.061,-2.38);this.add(this.shots,i.hit?.122:.179,{...i,x:l[0]/this.w,y:l[1]/900}),i.hit&&(this.confirm=.105);break}case"link":this.add(this.shots,.137,{...i,link:!0});break;case"spark":this.burst(s,r,i.power*.592,i.color,5),this.wave(s,r,.037*i.power,i.color,.145);break;case"boom":this.burst(s,r,a,"#ff8627",Math.floor((17+a*28)*(e.settings.quality===0?.59:1)),!0),this.wave(s,r,.171*a,"#ff8a2d",.48+.118*a,!0),this.shake=Math.max(this.shake,1.4+a*4.68),a>1.31&&(this.white=Math.max(this.white,.185));break;case"shock":this.wave(s,r,a*1.3,i.gold?Dn:Un,.271),this.shake=Math.max(this.shake,2.96);break;case"hurt":this.shake=Math.max(this.shake,i.shield?9:14),this.wave(s,r,.154,i.shield?He:Un,.45),this.burst(s,r,.72,i.shield?He:"#ff774d",23),i.shield?this.cold=.239:this.red=.442;break;case"gate":this.wave(s,r,.337,Dn),this.burst(s,r,1.45,Dn,42);break;case"roll":this.wave(s,r,.171,He,.328);break;case"perfect":this.wave(s,r,.413,He),this.burst(s,r,1.769,He,37),this.cold=.273;break;case"charge":!i.enemy&&this.message?.text.startsWith("日冕超载就绪")&&(this.message=null),this.wave(s,r,.868,i.enemy?Un:Dn,.711),this.burst(s,r,1.7,i.enemy?Xu:Dn,67),this.white=.322,this.shake=13;break;case"popup":this.add(this.pops,i.big?1.037:.706,i);break;case"log":this.message={...i,left:i.duration};break}}}update(t,e){this.message&&(this.message.left-=t),this.red=Math.max(0,this.red-t),this.white=Math.max(0,this.white-t),this.cold=Math.max(0,this.cold-t),this.shake=Ci(this.shake,0,12.4,t),this.confirm-=t;let i=e?.settings.reduce?0:e?.settings.shake??0,s=this.el.parentElement;if(this.shake>.3&&i){let r=this.shake*i;s.style.transform="translate("+(Math.random()-.5)*r*1.3+"px,"+(Math.random()-.5)*r*1.3+"px) scale("+(1+r*.00251)+")"}else s.style.transform&&(s.style.transform="");this.clock+=t;for(let r of[this.pops,this.sparks,this.shots,this.rings,this.tails])for(let a=r.length-1;a>=0;a--){let o=r[a];if(o.left-=t,o.left<=0){r.splice(a,1);continue}r===this.sparks&&(o.vx*=Math.exp(-t*2.7),o.vy=o.vy*Math.exp(-t*2.7)+(o.smoke?-.061:.22)*t,o.x+=o.vx*t*900/this.w,o.y+=o.vy*t)}}drawWind(t,e){let i=this.w,s=this.clock,r=e.settings.reduce,a=e.boost?2.18:e.state==="gates"?2.51:e.p.roll>0?1.74:1;this.solar+=(s-(this.last||s))*a,this.last=s;let o=i*(.5+e.p.vx*.092),l=393-e.p.vy*47;t.save(),t.globalCompositeOperation="lighter";for(let[c,h,u,d,f]of this.wind){let g=(this.solar*h*.548+u)%1,x=.111+.963*g*g,m=Math.cos(c)*i*.768,p=Math.sin(c)*649,E=o+m*x,y=l+p*x;if(E<0||y<0||E>i||y>900)continue;let S=(.011+.071*d)*a*x;t.globalAlpha=ct(g*.436*(r?.19:1)*a),jt(t,E,y,E+m*S,y+p*S,f?2.1:.46+d*.763,f?"#ffd056":be)}t.restore()}menu(t,e=0){let i=this.c,s=this.w,r=this.view;this.clock+=t,i.clearRect(0,0,s,900);let a=this.clock,[o,l,c]=is[r.type].tips;i.save(),i.globalCompositeOperation="lighter";for(let d of[-1,1]){let f=this.map(d*o,l,c),g=this.map(d*o,l,c+4.018),x=g[0]-f[0],m=g[1]-f[1],p=Math.hypot(x,m);if(!p||p>1e5)continue;let E=f[0],y=f[1],S=E+x/p*594,R=y+m/p*594,A=i.createLinearGradient(E,y,S,R);A.addColorStop(0,"#faffffb7"),A.addColorStop(.5,"#b2ddff42"),A.addColorStop(1,"#b2d7ff00"),i.globalAlpha=(1-e)*.51,jt(i,E,y,S,R,1.29,A),i.globalAlpha=(1-e)*.118,jt(i,E,y,S,R,5.1,A),Math.sin(a*2.376+d)>.72&&(se(i,E,y,18,d>0?"#ff4135":He,.324),se(i,E,y,4,be,.437,3.08))}for(let[d,f,g]of this.embers){let x=(d-a*(.02+.065*g)+100)%1,m=x*s,p=(f+(.486-x)*.573)%1*900;p<0&&(p+=900),!(p<177||m<s*.322)&&(i.globalAlpha=(.16+g*.38)*Math.min(1,(m-s*.322)/240),jt(i,m,p,m+1.84+g*g*15,p-.7-g*g*4.9,.77+g,g>.7?"#ffda8f":"#d2eaff"))}i.globalAlpha=1;let h=s*.5+900*.49,u=377;this.view.level===0&&(se(i,h,u,151,"#ff9748",.189),se(i,h,u,1.64,"#ffcc80",.142,91)),i.restore()}};function n1(n,t,e){let i=e.w,s=t.t,r=t.target&&!t.target.dead?t.target:null,a=t.aim.x*i,o=t.aim.y*900;if(r){let h=r.x*i,u=r.y*900,d=ct(r.r*900*1.21,35,75)*(1+.055*Math.cos(s*8.166));n.save(),n.shadowBlur=5,n.shadowColor="#041425bb",i1(n,h,u,d,"#ffdb76",2,12),r.type!=="boss"&&r.type!=="shield"&&(n.fillStyle="#ffc151",n.beginPath(),n.moveTo(h-5,u-d-6),n.lineTo(h+5,u-d-6),n.lineTo(h,u-d-1),n.fill()),n.restore()}let l=r?"#ffe599":be;n.save(),n.translate(a,o),n.shadowBlur=4,n.shadowColor="#102238c7";let c=t.boost?29:19;Nn(n,0,0,c,.24,0,"#0414269e",4.6),Nn(n,0,0,c,.24,0,l,2.25);for(let h=0;h<4;h++)jt(n,c+6,0,c-6,0,4,"#061222b0"),jt(n,c+7,0,c-6,0,1.9,l),e.confirm>0&&jt(n,5,5,12,12,2.34,be),n.rotate(Math.PI/2);ie(n,0,0,3.11,Ac),ie(n,0,0,2.12,l),n.restore()}function s1(n,t,e){let i=t.t;for(let s of t.hazards){let r=s.x*e,a=s.y*900,o=s.r*900,l=ct(s.age/s.warm),c=s.fired;if(n.save(),s.type==="beam"||s.type==="bomb"){let h=s.ex*e,u=s.ey*900;s.type==="beam"&&(c?(jt(n,h,u,r,a,o*.86,"#ff0c43ab"),Fr(n,h,u,r,a,Un,4.86)):(n.setLineDash([11,6]),n.lineDashOffset=-i*133,jt(n,h,u,r,a,2.72,"#ff174bb8"),n.setLineDash([]))),ie(n,r,a,o,c?"#ff4465a8":"#da002f34"),ie(n,r,a,o,"#ff244c",2.7),c?(se(n,r,a,o*2.4,Un,.97),se(n,r,a,o*1.1,be,.78)):(ie(n,r,a,o+5,"#ffede7",2.3,-Math.PI*.5,Ht*l-Math.PI*.5),Nn(n,r,a,o*(1.48-.48*l),.588,i*1.7,"#fff3bb",3.88),n.font="bold 29px num",n.textAlign="center",n.textBaseline="middle",n.strokeStyle="#68192e",n.lineWidth=4,n.strokeText("!",r,a-3),n.fillStyle=be,n.fillText("!",r,a-3))}else if(s.type==="sweep"){let h=s.end>s.start?1:-1;c||(n.fillStyle="#e7244b26",n.fillRect(0,0,e,a-o),n.fillRect(0,a+o,e,900-a-o),qu(n,"横扫预警   /   进入青色通道",e*.5,a-5,18,He,!0)),n.setLineDash([18,12]),jt(n,0,a-o,e,a-o,2,He),jt(n,0,a+o,e,a+o,2,He),n.setLineDash([]);for(let[u,d]of[[0,a-o],[a+o,900]])jt(n,r,u,r,d,79,"#ff134352"),jt(n,r,u,r,d,62,"#ff194891"),Fr(n,r,u,r,d,Un,c?4.6:1.33);for(let u of[a-o,a+o])se(n,r,u,63,"#ff4059"),ie(n,r,u,5,be)}else if(s.type==="cross"){for(let[h,u,d,f]of[[0,a,e,a],[r,0,r,900]])jt(n,h,u,d,f,2*o,c?"#ff003bb8":"#e701413b"),c?Fr(n,h,u,d,f,Un,8):(n.setLineDash([12,9]),jt(n,h,u,d,f,2+4*l,"#ff3b47"),n.setLineDash([]));ie(n,r,a,48,be,2,-1.571,l*Ht-1.571)}n.restore()}}function r1(n,t,e){let i=e.w,s=e.clock,r=1+.16*Math.sin(s*16.1);for(let a of t.enemies){if(a.dead||!a.active)continue;let o=a.x*i,l=a.y*900,c=a.scale,h=a.r*c*900,u=a.type==="boss",d=a.type==="shield",f=a.type==="sniper"||(u||d)&&t.level===1?"#ed43ff":a.type==="bomber"||a.type==="talon"||d?"#ff5c18":"#ff2255";n.save(),n.globalCompositeOperation="lighter";let g=ct(1-a.attack/.733)*.51;if(se(n,o,l,(u?.516:d?.7:.534)*h*r,f,.6+g),(a.recoil>0||g>.06||u||d)&&(se(n,o,l,Math.max(3,h*.123)*r,f,.59+g,6.6),se(n,o,l,Math.max(6,h*.231)*r,be,.338+g)),n.restore(),d)n.save(),n.shadowBlur=6,n.shadowColor=Ac,Nn(n,o,l,h+5,.429,s*.824,"#ffe381",2.4),ie(n,o,l,h-5,"#4c1d2caa",4),ie(n,o,l,h-5,"#ffe391",3,-Math.PI*.5,Ht*ct(a.hp/a.max)-Math.PI*.5),n.restore();else if(!u&&a.type!=="mine"&&(t.target===a||a.hp<a.max)){let x=a.type==="relay"||a.type==="bomber"?71:49,m=l-h*.91;n.fillStyle="#071424ce",n.fillRect(o-x*.5-1,m-1,x+2,6),n.fillStyle="#ff5c4c",n.fillRect(o-x*.5,m,x*ct(a.hp/a.max),3.55)}if(a.strike){let x=a.strike.x*i,m=a.strike.y*900;n.save(),n.setLineDash([12,7]),jt(n,o,l,x,m,1.31,"#ff573585"),n.setLineDash([]),Nn(n,x,m,64,.33,-s*1.6,"#ff4a26",2.56),ie(n,x,m,65,"#ff451f2d"),ie(n,x,m,68,"#fff7cd",2.4,-Math.PI*.5,a.dive*Ht-Math.PI*.5),n.restore()}}for(let a of t.bullets){let o=a.u,l=a.x*i,c=a.y*900,h=a.size*900*(.343+.55*o**1.7),u=o>.68,d=a.kind?"#ff4912":Un;if(o>.066){let f=Ut(l,a.ox,.135),g=Ut(c,a.oy,.135);jt(n,f,g,l,c,h*1.051,"#ff0b4833"),jt(n,f,g,l,c,h*.494,d+"b4"),jt(n,f,g,l,c,h*.196,"#ffe3b7")}se(n,l,c,h*3.382,d,u?.942:.647),ie(n,l,c,h,"#ac0a38"),ie(n,l,c,h*.868,d),ie(n,l,c,h*.55,"#ffecb5"),ie(n,l,c,h*.35,be),u&&ie(n,l,c,h*1.269,"#ffd5c8",1.63)}}function a1(n,t,e){let i=e.w,s=t.gates.find(r=>!r.entered);for(let r=t.gates.length-1;r>=0;r--){let a=t.gates[r],o=a.x*i,l=a.y*900,c=a.r*900;if(a.t<0||a.t>1.21)continue;let h=ct(a.t*3.3)*ct((1.21-a.t)*5),u=a.win?He:Dn;n.save(),n.globalAlpha=h,ie(n,o,l,c,"#885322a4",15),ie(n,o,l,c,"#ffb638",9.3),ie(n,o,l,c+2.5,be,3),ie(n,o,l,c*.98,"#fff6b0",1.1),Nn(n,o,l,c+9,.273,t.t*1.54,u,4.39);for(let d=0;d<12;d++){let f=d*Ht/12+t.t,g=o+Math.cos(f)*c,x=l+Math.sin(f)*c;se(n,g,x,c*.351,u,.434*h),ie(n,g,x,3,be)}s===a&&a.t<.92&&(qu(n,"+350",o,l-c-23,21,"#ffe899",!0),Nn(n,a.target*i,a.alt*900,16,.28,0,"#fff6b2",2.5)),n.restore()}}function o1(n,t,e,i){let s=e.w,r=t.p,a=t.t;if(t.beam){let o=r.x*s,l=r.y*900-10,c=t.beam.tx*s,h=t.beam.ty*900;n.save(),jt(n,o,l,c,h,64,"#ff582738"),jt(n,o,l,c,h,31,"#ff8825de"),Fr(n,o,l,c,h,"#ffb021",6.22+1.418*Math.cos(a*35)),n.globalCompositeOperation="lighter";for(let u=0;u<6;u++){let d=(a*1.93+u*.167)%1;ie(n,Ut(o,c,d),Ut(l,h,d),32-16*d,be,1.9)}se(n,c,h,157,"#ff7318",.86),se(n,c,h,60,be),se(n,c,h,8.5,"#ffdc8e",.82,19),se(n,o,l,92,Dn,.93),n.restore()}for(let o of t.missiles){if(o.age<0)continue;let l=null;for(let u=0;u<o.track.length;u++){let[d,f]=o.track[u],g=d*s,x=f*900;l&&(n.globalAlpha=u/o.track.length,jt(n,...l,g,x,2.77+u*.361,"#fee2bfa1"),jt(n,...l,g,x,1.57,be)),l=[g,x]}n.globalAlpha=1;let c=o.x*s,h=o.y*900;l&&jt(n,...l,c,h,4.21,be),se(n,c,h,34,"#ff870c",.957),ie(n,c,h,4.44,be)}n.save(),n.globalCompositeOperation="lighter";for(let o of e.shots){let l=1-o.left/o.life,c=o.tx*s,h=o.ty*900,u=o.x*s,d=o.y*900;if(o.link){let A=u,P=d;for(let T=1;T<=8;T++){let M=Ut(u,c,T/8)+(T===8?0:Math.random()*13-6),b=Ut(d,h,T/8)+(T===8?0:Math.random()*23-11);Fr(n,A,P,M,b,"#84c8ff",1-l+.38),A=M,P=b}continue}let f=o.hit?Math.min(1,l*1.56+.11):l*1.41+.11,g=Math.max(0,f-(o.gun===2?.357:.261)*(1.19-l*.77));o.hit&&(g=Math.max(g,l));let x=Ut(u,c,g),m=Ut(d,h,g),p=Ut(u,c,f),E=Ut(d,h,f),y=o.gun===2||o.crit?"#ff9732":o.gun===0?"#1fb8ff":"#4bfde8",S=o.gun===2?1.657:o.gun===1?.719:1;l<.48&&se(n,u,d,32*S,y,1-l),jt(n,x,m,p,E,14*S,y+"3d"),jt(n,x,m,p,E,6*S,y+"a1"),jt(n,x,m,p,E,2.45*S,be),se(n,p,E,22*S,y,.976)}n.restore()}function l1(n,t){let e=t.w;for(let i of t.sparks)if(i.smoke){let s=i.left/i.life;se(n,i.x*e,i.y*900,i.size*(11+12*(1-s)),"#31192d",s*.768)}n.save(),n.globalCompositeOperation="lighter";for(let i of t.rings){let s=i.left/i.life,r=i.fire,a=i.x*e,o=i.y*900,l=i.size*900*(1-s*s),c=i.color;n.globalAlpha=ct(s*(r?.861:1.183)),ie(n,a,o,l,c,Math.max(1,s*3.416)),r?(ie(n,a,o,l*.881,"#ffd17b",1.33),se(n,a,o,l*1.394+15,"#ff4f18",.99*s),se(n,a,o,l*.673+9,"#ffad39",1.65*s*s),se(n,a,o,ct(l*.294,7,75),be,2.37*s*s),se(n,a,o,3+i.size*76*s,"#ffae3e",s*.88,13)):se(n,a,o,33*s+11,c,s*.8)}for(let i of t.sparks){if(i.smoke)continue;let s=i.x*e,r=i.y*900,a=i.left/i.life;n.globalAlpha=ct(a*1.43),jt(n,s,r,s-i.vx*64*a,r-i.vy*64*a,i.size*a+.47,i.color),i.hot&&se(n,s,r,(6+i.size*8)*a,"#ff681d",a)}n.restore()}function c1(n,t,e,i){let s=t.p,r=e.w,a=s.x*r,o=s.y*900,l=t.t;if(t.dead||t.state==="fall")return;let c=e.view,[h,u,d]=is[c.type].tips;n.save(),n.globalCompositeOperation="lighter";for(let f of[-1,1]){let[g,x]=e.map(h*f,u,d),m=e.map(h*f,u,d+3);i>0&&t.t>.43&&e.add(e.tails,s.roll>0||t.boost?.394:.207,{x:g/r,y:x/900,v:(m[0]-g)*1.12,s:f});let p=[g,x];for(let E=e.tails.length-1;E>=0;E--){let y=e.tails[E];if(y.s!==f)continue;let S=y.life-y.left,R=y.left/y.life,A=y.x*r+y.v*S*2.67,P=y.y*900+S*382;n.globalAlpha=R*.493,jt(n,...p,A,P,1.482,s.roll>0?He:"#d5eaff"),n.globalAlpha=R*.084,jt(n,...p,A,P,7.25,He),p=[A,P]}n.globalAlpha=1}if(n.restore(),s.inv>0||t.boost||s.roll>0){let f=t.boost?Dn:s.roll>0||s.shield>0?He:Xu;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.46+.14*Math.cos(24*l),Nn(n,a,o,89,.415,2*l,f,2.4),ie(n,a,o,86,f,1.05),se(n,a,o,143,f,.27),n.restore()}t.state==="fight"&&t.bullets.length+t.hazards.length>0&&(ie(n,a,o,6,"#082e50eb"),ie(n,a,o,3.4,be),ie(n,a,o,7.75,He,1.21));for(let f=0;f<t.mod("wing");f++){let g=t.wingman(f);n.save(),n.translate(g.x*r,g.y*900),n.rotate(-s.lean*.61),n.globalCompositeOperation="lighter";for(let x of[-8,8])se(n,x,9,14,He),n.save(),n.translate(x,13),n.scale(.36,1.81),se(n,0,0,9,"#35ceff"),n.restore();n.restore()}}function h1(n,t,e){let i=e.w;if(e.white>0&&!t.settings.reduce&&(n.fillStyle="#ffefdb",n.globalAlpha=e.white,n.fillRect(0,0,i,900),n.globalAlpha=1),e.red>0||e.cold>0||t.boost||t.s.armor/t.hpMax<.26){let s=e.red>0?"#ff1637":e.cold>0?"#13caff":t.boost?"#ffad36":"#ff1637",r=(e.red||e.cold||0)*2.16+(t.boost?.384:.162+.101*Math.sin(t.t*6)),a=n.createRadialGradient(i/2,450,i*.123,i/2,450,Math.hypot(i/2,450));a.addColorStop(0,s+"00"),a.addColorStop(.66,s+"16"),a.addColorStop(1,s),n.fillStyle=a,n.globalAlpha=ct(r),n.fillRect(0,0,i,900),n.globalAlpha=1}for(let s of e.pops){let r=s.left/s.life,a=s.x*i,o=s.y*900-ct((1-r)*1.2)*51;n.globalAlpha=ct(r*2.49),n.font=(s.big?"28":"21")+"px cond,display",n.textAlign="center",n.textBaseline="middle",n.fillStyle=s.color,n.strokeStyle="#051224ba",n.lineWidth=3.16,n.strokeText(s.text,a,o),n.fillText(s.text,a,o)}n.globalAlpha=1}Or.prototype.flight=function(n,t,e=!0,i=1){let s=this.c,r=this.w;this.update(n,t),s.clearRect(0,0,r,900),s.save(),s.lineJoin="round",s.lineCap="round",this.drawWind(s,t),t.state==="gates"&&a1(s,t,this),s1(s,t,r),r1(s,t,this),o1(s,t,this,n),l1(s,this),i>=.99&&c1(s,t,this,n),h1(s,t,this),e&&(t.state==="fight"&&n1(s,t,this),Wu(s,t,this,i)),s.restore()};var Yu={hover:[[850,1100,.053,.063],[1480,1580,.032,.041]],click:[[715,725,.12,.118],[1320,1335,.171,.055,0,.021],[2370,1333,.058,.083,2]],back:[[622,347,.144,.103],[370,247,.18,.061,0,.052]],select:[[880,890,.158,.107],[1320,1330,.19,.082,0,.067],[190,76,.182,.121,1]],switch:[[870,142,.192,.076,2],[212,96,.25,.06,3],[1180,740,.053,.096]],launch:[[82,43,1.376,.216],[491,2448,1.14,.186,2,.03,.149],[80,184,.876,.075,1,.03,.12],[360,79,1.2,.231,2,.14,.16]],engage:[[880,880,.231,.093],[1320,1320,.249,.056,0,.038],[122,58,.247,.1]],gun0:[[812,122,.132,.125,3],[176,47,.116,.216],[4612,1273,.103,.136,2],[1330,498,.064,.066,1]],gun1:[[1464,233,.109,.089,3],[177,83,.084,.132],[4612,1033,.072,.101,2]],gun2:[[543,56,.263,.194,3],[148,33,.277,.312],[6e3,354,.202,.178,2],[186,39,.32,.222,2,.029],[1528,71,.099,.112,1]],missile:[[125,54,.493,.223],[3207,412,.825,.261,2],[976,152,.466,.082,1],[2107,649,.6,.208,2,.156],[3008,1372,.482,.192,2,.263],[327,82,.31,.127,3]],boom:[[168,29,.544,.32],[3394,100,.588,.314,2],[803,61,.711,.415,2,.074],[7521,1972,.152,.149,2],[145,37,.34,.162,1]],crash:[[163,27,1.07,.351],[3336,97,1.452,.359,2],[679,54,1.874,.397,2,.071],[872,86,1.279,.274,2,.267],[93,37,1.866,.238,1],[5314,908,.252,.235,2]],roll:[[152,1053,.396,.106,1,0,.113],[432,3911,.353,.232,2,0,.093],[5045,132,.411,.228,2,.167],[195,41,.622,.149,0,.035,.061]],perfect:[[2190,604,.422,.103,3],[1047,1047,.638,.102,0,.062],[1568,1568,.583,.068,0,.094],[261,513,.295,.123,1]],shield:[[178,72,.3,.219,3],[1621,177,.298,.092,1],[2920,364,.214,.18,2],[196,173,.193,.067,0,.134]],hurt:[[143,53,.336,.221,1],[712,67,.318,.28,2],[230,115,.279,.118,3],[221,199,.226,.07,1,.13]],graze:[[592,1210,.118,.077],[4113,1843,.118,.093,2]],tick:[[762,380,.052,.07,2],[527,327,.046,.048,0]],wave:[[349,349,.88,.083],[440,440,.8,.093,0,.087],[523,523,.748,.092,0,.155],[1046,1046,.875,.059,0,.221]],reward:[[587,587,.321,.11],[740,740,.375,.09,0,.075],[880,880,.524,.106,0,.132],[1174,1174,.821,.094,0,.219],[2348,2348,.713,.054,0,.224]],ready:[[783,784,.368,.111],[987,988,.377,.077,0,.084],[1567,1568,.555,.065,0,.159]],combo:[[1046,1046,.269,.091],[1318,1318,.38,.067,0,.075]],burst:[[154,97,1.829,.35],[141,1243,1.245,.112,3,.012,.123],[307,1764,1.262,.158,2,.038,.184],[3522,183,1.68,.241,2,.32],[82,44,1.728,.326,1,.272],[1020,1811,.683,.059,1,.14],[2108,668,.856,.08,0,.436]],lock:[[1638,1578,.128,.068,1],[1638,1568,.171,.063,1,.139],[473,893,.685,.06,0,.094,.084]],danger:[[698,836,.184,.105,1],[698,835,.155,.086,1,.186]],alarm:[[190,93,.852,.16,1],[430,535,.412,.102,1],[430,535,.412,.099,1,.457],[430,535,.412,.095,1,.915],[907,965,.375,.06,0,.924]],bossfire:[[160,38,.548,.19,3],[235,68,.56,.156,2],[678,179,.388,.135,1,0,.028]],lance:[[2414,134,.564,.115,3],[142,48,.535,.249],[2171,130,.728,.21,2]],break:[[3345,431,.421,.246,2],[2854,741,.573,.063,3],[196,560,.515,.11,0],[148,36,.537,.251]],gate:[[556,784,.196,.131,3],[1046,1046,.409,.093,0,.049],[1568,1568,.526,.069,0,.117],[3304,1456,.143,.055,2]],victory:[[97,62,1.76,.244],[129,125,1.78,.071,1],[392,392,.917,.09],[523,523,.921,.097,0,.211],[659,659,1.387,.098,0,.372],[784,784,1.484,.093,0,.536],[1046,1046,1.923,.078,0,.804],[1568,1568,1.733,.041,0,.838]],loss:[[190,63,1.956,.234],[330,293,1.79,.116],[294,247,1.62,.093,0,.27],[220,147,1.676,.125,0,.62],[709,63,1.703,.096,2]]};function u1(n,t){let e=Math.max(...t.map(([l,c,h,u,d,f=0])=>h+f)),i=32e3,s=Math.ceil(e*i),r=n.createBuffer(1,s,i),a=r.getChannelData(0),o=Ri(s);for(let[l,c,h,u,d=0,f=0,g=.0036]of t){let x=Math.floor(f*i),m=0,p=0,E=Math.log(c/l),y=Ht/i;for(let S=0;S<h*i;S++){let R=S/i,A=R/h,P=l*Math.exp(E*A),T=Math.min(1,R/g)*Math.pow(1-A,2.3);m+=P*y;let M=0;if(d===2){let b=ct(P*y,.003,.98);p+=(o()*2-1-p)*b,M=p/Math.sqrt(b)}else d===1?M=.68*Math.sin(m)+.235*Math.sin(m*2)+.085*Math.sin(m*3):d===3?M=Math.sin(m+Math.sin(m*2.382)*1.545*(1-A)):M=Math.sin(m);a[x+S]+=M*T*u}}for(let l=0;l<s;l++)a[l]=Math.tanh(a[l]*1.22);return r}function d1(n,t,e){let i=Math.floor(e*t.sampleRate),s=t.length-i,r=n.createBuffer(t.numberOfChannels,s,t.sampleRate);for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a),l=r.getChannelData(a);l.set(o.subarray(0,s));for(let c=0;c<i;c++){let h=f1(c/(i-1))*Math.PI*.5;l[c]=o[s+c]*Math.cos(h)+o[c]*Math.sin(h)}}return r}function f1(n){return n*n*(3-2*n)}var Xo=class{constructor(t){this.loading=new Set,this.p=t,this.music="theme",this.samples={},this.last={},this.tracks={},this.now=null,this.duck=1}unlock(){if(this.ctx){(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&!document.hidden&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),e=this.master=t.createGain(),i=this.fx=t.createGain(),s=this.bus=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-10,r.knee.value=10,r.ratio.value=8,r.attack.value=.009,r.release.value=.17,i.connect(e),s.connect(e),e.connect(r),r.connect(t.destination),this.mix(),this.hum(),this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}mix(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.p;if(clearTimeout(this.loadTimer),!this.tracks[this.music]&&!e.mute&&e.volume>0&&e.music>0){let i=this.music;this.loadTimer=setTimeout(()=>this.load(i),i==="theme"?182:15)}this.master.gain.setTargetAtTime(e.mute?0:e.volume,t,.045),this.fx.gain.setTargetAtTime(e.fx*.768,t,.054),this.bus.gain.setTargetAtTime(e.music*.83*this.duck,t,.146)}hum(){let t=this.ctx,e=t.createOscillator(),i=t.createOscillator(),s=this.engine=t.createGain(),r=t.createBufferSource(),a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0),l=0;for(let u=0;u<o.length;u++){let d=Math.random()*2-1;l+=(d-l)*.16,o[u]=l}r.buffer=a,r.loop=!0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=923,this.filter=c,r.connect(c),r.start(),c.connect(s),this.air=e,this.ring=i,e.frequency.value=69,i.frequency.value=138;let h=t.createGain();h.gain.value=.19,e.connect(h),i.connect(h),h.connect(s),e.start(),i.start(),s.gain.value=0,s.connect(this.fx)}throttle(t=0,e=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.engine.gain.setTargetAtTime(t<=0?0:e?.244:.067+t*.034,i,.196),this.air.frequency.setTargetAtTime(e?95:59+t*12,i,.214),this.ring.frequency.setTargetAtTime(e?283:119+t*24,i,.215),this.filter.frequency.setTargetAtTime(e?2410:534+t*412,i,.154)}async load(t){if(!(!this.ctx||!RAW[t]||this.tracks[t]||this.loading.has(t)||this.p.mute)){this.loading.add(t);try{let e;if(RAW[t].startsWith("data:")){let s=atob(RAW[t].split(",")[1]),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);e=r.buffer}else{let s=await fetch(RAW[t],{credentials:"omit"});if(!s.ok)throw Error("Audio");e=await s.arrayBuffer()}if(this.music!==t)return;let i=await this.ctx.decodeAudioData(e);if(this.music!==t)return;for(let s in this.tracks)s!==this.now&&delete this.tracks[s];this.tracks[t]=d1(this.ctx,i,t==="theme"?2.5:t==="danger"?1.5:1.6667),this.music===t&&this.switchTo(t,this.duck)}catch{console.warn("无法解码配乐",t)}finally{this.loading.delete(t)}}}switchTo(t,e=1){if(this.music=t,this.duck=e,!this.ctx||(this.mix(),this.now===t||!this.tracks[t]))return;let i=this.ctx,s=i.currentTime;if(this.playing){let{node:o,volume:l}=this.playing;l.gain.cancelScheduledValues(s),l.gain.setTargetAtTime(0,s,.235),o.stop(s+1.416)}let r=i.createBufferSource(),a=i.createGain();r.buffer=this.tracks[t],r.loop=!0,a.gain.value=0,r.connect(a),a.connect(this.bus),a.gain.setTargetAtTime(t==="danger"?1.13:1,s,.224),r.start(s,t==="theme"?2.507:t==="danger"?1.5:1.6667),this.playing={node:r,volume:a},this.now=t}play(t,e=.5,i=1){var u;let s=this.ctx;if(!s||this.p.mute||!Yu[t])return;let r=s.currentTime,a=t==="boom"?.043:t==="hover"?.065:t==="tick"?.047:.016;if(this.last[t]!=null&&r-this.last[t]<a)return;this.last[t]=r;let o=(u=this.samples)[t]??(u[t]=u1(s,Yu[t])),l=s.createBufferSource(),c=s.createGain(),h=s.createStereoPanner();l.buffer=o,c.gain.value=i,h.pan.value=ct((e-.5)*1.238,-.82,.82),(t==="boom"||t.startsWith("gun"))&&(l.playbackRate.value=.92+Math.random()*.136),l.connect(c),c.connect(h),h.connect(this.fx),l.start()}hide(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}};var qo=class{constructor(t,e){this.app=t,this.root=e,this.x=0,this.y=0,this.aim=null,this.pad=null,this.btns=[],this.time=0,this.touch=matchMedia("(pointer:coarse)").matches,this.reset();let i={passive:!1};window.addEventListener("keydown",s=>this.key(s,!0),i),window.addEventListener("keyup",s=>this.key(s,!1),i),e.addEventListener("pointerdown",s=>this.down(s),i),e.addEventListener("pointermove",s=>this.move(s),i);for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,r=>this.up(r),i);window.addEventListener("pointerup",s=>this.up(s),i),e.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("blur",()=>{this.reset(),this.app.suspend()}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.reset(),this.app.suspend(),this.app.sound.hide()):this.app.sound.ctx&&this.app.sound.unlock()})}reset(){this.buttons=new Set,this.shot=!1,this.oneShot=!1,this.taps={},this.aim=null,this.stick=null,this.padMode=!1,this.finger=null,this.drag=null,this.shortcut=!1,this.lockedKeys=!1}key(t,e){if(t.target.closest?.("dialog")||this.app.portrait||document.getElementById("boot"))return;let i=t.code;if(!e){this.buttons.delete(i);return}if(t.altKey||t.metaKey||t.ctrlKey||i==="F5"||i==="F11"||i==="F12")return;let s=this.app;if(!s.flying){if(t.target.tagName==="INPUT"&&i.startsWith("Arrow"))return;["Enter","Space","ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Escape","KeyP","Backspace","KeyR","KeyM","Digit1","Digit2","Digit3"].includes(i)&&(t.preventDefault(),t.repeat||(s.sound.unlock(),s.nav(i)));return}if(["KeyW","KeyS","KeyA","KeyD","KeyK","KeyJ","KeyF","KeyL","KeyE","KeyM","KeyP","Space","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Enter","KeyH"].includes(i)&&t.preventDefault(),!this.buttons.has(i)){if(t.repeat){["KeyW","KeyS","KeyA","KeyD","KeyJ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i)&&this.buttons.add(i);return}s.sound.unlock(),this.padMode=!1,this.touch=!1,this.buttons.add(i),["KeyP","Escape"].includes(i)&&s.pause(),i==="KeyM"&&s.act("mute"),i==="KeyF"&&s.act("toggle:auto"),i==="KeyJ"&&(this.aim=null,this.lockedKeys=!0,this.oneShot=!0),(i==="Space"||i==="ShiftLeft"||i==="ShiftRight")&&(this.taps.roll=!0),i==="KeyK"&&(this.taps.missile=!0),(i==="KeyE"||i==="KeyL")&&(this.taps.burst=!0),i==="Enter"&&(this.taps.skip=!0)}}pos(t){let e=ct(t.clientX/innerWidth),i=ct(t.clientY/innerHeight);return this.app.sideways?{x:i,y:1-e}:{x:e,y:i}}down(t){let e=this.app,i=this.pos(t);if(e.sound.unlock(),e.screen==="hangar"&&t.target.id==="inspect"){t.preventDefault(),this.drag={id:t.pointerId,x:i.x,y:i.y,yaw:e.orbit.yaw,pitch:e.orbit.pitch},t.target.setPointerCapture(t.pointerId);return}if(!e.flying||t.target.closest("button"))return;t.preventDefault(),this.touch=t.pointerType==="touch"||t.pointerType==="pen",this.padMode=!1,this.lockedKeys=!1;let s=e.fx.w;if(i.x*s>s-96&&i.y*900<103){e.pause();return}if(this.touch){let r=s<1280?103:121,a=s-(s<1280?68:88),o=Math.round((a-i.x*s)/r);if(o>=0&&o<=2&&i.y*900>721&&Math.abs(a-i.x*s-o*r)<r*.54){this.taps[["missile","roll","burst"][o]]=!0;return}i.x<.48&&!this.stick?this.stick={...i,dx:0,dy:0,id:t.pointerId}:(this.finger=t.pointerId,this.aim={x:i.x,y:Math.max(0,i.y-.062)},this.oneShot=!0)}else this.aim=i,t.button===0&&(this.shot=!0,this.oneShot=!0),t.button===2&&(this.taps.missile=!0),t.button===1&&(this.taps.roll=!0);try{this.root.setPointerCapture(t.pointerId)}catch{}}move(t){let e=this.pos(t),i=this.app;if(t.pointerType==="mouse"&&(this.x=e.x-.5,this.y=e.y-.5),this.drag?.id===t.pointerId){let s=this.drag;i.orbit.yaw=s.yaw+(e.x-s.x)*6.28,i.orbit.pitch=ct(s.pitch-(e.y-s.y)*3.762,-1.07,1.22);return}if(i.flying)if(this.stick?.id===t.pointerId){let s=this.stick,r=(e.x-s.x)*i.fx.w,a=(e.y-s.y)*900,o=Math.max(65,Math.hypot(r,a));s.dx=r/o,s.dy=a/o}else this.finger===t.pointerId?this.aim={x:e.x,y:ct(e.y-.062)}:t.pointerType==="mouse"&&Math.abs(t.movementX)+Math.abs(t.movementY)>0&&(this.padMode=!1,this.touch=!1,this.aim=e,this.lockedKeys=!1,(t.buttons&1)===0&&(this.shot=!1))}up(t){t.pointerType==="mouse"&&(t.buttons&1)===0&&(this.shot=!1),this.stick?.id===t.pointerId&&(this.stick=null),this.finger===t.pointerId&&(this.finger=null,this.aim=null),this.drag?.id===t.pointerId&&(this.drag=null)}poll(t){if(document.querySelector("dialog[open]"))return;let e;try{e=navigator.getGamepads?.().find(u=>u&&u.connected)}catch{}if(!e){this.pad=null,this.btns=[],this.padMode=!1;return}let i=e.buttons.map(u=>u.pressed||u.value>.45),s=u=>i[u]&&!this.btns[u],r=u=>Math.abs(e.axes[u]||0)>.196?e.axes[u]:0,a=r(0),o=r(1),l=r(2),c=r(3);(a||o||l||c||i.some(Boolean))&&(this.padMode=!0,this.touch=!1),this.pad={dx:a,dy:o,fire:i[7]||i[2]};let h=this.app;if(h.flying)this.padMode&&(l||c?(this.aim??(this.aim={x:.5,y:.36}),this.aim.x=ct(this.aim.x+l*t*.802,.01,.99),this.aim.y=ct(this.aim.y+c*t*1.175,.036,.959),this.time=.52):(this.time-=t)<=0&&(this.aim=null),(s(0)||s(4))&&(this.taps.roll=!0),s(3)&&(this.taps.burst=!0),s(5)&&(this.taps.missile=!0),s(9)&&h.pause());else if(this.padMode){for(let[u,d]of[[0,"Enter"],[1,"Escape"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"],[2,"KeyR"],[9,"KeyP"]])if(s(u)){h.sound.unlock(),h.nav(d);break}}this.btns=i}take(t){let e=(...a)=>a.some(o=>this.buttons.has(o))?1:0,i=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),s=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");this.stick&&(i=this.stick.dx,s=this.stick.dy),this.padMode&&this.pad&&(i=this.pad.dx,s=this.pad.dy),t.keysOnly=this.lockedKeys||!!e("KeyJ"),t.touch=this.touch,t.stick=this.stick,t.pad=this.padMode;let r={...this.taps,dx:i,dy:s,aim:t.keysOnly?null:this.aim,fire:this.oneShot||this.shot||this.touch||!!e("KeyJ")||!!(this.padMode&&this.pad?.fire)};return this.taps={},this.oneShot=!1,r}};var p1={contact:'<path d="M21 10c0 4.3-4 7.5-9.2 7.5-1.1 0-2.2-.14-3.16-.43L4 19l.87-3.67C3.1 14 2 12.1 2 10c0-4.21 4.2-7.5 9.7-7.5C17 2.5 21 5.8 21 10Z"/><path d="M7 10h.08M11.5 10h.08M16 10h.08" stroke-width="2.7"/>',pay:'<path d="M12 21C9.8 18.9 2 13.51 2 8.73A5.43 5.43 0 0 1 12 5.7a5.43 5.43 0 0 1 10 3.03C22 13.52 14.2 18.96 12 21Z" fill="currentColor" stroke-width=".6"/>',save:'<path d="M12 2v13m-5-5 5 5 5-5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'},Yo=n=>'<svg class="wxicon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p1[n]+"</svg>",Cc={contact:{label:"添加微信",title:"添加作者微信",code:"好友码",intro:"网页定制、小游戏开发，欢迎加微信聊聊。",note:"<strong>申请添加好友时，请注明来意</strong><span>例如「来自《逐日航线》，想咨询小游戏定制」</span>"},pay:{label:"支持作者",title:"支持作者",code:"收款码",intro:"喜欢《逐日航线》的话，欢迎请作者喝杯咖啡。",note:"<strong>自愿支持，付款前请核对收款人和金额。</strong>"}},Zo=()=>'<div class="wxlinks">'+Object.entries(Cc).map(([n,t])=>'<button type="button" class="wx-'+n+'" data-author="'+n+'" title="'+t.title+" · 微信"+t.code+'" aria-haspopup="dialog">'+Yo(n)+t.label+"</button>").join("")+"</div>";function Zu(){document.addEventListener("click",n=>{let t=n.target.closest("button[data-author]")?.dataset.author;if(!Object.prototype.hasOwnProperty.call(Cc,t)||document.querySelector("dialog[open]"))return;let e=Cc[t],i="wechat-"+t,s=RAW[i],r=document.createElement("dialog");r.className="wxpanel wx-"+t,r.setAttribute("aria-labelledby","wxtitle"),r.innerHTML='<div class="wxinner"><header><h2 id="wxtitle">'+Yo(t)+e.title+'</h2><button class="wxx" type="button" autofocus aria-label="关闭弹窗">'+Yo("close")+'</button></header><p class="wxintro">'+e.intro+'</p><div class="wxscan"><button class="wxzoom" type="button" aria-label="放大二维码" aria-expanded="false"><img alt="微信'+e.code+'" draggable="false"></button><span>微信扫一扫 · 点图放大</span></div><div class="wxnote">'+e.note+'</div><p class="wxhelp">手机可长按保存，再用微信「扫一扫」从相册选取。</p><footer><a download="'+i+'.png">'+Yo("save")+"保存"+e.code+'</a><button type="button">关闭</button></footer></div>';let a=r.querySelector(".wxzoom"),o=a.querySelector("img");o.src=s,r.querySelector("a").href=s,o.onerror=()=>{r.querySelector(".wxscan span").textContent="二维码加载失败，请关闭后重试。"},a.onclick=()=>{let l=r.classList.toggle("enlarged");a.setAttribute("aria-expanded",String(l)),a.setAttribute("aria-label",l?"缩小二维码":"放大二维码"),r.querySelector(".wxscan span").textContent=l?"点图缩小":"微信扫一扫 · 点图放大",r.scrollTop=0},r.onclick=l=>{(l.target===r||l.target.closest(".wxx, footer button"))&&r.close()},r.addEventListener("close",()=>r.remove(),{once:!0}),document.body.append(r),r.showModal()})}var Ju={share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',play:'<path d="M12 2 22 21 12 16 2 21Z"/><path d="M12 16v-6"/>',hangar:'<path d="m2 8 10-5 10 5v12h-4V10H6v10H2ZM9 14h6m-6 3h6M8 20h8"/>',route:'<path d="M5.5 17.5a2.5 2.5 0 1 0 .01 0m13-15a2.5 2.5 0 1 0 .01 0M8 20h9.5a4 4 0 0 0 0-8H7a3.5 3.5 0 0 1 0-7h9"/>',chart:'<path d="M3 21V4M3 21h18M8 17V9m5 8V5m5 12v-5"/>',book:'<path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15M6 9l3 .7m-3 3 3 .7m6-3.7 3-.7m-3 4.4 3-.7"/>',archive:'<path d="M4 19V4h16v16H4Zm4-11h8m-8 4h8m-8 4h4"/>',audio:'<path d="M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3Zm13 1 5 5m-5 0 5-5"/>',full:'<path d="M8 4H3v5M16 4h5v5M3 15v5h5m8 0h5v-5"/>',exitfull:'<path d="M3 9h5V4m8 0v5h5M3 15h5v5m8 0v-5h5"/>',settings:'<path d="m10 2-.65 2.75-2.35 1.36L4.3 5.3 2.3 8.7l2 2v2.6l-2 2 2 3.4 2.7-.81 2.35 1.36L10 22h4l.65-2.75L17 17.89l2.7.81 2-3.4-2-2v-2.6l2-2-2-3.4-2.7.81-2.35-1.36L14 2Z"/><circle cx="12" cy="12" r="3.5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',next:'<path d="m5 5 7 7-7 7m8-14 7 7-7 7"/>',back:'<path d="M21 12H3m8 8-8-8 8-8"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',retry:'<path d="M4 6v6h6M4 12a8.5 8.5 0 1 1 2 6"/>',home:'<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-8h4v8"/>',trophy:'<path d="M6 4h12v5c0 5-3 7-6 7s-6-2-6-7ZM6 6H2q0 6 5.5 6M18 6h4q0 6-5.5 6M12 16v5m-5 0h10"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',tick:'<path d="m3 12 6 6L21 6"/>',aim:'<circle cx="12" cy="12" r="7.6"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1"/>',shield:'<path d="M12 2 3 6q0 12 9 16 9-4 9-16Zm0 5v9M8 11h8"/>',missile:'<path d="m8 10 1-4 3-4 3 4 1 4v7H8Zm0 2-4 4v4l4-2m8-6 4 4v4l-4-2M10 20v2m4-2v2m-6-12h8"/>',bolt:'<path d="M13 2 4 14h7l-1 8 10-13h-8Z"/>',laser:'<path d="M9 21V9l3-6 3 6v12Zm-5-5V9m16 7V9m-8 12v-7"/>',fan:'<path d="M12 21V3m-3 3 3-3 3 3M9 21 3 8l-1 4m1-4 4 2m8 11 6-13 1 4m-1-4-4 2"/>',wing:'<path d="m3 18 5-9 14-6-5 7-6 2-3 6Zm8-3 8-3-4 5-6 3"/>',burst:'<path d="m12 2 2 6 7-3-4 6 5 3-7 1-1 7-4-6-6 4 3-7-5-3 7-1Z"/>',time:'<circle cx="12" cy="13.5" r="8.5"/><path d="M12 9v5l3 2M9 2h6m4 5 2-2"/>',link:'<path d="m10 9 4-4a4 4 0 0 1 6 6l-4 4M14 15l-4 4a4 4 0 0 1-6-6l4-4m0 7 8-8"/>',roll:'<path d="M4 12a8 8 0 0 1 14-5l2 3m0-6v6h-6m6 2a8 8 0 0 1-14 5l-2-3m0 6v-6h6"/>',plus:'<path d="M3 9h6V3h6v6h6v6h-6v6H9v-6H3Z"/>',drone:'<path d="M8 6 2 3l3 12 5 5M16 6l6-3-3 12-5 5M12 5l4 7-4 5-4-5Z"/>',star:'<path d="M12 2 15 9l7 .5-5.5 4.7L19 22l-7-4-7 4 1.5-7.8L1 9.5 9 9Z"/>',medal:'<circle cx="12" cy="9" r="6.5"/><path d="m8 14-2 8 6-3 6 3-2-8M10 9l1.5 1.5 3-3"/>',eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',keyboard:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.5m3 0H9m3 0h.5m3 0h.5m3 0h.4M5 12h.5m3 0H9m3 0h.5m3 0h.5m3 0h.4M7 15h10"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M5 10h14M12 2v8"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>'},Gt=(n,t="")=>'<svg class="ico '+t+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(Ju[n]||Ju.star)+"</svg>",Jo='<svg class="mark" aria-hidden="true" viewBox="0 0 64 42" fill="currentColor"><path d="M0 22 63 1 41 18 24 21 45 12zM7 26l29-4-14 7H10zm7 8 17-7-11 12z"/><path fill="var(--hot)" d="m36 32 19-16-6 17-8-3z"/></svg>',Zs='<i class="slashes"><i></i><i></i><i></i></i>';var Br=()=>/^https?:$/.test(location.protocol);function Ku(n){let t=/^#vs=(\d{1,10})\.([0-2])\.([01])\.([0-2])\.([1-9]\d{0,10})$/.exec(n);if(!t||Number(t[1])>2147483647)return null;let[e,i,s,r,a]=t.slice(1).map(Number);return{seed:e,craft:i,mode:s,difficulty:r,score:a}}function m1(n){if(!Br())return"";let t=new URL(location.href);return t.search="",t.hash="",n&&n.score>0&&(t.hash="vs="+[n.seed,n.craft,n.mode,n.difficulty,n.score].join(".")),t.toString()}async function Rc(n,t){let e=m1(t);if(!e)return;let i="逐日航线 · SUNTRACE",s=t?"来挑战我的 "+t.score.toLocaleString("en-US")+" 分！":"起飞，穿越云海。";if(n.controls.touch&&navigator.share)try{await navigator.share({url:e,title:i,text:s});return}catch(r){if(r.name==="AbortError")return}try{await navigator.clipboard.writeText(e),n.tip(t?"挑战链接已复制，发给好友即可比拼得分。":"游戏链接已复制。")}catch{let r=document.createElement("dialog");r.className="urlbox",r.innerHTML="<b>复制"+(t?"挑战":"游戏")+'链接</b><input readonly aria-label="分享链接"><p>长按链接或按 Ctrl + C 复制</p><button class="action primary">完成</button>',document.body.append(r);let a=r.querySelector("input");a.value=e,r.querySelector("button").onclick=()=>r.close(),r.addEventListener("close",()=>r.remove(),{once:!0}),r.showModal(),a.focus(),a.select(),a.addEventListener("click",()=>a.select())}}var g1=[["launch","play","开始行动"],["hangar","hangar","机库整备"],["routes","route","航线选择"],["records","chart","飞行档案"]],Ic=(n,t=!1)=>'<div class="tools">'+(t?Zo():"")+[...t&&Br()?[["share","share","分享游戏"]]:[],["mute",n.options.mute?"mute":"audio",n.options.mute?"开启声音":"关闭声音"],["settings","settings","系统设置"],["fullscreen",document.fullscreenElement?"exitfull":"full","切换全屏"]].map(([e,i,s])=>'<button class="tool" data-act="'+e+'" aria-label="'+s+'" title="'+s+'">'+Gt(i)+"</button>").join("")+"</div>",Ko=n=>"<kbd>"+n+"</kbd>";function $u(n){let t=Qe[n.craft],e=n.save&&n.save.mode===n.mode&&n.save.difficulty===n.difficulty&&n.save.craft===n.craft,i=g1.map(([s,r,a],o)=>'<button class="navbtn '+(o===0?"primary":"")+'" data-act="'+s+'">'+Gt(r)+"<b>"+(e&&o===0?"继续行动":a)+"</b>"+(o===0?Gt("next","go"):Gt("right","go"))+"</button>").join("");return'<div class="home enter"><div class="menuShading"></div><div class="topline"><div class="squad">'+Jo+'<b>曙光联队</b><span class="barline"></span><span class="mono">SQUADRON &nbsp;07</span></div>'+Ic(n,!0)+'</div><div class="titleblock"><div class="wordmark" aria-label="逐日航线"><h1>逐日航线</h1><i class="sunCut"></i></div><div class="submark">'+Zs+'<span>SUNTRACE</span><i class="taper"></i></div></div><nav>'+i+'</nav><div class="footnote"><button class="footbtn" data-act="help">'+Gt("book")+'操作指南</button><span class="barline"></span><button class="modebtn" data-act="routes"><i class="pip"></i>'+(n.mode?"无尽巡猎":"剧情战役")+"  &nbsp;/&nbsp;  "+Di[n.difficulty].name+Gt("right")+'</button></div><div class="craftpick"><button class="step" aria-label="上一架" data-act="prev">'+Gt("left")+'</button><button class="airname" data-act="hangar"><span class="nameTop"><i class="orangeTag"></i>'+t.id+' &nbsp; <span class="enjet">'+t.en+"</span></span><b>"+t.name+"</b><i>"+t.type+'</i></button><button class="step" aria-label="下一架" data-act="next">'+Gt("right")+'</button><div class="modelticks">'+Qe.map((s,r)=>'<i class="'+(r===n.craft?"on":"")+'"></i>').join("")+"</div></div></div>"}var yi=(n,t,e="next",i=!1)=>'<button class="action '+(i?"primary":"")+'" data-act="'+n+'">'+t+Gt(e)+"</button>",jo=(n,t,e="back")=>'<button class="quiet" data-act="'+n+'">'+Gt(e)+t+"</button>",x1='<button class="tool" data-act="back" aria-label="返回">'+Gt("close")+"</button>",td=(n,t)=>'<div class="tag">'+Zs+"<h2>"+n+'</h2><span class="mono">'+t+"</span></div>",Pc=(n,t,e)=>"<header><div>"+jo("back","返回")+'<i class="barline"></i>'+td(n,t)+"</div>"+Ic(e)+"</header>",kr=(n,t,e,i="")=>'<div class="modal enter '+i+'"><div class="dialog"><div class="dialoghead">'+td(n,t)+x1+"</div>"+e+"</div></div>",$o=(n,t,e)=>'<button class="linkbtn" data-act="'+n+'">'+Gt(e)+t+"</button>",ju=(n,t)=>'<button class="step" data-act="'+n+'" aria-label="'+t+'">'+Gt(n==="prev"?"left":"right")+"</button>",os=(n,t)=>"<h3>"+n+'</h3><span class="mono">'+t+"</span>",Qu=n=>"#"+n.toString(16).padStart(6,"0"),v1=n=>Object.keys(n.s.modules).filter(t=>Ae[t]).map(t=>'<span class="mtag" title="'+Ae[t].desc+'" style="--tint:'+vc[Ae[t].cat].color+'">'+Gt(Ae[t].icon)+Ae[t].name+(n.mod(t)>1?" ×"+n.mod(t):"")+"</span>").join("");function ed(n){let t=n.craft,e=Qe[t],i=n.paints[t],s=["火力","机动","防护"].map((a,o)=>'<div class="prow"><span>'+a+'</span><i class="meter"><i style="width:'+e.bars[o]+'%"></i></i><em>'+e.bars[o]+"</em></div>").join(""),r=qi.map(([a,o,l],c)=>{let h=In[c]&&!n.badges.includes(In[c]),u=h?Ji.find(d=>d[0]===In[c])[2]:_c[c];return'<button data-act="skin:'+c+'" aria-label="'+u+'" title="'+u+'" class="paint '+(i===c?"on":"")+(h?" locked":"")+'"><i style="--a:'+Qu(a)+";--b:"+Qu(l)+'"></i>'+(h?Gt("lock"):"")+"</button>"}).join("");return'<div class="screen hangar enter"><div class="menuShading"></div>'+Pc("机库整备","HANGAR",n)+'<div class="airinfo"><div class="fidx">'+ju("prev","上一架")+"<i>0"+(t+1)+"<small> / 03</small></i>"+ju("next","下一架")+'</div><div class="airid"><i class="orangeTag"></i>'+e.id+" &nbsp;"+e.en+'</div><div class="jetname"><h2>'+e.name+"</h2><b>"+e.type+'</b></div><div class="details"><div class="unit">'+Gt("aim")+e.weapon+"</div><p>"+e.desc+'</p></div><div class="meters">'+s+'</div><div class="paintbar"><div><span>机身涂装</span><b>'+_c[i]+'</b></div><div class="swatches">'+r+'</div></div></div><div id="inspect" aria-label="拖动旋转战机"></div><div class="inspectHint">'+Gt("mouse")+'拖动查看机身 · 双击复位</div><div class="lower"><div class="jstats"><span><i>装甲</i>'+e.hp+"</span><span><i>护盾</i>"+e.shield+"</span><span><i>齐射</i>"+e.rack+" 枚</span></div>"+yi("back","确认装配","tick",!0)+"</div></div>"}function id(n){let t=n.mode,e=n.save,i=Li.map((a,o)=>'<div class="zone"><div class="zoneArt" data-img="sky'+o+'"></div><div class="zNum">0'+(o+1)+'</div><div class="zoneInfo"><div class="mono">'+a.en+"</div><h3>"+a.name+"</h3><p>"+a.objective+'</p><div class="bossTag">'+Gt("aim")+"首领 &nbsp; / &nbsp; "+a.boss+"</div></div></div>").join(""),s=["剧情战役","无尽巡猎"].map((a,o)=>'<button class="tab '+(o===t?"on":"")+'" data-act="mode:'+o+'">'+Gt(["route","trophy"][o])+a+"</button>").join(""),r=Di.map((a,o)=>'<button class="diff '+(o===n.difficulty?"on":"")+'" data-act="diff:'+o+'">'+a.name+"<em>×"+a.mult.toFixed(2)+"</em></button>").join("");return'<div class="screen opaque enter">'+Pc("航线选择","FLIGHT PLAN",n)+'<div class="routesWrap"><div class="config"><div class="tabs">'+s+"</div><p>"+(t?"连续挑战三片空域。每轮都会增强敌人，保留所有改装。":"依次挑战三片空域，击破三名首领，点亮舰队的归途。")+'</p></div><div class="zones">'+i+'</div><div class="config diffs"><b>战斗难度</b><div class="tabs">'+r+"</div><p>"+Di[n.difficulty].tip+'</p></div></div><div class="lower"><div class="saveInfo">'+(e?"<b>自动存档</b><span>"+Qe[e.craft].name+" · "+(e.mode?"无尽":"战役")+" · "+Di[e.difficulty].name+" · "+Li[e.stage%3].name+" / "+(e.wave===3?"首领":"第 "+(e.wave+1)+" 波")+"</span>":"<span>每波开始时自动保存进度</span>")+'</div><div class="row">'+(e?yi("resumeSave","载入存档","retry"):"")+yi("new","全新行动","next",!0)+"</div></div></div>"}function nd(n){let t=n.totals,e=[["行动次数",n.runCount],["累计击破",t.kill],["完美闪避",t.dodge],["最高连击",t.combo]].map(([r,a])=>"<div><strong>"+un(a)+"</strong><span>"+r+"</span></div>").join(""),i=Ji.map(([r,a,o,l])=>'<div class="badge '+(n.badges.includes(r)?"won":"")+'"><div class="seam">'+Gt(l)+"</div><div><b>"+a+"</b><p>"+o+"</p></div></div>").join(""),s=n.recent.slice(0,5).map(r=>'<div class="historyline"><span>'+r.date+"</span><b>"+Qe[r.craft].name+"</b><span>"+Di[r.difficulty].name+"</span><span>"+(r.mode?"无尽":r.win?"通关":"战役")+'</span><b class="mono">'+un(r.score)+"</b></div>").join("");return'<div class="screen opaque enter">'+Pc("飞行档案","FLIGHT LOG",n)+'<div class="records"><section><div class="label">'+os("个人最佳","PERSONAL BEST")+'</div><div class="bests">'+n.best.map((r,a)=>"<div><span>"+Gt(a?"trophy":"route")+(a?"无尽巡猎":"剧情战役")+"</span><b>"+un(r)+"</b></div>").join("")+'</div><div class="blocks">'+e+'</div><div class="label">'+os("近期行动","SORTIES")+'</div><div class="hist">'+(s||'<div class="empty">'+Gt("route")+"完成一次行动后，将在这里留下记录。</div>")+'</div></section><section><div class="label">'+os("荣誉勋章","MEDALS")+"<b>"+n.badges.length+" &nbsp;/&nbsp; "+Ji.length+'</b></div><div class="badges">'+i+'</div></section></div><div class="lower"><span class="faint">档案保存在当前浏览器中</span>'+yi("back","返回主界面","back",!0)+"</div></div>"}function sd(n){let t=n.options,e=(r,a)=>'<label class="setting"><b>'+a+'</b><input type="range" data-key="'+r+'" aria-label="'+a+'" min="0" max="100" value="'+Math.round(t[r]*100)+'" style="--val:'+Math.round(t[r]*100)+'%"><output>'+Math.round(t[r]*100)+"</output></label>",i=(r,a)=>'<button class="setting" data-act="toggle:'+r+'" aria-pressed="'+t[r]+'"><b>'+a+'</b><i class="switch '+(t[r]?"active":"")+'"><i></i></i></button>',s='<div class="setting"><b>渲染精度</b><div class="tabs">'+["流畅","均衡","高清"].map((r,a)=>'<button data-act="quality:'+a+'" class="seg '+(t.quality===a?"on":"")+'">'+r+"</button>").join("")+"</div></div>";return kr("系统设置","SETTINGS",'<div class="setgrid"><div><div class="label">'+os("声音","AUDIO")+"</div>"+e("volume","总音量")+e("music","背景音乐")+e("fx","游戏音效")+i("mute","全部静音")+'</div><div><div class="label">'+os("画面","VIDEO")+"</div>"+s+e("shake","镜头震动")+i("reduce","减弱动态效果")+'<button class="setting" data-act="fullscreen"><b>全屏显示</b>'+Gt(document.fullscreenElement?"exitfull":"full")+'</button></div></div><div class="label">'+os("辅助功能","ASSISTS")+'</div><div class="assistRow">'+i("assist","辅助瞄准")+i("auto","自动开火")+i("guide","飞行提示")+'</div><div class="actions">'+jo("resetOptions","恢复默认","retry")+yi("back","完成","tick",!0)+"</div>","settings")}function rd(n=0){let e=[[["战机移动","WASD","方向键"],["瞄准射击","鼠标移动","按住左键"],["追踪导弹","右键","K"],["无敌翻滚","空格"],["日冕超载","E"],["自动开火","F"],["智能锁定并射击","按住 J"],["暂停 / 继续","Esc","P"]],[["战机移动","左摇杆"],["瞄准","右摇杆"],["射击","RT"],["追踪导弹","RB"],["无敌翻滚","A"],["日冕超载","Y"],["暂停 / 继续","菜单"],["菜单选择","方向键","A"]],[["战机移动","左半屏滑动"],["瞄准射击","右半屏滑动"],["追踪导弹","点击导弹图标"],["无敌翻滚","点击翻滚图标"],["日冕超载","点击超载图标"],["暂停 / 继续","右上角按钮"]]][n].map(([a,...o])=>'<div class="keyline"><span>'+a+"</span><span>"+o.map(Ko).join("")+"</span></div>").join(""),i=["键鼠","手柄","触屏"].map((a,o)=>'<button class="seg '+(o===n?"on":"")+'" data-act="help:'+o+'">'+a+"</button>").join(""),r=[["aim","找准目标","准星靠近敌机时会出现橙色锁定框。导弹可自动分配目标，打首领先拆两侧的金色护盾核心。"],["roll","擦弹与翻滚","机身中心的白点是受击判定。贴近亮起的敌弹能蓄能，临近命中时翻滚可触发完美闪避。"],["bolt","日冕超载","能量达到 100% 后释放光束，清除弹幕、减慢敌人并免疫伤害。穿过金色光环能修复装甲并蓄能。"],["shield","存活与成长","停止受击一段时间后护盾会再生。每波结束可选一次改装，效果在本次行动内持续叠加。"]].map(([a,o,l])=>'<div class="tip">'+Gt(a)+"<div><b>"+o+"</b><p>"+l+"</p></div></div>").join("");return kr("操作指南","FIELD MANUAL",'<div class="manual"><div><div class="tabs">'+i+"</div>"+e+'<p class="hint">'+["按住 J 时会自动选取目标，无需鼠标。","松开右摇杆可自动选取目标。","横屏游玩，松开右手即可自动锁定射击。"][n]+"</p></div><div>"+r+'</div></div><div class="actions"><p class="faint">红色预警区即将遭到攻击，青色通道可安全通过。</p>'+yi("back","明白","tick",!0)+"</div>","help")}function ad(n){let t=n.s,e=Li[n.level];return kr("行动暂停","PAUSED",'<div class="pauseGrid"><div class="pauseMenu">'+yi("unpause","继续飞行","next",!0)+$o("help","操作指南","book")+$o("settings","系统设置","settings")+$o("retryAsk","重新挑战本波","retry")+$o("home",n.challenge?"退出好友挑战":"保存并返回主界面","home")+'</div><div class="build"><div class="airid"><i class="orangeTag"></i>SECTOR &nbsp; '+Ve(t.stage+1)+"</div><h3>"+e.name+"<span>"+(t.wave===3?"首领战":"第 "+(t.wave+1)+" 波")+"</span></h3><p>"+Qe[t.craft].name+" &nbsp; / &nbsp; "+Di[t.difficulty].name+" &nbsp; / &nbsp; "+un(t.score)+' 分</p><div class="label">'+os("已装配模块","LOADOUT")+'</div><div class="equipped">'+(v1(n)||"<p>突破第一波后可获得改装模块。</p>")+'</div></div></div><div class="saveHint">'+Gt("info")+(n.challenge?"好友挑战不存档，退出后保留原有航线的进度。":"返回主界面后，可从本波开始时的存档继续。")+"</div>","pause")}function od(n){let t=n.mode?"无尽巡猎":"剧情战役";return kr("好友挑战","RIVAL FLIGHT",'<div class="duelScore"><div>'+Gt("trophy")+"目标分数</div><b>"+un(n.score)+'</b></div><div class="matchRules"><b>'+Qe[n.craft].name+"</b><span>"+t+"</span><span>"+Di[n.difficulty].name+'难度</span></div><p class="askbody">驾驶相同战机，从第一波起飞，试试能否超越好友。此次挑战独立进行，不会覆盖你的航线存档。</p><div class="actions">'+jo("back","返回主界面","back")+yi("accept","接受挑战","play",!0)+"</div>","duel")}function ld(n){let t=n==="retry";return kr(t?"重新挑战本波":"开始全新行动","CONFIRM",'<p class="askbody">'+(t?"本波击破和得分将重置，已装配的模块保留。":"将用新的出击进度替换当前自动存档。飞行档案、勋章和涂装都会保留。")+'</p><div class="actions">'+jo("back","取消")+yi(t?"retry":"fresh",t?"确认重试":"确认出击","next",!0)+"</div>","confirm")}function cd(n){let t=n.choices,e=n.s,i=Li[n.level],s=e.wave===3,r=t.map((a,o)=>{let l=Ae[a],c=vc[l.cat],h=Object.keys(Ae).indexOf(a)%4,u='<div class="gear" data-img="gear'+l.cat+'" style="background-position:'+h%2*100+"% "+(h>>1)*100+'%"></div>';return'<button class="chip" data-act="choose:'+o+'" style="--tint:'+c.color+";--delay:"+o*.065+'s"><div class="chipTop">'+Gt(l.icon)+"<span>"+c.name+(l.rare?" · 稀有":"")+"</span>"+Ko(o+1)+"</div>"+u+'<div class="chipBody"><div class="chipName"><h3>'+l.name+'</h3><span class="mono">LV. '+(n.mod(a)+1)+"</span></div><p>"+l.desc+'</p></div><div class="install">装配模块'+Gt("right")+"</div></button>"}).join("");return'<div class="modal choice enter"><div class="chooseHead"><span class="mono">'+(s?"S E C T O R &nbsp; "+Ve(e.stage+1):"W A V E &nbsp; "+Ve(e.wave+1))+" &nbsp; / &nbsp; C L E A R</span><h2>战机改装</h2><p>"+(s?i.outro:"选择一项模块，在本次行动中持续生效。")+'</p></div><div class="chips">'+r+'</div><div class="chooseBottom"><span>'+Gt("shield")+"装甲 &nbsp; "+Math.ceil(e.armor)+" / "+n.hpMax+'</span><button class="reroll" data-act="reroll" '+(e.rerolls?"":"disabled")+">"+Gt("retry")+"重新抽取 &nbsp; × "+e.rerolls+Ko("R")+"</button><span>"+Gt("bolt")+"超载 &nbsp; "+Math.floor(e.energy)+'%</span></div><button class="choicePause tool" data-act="pause" title="暂停" aria-label="暂停">'+Gt("pause")+"</button></div>"}function hd(n,t,e){let i=n.s,s=n.state==="victory",r=i.stats,a=s?i.score>=89e3?"S+":i.score>=70500?"S":i.score>=52e3?"A":"B":i.stage>=3?"S":i.stage===2?"A":i.stage===1?"B":"C",o=[["击破目标",r.kill],["最高连击",r.combo],["完美闪避",r.dodge],["行动用时",Oo(r.time)]],l=n.challenge?i.score-n.challenge.score:0,c=n.challenge?'<div class="delta">'+(l>0?"已超越好友 "+un(l)+" 分":l?"距好友还差 "+un(-l)+" 分":"与好友平分")+"</div>":"";return'<div class="modal summary enter '+(s?"wonFlight":"")+'"><div class="result"><span class="mono">'+(s?"M I S S I O N &nbsp; C O M P L E T E":i.mode?"F L I G H T &nbsp; R E P O R T":"S I G N A L &nbsp; L O S T")+"</span><h2>"+(s?"归途已亮":i.mode?"巡猎结束":"战机失联")+'</h2><div class="story">'+(s?Li[2].outro:"第 "+(i.stage+1)+" 空域 &nbsp; · &nbsp; "+Li[n.level].name+" &nbsp; / &nbsp; "+(i.wave===3?"首领拦截":"第 "+(i.wave+1)+" 波"))+'</div><div class="scorebox"><div class="rank">'+a+'</div><div><div class="mono">SCORE &nbsp; '+(e?" · &nbsp; 个人新纪录":"")+'</div><div class="total">'+un(i.score)+"</div></div></div>"+c+'<div class="blocks">'+o.map(([h,u])=>"<div><strong>"+u+"</strong><span>"+h+"</span></div>").join("")+'</div><div class="honors">'+t.map(h=>"<span>"+Gt("medal")+Ji.find(u=>u[0]===h)?.[1]+"</span>").join("")+'</div><div class="row">'+yi("home","主界面","home")+(Br()&&i.score>0?yi("challenge","挑战好友","share"):"")+yi(s?"fresh":"retry",s?"再次出击":"重试本波","retry",!0)+"</div></div></div>"}function ud(n){return'<div class="toast">'+Gt("info")+n+"</div>"}var y1=[[[[.2,"vee","scout",3,.5,.33],[4.9,"line","scout",4,.46,.31],[10.7,"swoop","scout",3,.31,.38],[12.6,"swoop","scout",3,.7,.34],[17.6,"vee","scout",4,.5,.28],[19,"solo","bomber",1,.5,.46]],[[0,"line","scout",5,.53,.27],[2.6,"pair","bomber",2,.5,.415],[7.3,"dive","talon",3,.5,.24],[11.6,"swoop","scout",4,.34,.36],[13,"swoop","scout",3,.68,.25],[18.3,"vee","scout",5,.5,.34],[19.1,"solo","bomber",1,.5,.29]],[[.1,"pair","sniper",2,.5,.29],[1.6,"vee","scout",3,.5,.355],[5.1,"dive","talon",4,.5,.34],[10.3,"pair","bomber",2,.5,.35],[11.3,"line","scout",5,.5,.24],[17,"dive","talon",3,.5,.34],[19,"solo","relay",1,.5,.29],[21,"pair","scout",2,.5,.379]]],[[[.2,"swoop","scout",4,.35,.32],[1.1,"swoop","scout",4,.68,.395],[5,"pair","sniper",2,.5,.279],[6.5,"dive","talon",3,.5,.35],[11.3,"solo","relay",1,.425,.394],[14.2,"line","scout",5,.56,.258],[17.4,"solo","bomber",1,.616,.359],[20.1,"pair","sniper",2,.5,.323]],[[.1,"solo","relay",1,.5,.253],[.6,"pair","bomber",2,.5,.402],[4.5,"dive","talon",5,.5,.335],[9,"swoop","scout",4,.355,.228],[10.2,"swoop","scout",4,.695,.353],[14.6,"vee","sniper",3,.5,.28],[18.8,"pair","bomber",2,.5,.42],[19.6,"dive","talon",4,.5,.25]],[[.2,"dive","talon",5,.5,.24],[1.55,"solo","bomber",1,.43,.41],[4.1,"solo","sniper",1,.67,.236],[7,"pair","relay",2,.5,.342],[10.4,"line","scout",6,.5,.224],[14.8,"pair","sniper",2,.5,.41],[16,"dive","talon",4,.5,.195],[20.2,"vee","bomber",3,.5,.296]]],[[[.09,"line","scout",6,.5,.27],[.4,"solo","relay",1,.5,.424],[3.4,"pair","sniper",2,.5,.382],[7.7,"dive","talon",5,.5,.26],[10.5,"swoop","scout",4,.31,.329],[11.5,"swoop","scout",3,.69,.239],[15.3,"line","bomber",4,.5,.334],[18.6,"dive","talon",5,.5,.252],[20.7,"pair","sniper",2,.5,.402]],[[0,"pair","relay",2,.5,.41],[1,"vee","scout",4,.5,.22],[4,"dive","talon",4,.5,.283],[7.5,"line","sniper",4,.5,.255],[11.55,"swoop","scout",5,.335,.398],[12,"swoop","scout",5,.665,.287],[16.5,"solo","relay",1,.5,.38],[17.5,"pair","bomber",2,.5,.25],[20.1,"dive","talon",5,.5,.302]],[[.02,"vee","bomber",3,.5,.26],[1,"dive","talon",5,.5,.361],[5.6,"pair","sniper",2,.5,.267],[7.3,"line","scout",6,.5,.353],[10.1,"solo","relay",1,.5,.26],[12,"dive","talon",5,.5,.4],[15,"pair","bomber",2,.5,.33],[17,"vee","sniper",3,.5,.259],[20,"line","scout",6,.5,.356],[21,"dive","talon",4,.5,.25]]]];function dd(n,t,e,i){let s=y1[n][t],r=[],a=i()>.5?-1:1;for(let[o,l,c,h,u,d]of s){let f=i()<.5?-1:1;for(let g=0;g<h;g++){let x=(u>.5?1:-1)*a,m=g-(h-1)*.5,p=u+m*Math.min(.68/(h-1),l==="pair"?.455:l==="swoop"?.1:.176),E=d+Math.sin(g*2.8)*.024;if(l==="vee"&&(E+=.072*(h/4-Math.abs(m))),l==="swoop"&&(E+=m*.047),l==="dive"){let R=(g%2?1:-1)*Math.ceil(g/2);p=.5+R*.14*f,E+=Math.abs(R)*.031}p=.5+(p-.5)*a;let y=l==="dive"?.665:l==="swoop"?.294:.142,S=l==="swoop"?x*1.47:l==="pair"?p<.5?-1:1:f*(l==="line"||l==="vee"?.24:.55);r.push({time:(o+y*g)/(1+Math.min(.35,e*.092)),type:c,x:p,y:E,side:S,phase:i()*Math.PI*2})}}return r.sort((o,l)=>o.time-l.time)}var M1=n=>({stage:0,wave:0,score:0,modules:{},rerolls:2,usedLife:!1,energy:30,armor:Qe[n.craft].hp,stats:{kill:0,dodge:0,graze:0,time:0,boss:0,clear:0,combo:0,ring:0,shots:0,hits:0,ult:0,damage:0},difficulty:n.difficulty,mode:n.mode,craft:n.craft,seed:n.seed??Math.random()*2147483647|0}),b1="#ff436f",Qo="#67ebff",Fn="#ffb748",S1="#7dffcd",tl=class{constructor(t,e=null){this.s=e?structuredClone(e):M1(t),this.settings=t.settings||{},this.aspect=16/9,this.seq=0,this.t=0,this.events=[],this.toasts=[],this.combo=0,this.streak=0,this.hitslow=0,this.alerts=0,this.jet=Qe[this.s.craft],this.diff=Di[this.s.difficulty],this.p={x:.5,y:.733,vx:0,vy:0,lean:0,tilt:0,inv:0,cannon:0,reload:0,roll:0,rollCD:0,deflect:!1,boost:0,shield:0,noHeal:0,heat:0,flash:0,pulse:0,wingTime:0,blink:0,lastDir:1,engine:1},this.aim={x:.5,y:.35},this.manual=!1,this.target=null,this._lastTarget=0,this.latch=0,this.initWave(!0)}get level(){return this.s.stage%3}get loop(){return Math.floor(this.s.stage/3)}get hpMax(){return this.jet.hp+35*this.mod("armor")}get maxShield(){return this.jet.shield+22*this.mod("shield")}get rollTime(){return this.jet.roll*(1-.17*this.mod("blink"))}get reloadTime(){return this.jet.reload*(1-.16*this.mod("recycle"))}get burstTime(){return 4.15+.6*this.mod("cell")}get multiplier(){return this.diff.mult*(1+Math.min(this.combo,40)*.05)*(1+.15*this.loop)}get boost(){return this.p.boost>0}get dead(){return this.state==="loss"}get stopped(){return["choice","victory","loss"].includes(this.state)}get damageScale(){return 1+this.mod("focus")*.08}get power(){return this.jet.damage*(1+.25*this.mod("barrel"))*(this.p.blink>0?1.45:1)*this.damageScale}get stats(){return this.s.stats}get pace(){return this.diff.pace*(1+Math.min(.35,this.loop*.095))}mod(t){return this.s.modules[t]||0}uid(){return++this.seq}emit(t,e={}){this.events.push({type:t,...e})}sound(t,e=.5,i=1){this.emit("sound",{key:t,x:e,k:i})}log(t,e="#fff",i=2){this.emit("log",{text:t,color:e,duration:i})}popup(t,e,i,s="#fff",r=!1){this.emit("popup",{x:t,y:e,text:i,color:s,big:r})}enter(t){this.state=t,this.ft=0}get introTime(){return this.s.wave===0?3.65:this.s.wave===3?3.1:1.67}initWave(t=!1){let e=this.s,i=this.p;this.checkpoint=structuredClone(e),this.random=Ri(e.seed+e.stage*7613+e.wave*323),this.supply=Ri(e.seed+e.stage*5371+e.wave*1681+17903),this.enemies=[],this.bullets=[],this.hazards=[],this.missiles=[],this.gates=[],this.boss=null,this.target=null,this.targetId=null,this.waveTime=0,this.waveGate=0,this.beam=null,this.quiet=0,this.eventCD=0,this.p.heat=0,this.latch=0,this.s.armor=Math.min(this.hpMax,this.s.armor),Object.assign(i,{shield:this.maxShield,reload:0,rollCD:0,roll:0,cannon:0,inv:0,flash:0,deflect:!1,boost:0,noHeal:0,blink:0,pulse:0}),e.wave<3?this.plan=dd(this.level,e.wave,this.loop,this.random):(this.plan=[],this.spawnBoss()),this.enter(e.wave===3?"bossin":"intro"),t&&e.wave!==0&&e.wave!==3&&(this.ft=.13),this.emit("wave",{level:this.level,wave:e.wave}),this.sound(e.wave===3?"alarm":"launch")}setAspect(t){this.aspect=ct(t,.55,3.8)}distance(t,e){return Eu(t,e,this.aspect)}addEnergy(t){if(!this.boost){let e=this.s.energy;this.s.energy=Math.min(100,e+t*(1+.35*this.mod("cell"))),this.s.energy===100&&e<100&&(this.sound("ready"),this.log("日冕超载就绪"+(this.touch?"":this.pad?"   ·   Y":"   ·   E"),Fn,2.3))}}heal(t){let e=Math.min(this.hpMax-this.s.armor,t);e>0&&(this.s.armor+=e,this.popup(this.p.x,this.p.y-.057,"装甲 +"+Math.round(e),S1))}score(t){let e=Math.ceil(t*this.multiplier);return this.s.score+=e,e}spawn(t,e,i,s=0,r=null,a={}){let o=ku[t],l=this.uid(),c=this.random(),h=t==="bomber"||t==="relay",u=this.diff.hp*(1.12+.331*this.level+.93*this.loop+this.loop*this.loop*.16),d=o.hp*u,f={id:l,type:t,hp:d,max:d,x:.5+.19*s,y:.41,z:13,sx:.5+.19*s,sy:h?.27:.399,tx:e,ty:i,side:s,age:0,phase:r??c*Ht,depth:h?4.7:3.83+.75*c,attack:(1.03+c*.84+(t==="relay"?.5:0))/this.pace,flash:0,bank:0,turn:0,wide:o.wide,r:o.r,scale:.19,active:!1,dead:!1,recoil:0,points:o.points,count:0,damageTaken:0,...a};return this.enemies.push(f),f}spawnBoss(){let t=this.level,e=[3020,5140,7620][t]*this.diff.hp*(1+this.loop*1.05+this.loop**2*.22),i=Math.min(this.aspect*1.05,[.983,.694,1.062][t]),s=this.boss=this.spawn("boss",.5,.307,0,0,{x:.5,y:.26,z:15,wide:i,hp:e,max:e,r:t===1?.151:.139,phase2:!1,stage:t,attack:1.82,cycle:-1,nodes:[],move:0});for(let r of[-1,1]){let a=[221,344,511][t]*this.diff.hp*(1+.74*this.loop),o=this.spawn("shield",.5,.31,r,0,{hp:a,max:a,wide:.118,r:.061});s.nodes.push(o)}this.moveBoss(0,0)}moveBoss(t,e=1){let i=this.boss;if(!i||i.dead)return;let s=i.move+=t,r=this.level,a=Le(e),o=i.phase2?1.36:1,l=Math.min(.164,Math.max(.024,.457-i.wide*.468/this.aspect));i.x=.5+Math.sin(s*.575*o)*l*a,i.y=(r===0?.303:.389)+.036*Math.sin(s*.87+.2)-.144*(1-a),i.z=4.2+Math.sin(s*.685)*.34+(1-a)*9.3,i.bank=-.096*Math.sin(s*.89)-.068*Math.sin(s*.45),i.turn=.147*Math.cos(s*.58),i.scale=(.226+.774*a)*(1+.035*Math.sin(s*1.14)),i.active=e>=.99;for(let c of i.nodes){if(c.dead)continue;let h=r===1?s*.926+i.bank:i.bank,u=(r===1?.493:r===0?.326:.345)*i.wide*i.scale*c.side;c.x=i.x+Math.cos(h)*u/this.aspect,c.y=i.y-Math.sin(h)*u*(r===1?.676:1)+(r===1?0:.018),c.z=i.z-.917,c.bank=s*1.1*c.side,c.scale=i.scale,c.active=i.active}}moveEnemy(t,e){if(t.type==="boss"||t.type==="shield")return;let i=t.age,s=t.type==="talon",r=t.type==="mine",a=t.type==="bomber"||t.type==="relay",l=ct(i/(s?.98:a?1.8:1.51)),c=1-(1-l)**2.35,h=i*(a?.68:1.05)+t.phase,u=t.x;if(r){let g=ct(i/.676),x=.223*this.pace;if(t.active=!0,t.scale=.25+.75*g,t.x=Ut(t.sx,t.tx,Le(g))+Math.sin(i*2.72+t.phase)*.018,t.y=Ut(t.sy,t.ty,Le(g))+Math.max(i-.63,0)*x,t.z=Ut(3.4,1,ct(i/2.34)),t.bank=i*1.5,t.y>.91||i>3.8){t.dead=!0;return}this.distance(t,this.p)<.076&&i>.64&&(this.contact(t,17),t.dead=!0);return}let d=t.tx+Math.sin(h)*(.04+.014*this.level)*Math.min(1,1.6/this.aspect),f=t.ty+Math.cos(h*1.24)*(a?.037:.06);if(Math.abs(t.side)>1&&(d+=Math.sin(i*.73)*t.side*.045),t.x=Ut(t.sx,ct(d,.075,.925),c),t.y=Ut(t.sy,ct(f,.16,.52),c)-Math.sin(l*Math.PI)*(s?.028:a?.038:.086),t.z=Ut(13,t.depth+Math.sin(h)*.452,c),t.scale=(.16+.84*Le(l))*(1+Math.sin(h*.69)*.07),t.active=i>(s?.335:.517),s&&i>1.16){t.strike||(t.strike={x:this.p.x,y:this.p.y,fx:t.x,fy:t.y,z:t.z},this.alerts<=0&&(this.alerts=.59,this.sound("danger",t.x)));let g=t.strike,x=(i-1.16)/1.63,m=x**2.33;t.x=Ut(g.fx,g.x,m),t.y=Ut(g.fy,g.y,m),t.z=Ut(g.z,1,m),t.scale=.98+m*1.03,t.dive=x,x>.842&&this.distance(t,this.p)<.074&&(this.contact(t,18),t.dead=!0),x>=1.097&&(t.dead=!0)}t.bank=ct(-((t.x-u)/(e||1))*.91+Math.sin(h)*.142,-.863,.863),t.turn=t.bank*-.52}contact(t,e){if(this.p.roll>0){this.perfect(t),this.kill(t);return}this.hit(e,t),this.emit("boom",{x:t.x,y:t.y,scale:.54})}orb(t,e=this.p,i=0,s=0,r=1.43,a=13,o=.021,l=0){let c=this.aspect,h={id:this.uid(),ox:t.x,oy:t.y,x:t.x,y:t.y,px:t.x,py:t.y,tx:e.x+i/c,ty:e.y+s,age:0,u:0,duration:r/this.pace,dmg:a,size:o,kind:l,passed:!1};this.bullets.push(h)}fan(t,e,i=.112,s=1.43,r=0){let a=(this.p.x-t.x)*this.aspect,o=this.p.y-t.y,l=Math.atan2(o,a)+r;for(let c=0;c<e;c++){let h=(c-(e-1)*.5)*i;this.orb(t,this.p,Math.sin(l)*h,-Math.cos(l)*h,s+Math.abs(h)*.24,13,.02)}}hazard(t,e,i,s,r,a,o,l){let c={id:this.uid(),type:e,ex:t.x,ey:t.y,source:t.id,x:i,y:s,r,warm:a/this.pace,duration:o,age:0,damage:l,hit:!1,fired:!1};return this.hazards.push(c),this.alerts<=0&&(this.sound(e==="beam"?"lock":"danger",t.x),this.alerts=.6),c}hostile(t){if(!t.active||t.dead||t.attack>0)return;let e=this.random(),i=this.level,s=t.type;if(t.recoil=.43,t.count++,s==="scout"){let r=i===2&&e<.5||this.s.difficulty===2&&e<.44?3:1;this.fan(t,r,.117,1.605-i*.127),t.attack=(3.21+e*.964)/this.pace}if(s==="bomber"&&(this.fan(t,5+2*(i===2),.134,1.75),t.attack=(3.24+e*.678)/this.pace),s==="sniper"&&(this.hazard(t,"beam",this.p.x,this.p.y,.088,1.51,.246,23),t.attack=(4.13+.2*e)/this.pace),s==="relay"){for(let r of[-1,1])this.spawn("mine",ct(this.p.x+r*(.094+.08*e),.06,.94),.474,0,null,{sx:t.x,sy:t.y,x:t.x,y:t.y});this.orb(t,this.p,0,0,1.73,16,.028,1),t.attack=3.33/this.pace}s==="boss"&&this.bossAttack(t)}bossAttack(t){let e=this.level,i=t.phase2,s=++t.cycle%6,r=[[0,1,3,0,2,4],[3,2,5,1,2,6],[4,5,1,6,2,7]][e][s];i&&e===0&&s===3&&(r=6),i&&e===1&&s===1&&(r=7);let a=i?1.545:1.96;this.sound("bossfire",t.x);let o=l=>({x:t.x+l*t.wide*.31/this.aspect,y:t.y+.013});if(r===0)for(let l of[-1,1])this.fan(o(l),3+2*+i,.113,1.64);else if(r===1){for(let l=-1;l<2;l++){let c=this.p.x+l*.191/this.aspect,h=this.p.y+(l?.07:0);this.hazard(t,"bomb",c,h,.109,1.41+Math.abs(l)*.28,.38,21)}i&&this.fan(t,3,.22,1.856)}else if(r===2){let l=this.hazard(t,"beam",this.p.x,this.p.y,.109,1.385,.458,26);l.boss=!0;for(let c of[-1,1]){let h=this.p.x+c*(i?.19:.222)/this.aspect;h>.02&&h<.98&&this.hazard(o(c),"beam",h,this.p.y,.087,1.42,.48,20)}a+=.39}else if(r===3){for(let l=0;l<11;l++){let c=l/11*Ht;this.orb(t,this.p,.245*Math.cos(c),.245*Math.sin(c),1.72+.36*Math.cos(c),15,.021,1)}this.orb(t,this.p,0,0,1.61,17,.027)}else if(r===4){for(let l of[-1,1])this.spawn(i?"sniper":"scout",.5+l*.338,.361,l*.836),this.orb(o(l),this.p,0,0,1.51,13,.019);a+=.58}else if(r===5){let l=this.random()>.5?-1:1,c=ct(this.p.y+(this.p.y<.61?.085:-.115),.437,.779),h=this.hazard(t,"sweep",l<0?.96:.04,c,.095,1.04,1.984,24);h.start=h.x,h.end=1-h.start,i&&this.fan(t,5,.145,1.56),a+=.78}else if(r===6){for(let l=-2;l<=2;l++)this.hazard(o(l*.43),"bomb",ct(this.p.x+.131*l,.038,.962),this.p.y+Math.sin(l*1.235)*.083,.116,1.225+(l+2)*.204,.32,22);i&&this.orb(t,this.p,0,0,1.825,17,.029,1)}else if(r===7){let l=this.hazard(t,"cross",this.p.x,this.p.y,.063,1.537,.398,26);for(let c of[-1,1])this.fan(o(c),3,.215,1.677);a+=.295}t.attack=a/this.pace}processThreats(t){let e=this.p;for(let i of this.bullets){i.age+=t,i.u=i.age/i.duration;let s=.63*i.u+.37*i.u**2;if(i.px=i.x,i.py=i.y,i.x=Ut(i.ox,i.tx,s),i.y=Ut(i.oy,i.ty,s),i.u>.72&&i.u<1.175){let r=this.distance(i,e);r<i.size+.023?(e.roll>0?this.perfect(i):this.hit(i.dmg,i),i.dead=!0):r<.105&&(i.near=!0,e.roll>0&&(this.perfect(i),i.dead=!0))}i.u>=1.175&&!i.dead&&(i.dead=!0,i.near&&e.inv<=0&&!this.boost&&(this.stats.graze++,this.addEnergy(5*this.jet.gain),this.score(31),this.eventCD<=0&&(this.sound("graze"),this.popup(e.x,e.y-.06,"擦弹  +"+Math.round(5*this.jet.gain*(1+.35*this.mod("cell"))),Qo),this.eventCD=.37)))}this.bullets=this.bullets.filter(i=>!i.dead);for(let i of this.hazards){i.age+=t;let s=this.enemies.find(o=>o.id===i.source);if(i.type==="beam"){if(s&&!s.dead)i.ex=s.x,i.ey=s.y;else if(i.source&&!i.fired){i.dead=!0;continue}i.source&&i.age<i.warm*.439&&(i.x=Ut(i.x,e.x,t*10),i.y=Ut(i.y,e.y,t*10))}if(i.age<i.warm)continue;i.fired||(i.fired=!0,this.sound(i.type==="bomb"?"boom":"lance",i.x,.55),this.emit("shock",{x:i.x,y:i.y,scale:i.r}));let r=(i.age-i.warm)/i.duration,a=this.distance(i,e)<i.r+.014;i.type==="sweep"&&(i.x=Ut(i.start,i.end,r),a=Math.abs(i.x-e.x)*this.aspect<.046&&Math.abs(i.y-e.y)>i.r-.017),i.type==="cross"&&(a=Math.min(Math.abs(i.x-e.x)*this.aspect,Math.abs(i.y-e.y))<i.r+.011),a&&!i.hit&&(e.roll>0?this.perfect(i):this.hit(i.damage,i),i.hit=!0),r>1&&(i.dead=!0)}this.hazards=this.hazards.filter(i=>!i.dead)}hit(t,e){let i=this.p;if(i.inv>0||this.boost||this.state!=="fight")return;let s=Math.floor(t*this.diff.atk*(1+this.loop*.095)+.5),r=Math.min(i.shield,s);i.shield-=r,this.s.armor=Math.max(0,this.s.armor-(s-r)),i.noHeal=5.4,i.inv=.729,i.flash=.42,this.combo=0,this.streak=0,this.stats.damage+=s,this.emit("hurt",{x:i.x,y:i.y,shield:s<=r}),this.sound(r>=s?"shield":"hurt",i.x),this.popup(i.x,i.y-.061,"−"+s,r>=s?Qo:"#ff8067",!0),this.s.armor<=0&&(this.mod("reactor")&&!this.s.usedLife?(this.s.usedLife=!0,this.s.armor=Math.ceil(this.hpMax*.55),i.inv=2.8,this.purge(),this.log("不熄之火   ·   装甲重构",Fn,2.4),this.sound("ready")):(this.enter("fall"),this.emit("boom",{x:i.x,y:i.y,scale:1.45}),this.sound("crash"),this.beam=null))}perfect(t){this.p.deflect||(this.p.deflect=!0,this.stats.dodge++,this.addEnergy(17*this.jet.gain),this.score(175),this.hitslow=.21,this.popup(this.p.x,this.p.y-.082,"完美闪避",Qo,!0),this.sound("perfect"),this.emit("perfect",{x:this.p.x,y:this.p.y}),this.mod("ghost")&&(this.p.shield=Math.min(this.maxShield,this.p.shield+8*this.mod("ghost")),this.volley(4*this.mod("ghost"),!0)))}purge(){for(let t of this.bullets)this.emit("spark",{x:t.x,y:t.y,color:Fn,power:.48});this.bullets=[],this.hazards=[]}move(t,e){let i=this.p,s=e.dx||0,r=e.dy||0,a=Math.max(Math.hypot(s,r),1);if(s/=a,r/=a,e.goal){let c=(e.goal.x-i.x)*this.aspect,h=e.goal.y-i.y,u=Math.max(.065,Math.hypot(c,h));s=c/u,r=h/u}if(e.roll&&i.rollCD<=0&&!this.boost){let c=s||r?Math.hypot(s,r):0;i.ux=c>.1?s/c:i.x>=.76?-1:i.x<=.24?1:i.lastDir,i.uy=c>.1?r/c:0,Math.abs(i.ux)>.75&&(i.x<.118&&i.ux<0||i.x>.882&&i.ux>0)&&(i.ux=-i.ux),i.lastDir=i.ux>.05?1:i.ux<-.05?-1:i.lastDir,i.roll=.436,i.rollCD=this.rollTime,i.deflect=!1,i.inv=Math.max(.46,i.inv),this.mod("blink")&&(i.blink=1.42),this.sound("roll",i.x),this.emit("roll",{x:i.x,y:i.y})}let o=this.jet.velocity;i.vx=Ci(i.vx,s*o,13.8,t),i.vy=Ci(i.vy,r*o*.858,13.8,t),Math.abs(s)>.21&&i.roll<=0&&(i.lastDir=Math.sign(s));let l=i.roll>0?.99*Math.sin((1-i.roll/.436)*Math.PI):0;i.x=ct(i.x+(i.vx+(i.ux||0)*l)*t/this.aspect,Math.min(.164,.183/this.aspect),1-Math.min(.164,.183/this.aspect)),i.y=ct(i.y+(i.vy+(i.uy||0)*l)*t,.334,.813),i.lean=Ci(i.lean,ct(-i.vx*1.01,-.713,.713),10.7,t),i.tilt=Ci(i.tilt,ct(-i.vy*.45,-.326,.326),11,t),i.noHeal<=0&&(i.shield=Math.min(this.maxShield,i.shield+t*5.25*this.diff.regen*(1+.5*this.mod("shield"))))}candidates(){return this.enemies.filter(t=>t.active&&!t.dead)}priority(t){return(t.type==="mine"?-.23:t.type==="talon"&&t.strike?-.42:t.type==="shield"?-.3:t.type==="boss"&&this.protected()?1.1:0)+this.distance(t,this.p)*.72+t.hp/t.max*.138-(this._lastTarget===t.id?.163:0)}protected(){return!!this.boss?.nodes.some(t=>!t.dead)}acquire(t){let e=this.candidates(),i=t.aim;this.manual=!!i;let s=null,r=1/0;for(let a of e){let o=this.distance(a,i||this.p),l=this.settings.assist!==!1,c=a.r*ct(a.scale,.76,1.4)+(l?.065:.008),h=i?o/c+(a.type==="boss"&&this.protected()?.11:0):this.priority(a);h<r&&(!i||o<c)&&(r=h,s=a)}this.target=s,this._lastTarget=s?.id||0,i?(this.aim.x=i.x,this.aim.y=i.y):s?(this.aim.x=s.x,this.aim.y=s.y):(this.aim.x=this.p.x,this.aim.y=ct(this.p.y-.352,.15,.44))}hurtEnemy(t,e,i=!1,s="gun"){if(!t||t.dead||this.state!=="fight")return;t.type==="boss"&&this.protected()&&(e*=.48);let a=Math.min(t.hp,e);if(t.hp-=e,t.flash=Math.max(t.flash,i?.132:.078),t.damageTaken+=a,s==="gun"&&(this.stats.hits++,this.addEnergy(a*.019),this.emit("spark",{x:t.x,y:t.y,color:i?Fn:"#e9fbff",power:i?1.2:.67}),i?this.popup(t.x+.036,t.y-.055,Math.round(a)+"!",Fn):this.emit("tick",{x:t.x,y:t.y})),t.hp<=0){this.kill(t);return}t.type==="boss"&&!t.phase2&&t.hp/t.max<.52&&(t.phase2=!0,t.attack=Math.max(t.attack,.94),this.purge(),this.log("警告   /   首领进入超频状态",b1,2.3),this.sound("alarm"),this.emit("charge",{x:t.x,y:t.y,enemy:!0}))}kill(t){if(t.dead||this.state!=="fight")return;t.dead=!0,t.hp=0,this.stats.kill++,this.combo++,this.streak=4.72,this.stats.combo=Math.max(this.stats.combo,this.combo);let e=this.score(t.points),i=t.type==="boss",s=t.type==="shield";if(this.s.energy=Math.min(100,this.s.energy),this.addEnergy(t.type==="mine"?2:s?13:4.2),this.p.reload=Math.max(0,this.p.reload-.2*this.mod("recycle")),this.stats.kill%5===0&&this.mod("repair")&&this.heal(5*this.mod("repair")),this.emit("boom",{x:t.x,y:t.y,scale:i?1.86:s?1:t.wide*4.26}),this.sound(i?"crash":"boom",t.x,i?1.67:s?1.2:.81),this.popup(t.x,t.y-.035,"+"+e,this.combo>=8?Fn:"#fff",i||s),this.combo%10===0&&this.sound("combo"),s&&!this.protected()&&this.boss&&!this.boss.dead&&(this.log("护盾瓦解   /   集火中央核心",Qo),this.sound("break")),i){this.stats.boss++,this.purge();for(let r of this.enemies)r.dead||(this.emit("boom",{x:r.x,y:r.y,scale:.51}),r.dead=!0);this.missiles=[],this.beam=null,this.p.boost=0,this.enter("explode"),this.hitslow=.52,this.lastBurst=-1}}splash(t,e,i){for(let s of this.candidates())s!==t&&this.distance(s,t)<i+s.r&&this.hurtEnemy(s,e,!1,"aoe")}shoot(){let t=this.p,e=this.target&&!this.target.dead?this.target:null;this.stats.shots++;let i=e?.x??this.aim.x,s=e?.y??this.aim.y,r=this.stats.shots%2?1:-1,a=this.s.craft===2,o=e&&(!this.manual||this.distance(e,this.aim)<e.r*.61),l=e&&this.random()<.07+this.mod("crit")*.17+(o&&this.s.craft===1?.173:0),c=this.power*(l?2:1);if(this.emit("shot",{x:t.x,y:t.y,side:r,tx:i,ty:s,hit:!!e,gun:this.s.craft,crit:l}),this.sound("gun"+this.s.craft,t.x),t.heat=.065,!!e&&(this.hurtEnemy(e,c,l),a&&(this.splash(e,c*.46,.203),this.emit("shock",{x:e.x,y:e.y,scale:.096,gold:!0})),this.mod("prism"))){let h=this.candidates().filter(u=>u!==e).sort((u,d)=>this.distance(u,e)-this.distance(d,e))[0];h&&(this.emit("link",{x:e.x,y:e.y,tx:h.x,ty:h.y}),this.hurtEnemy(h,c*.38*this.mod("prism"),!1,"chain"))}}wingman(t){let e=t===0?-1:1;return{x:this.p.x+e*(.139+Math.sin(this.t*2.8)*.009)/this.aspect,y:this.p.y+.009+.025*Math.cos(this.t*3.25+e)}}volley(t,e=!1){let i=this.candidates().sort((s,r)=>(s===this.target?-2:this.priority(s))-(r===this.target?-2:this.priority(r)));if(!i.length)return!1;for(let s=0;s<t;s++){let r=this.p,a=s%2?1:-1,o=i[s%i.length],l=r.x+.033*a/this.aspect,c=r.y+.001;this.missiles.push({id:this.uid(),x:l,y:c,sx:l,sy:c,tx:o.x,ty:o.y,to:o.id,side:a,i:s,bend:(.128+this.random()*.188)*a,hump:this.random()*.276-.125,age:-.058*s,duration:.51+.043*(s%4),track:[]})}return this.sound("missile",this.p.x),e||(this.p.reload=this.reloadTime),!0}updateMissiles(t){for(let e of this.missiles){if(e.age+=t,e.age<0)continue;let i=this.enemies.find(a=>a.id===e.to&&!a.dead);if(!i){let a=this.candidates();a.length&&(i=a[e.i%a.length],e.to=i.id)}i&&(e.tx=i.x,e.ty=i.y);let s=ct(e.age/e.duration),r=s*s*(2-s);if(e.track.push([e.x,e.y]),e.track.length>14&&e.track.shift(),e.x=Ut(e.sx,e.tx,r)+Math.sin(Math.PI*s)*e.bend*(1-s*.49)/this.aspect,e.y=Ut(e.sy,e.ty,r)+Math.sin(Math.PI*s)*e.hump,s>=1){e.dead=!0;let a=38*(1+this.mod("heat")*.4)*this.damageScale;this.emit("boom",{x:e.x,y:e.y,scale:.36}),this.sound("boom",e.x,.398),this.hurtEnemy(i,a,!1,"missile"),i&&this.mod("heat")&&this.splash(i,a*.42,.163)}}this.missiles=this.missiles.filter(e=>!e.dead)}weapons(t,e){let i=this.p;if(e.burst&&this.s.energy>=100&&!this.boost&&(this.s.energy=0,i.boost=this.burstTime,this.stats.ult++,i.pulse=0,this.purge(),this.emit("charge",{x:i.x,y:i.y}),this.sound("burst")),e.missile&&i.reload<=0&&this.volley(this.jet.rack+2*this.mod("split")),this.updateMissiles(t),this.state==="fight"){if(this.boost){let s=this.target&&!this.target.dead?this.target:this.candidates().sort((r,a)=>this.priority(r)-this.priority(a))[0];if(this.beam={x:i.x,y:i.y,tx:s?.x??this.aim.x,ty:s?.y??this.aim.y,t:this.burstTime-i.boost},s){let r=261*t*(1+.45*this.mod("blaze"))*this.damageScale;this.hurtEnemy(s,r,!1,"sun"),this.mod("blaze")&&this.splash(s,r*.41,.336),i.pulse<=0&&(i.pulse=.06,this.emit("spark",{x:s.x,y:s.y,color:"#ffb13f",power:1.4}))}}else this.beam=null,(e.fire||this.settings.auto)&&i.cannon<=0&&(!this.settings.auto||e.fire||this.target)?(this.shoot(),i.cannon+=1/(this.jet.rate*(1+.2*this.mod("cycle")))):!e.fire&&!this.settings.auto&&(i.cannon=Math.max(0,i.cannon));if(i.wingTime<=0&&this.mod("wing")){for(let s=0;s<this.mod("wing");s++){let r=this.wingman(s),a=this.candidates().sort((o,l)=>this.priority(o)-this.priority(l))[0];a&&(this.emit("shot",{...r,side:0,gun:1,tx:a.x,ty:a.y,hit:!0,drone:!0}),this.hurtEnemy(a,7.6*this.damageScale,!1,"assist"))}i.wingTime=.305}}}beginClear(){this.state==="fight"&&(this.enter("clear"),this.sound("wave"),this.purge(),this.p.boost=0,this.beam=null,this.missiles=[],this.target=null)}beginFlight(){this.enter("gates"),this.sound("launch");let t=this.supply()<.5?-1:1,e=[[[-.17,.61],[.028,.466],[.204,.624],[-.035,.762],[-.22,.502]],[[.21,.65],[.047,.779],[-.174,.527],[-.059,.413],[.197,.684]],[[-.205,.467],[.091,.706],[.232,.465],[-.085,.652],[-.238,.439]]][this.level];this.gates=e.map(([i,s],r)=>({id:this.uid(),target:.5+i*t,alt:s,pass:2.26+1.58*r,age:0,x:.5,y:.45,r:.1,t:0,entered:!1,win:!1}))}gatesTick(t){let e=!0;for(let i of this.gates){let s=this.ft-i.pass;if(i.t=1+s/2.34,i.age+=t,i.x=Ut(.5,i.target,ct(i.t)),i.y=Ut(.435,i.alt,ct(i.t)),i.r=.035+.137*ct(i.t)**1.67+Math.max(s,0)*.89,s>=-.102&&!i.entered&&s<=.169&&this.distance(i,this.p)<=.171){i.entered=i.win=!0,this.stats.ring++;let r=this.score(350);this.addEnergy(8),this.s.armor=Math.min(this.hpMax,this.s.armor+5),this.popup(i.target,i.alt-.11,"穿环  +"+r,Fn,!0),this.sound("gate",i.x),this.emit("gate",{x:i.x,y:i.y})}s<.169&&(e=!1),s>.169&&!i.entered&&(i.entered=!0)}e&&this.ft>this.gates[this.gates.length-1].pass+.73&&(this.gates=[],this.toChoice())}offer(t=[]){let e=Object.keys(Ae).filter(o=>Ae[o].cap!==999&&this.mod(o)<Ae[o].cap),i=e.filter(o=>!t.includes(o));i.length<3&&(i=e);let s=Au(i,this.supply);if(this.s.armor<this.hpMax*.387){let o=s.find(l=>["repair","armor","reactor"].includes(l));o&&(s=[o,...s.filter(l=>l!==o)])}else if(this.s.wave===3){let o=s.find(l=>Ae[l].rare);o&&(s=[o,...s.filter(l=>l!==o)])}let r=[],a=[];for(let o of s)r.some(l=>Ae[l].cat===Ae[o].cat)?a.push(o):r.push(o);this.choices=[...r,...a,"cache","focus","over"].slice(0,3)}reroll(){return this.state!=="choice"||!this.s.rerolls?!1:(this.s.rerolls--,this.offer(this.choices),this.sound("select"),!0)}toChoice(){this.enter("choice"),this.sound("reward"),this.offer(),this.purge()}choose(t){let e=this.choices?.[t];return this.state!=="choice"||!e?!1:(this.s.modules[e]=this.mod(e)+1,e==="repair"&&(this.s.armor+=30),e==="armor"&&(this.s.armor+=35),e==="cache"&&(this.s.armor=this.hpMax,this.s.score+=3e3),e==="over"&&(this.s.energy=100,this.s.score+=2e3),this.s.wave===3?(this.s.wave=0,this.s.stage++,this.s.armor+=27,this.s.rerolls=Math.min(4,this.s.rerolls+2),this.s.energy=Math.min(this.s.energy+18,100)):(this.s.wave++,this.s.armor+=6),this.combo=0,this.streak=0,this.s.armor=Math.min(this.s.armor,this.hpMax),this.choices=null,this.initWave(),!0)}end(t){t&&(this.stats.clear=1),this.enter(t?"victory":"loss"),this.sound(t?"victory":"loss"),this.emit("finished",{won:t,medals:Ho(this.s)})}step(t,e={}){if(this.stopped)return;t=Math.min(.05,Math.max(1e-5,t));let i=this.p;this.t+=t,this.ft+=t,this.stats.time+=t,this.hitslow=Math.max(0,this.hitslow-t),this.alerts-=t,this.eventCD-=t;let s=t*(this.hitslow>0?.32:this.boost?.516:1);for(let r of["noHeal","inv","roll","rollCD","blink","reload","boost","flash","pulse","wingTime","heat"])i[r]=Math.max(0,i[r]-t);if(i.cannon=Math.max(-t,i.cannon-t),this.state==="fall"){this.ft>1.44&&this.end(!1);return}if(this.state==="intro"||this.state==="bossin"){this.move(t,e),this.boss&&this.moveBoss(t,ct(this.ft/this.introTime)),(this.ft>=this.introTime||e.skip)&&(this.boss&&(this.moveBoss(0,1),this.log("先摧毁两侧的护盾核心",Fn,2.8)),this.enter("fight"),this.sound("engage")),this.acquire(e);return}if(this.state==="clear"){this.ft>1.26&&(this.s.wave===1?this.beginFlight():this.toChoice());return}if(this.state==="gates"){this.move(t,e),this.gatesTick(t);return}if(this.state==="explode"){let r=Math.floor(this.ft*5.42),a=this.boss;r!==this.lastBurst&&this.ft<1.8&&(this.lastBurst=r,this.emit("boom",{x:a.x+(this.random()-.5)*a.wide*.81/this.aspect,y:a.y+(this.random()-.5)*.18,scale:.54+this.random()*.66}),this.sound("boom",a.x,.69)),this.ft>1.8&&this.lastBurst!==-2&&(this.lastBurst=-2,this.emit("boom",{x:a.x,y:a.y,scale:2.23}),this.sound("crash")),this.ft>3.37&&(this.level===2&&!this.s.mode?this.end(!0):this.toChoice());return}for(this.waveTime+=s,this.streak-=s,this.streak<0&&(this.combo=0);this.plan.length&&this.plan[0].time<=this.waveTime&&this.enemies.length<12;){let r=this.plan.shift();this.spawn(r.type,r.x,r.y,r.side,r.phase)}this.move(t,e),this.boss&&this.moveBoss(s);for(let r of this.enemies)if(!r.dead){if(r.age+=s,r.attack-=s,r.recoil=Math.max(0,r.recoil-t),r.flash=Math.max(0,r.flash-t),this.moveEnemy(r,s),this.state!=="fight")return;r.type!=="mine"&&r.type!=="talon"&&r.type!=="shield"&&this.hostile(r)}this.acquire(e),this.weapons(t,e),this.state==="fight"&&(this.processThreats(s),this.enemies=this.enemies.filter(r=>!r.dead),this.state==="fight"&&(this.enemies.length?this.quiet=0:(this.quiet+=t,this.plan.length?this.plan[0].time-this.waveTime>.74&&(this.waveTime=this.plan[0].time-.74):this.quiet>.54&&this.beginClear())))}};typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=n=>JSON.parse(JSON.stringify(n)));var Mi=document.getElementById("game"),Ui=document.getElementById("ui"),Vr=document.createElement("div");Vr.className="rotate";Vr.innerHTML='<div class="portmark">'+Jo+'曙光联队 <span>SQUADRON 07</span></div><div class="porttitle"><b>逐日航线</b><div>'+Zs+' SUNTRACE</div></div><div class="portfoot"><div class="portHint"><i class="device"></i>横放手机，进入驾驶舱</div><button id="turn" class="action primary">切换横屏'+Gt("next")+"</button><p>已锁定竖屏时可直接点击切换</p>"+Zo()+"</div>";document.body.append(Vr);Zu();var il=document.createElement("div");il.className="status";Mi.append(il);var zr=document.getElementById("boot"),el=()=>({yaw:-1.294,pitch:.325,roll:-.36}),Lc=class{constructor(){this.p=Vu(),this.sound=new Xo(this.p.options),this.screen="home",this.stack=[],this.b=null,this.awarded=[],this.record=!1,this.view=new zo(document.getElementById("gl")),this.fx=new Or(document.getElementById("fx"),this.view),this.air=new Vo(this.view),this.controls=new qo(this,Mi),this.accum=0,this.last=0,this.frames=0,this.ratio=1,this.timer=0,this.startTime=0,this.swap=0,this.zoom=0,this.orbit=el(),this.mx=0,this.my=0,this.helpTab=this.controls.touch?2:0,this.quiet=!1,this.navigation=0,this.disabled=!1,this.setCraft(),this.resize(),this.show("home"),this.checkLink(),this.bind(),this.onFrame=e=>this.refresh(e),requestAnimationFrame(this.onFrame);let t=Promise.race([document.fonts.ready,new Promise(e=>setTimeout(e,3200))]);Promise.all([this.view.ready,t]).then(()=>{requestAnimationFrame(()=>{zr.classList.add("gone"),setTimeout(()=>zr.remove(),360)})}).catch(()=>{this.disabled=!0,zr.remove(),Ui.innerHTML='<div class="modal error"><h2>未能载入云海</h2><p>请检查网络连接后重试，飞行档案会保留。</p><button class="action primary">重新载入</button></div>',Ui.querySelector("button").onclick=()=>location.reload()})}get flying(){return this.screen==="play"&&!!this.b}get stopped(){return!!this.b&&this.screen!=="play"}persist(){!Hu(this.p)&&!this.storageWarned&&(this.storageWarned=!0,this.tip("浏览器存储不可用，本次进度仅在窗口中保留。"))}tip(t){il.innerHTML=ud(t),clearTimeout(this.tipT),this.tipT=setTimeout(()=>il.innerHTML="",2600)}setCraft(){let t=this.p.craft;this.view.setCraft(t,this.p.paints[t]),this.view.hero.visible=!0}changeCraft(t){this.p.craft=(this.p.craft+t+3)%3,this.setCraft(),this.orbit=el(),this.swap=.42,this.persist(),this.render(!0)}resize(){if(innerWidth<1||innerHeight<1)return;innerWidth/innerHeight>1.13&&(this.sideways=!1),this.portrait=innerWidth/innerHeight<=1.13&&!this.sideways,document.documentElement.classList.toggle("sideways",!!this.sideways),document.documentElement.classList.toggle("portrait",!!this.portrait);let t=this.sideways?innerHeight:innerWidth,e=this.sideways?innerWidth:innerHeight;this.portrait&&this.controls.reset(),Mi.inert=this.portrait,Vr.inert=!this.portrait,Vr.classList.toggle("returning",!!this.b&&this.b.state!=="victory");let i=this.p.options.quality,s=[.97,2.19,4.15][i]*1e6,r=window.devicePixelRatio||1;this.ratio=Math.min(Math.sqrt(s/(t*e)),i===0?.9:i===1?Math.min(r,1.5):Math.min(2,Math.max(1.32,r))),this.view.resize(t,e,this.ratio),this.fx.resize(t,e,ct(r,1,2)),this.b&&this.b.setAspect(t/e),this.still=!0,this.portrait&&this.flying&&this.pause()}checkLink(){let t=Ku(location.hash);!t||this.screen!=="home"||(this.rival=t,this.view.setCraft(t.craft,this.p.paints[t.craft]),this.show("duel",!0))}closeLink(){try{history.replaceState(null,"",location.pathname+location.search)}catch{}this.rival=null,this.setCraft()}bind(){document.getElementById("turn").addEventListener("click",()=>{this.sideways=!0,this.sound.unlock(),this.sound.play("switch"),this.resize()}),window.addEventListener("hashchange",()=>this.checkLink()),window.addEventListener("resize",()=>this.resize()),window.addEventListener("pagehide",()=>{this.flying&&this.save()}),document.addEventListener("fullscreenchange",()=>{this.flying||this.render(!0),this.resize()}),Mi.addEventListener("dblclick",t=>{this.screen==="hangar"&&t.target.id==="inspect"&&(this.orbit=el())}),Ui.addEventListener("pointerover",t=>{let e=t.target.closest("button");e&&!e.contains(t.relatedTarget)&&!e.disabled&&t.pointerType==="mouse"&&this.sound.play("hover")}),Ui.addEventListener("click",t=>{let e=t.target.closest("button[data-act]");!e||e.disabled||this.disabled||(this.sound.unlock(),this.act(e.dataset.act))}),Ui.addEventListener("input",t=>{let e=t.target;if(!e.dataset.key)return;let i=Number(e.value);this.p.options[e.dataset.key]=i/100,e.nextElementSibling.textContent=i,e.style.setProperty("--val",i+"%"),this.sound.mix(),this.persist()}),Mi.querySelector("#gl").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.disabled=!0,this.suspend(),this.tip("显卡连接中断，恢复后将重新载入。")}),Mi.querySelector("#gl").addEventListener("webglcontextrestored",()=>location.reload())}render(t=!1){let e=this.screen,i=this.p,s=this.b,r="";e==="home"&&(r=$u(i)),e==="duel"&&(r=od(this.rival)),e==="hangar"&&(r=ed(i)),e==="routes"&&(r=id(i)),e==="records"&&(r=nd(i)),e==="settings"&&(r=sd(i)),e==="help"&&(r=rd(this.helpTab)),e==="pause"&&(r=ad(s)),e==="confirm"&&(r=ld(this.ask)),e==="choice"&&(r=cd(s)),e==="summary"&&(r=hd(s,this.awarded,this.record)),Ui.innerHTML=r,Mi.classList.toggle("playing",e==="play"),Mi.classList.toggle("reduced",!!i.options.reduce),t&&Ui.firstElementChild?.classList.remove("enter");for(let a of Ui.querySelectorAll("[data-img]")){let o=RAW[a.dataset.img];o&&(a.style.backgroundImage='url("'+o+'")')}}show(t,e=!1){e&&this.stack.push(this.screen),t==="home"&&(this.stack=[]),this.controls?.reset(),this.screen=t,this.timer=0,this.render(),this.flying?(this.sound.switchTo(this.b.s.wave===3?"danger":"flight",1),this.startTime=performance.now(),this.accum=0):(this.sound.throttle(0),this.sound.switchTo(this.b&&this.screen!=="summary"?this.b.s.wave===3?"danger":"flight":"theme",t==="pause"||t==="settings"||t==="help"?.54:t==="choice"?.714:1)),this.still=!0}back(){if(this.screen==="pause"){this.unpause();return}if(this.screen==="choice"){this.pause();return}if(this.screen==="summary"){this.home();return}if(this.screen==="home")return;this.screen==="duel"&&this.closeLink();let t=this.stack.pop()||"home";if(t==="home"&&this.b){this.home();return}this.show(t)}matches(){let t=this.p.save;return t&&t.craft===this.p.craft&&t.mode===this.p.mode&&t.difficulty===this.p.difficulty}start(t=null,e=null){let i=this.p;t&&!e&&(i.craft=t.craft,i.difficulty=t.difficulty,i.mode=t.mode),t||i.runCount++,this.awarded=[],this.stack=[],this.record=!1;let s=e||i;this.view.setCraft(s.craft,i.paints[s.craft]),this.view.hero.visible=!0,this.air.clear(),this.fx.clear(),this.disabled=!1,this.b=new tl({craft:s.craft,mode:s.mode,difficulty:s.difficulty,settings:i.options,seed:e?.seed},t),this.b.challenge=e,this.b.setAspect(this.view.aspect),this.logged={...this.b.stats},this.b.level===0&&this.view.loadSky(1),this.b.level===1&&this.view.loadSky(2),this.view.setLevel(this.b.level),this.boot=0,this.swap=0,this.save(),this.show("play")}unlocks(){let t=this.p,e=this.b;for(let i of Ho(e.s))t.badges.includes(i)||(t.badges.push(i),this.awarded.push(i))}save(){let t=this.b,e=this.p,i=t.s,s=this.logged;this.logged={...i.stats};for(let r of["kill","dodge","time","boss","clear","ring"])e.totals[r]+=Math.max(0,i.stats[r]-(s?.[r]||0));e.totals.combo=Math.max(e.totals.combo,t.stats.combo),this.unlocks(),t.challenge||(e.save=structuredClone(t.checkpoint)),this.persist()}finish(){let t=this.b,e=this.p,i=t.s,s=t.state==="victory",r=new Date;this.save(),s&&(t.challenge||(e.save=null),this.air.clear(),this.fx.clear(),this.view.setLevel(0),this.view.hero.visible=!0,Mi.style.transform=""),this.record=i.score>e.best[i.mode],e.best[i.mode]=Math.max(e.best[i.mode],i.score);let a={date:Ve(r.getMonth()+1)+" / "+Ve(r.getDate()),seed:i.seed,mode:i.mode,craft:i.craft,win:s,score:i.score,difficulty:i.difficulty,stage:i.stage};e.recent=e.recent.filter(o=>o.seed!==i.seed),e.recent.unshift(a),e.recent=e.recent.slice(0,8),e.totals.combo=Math.max(e.totals.combo,t.stats.combo),this.persist(),this.show("summary")}home(){this.b=null,this.air.clear(),this.fx.clear(),this.view.setLevel(0),this.setCraft(),Mi.style.transform="",this.stack=[],this.show("home")}suspend(){this.flying&&!this.b.stopped&&this.pause(),this.last=0}pause(){!this.b||this.b.state==="fall"||this.screen==="summary"||(this.flying||this.screen==="choice")&&(this.save(),this.sound.play("back"),this.show("pause",!0),Mi.style.transform="")}unpause(){let t=this.stack.pop();this.show(t==="choice"?"choice":"play")}choose(t){if(this.screen!=="choice"||this.timer<.16)return;let e=this.b;e.choose(t)&&(this.fx.clear(),this.air.clear(),this.boot=e.s.wave===0?0:1,this.view.setLevel(e.level),e.level===1&&this.view.loadSky(2),this.save(),this.show("play"))}act(t){let[e,i]=t.split(":"),s=Number(i),r=this.p;switch(["choose","reroll","back","prev","next","unpause","pause"].includes(e)||this.sound.play("click"),e){case"launch":this.matches()?this.start(r.save):this.act("new");break;case"new":r.save?(this.ask="overwrite",this.show("confirm",!0)):this.start();break;case"share":Rc(this,null);break;case"challenge":this.b&&Rc(this,this.b.s);break;case"accept":{let a=this.rival;this.closeLink(),a&&this.start(null,a);break}case"fresh":this.start(null,this.b?.challenge||null);break;case"retry":this.start(this.b.checkpoint,this.b.challenge);break;case"resumeSave":r.save&&this.start(r.save);break;case"pause":this.pause();break;case"unpause":this.sound.play("select"),this.unpause();break;case"retryAsk":this.ask="retry",this.show("confirm",!0);break;case"home":this.home();break;case"back":this.sound.play("back"),this.back();break;case"prev":case"next":this.sound.play("switch"),this.changeCraft(e==="prev"?-1:1);break;case"hangar":this.orbit=el(),this.show("hangar",!0);break;case"skin":if(In[s]&&!r.badges.includes(In[s])){this.tip(Ji.find(a=>a[0]===In[s])[2]);break}r.paints[r.craft]=s,this.setCraft(),this.persist(),this.render(!0);break;case"routes":case"records":case"settings":this.show(e,!0);break;case"help":this.screen==="help"?(this.helpTab=s,this.render(!0)):(this.helpTab=this.controls.touch?2:this.controls.padMode?1:0,this.show("help",!0));break;case"mode":case"diff":r[e==="mode"?"mode":"difficulty"]=s,this.persist(),this.render(!0);break;case"quality":r.options.quality=s,this.persist(),this.resize(),this.render(!0);break;case"resetOptions":Object.assign(r.options,yc.options),this.sound.mix(),this.resize(),this.persist(),this.render(!0);break;case"mute":case"toggle":{let a=e==="mute"?"mute":i;r.options[a]=!r.options[a],this.sound.mix(),this.persist(),this.flying&&a==="auto"&&this.b.log("自动开火"+(r.options.auto?"已开启":"已关闭")),this.render(!0);break}case"fullscreen":this.toggleFull();break;case"choose":this.sound.play("select"),this.choose(s);break;case"reroll":this.screen==="choice"&&this.b.reroll()&&this.render(!0);break}}async toggleFull(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.tip("当前窗口不支持全屏。可在浏览器中按 F11。")}}nav(t){let e=this.screen;if(t==="Escape"||t==="Backspace"){this.act("back");return}if(t==="KeyP"&&e==="pause"){this.act("unpause");return}if(t==="KeyM"){this.act("mute");return}if(t==="KeyR"&&e==="choice"){this.act("reroll");return}if(t.startsWith("Digit")&&e==="choice"){this.act("choose:"+(Number(t.slice(5))-1));return}let i=t==="ArrowUp"||t==="ArrowLeft"?-1:1,s=document.activeElement,r=[...Ui.querySelectorAll("button:not(:disabled),input")],a=r.indexOf(s),o={duel:"accept",home:"launch",hangar:"back",routes:"new",pause:"unpause",help:"back",choice:"choose:0",summary:"home",confirm:"back",settings:"back",records:"back"},l=r.find(f=>f.dataset.act===o[e])||r[0],c=a<0?l:s;if(!c)return;if(t==="Enter"||t==="Space"){c.tagName!=="INPUT"&&c.click();return}if(!t.startsWith("Arrow"))return;if(["home","hangar"].includes(e)&&(t==="ArrowLeft"||t==="ArrowRight")){this.act(i===1?"next":"prev");return}let h=r;e==="home"&&(a<0||c.classList.contains("navbtn"))&&(h=r.filter(f=>f.classList.contains("navbtn"))),e==="choice"&&(t==="ArrowLeft"||t==="ArrowRight")&&(h=r.filter(f=>f.classList.contains("chip")));let u=h.indexOf(c),d=h[(u+i+h.length)%h.length];d&&(d.focus({preventScroll:!0}),this.sound.play("hover"))}drawHome(t){let e=this.view,i=this.controls,s=this.orbit,r=this.screen==="hangar"||this.stack.includes("hangar"),a=this.p.options.reduce?0:1;this.mx=Ci(this.mx,i.x*a,4.7,t),this.my=Ci(this.my,i.y*a,4.7,t),this.zoom=Ci(this.zoom,r?1:0,7.14,t),this.swap=Math.max(0,this.swap-t);let o=Le(this.swap/.42)*a,l=this.zoom,c=e.elapsed;if(this.portrait){e.menu(t*(a?1:.06),{x:.516,y:.482+Math.cos(c*.75)*.013,yaw:-1.066+Math.sin(c*.37)*.118,pitch:.31+Math.sin(c*.48)*.017,roll:-.462,scale:e.type===1?1.146:1.29,portrait:!0}),this.fx.menu(t*(a?1:.05),0);return}let h=-1.184+Math.sin(c*.26)*.057+this.mx*.112,u=.217+Math.sin(c*.424)*.019-this.my*.061,d=-.366+Math.sin(c*.327)*.042-this.mx*.034,f=this.screen==="summary",g=e.type,x=f?.755:e.aspect<1.38?.709:.674;g===1&&(x-=.024);let m=e.aspect<1.396?.836:e.aspect<1.61?.949:1;e.menu(t*(a?.99:.065),{mouseX:this.mx,mouseY:this.my,hangar:l,x:x+o*.042+Math.sin(c*.278)*.0041,y:Ut(.51+this.my*.014,.48,l)+Math.cos(c*.653)*.011,yaw:Ut(h,s.yaw,l)+o*.407,pitch:Ut(u,s.pitch,l)+o*.114,roll:Ut(d,s.roll,l)-o*.274,scale:(f?.778:1)*m*(g===1?.914:1)*(1-o*.248)*(1+l*.055)}),this.fx.menu(t*(a?1:.05),l)}deliver(){let t=this.b;for(let e of t.events)e.type==="sound"&&this.sound.play(e.key,e.x,e.k),e.type==="tick"&&this.sound.play("tick",e.x,.597);this.fx.events(t.events,t),t.events.length=0}flight(t){let e=this.b;this.boot=Math.min(1,this.boot+t/(this.p.options.reduce?.18:1.407)),this.accum+=t;let i=0;for(;this.accum>=1/60&&i<5&&(this.accum-=1/60,i++,e.step(1/60,this.controls.take(e)),!e.stopped););(e.state!=="intro"||this.p.options.reduce)&&(this.boot=1),this.air.show(e,t,this.boot),this.deliver(),this.fx.flight(t,e,!0,this.boot),this.frames%7===0&&this.sound.throttle(.374+Math.hypot(e.p.vx,e.p.vy),e.boost),e.state==="choice"&&(this.save(),this.show("choice")),(e.dead||e.state==="victory")&&this.finish()}refresh(t){let e=ct(this.last?(t-this.last)/1e3:.01666,0,.08);if(this.last&&this.view.renderer.software&&e<.021&&!this.still){requestAnimationFrame(this.onFrame);return}this.last=t,this.frames++,this.timer+=e,!document.hidden&&!this.disabled&&(!this.portrait&&!zr.isConnected&&this.controls.poll(e),this.flying?(this.still=!1,this.flight(e)):!this.b||this.b.state==="victory"?(this.still=!1,this.drawHome(e)):this.still?(this.air.show(this.b,0,this.boot),this.fx.flight(0,this.b,!1,this.boot),this.still=!1,Mi.style.transform=""):this.b.events.length&&this.deliver()),requestAnimationFrame(this.onFrame)}};try{let n=new Lc}catch(n){zr.remove(),console.error(n),Ui.innerHTML='<div class="modal error"><h2>无法启动 3D 引擎</h2><p>请在 Chrome 或 Edge 中打开游戏，并启用硬件加速。</p><button class="action primary">重新载入</button></div>',Ui.querySelector("button").onclick=()=>location.reload()}})();

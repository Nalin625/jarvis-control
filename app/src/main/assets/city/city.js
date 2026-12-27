(()=>{var pl="160";var pm=0,Lh=1,mm=2;var mf=1,ml=2,ai=3,Ci=0,We=1,ye=2;var Qn=0,Ls=1,Qi=2,Dh=3,Uh=4,gm=5,Yi=100,xm=101,_m=102,Nh=103,zh=104,vm=200,ym=201,Mm=202,Em=203,Ac=204,Rc=205,Sm=206,bm=207,wm=208,Tm=209,Am=210,Rm=211,Cm=212,Pm=213,Im=214,Lm=0,Dm=1,Um=2,Po=3,Nm=4,zm=5,Om=6,Fm=7,gl=0,Hm=1,Bm=2,Ti=0,xl=1,_l=2,vl=3,Cr=4,km=5,yl=6;var gf=300,Ns=301,zs=302,gr=303,Cc=304,ca=306,vn=1e3,Gn=1001,Pc=1002,Qe=1003,Oh=1004;var Wa=1005;var Pn=1006,Gm=1007;var ji=1008;var Ai=1009,Vm=1010,Wm=1011,Ml=1012,xf=1013,bi=1014,wi=1015,yn=1016,_f=1017,vf=1018,Ji=1020,Xm=1021,Vn=1023,qm=1024,Ym=1025,$i=1026,Os=1027,Zm=1028,yf=1029,Jm=1030,Mf=1031,Ef=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,Fh=35840,Hh=35841,Bh=35842,kh=35843,Sf=36196,Gh=37492,Vh=37496,Wh=37808,Xh=37809,qh=37810,Yh=37811,Zh=37812,Jh=37813,$h=37814,Kh=37815,Qh=37816,jh=37817,tu=37818,eu=37819,nu=37820,iu=37821,Ja=36492,su=36494,ru=36495,$m=36283,ou=36284,au=36285,cu=36286;var Io=2300,Lo=2301,$a=2302,lu=2400,hu=2401,uu=2402;var bf=3e3,Ki=3001,Km=3200,Qm=3201,El=0,jm=1,In="",re="srgb",li="srgb-linear",Sl="display-p3",la="display-p3-linear",Do="linear",Re="srgb",Uo="rec709",No="p3";var us=7680;var fu=519,t0=512,e0=513,n0=514,wf=515,i0=516,s0=517,r0=518,o0=519,du=35044,ha=35048;var pu="300 es",Ic=1035,ci=2e3,zo=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,Lc=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function je(n,t,e){return Math.max(t,Math.min(e,n))}function a0(n,t){return(n%t+t)%t}function Qa(n,t,e){return(1-e)*n+e*t}function mu(n){return(n&n-1)===0&&n!==0}function Dc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],x=s[0],p=s[3],m=s[6],y=s[1],_=s[4],w=s[7],C=s[2],R=s[5],M=s[8];return r[0]=o*x+a*y+c*C,r[3]=o*p+a*_+c*R,r[6]=o*m+a*w+c*M,r[1]=l*x+u*y+f*C,r[4]=l*p+u*_+f*R,r[7]=l*m+u*w+f*M,r[2]=d*x+h*y+g*C,r[5]=d*p+h*_+g*R,r[8]=d*m+h*w+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,g=e*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ja=new me;function Tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=Oo("canvas");return n.style.display="block",n}var gu={};function fr(n){n in gu||(gu[n]=!0,console.warn(n))}var xu=new me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_u=new me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[li]:{transfer:Do,primaries:Uo,toReference:n=>n,fromReference:n=>n},[re]:{transfer:Re,primaries:Uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[la]:{transfer:Do,primaries:No,toReference:n=>n.applyMatrix3(_u),fromReference:n=>n.applyMatrix3(xu)},[Sl]:{transfer:Re,primaries:No,toReference:n=>n.convertSRGBToLinear().applyMatrix3(_u),fromReference:n=>n.applyMatrix3(xu).convertLinearToSRGB()}},l0=new Set([li,la]),we={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!l0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=eo[t].toReference,s=eo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return eo[n].primaries},getTransfer:function(n){return n===In?Do:eo[n].transfer}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,Fo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Oo("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Gs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,Ln=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Pn,o=ji,a=Vn,c=Ai,l=n.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Gs(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ki?re:In),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===re?Ki:bf}set encoding(t){fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ki?re:In}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=gf;Ln.DEFAULT_ANISOTROPY=1;var Ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,w=(h+1)/2,C=(m+1)/2,R=(u+d)/4,M=(f+x)/4,T=(g+p)/4;return _>w&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=M/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=R/s,r=T/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=M/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+h+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(fr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ki?re:In),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Bo=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nc=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ne=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==h||u!==g){let p=1-a,m=c*d+l*h+u*g+f*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),R=Math.atan2(C,m*y);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let w=a*y;if(c=c*p+d*w,l=l*p+h*w,u=u*p+g*w,f=f*p+x*w,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*h-l*d,t[e+1]=c*g+u*d+l*f-a*h,t[e+2]=l*g+u*h+a*d-c*f,t[e+3]=u*g-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new N,vu=new Ne,hi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),io.subVectors(this.max,rr),ds.subVectors(t.a,rr),ps.subVectors(t.b,rr),ms.subVectors(t.c,rr),vi.subVectors(ps,ds),yi.subVectors(ms,ps),Gi.subVectors(ds,ms);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Gi.y,Gi.x,0];return!ic(e,ds,ps,ms,io)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,ds,ps,ms,io))?!1:(so.crossVectors(vi,yi),e=[so.x,so.y,so.z],ic(e,ds,ps,ms,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new N,new N,new N,new N,new N,new N,new N,new N],Fn=new N,no=new hi,ds=new N,ps=new N,ms=new N,vi=new N,yi=new N,Gi=new N,rr=new N,io=new N,so=new N,Vi=new N;function ic(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vi.fromArray(n,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),u=i.dot(Vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var f0=new hi,or=new N,sc=new N,Ii=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):f0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(sc)),this.expandByPoint(or.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new N,rc=new N,ro=new N,Mi=new N,oc=new N,oo=new N,ac=new N,ko=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Mi.dot(this.direction),c=-Mi.dot(ro),l=Mi.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rc).addScaledVector(ro,d),h}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){oc.subVectors(e,t),oo.subVectors(i,t),ac.crossVectors(oc,oo);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let c=a*this.direction.dot(oo.crossVectors(Mi,oo));if(c<0)return null;let l=a*this.direction.dot(oc.cross(Mi));if(l<0||c+l>o)return null;let u=-a*Mi.dot(ac);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,d,h,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,d,h,g,x,p)}set(t,e,i,s,r,o,a,c,l,u,f,d,h,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,g=l*u,x=l*f;e[0]=d+x*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,g=l*u,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,h=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+x,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,p0)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ei.crossVectors(i,Sn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ei.crossVectors(i,Sn)),Ei.normalize(),ao.crossVectors(Sn,Ei),s[0]=Ei.x,s[4]=ao.x,s[8]=Sn.x,s[1]=Ei.y,s[5]=ao.y,s[9]=Sn.y,s[2]=Ei.z,s[6]=ao.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],_=i[7],w=i[11],C=i[15],R=s[0],M=s[4],T=s[8],v=s[12],S=s[1],D=s[5],W=s[9],$=s[13],P=s[2],U=s[6],H=s[10],Z=s[14],V=s[3],X=s[7],J=s[11],K=s[15];return r[0]=o*R+a*S+c*P+l*V,r[4]=o*M+a*D+c*U+l*X,r[8]=o*T+a*W+c*H+l*J,r[12]=o*v+a*$+c*Z+l*K,r[1]=u*R+f*S+d*P+h*V,r[5]=u*M+f*D+d*U+h*X,r[9]=u*T+f*W+d*H+h*J,r[13]=u*v+f*$+d*Z+h*K,r[2]=g*R+x*S+p*P+m*V,r[6]=g*M+x*D+p*U+m*X,r[10]=g*T+x*W+p*H+m*J,r[14]=g*v+x*$+p*Z+m*K,r[3]=y*R+_*S+w*P+C*V,r[7]=y*M+_*D+w*U+C*X,r[11]=y*T+_*W+w*H+C*J,r[15]=y*v+_*$+w*Z+C*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*h-i*c*h)+x*(+e*c*h-e*l*d+r*o*d-s*o*h+s*l*u-r*c*u)+p*(+e*l*f-e*a*h-r*o*f+i*o*h+r*a*u-i*l*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-i*o*d+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=f*p*l-x*d*l+x*c*h-a*p*h-f*c*m+a*d*m,_=g*d*l-u*p*l-g*c*h+o*p*h+u*c*m-o*d*m,w=u*x*l-g*f*l+g*a*h-o*x*h-u*a*m+o*f*m,C=g*f*c-u*x*c-g*a*d+o*x*d+u*a*p-o*f*p,R=e*y+i*_+s*w+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/R;return t[0]=y*M,t[1]=(x*d*r-f*p*r-x*s*h+i*p*h+f*s*m-i*d*m)*M,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*M,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*h-i*c*h)*M,t[4]=_*M,t[5]=(u*p*r-g*d*r+g*s*h-e*p*h-u*s*m+e*d*m)*M,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*M,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*h+e*c*h)*M,t[8]=w*M,t[9]=(g*f*r-u*x*r-g*i*h+e*x*h+u*i*m-e*f*m)*M,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*M,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*h-e*a*h)*M,t[12]=C*M,t[13]=(u*x*s-g*f*s+g*i*d-e*x*d-u*i*p+e*f*p)*M,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*M,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,g=r*f,x=o*u,p=o*f,m=a*f,y=c*l,_=c*u,w=c*f,C=i.x,R=i.y,M=i.z;return s[0]=(1-(x+m))*C,s[1]=(h+w)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(h-w)*R,s[5]=(1-(d+m))*R,s[6]=(p+y)*R,s[7]=0,s[8]=(g+_)*M,s[9]=(p-y)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,u=1/o,f=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ci){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),h,g;if(a===ci)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zo)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ci){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),d=(e+t)*l,h=(i+s)*u,g,x;if(a===ci)g=(o+r)*f,x=-2*f;else if(a===zo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new N,Hn=new oe,d0=new N(0,0,0),p0=new N(1,1,1),Ei=new N,ao=new N,Sn=new N,yu=new oe,Mu=new Ne,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,Eu=new N,xs=new Ne,si=new oe,co=new N,ar=new N,g0=new N,x0=new Ne,Su=new N(1,0,0),bu=new N(0,1,0),wu=new N(0,0,1),_0={type:"added"},v0={type:"removed"},nn=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new jn,i=new Ne,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new me}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ar,co,this.up):si.lookAt(co,ar,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(si),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(_0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,x0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new N(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new N,ri=new N,cc=new N,oi=new N,_s=new N,vs=new N,Tu=new N,lc=new N,hc=new N,uc=new N,lo=!1,Rs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ri.subVectors(i,e),cc.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ri),c=Bn.dot(cc),l=ri.dot(ri),u=ri.dot(cc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(t,e,i,s,r,o,a,c){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ri.subVectors(t,e),Bn.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,i),vs.subVectors(r,i),lc.subVectors(t,i);let c=_s.dot(lc),l=vs.dot(lc);if(c<=0&&l<=0)return e.copy(i);hc.subVectors(t,s);let u=_s.dot(hc),f=vs.dot(hc);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(_s,o);uc.subVectors(t,r);let h=_s.dot(uc),g=vs.dot(uc);if(g>=0&&h<=g)return e.copy(r);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(vs,a);let p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Tu.subVectors(r,s),a=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(Tu,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(_s,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ho={h:0,s:0,l:0};function fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=a0(t,1),e=je(e,0,1),i=je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=re){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let i=Af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=tc(t.r),this.g=tc(t.g),this.b=tc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return we.fromWorkingColorSpace(hn.copy(this),t),Math.round(je(hn.r*255,0,255))*65536+Math.round(je(hn.g*255,0,255))*256+Math.round(je(hn.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=re){we.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(ho);let i=Qa(Si.h,ho.h,e),s=Qa(Si.s,ho.s,e),r=Qa(Si.l,ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ut;Ut.NAMES=Af;var y0=0,ui=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Ls,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ie=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new N,uo=new St,on=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=du,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==du&&(t.usage=this.usage),t}};var Vo=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wo=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}};var M0=0,Cn=new oe,dc=new nn,ys=new N,bn=new hi,cr=new hi,Ke=new N,Ee=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?Wo:Vo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(bn.min,cr.min),bn.expandByPoint(Ke),Ke.addVectors(bn.max,cr.max),bn.expandByPoint(Ke)):(bn.expandByPoint(cr.min),bn.expandByPoint(cr.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ke.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(t,l),Ke.add(ys)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let S=0;S<a;S++)l[S]=new N,u[S]=new N;let f=new N,d=new N,h=new N,g=new St,x=new St,p=new St,m=new N,y=new N;function _(S,D,W){f.fromArray(s,S*3),d.fromArray(s,D*3),h.fromArray(s,W*3),g.fromArray(o,S*2),x.fromArray(o,D*2),p.fromArray(o,W*2),d.sub(f),h.sub(f),x.sub(g),p.sub(g);let $=1/(x.x*p.y-p.x*x.y);isFinite($)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(h,-x.y).multiplyScalar($),y.copy(h).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar($),l[S].add(m),l[D].add(m),l[W].add(m),u[S].add(y),u[D].add(y),u[W].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let S=0,D=w.length;S<D;++S){let W=w[S],$=W.start,P=W.count;for(let U=$,H=$+P;U<H;U+=3)_(i[U+0],i[U+1],i[U+2])}let C=new N,R=new N,M=new N,T=new N;function v(S){M.fromArray(r,S*3),T.copy(M);let D=l[S];C.copy(D),C.sub(M.multiplyScalar(M.dot(D))).normalize(),R.crossVectors(T,D);let $=R.dot(u[S])<0?-1:1;c[S*4]=C.x,c[S*4+1]=C.y,c[S*4+2]=C.z,c[S*4+3]=$}for(let S=0,D=w.length;S<D;++S){let W=w[S],$=W.start,P=W.count;for(let U=$,H=$+P;U<H;U+=3)v(i[U+0]),v(i[U+1]),v(i[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,f=new N;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let m=0;m<u;m++)d[g++]=l[h++]}return new on(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,i);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new oe,Wi=new ko,fo=new Ii,Ru=new N,Ms=new N,Es=new N,Ss=new N,pc=new N,po=new N,mo=new St,go=new St,xo=new St,Cu=new N,Pu=new N,Iu=new N,_o=new N,vo=new N,Ct=class extends nn{constructor(t=new Ee,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(pc.fromBufferAttribute(f,t),o?po.addScaledVector(pc,u):po.addScaledVector(pc.sub(e),u))}e.add(po)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(fo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(fo,Ru)===null||Wi.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Au.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),_=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let w=y,C=_;w<C;w+=3){let R=a.getX(w),M=a.getX(w+1),T=a.getX(w+2);s=yo(this,m,t,i,l,u,f,R,M,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),w=a.getX(p+2);s=yo(this,o,t,i,l,u,f,y,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),_=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let w=y,C=_;w<C;w+=3){let R=w,M=w+1,T=w+2;s=yo(this,m,t,i,l,u,f,R,M,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,w=p+2;s=yo(this,o,t,i,l,u,f,y,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function E0(n,t,e,i,s,r,o,a){let c;if(t.side===We?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;vo.copy(a),vo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ms),n.getVertexPosition(c,Es),n.getVertexPosition(l,Ss);let u=E0(n,t,e,i,Ms,Es,Ss,_o);if(u){s&&(mo.fromBufferAttribute(s,a),go.fromBufferAttribute(s,c),xo.fromBufferAttribute(s,l),u.uv=Rs.getInterpolation(_o,Ms,Es,Ss,mo,go,xo,new St)),r&&(mo.fromBufferAttribute(r,a),go.fromBufferAttribute(r,c),xo.fromBufferAttribute(r,l),u.uv1=Rs.getInterpolation(_o,Ms,Es,Ss,mo,go,xo,new St),u.uv2=u.uv1),o&&(Cu.fromBufferAttribute(o,a),Pu.fromBufferAttribute(o,c),Iu.fromBufferAttribute(o,l),u.normal=Rs.getInterpolation(_o,Ms,Es,Ss,Cu,Pu,Iu,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Rs.getNormal(Ms,Es,Ss,f.normal),u.face=f}return u}var Kt=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function g(x,p,m,y,_,w,C,R,M,T,v){let S=w/M,D=C/T,W=w/2,$=C/2,P=R/2,U=M+1,H=T+1,Z=0,V=0,X=new N;for(let J=0;J<H;J++){let K=J*D-$;for(let _t=0;_t<U;_t++){let j=_t*S-W;X[x]=j*y,X[p]=K*_,X[m]=P,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=R>0?1:-1,u.push(X.x,X.y,X.z),f.push(_t/M),f.push(1-J/T),Z+=1}}for(let J=0;J<T;J++)for(let K=0;K<M;K++){let _t=d+K+U*J,j=d+K+U*(J+1),ct=d+(K+1)+U*(J+1),It=d+(K+1)+U*J;c.push(_t,j,It),c.push(j,ct,It),V+=6}a.addGroup(h,V,v),h+=V,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=Fs(n[e]);for(let s in i)t[s]=i[s]}return t}function S0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){return n.getRenderTarget()===null?n.outputColorSpace:we.workingColorSpace}var fi={clone:Fs,merge:pn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tn=class extends Xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,ws=1,xr=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(bs,ws,t,e);s.layers=this.layers,this.add(s);let r=new tn(bs,ws,t,e);r.layers=this.layers,this.add(r);let o=new tn(bs,ws,t,e);o.layers=this.layers,this.add(o);let a=new tn(bs,ws,t,e);a.layers=this.layers,this.add(a);let c=new tn(bs,ws,t,e);c.layers=this.layers,this.add(c);let l=new tn(bs,ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qo=class extends Ln{constructor(t,e,i,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_r=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(fr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ki?re:In),this.texture=new qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Qn});r.uniforms.tEquirect.value=e;let o=new Ct(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=Pn),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},mc=new N,T0=new N,A0=new me,kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mc.subVectors(i,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||A0.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Ii,Mo=new N,vr=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],h=s[8],g=s[9],x=s[10],p=s[11],m=s[12],y=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-r,d-l,p-h,w-m).normalize(),i[1].setComponents(c+r,d+l,p+h,w+m).normalize(),i[2].setComponents(c+o,d+u,p+g,w+y).normalize(),i[3].setComponents(c-o,d-u,p-g,w-y).normalize(),i[4].setComponents(c-a,d-f,p-x,w-_).normalize(),e===ci)i[5].setComponents(c+a,d+f,p+x,w+_).normalize();else if(e===zo)i[5].setComponents(a,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function R0(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,u){let f=l.array,d=l.usage,h=f.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function r(l,u,f){let d=u.array,h=u._updateRange,g=u.updateRanges;if(n.bindBuffer(f,l),h.count===-1&&g.length===0&&n.bufferSubData(f,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];e?n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}h.count!==-1&&(e?n.bufferSubData(f,h.offset*d.BYTES_PER_ELEMENT,d,h.offset,h.count):n.bufferSubData(f,h.offset*d.BYTES_PER_ELEMENT,d.subarray(h.offset,h.offset+h.count)),h.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);u&&(n.deleteBuffer(u.buffer),i.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,s(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,u),f.version=l.version}}return{get:o,remove:a,update:c}}var ze=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,d=e/c,h=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<l;_++){let w=_*f-r;g.push(w,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,w=y+l*(m+1),C=y+1+l*(m+1),R=y+1+l*m;h.push(_,w,R),h.push(w,C,R)}this.setIndex(h),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Q0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,j0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ag=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Cg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,zx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$x=`#define PHONG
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
}`,Kx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,s_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,a_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,de={alphahash_fragment:C0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:U0,aomap_fragment:N0,aomap_pars_fragment:z0,batching_pars_vertex:O0,batching_vertex:F0,begin_vertex:H0,beginnormal_vertex:B0,bsdfs:k0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:$0,color_vertex:K0,common:Q0,cube_uv_reflection_fragment:j0,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Eg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:zg,map_pars_fragment:Og,map_particle_fragment:Fg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:kg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:cx,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:Mx,transmission_fragment:Ex,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:wx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Dx,depth_vert:Ux,depth_frag:Nx,distanceRGBA_vert:zx,distanceRGBA_frag:Ox,equirect_vert:Fx,equirect_frag:Hx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:Gx,meshbasic_frag:Vx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Kx,meshphysical_vert:Qx,meshphysical_frag:jx,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},Ft={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Ft.points,Ft.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Ft.common,Ft.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Ft.sprite,Ft.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:pn([Ft.common,Ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:pn([Ft.lights,Ft.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Eo={r:0,b:0,g:0};function c_(n,t,e,i,s,r,o){let a=new Ut(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ca)?(u===void 0&&(u=new Ct(new Kt(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Fs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=we.getTransfer(_.colorSpace)!==Re,(f!==_||d!==_.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,h=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ct(new ze(2,2),new Ye({name:"BackgroundMaterial",uniforms:Fs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(Eo,Rf(n)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function l_(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,u=!1;function f(P,U,H,Z,V){let X=!1;if(o){let J=x(Z,H,U);l!==J&&(l=J,h(l.object)),X=m(P,Z,H,V),X&&y(P,Z,H,V)}else{let J=U.wireframe===!0;(l.geometry!==Z.id||l.program!==H.id||l.wireframe!==J)&&(l.geometry=Z.id,l.program=H.id,l.wireframe=J,X=!0)}V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||u)&&(u=!1,T(P,U,H,Z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function h(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,U,H){let Z=H.wireframe===!0,V=a[P.id];V===void 0&&(V={},a[P.id]=V);let X=V[U.id];X===void 0&&(X={},V[U.id]=X);let J=X[Z];return J===void 0&&(J=p(d()),X[Z]=J),J}function p(P){let U=[],H=[],Z=[];for(let V=0;V<s;V++)U[V]=0,H[V]=0,Z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:Z,object:P,attributes:{},index:null}}function m(P,U,H,Z){let V=l.attributes,X=U.attributes,J=0,K=H.getAttributes();for(let _t in K)if(K[_t].location>=0){let ct=V[_t],It=X[_t];if(It===void 0&&(_t==="instanceMatrix"&&P.instanceMatrix&&(It=P.instanceMatrix),_t==="instanceColor"&&P.instanceColor&&(It=P.instanceColor)),ct===void 0||ct.attribute!==It||It&&ct.data!==It.data)return!0;J++}return l.attributesNum!==J||l.index!==Z}function y(P,U,H,Z){let V={},X=U.attributes,J=0,K=H.getAttributes();for(let _t in K)if(K[_t].location>=0){let ct=X[_t];ct===void 0&&(_t==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),_t==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));let It={};It.attribute=ct,ct&&ct.data&&(It.data=ct.data),V[_t]=It,J++}l.attributes=V,l.attributesNum=J,l.index=Z}function _(){let P=l.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function w(P){C(P,0)}function C(P,U){let H=l.newAttributes,Z=l.enabledAttributes,V=l.attributeDivisors;H[P]=1,Z[P]===0&&(n.enableVertexAttribArray(P),Z[P]=1),V[P]!==U&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),V[P]=U)}function R(){let P=l.newAttributes,U=l.enabledAttributes;for(let H=0,Z=U.length;H<Z;H++)U[H]!==P[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function M(P,U,H,Z,V,X,J){J===!0?n.vertexAttribIPointer(P,U,H,V,X):n.vertexAttribPointer(P,U,H,Z,V,X)}function T(P,U,H,Z){if(i.isWebGL2===!1&&(P.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let V=Z.attributes,X=H.getAttributes(),J=U.defaultAttributeValues;for(let K in X){let _t=X[K];if(_t.location>=0){let j=V[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ct=j.normalized,It=j.itemSize,vt=e.get(j);if(vt===void 0)continue;let Pt=vt.buffer,Lt=vt.type,qt=vt.bytesPerElement,Et=i.isWebGL2===!0&&(Lt===n.INT||Lt===n.UNSIGNED_INT||j.gpuType===xf);if(j.isInterleavedBufferAttribute){let Wt=j.data,k=Wt.stride,pt=j.offset;if(Wt.isInstancedInterleavedBuffer){for(let at=0;at<_t.locationSize;at++)C(_t.location+at,Wt.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let at=0;at<_t.locationSize;at++)w(_t.location+at);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let at=0;at<_t.locationSize;at++)M(_t.location+at,It/_t.locationSize,Lt,ct,k*qt,(pt+It/_t.locationSize*at)*qt,Et)}else{if(j.isInstancedBufferAttribute){for(let Wt=0;Wt<_t.locationSize;Wt++)C(_t.location+Wt,j.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Wt=0;Wt<_t.locationSize;Wt++)w(_t.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Wt=0;Wt<_t.locationSize;Wt++)M(_t.location+Wt,It/_t.locationSize,Lt,ct,It*qt,It/_t.locationSize*Wt*qt,Et)}}else if(J!==void 0){let ct=J[K];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(_t.location,ct);break;case 3:n.vertexAttrib3fv(_t.location,ct);break;case 4:n.vertexAttrib4fv(_t.location,ct);break;default:n.vertexAttrib1fv(_t.location,ct)}}}}R()}function v(){W();for(let P in a){let U=a[P];for(let H in U){let Z=U[H];for(let V in Z)g(Z[V].object),delete Z[V];delete U[H]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let U=a[P.id];for(let H in U){let Z=U[H];for(let V in Z)g(Z[V].object),delete Z[V];delete U[H]}delete a[P.id]}function D(P){for(let U in a){let H=a[U];if(H[P.id]===void 0)continue;let Z=H[P.id];for(let V in Z)g(Z[V].object),delete Z[V];delete H[P.id]}}function W(){$(),u=!0,l!==c&&(l=c,h(l.object))}function $(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:W,resetDefaultState:$,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:w,disableUnusedAttributes:R}}function h_(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}function a(u,f){n.drawArrays(r,u,f),e.update(f,r,1)}function c(u,f,d){if(d===0)return;let h,g;if(s)h=n,g="drawArraysInstanced";else if(h=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[g](r,u,f,d),e.update(f,r,d)}function l(u,f,d){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<d;g++)this.render(u[g],f[g]);else{h.multiDrawArraysWEBGL(r,u,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function u_(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,w=o||t.has("OES_texture_float"),C=_&&w,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:h,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:C,maxSamples:R}}function f_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let y=r?0:i,_=y*4,w=m.clippingState||null;c.value=w,w=u(g,d,_,h);for(let C=0;C!==_;++C)w[C]=e[C];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=h+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=h;_!==x;++_,w+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function d_(n){let t=new WeakMap;function e(o,a){return a===gr?o.mapping=Ns:a===Cc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gr||a===Cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _r(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hs=class extends Xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cs=4,Lu=[.125,.215,.35,.446,.526,.582],Zi=20,gc=new Hs,Du=new Ut,xc=null,_c=0,vc=0,qi=(1+Math.sqrt(5))/2,Ts=1/qi,Uu=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,qi,Ts),new N(0,qi,-Ts),new N(Ts,0,qi),new N(-Ts,0,qi),new N(qi,Ts,0),new N(-qi,Ts,0)],Li=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,_c,vc),t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:yn,format:Vn,colorSpace:li,depthBuffer:!1},s=Nu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p_(r)),this._blurMaterial=m_(r,t,e)}return s}_compileMaterial(t){let e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,i,s){let a=new tn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Du),u.toneMapping=Ti,u.autoClear=!1;let h=new Ie({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Ct(new Kt,h),x=!1,p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,x=!0):(h.color.copy(Du),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;So(s,y*_,m>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ns||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;So(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,gc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Uu[(s-1)%Uu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ct(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Zi-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Zi;p>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);let m=[],y=0;for(let M=0;M<Zi;++M){let T=M/x,v=Math.exp(-T*T/2);m.push(v),M===0?y+=v:M<p&&(y+=2*v)}for(let M=0;M<m.length;M++)m[M]=m[M]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let w=this._sizeLods[s],C=3*w*(s>_-Cs?s-_+Cs:0),R=4*(this._cubeSize-w);So(e,C,R,3*w,2*w),c.setRenderTarget(e),c.render(f,gc)}};function p_(n){let t=[],e=[],i=[],s=n,r=n-Cs+1+Lu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Cs?c=Lu[o-n+Cs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*h),_=new Float32Array(p*g*h),w=new Float32Array(m*g*h);for(let R=0;R<h;R++){let M=R%3*2/3-1,T=R>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];y.set(v,x*g*R),_.set(d,p*g*R);let S=[R,R,R,R,R,R];w.set(S,m*g*R)}let C=new Ee;C.setAttribute("position",new on(y,x)),C.setAttribute("uv",new on(_,p)),C.setAttribute("faceIndex",new on(w,m)),t.push(C),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nu(n,t,e){let i=new en(n,t,e);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function m_(n,t,e){let i=new Float32Array(Zi),s=new N(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function zu(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ou(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function g_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===gr||c===Cc,u=c===Ns||c===zs;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Li(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Li(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function x_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function __(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let x=h[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let y=h.array;x=h.version;for(let _=0,w=y.length;_<w;_+=3){let C=y[_+0],R=y[_+1],M=y[_+2];d.push(C,R,R,M,M,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,w=y.length/3-1;_<w;_+=3){let C=_+0,R=_+1,M=_+2;d.push(C,R,R,M,M,C)}}else return;let p=new(Tf(d)?Wo:Vo)(d,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function v_(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}let a,c;function l(h){a=h.type,c=h.bytesPerElement}function u(h,g){n.drawElements(r,g,a,h*c),e.update(g,r,1)}function f(h,g,x){if(x===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,h*c,x),e.update(g,r,x)}function d(h,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(h[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,h,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,t){return n[0]-t[0]}function E_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function S_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ce,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let h=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=h!==void 0?h.length:0,x=r.get(u);if(x===void 0||x.count!==g){let P=function(){W.dispose(),r.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],R=u.morphAttributes.normal||[],M=u.morphAttributes.color||[],T=0;y===!0&&(T=1),_===!0&&(T=2),w===!0&&(T=3);let v=u.attributes.position.count*T,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let D=new Float32Array(v*S*4*g),W=new Bo(D,v,S,g);W.type=wi,W.needsUpdate=!0;let $=T*4;for(let U=0;U<g;U++){let H=C[U],Z=R[U],V=M[U],X=v*S*4*U;for(let J=0;J<H.count;J++){let K=J*$;y===!0&&(o.fromBufferAttribute(H,J),D[X+K+0]=o.x,D[X+K+1]=o.y,D[X+K+2]=o.z,D[X+K+3]=0),_===!0&&(o.fromBufferAttribute(Z,J),D[X+K+4]=o.x,D[X+K+5]=o.y,D[X+K+6]=o.z,D[X+K+7]=0),w===!0&&(o.fromBufferAttribute(V,J),D[X+K+8]=o.x,D[X+K+9]=o.y,D[X+K+10]=o.z,D[X+K+11]=V.itemSize===4?o.w:1)}}x={count:g,texture:W,size:new St(v,S)},r.set(u,x),u.addEventListener("dispose",P)}let p=0;for(let y=0;y<d.length;y++)p+=d[y];let m=u.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let h=d===void 0?0:d.length,g=i[u.id];if(g===void 0||g.length!==h){g=[];for(let _=0;_<h;_++)g[_]=[_,0];i[u.id]=g}for(let _=0;_<h;_++){let w=g[_];w[0]=_,w[1]=d[_]}g.sort(E_);for(let _=0;_<8;_++)_<h&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(M_);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let w=a[_],C=w[0],R=w[1];C!==Number.MAX_SAFE_INTEGER&&R?(x&&u.getAttribute("morphTarget"+_)!==x[C]&&u.setAttribute("morphTarget"+_,x[C]),p&&u.getAttribute("morphNormal"+_)!==p[C]&&u.setAttribute("morphNormal"+_,p[C]),s[_]=R,m+=R):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let y=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",y),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function b_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Yo=class extends Ln{constructor(t,e,i,s,r,o,a,c,l,u){if(u=u!==void 0?u:$i,u!==$i&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===$i&&(i=bi),i===void 0&&u===Os&&(i=Ji),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pf=new Ln,If=new Yo(1,1);If.compareFunction=wf;var Lf=new Bo,Df=new Nc,Uf=new qo,Fu=[],Hu=[],Bu=new Float32Array(16),ku=new Float32Array(9),Gu=new Float32Array(4);function Vs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ua(n,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Gu.set(i),n.uniformMatrix2fv(this.addr,!1,Gu),Je(e,i)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;ku.set(i),n.uniformMatrix3fv(this.addr,!1,ku),Je(e,i)}}function I_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Bu.set(i),n.uniformMatrix4fv(this.addr,!1,Bu),Je(e,i)}}function L_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?If:Pf;e.setTexture2D(t||r,s)}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Df,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Uf,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lf,s)}function W_(n){switch(n){case 5126:return w_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return z_;case 36294:return O_;case 36295:return F_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(n,t){n.uniform1fv(this.addr,t)}function q_(n,t){let e=Vs(t,this.size,2);n.uniform2fv(this.addr,e)}function Y_(n,t){let e=Vs(t,this.size,3);n.uniform3fv(this.addr,e)}function Z_(n,t){let e=Vs(t,this.size,4);n.uniform4fv(this.addr,e)}function J_(n,t){let e=Vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $_(n,t){let e=Vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function K_(n,t){let e=Vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Q_(n,t){n.uniform1iv(this.addr,t)}function j_(n,t){n.uniform2iv(this.addr,t)}function tv(n,t){n.uniform3iv(this.addr,t)}function ev(n,t){n.uniform4iv(this.addr,t)}function nv(n,t){n.uniform1uiv(this.addr,t)}function iv(n,t){n.uniform2uiv(this.addr,t)}function sv(n,t){n.uniform3uiv(this.addr,t)}function rv(n,t){n.uniform4uiv(this.addr,t)}function ov(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Pf,r[o])}function av(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Df,r[o])}function cv(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uf,r[o])}function lv(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lf,r[o])}function hv(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return $_;case 35676:return K_;case 5124:case 35670:return Q_;case 35667:case 35671:return j_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}var zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Vu(n,t){n.seq.push(t),n.map[t.id]=t}function uv(n,t,e){let i=n.name,s=i.length;for(yc.lastIndex=0;;){let r=yc.exec(i),o=yc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vu(e,l===void 0?new zc(a,n,t):new Oc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Fc(a),Vu(e,f)),e=f}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);uv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Wu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fv=37297,dv=0;function pv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function mv(n){let t=we.getPrimaries(we.workingColorSpace),e=we.getPrimaries(n),i;switch(t===e?i="":t===No&&e===Uo?i="LinearDisplayP3ToLinearSRGB":t===Uo&&e===No&&(i="LinearSRGBToLinearDisplayP3"),n){case li:case la:return[i,"LinearTransferOETF"];case re:case Sl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pv(n.getShaderSource(t),o)}else return s}function gv(n,t){let e=mv(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xv(n,t){let e;switch(t){case xl:e="Linear";break;case _l:e="Reinhard";break;case vl:e="OptimizedCineon";break;case Cr:e="ACESFilmic";break;case yl:e="AgX";break;case km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function _v(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ps).join(`
`)}function vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ps).join(`
`)}function yv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ps(n){return n!==""}function qu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(Ev,bv)}var Sv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function bv(n,t){let e=de[t];if(e===void 0){let i=Sv.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(wv,Tv)}function Tv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Av(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Rv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case zs:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function Pv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gl:t="ENVMAP_BLENDING_MULTIPLY";break;case Hm:t="ENVMAP_BLENDING_MIX";break;case Bm:t="ENVMAP_BLENDING_ADD";break}return t}function Iv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Lv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Av(e),l=Rv(e),u=Cv(e),f=Pv(e),d=Iv(e),h=e.isWebGL2?"":_v(e),g=vv(e),x=yv(r),p=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ps).join(`
`),m.length>0&&(m+=`
`),y=[h,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ps).join(`
`),y.length>0&&(y+=`
`)):(m=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),y=[h,Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?de.tonemapping_pars_fragment:"",e.toneMapping!==Ti?xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Hc(o),o=qu(o,e),o=Yu(o,e),a=Hc(a),a=qu(a,e),a=Yu(a,e),o=Zu(o),a=Zu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let w=_+m+o,C=_+y+a,R=Wu(s,s.VERTEX_SHADER,w),M=Wu(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(W){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(R).trim(),U=s.getShaderInfoLog(M).trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,M);else{let V=Xu(s,R,"vertex"),X=Xu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+V+`
`+X)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(P===""||U==="")&&(Z=!1);Z&&(W.diagnostics={runnable:H,programLog:$,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:y}})}s.deleteShader(R),s.deleteShader(M),v=new Us(s,p),S=Mv(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,fv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=M,this}var Dv=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kc(t),e.set(t,i)),i}},kc=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};function Uv(n,t,e,i,s,r,o){let a=new Go,c=new Bc,l=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,S,D,W,$){let P=W.fog,U=$.geometry,H=v.isMeshStandardMaterial?W.environment:null,Z=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),V=Z&&Z.mapping===ca?Z.image.height:null,X=g[v.type];v.precision!==null&&(h=s.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=J!==void 0?J.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let j,ct,It,vt;if(X){let ae=Kn[X];j=ae.vertexShader,ct=ae.fragmentShader}else j=v.vertexShader,ct=v.fragmentShader,c.update(v),It=c.getVertexShaderID(v),vt=c.getFragmentShaderID(v);let Pt=n.getRenderTarget(),Lt=$.isInstancedMesh===!0,qt=$.isBatchedMesh===!0,Et=!!v.map,Wt=!!v.matcap,k=!!Z,pt=!!v.aoMap,at=!!v.lightMap,bt=!!v.bumpMap,dt=!!v.normalMap,Xt=!!v.displacementMap,Nt=!!v.emissiveMap,I=!!v.metalnessMap,A=!!v.roughnessMap,nt=v.anisotropy>0,Mt=v.clearcoat>0,ot=v.iridescence>0,yt=v.sheen>0,Gt=v.transmission>0,zt=nt&&!!v.anisotropyMap,Bt=Mt&&!!v.clearcoatMap,Yt=Mt&&!!v.clearcoatNormalMap,ie=Mt&&!!v.clearcoatRoughnessMap,wt=ot&&!!v.iridescenceMap,_e=ot&&!!v.iridescenceThicknessMap,le=yt&&!!v.sheenColorMap,ee=yt&&!!v.sheenRoughnessMap,Zt=!!v.specularMap,kt=!!v.specularColorMap,b=!!v.specularIntensityMap,B=Gt&&!!v.transmissionMap,Q=Gt&&!!v.thicknessMap,tt=!!v.gradientMap,et=!!v.alphaMap,O=v.alphaTest>0,lt=!!v.alphaHash,ht=!!v.extensions,gt=!!U.attributes.uv1,Tt=!!U.attributes.uv2,Ot=!!U.attributes.uv3,Ht=Ti;return v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Ht=n.toneMapping),{isWebGL2:u,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:ct,defines:v.defines,customVertexShaderID:It,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:qt,instancing:Lt,instancingColor:Lt&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:li,map:Et,matcap:Wt,envMap:k,envMapMode:k&&Z.mapping,envMapCubeUVHeight:V,aoMap:pt,lightMap:at,bumpMap:bt,normalMap:dt,displacementMap:d&&Xt,emissiveMap:Nt,normalMapObjectSpace:dt&&v.normalMapType===jm,normalMapTangentSpace:dt&&v.normalMapType===El,metalnessMap:I,roughnessMap:A,anisotropy:nt,anisotropyMap:zt,clearcoat:Mt,clearcoatMap:Bt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ie,iridescence:ot,iridescenceMap:wt,iridescenceThicknessMap:_e,sheen:yt,sheenColorMap:le,sheenRoughnessMap:ee,specularMap:Zt,specularColorMap:kt,specularIntensityMap:b,transmission:Gt,transmissionMap:B,thicknessMap:Q,gradientMap:tt,opaque:v.transparent===!1&&v.blending===Ls,alphaMap:et,alphaTest:O,alphaHash:lt,combine:v.combine,mapUv:Et&&x(v.map.channel),aoMapUv:pt&&x(v.aoMap.channel),lightMapUv:at&&x(v.lightMap.channel),bumpMapUv:bt&&x(v.bumpMap.channel),normalMapUv:dt&&x(v.normalMap.channel),displacementMapUv:Xt&&x(v.displacementMap.channel),emissiveMapUv:Nt&&x(v.emissiveMap.channel),metalnessMapUv:I&&x(v.metalnessMap.channel),roughnessMapUv:A&&x(v.roughnessMap.channel),anisotropyMapUv:zt&&x(v.anisotropyMap.channel),clearcoatMapUv:Bt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(v.sheenRoughnessMap.channel),specularMapUv:Zt&&x(v.specularMap.channel),specularColorMapUv:kt&&x(v.specularColorMap.channel),specularIntensityMapUv:b&&x(v.specularIntensityMap.channel),transmissionMapUv:B&&x(v.transmissionMap.channel),thicknessMapUv:Q&&x(v.thicknessMap.channel),alphaMapUv:et&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||nt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:gt,vertexUv2s:Tt,vertexUv3s:Ot,pointsUvs:$.isPoints===!0&&!!U.attributes.uv&&(Et||et),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:$.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ye,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ht&&v.extensions.derivatives===!0,extensionFragDepth:ht&&v.extensions.fragDepth===!0,extensionDrawBuffers:ht&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(y(S,v),_(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function w(v){let S=g[v.type],D;if(S){let W=Kn[S];D=fi.clone(W.uniforms)}else D=v.uniforms;return D}function C(v,S){let D;for(let W=0,$=l.length;W<$;W++){let P=l[W];if(P.cacheKey===S){D=P,++D.usedTimes;break}}return D===void 0&&(D=new Lv(n,S,v,r),l.push(D)),D}function R(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),v.destroy()}}function M(v){c.remove(v)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:C,releaseProgram:R,releaseShaderCache:M,programs:l,dispose:T}}function Nv(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $u(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,h,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,h,g,x,p){let m=o(f,d,h,g,x,p);h.transmission>0?i.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(f,d,h,g,x,p){let m=o(f,d,h,g,x,p);h.transmission>0?i.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||zv),i.length>1&&i.sort(d||$u),s.length>1&&s.sort(d||$u)}function u(){for(let f=t,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ov(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ku,n.set(i,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ut};break;case"SpotLight":e={position:new N,direction:new N,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Bv=0;function kv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gv(n,t){let e=new Fv,i=Hv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new N);let r=new N,o=new oe,a=new oe;function c(u,f){let d=0,h=0,g=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,w=0,C=0,R=0,M=0,T=0,v=0;u.sort(kv);let S=f===!0?Math.PI:1;for(let W=0,$=u.length;W<$;W++){let P=u[W],U=P.color,H=P.intensity,Z=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=U.r*H*S,h+=U.g*H*S,g+=U.b*H*S;else if(P.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(P.sh.coefficients[X],H);v++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let J=P.shadow,K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.directionalShadow[x]=K,s.directionalShadowMap[x]=V,s.directionalShadowMatrix[x]=P.shadow.matrix,w++}s.directional[x]=X,x++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(H*S),X.distance=Z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,s.spot[m]=X;let J=P.shadow;if(P.map&&(s.spotLightMap[M]=P.map,M++,J.updateMatrices(P),P.castShadow&&T++),s.spotLightMatrix[m]=J.matrix,P.castShadow){let K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.spotShadow[m]=K,s.spotShadowMap[m]=V,R++}m++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(U).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=X,y++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity*S),X.distance=P.distance,X.decay=P.decay,P.castShadow){let J=P.shadow,K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,s.pointShadow[p]=K,s.pointShadowMap[p]=V,s.pointShadowMatrix[p]=P.shadow.matrix,C++}s.point[p]=X,p++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(H*S),X.groundColor.copy(P.groundColor).multiplyScalar(H*S),s.hemi[_]=X,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=h,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==p||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==_||D.numDirectionalShadows!==w||D.numPointShadows!==C||D.numSpotShadows!==R||D.numSpotMaps!==M||D.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+M-T,s.spotLightMap.length=M,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=v,D.directionalLength=x,D.pointLength=p,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=_,D.numDirectionalShadows=w,D.numPointShadows=C,D.numSpotShadows=R,D.numSpotMaps=M,D.numLightProbes=v,s.version=Bv++)}function l(u,f){let d=0,h=0,g=0,x=0,p=0,m=f.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let w=u[y];if(w.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(w.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(w.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let C=s.point[h];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),h++}else if(w.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Qu(n,t){let e=new Gv(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Vv(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Qu(n,t),e.set(r,[c])):o>=a.length?(c=new Qu(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Gc=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function qv(n,t,e){let i=new vr,s=new St,r=new St,o=new Ce,a=new Gc({depthPacking:Qm}),c=new Vc,l={},u=e.maxTextureSize,f={[Ci]:We,[We]:Ci,[ye]:ye},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let m=this.type;this.render=function(R,M,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Qn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let $=m!==ai&&this.type===ai,P=m===ai&&this.type!==ai;for(let U=0,H=R.length;U<H;U++){let Z=R[U],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();if(s.multiply(X),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,V.mapSize.y=r.y)),V.map===null||$===!0||P===!0){let K=this.type!==ai?{minFilter:Qe,magFilter:Qe}:{};V.map!==null&&V.map.dispose(),V.map=new en(s.x,s.y,K),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let J=V.getViewportCount();for(let K=0;K<J;K++){let _t=V.getViewport(K);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),W.viewport(o),V.updateMatrices(Z,K),i=V.getFrustum(),w(M,T,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===ai&&y(V,T),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,S,D)};function y(R,M){let T=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(M,null,T,d,x,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(M,null,T,h,x,null)}function _(R,M,T,v){let S=null,D=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)S=D;else if(S=T.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let W=S.uuid,$=M.uuid,P=l[W];P===void 0&&(P={},l[W]=P);let U=P[$];U===void 0&&(U=S.clone(),P[$]=U,M.addEventListener("dispose",C)),S=U}if(S.visible=M.visible,S.wireframe=M.wireframe,v===ai?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:f[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=n.properties.get(S);W.light=T}return S}function w(R,M,T,v,S){if(R.visible===!1)return;if(R.layers.test(M.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===ai)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let $=t.update(R),P=R.material;if(Array.isArray(P)){let U=$.groups;for(let H=0,Z=U.length;H<Z;H++){let V=U[H],X=P[V.materialIndex];if(X&&X.visible){let J=_(R,X,v,S);R.onBeforeShadow(n,R,M,T,$,J,V),n.renderBufferDirect(T,null,$,J,R,V),R.onAfterShadow(n,R,M,T,$,J,V)}}}else if(P.visible){let U=_(R,P,v,S);R.onBeforeShadow(n,R,M,T,$,U,null),n.renderBufferDirect(T,null,$,U,R,null),R.onAfterShadow(n,R,M,T,$,U,null)}}let W=R.children;for(let $=0,P=W.length;$<P;$++)w(W[$],M,T,v,S)}function C(R){R.target.removeEventListener("dispose",C);for(let T in l){let v=l[T],S=R.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function Yv(n,t,e){let i=e.isWebGL2;function s(){let O=!1,lt=new Ce,ht=null,gt=new Ce(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!O&&(n.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,Ot,Ht,Jt,ae){ae===!0&&(Tt*=Jt,Ot*=Jt,Ht*=Jt),lt.set(Tt,Ot,Ht,Jt),gt.equals(lt)===!1&&(n.clearColor(Tt,Ot,Ht,Jt),gt.copy(lt))},reset:function(){O=!1,ht=null,gt.set(-1,0,0,0)}}}function r(){let O=!1,lt=null,ht=null,gt=null;return{setTest:function(Tt){Tt?qt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!O&&(n.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(ht!==Tt){switch(Tt){case Lm:n.depthFunc(n.NEVER);break;case Dm:n.depthFunc(n.ALWAYS);break;case Um:n.depthFunc(n.LESS);break;case Po:n.depthFunc(n.LEQUAL);break;case Nm:n.depthFunc(n.EQUAL);break;case zm:n.depthFunc(n.GEQUAL);break;case Om:n.depthFunc(n.GREATER);break;case Fm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){gt!==Tt&&(n.clearDepth(Tt),gt=Tt)},reset:function(){O=!1,lt=null,ht=null,gt=null}}}function o(){let O=!1,lt=null,ht=null,gt=null,Tt=null,Ot=null,Ht=null,Jt=null,ae=null;return{setTest:function(jt){O||(jt?qt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(jt){lt!==jt&&!O&&(n.stencilMask(jt),lt=jt)},setFunc:function(jt,Me,be){(ht!==jt||gt!==Me||Tt!==be)&&(n.stencilFunc(jt,Me,be),ht=jt,gt=Me,Tt=be)},setOp:function(jt,Me,be){(Ot!==jt||Ht!==Me||Jt!==be)&&(n.stencilOp(jt,Me,be),Ot=jt,Ht=Me,Jt=be)},setLocked:function(jt){O=jt},setClear:function(jt){ae!==jt&&(n.clearStencil(jt),ae=jt)},reset:function(){O=!1,lt=null,ht=null,gt=null,Tt=null,Ot=null,Ht=null,Jt=null,ae=null}}}let a=new s,c=new r,l=new o,u=new WeakMap,f=new WeakMap,d={},h={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,w=null,C=null,R=null,M=null,T=null,v=new Ut(0,0,0),S=0,D=!1,W=null,$=null,P=null,U=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=X>=1):J.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=X>=2);let K=null,_t={},j=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),It=new Ce().fromArray(j),vt=new Ce().fromArray(ct);function Pt(O,lt,ht,gt){let Tt=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(O,Ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<ht;Ht++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(lt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(lt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ot}let Lt={};Lt[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Lt[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),qt(n.DEPTH_TEST),c.setFunc(Po),Nt(!1),I(Lh),qt(n.CULL_FACE),dt(Qn);function qt(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function Et(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function Wt(O,lt){return h[O]!==lt?(n.bindFramebuffer(O,lt),h[O]=lt,i&&(O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=lt),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=lt)),!0):!1}function k(O,lt){let ht=x,gt=!1;if(O)if(ht=g.get(lt),ht===void 0&&(ht=[],g.set(lt,ht)),O.isWebGLMultipleRenderTargets){let Tt=O.texture;if(ht.length!==Tt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,Ht=Tt.length;Ot<Ht;Ot++)ht[Ot]=n.COLOR_ATTACHMENT0+Ot;ht.length=Tt.length,gt=!0}}else ht[0]!==n.COLOR_ATTACHMENT0&&(ht[0]=n.COLOR_ATTACHMENT0,gt=!0);else ht[0]!==n.BACK&&(ht[0]=n.BACK,gt=!0);gt&&(e.isWebGL2?n.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function pt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let at={[Yi]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};if(i)at[Nh]=n.MIN,at[zh]=n.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(at[Nh]=O.MIN_EXT,at[zh]=O.MAX_EXT)}let bt={[vm]:n.ZERO,[ym]:n.ONE,[Mm]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[Am]:n.SRC_ALPHA_SATURATE,[wm]:n.DST_COLOR,[Sm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[bm]:n.ONE_MINUS_DST_ALPHA,[Rm]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Pm]:n.CONSTANT_ALPHA,[Im]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(O,lt,ht,gt,Tt,Ot,Ht,Jt,ae,jt){if(O===Qn){m===!0&&(Et(n.BLEND),m=!1);return}if(m===!1&&(qt(n.BLEND),m=!0),O!==gm){if(O!==y||jt!==D){if((_!==Yi||R!==Yi)&&(n.blendEquation(n.FUNC_ADD),_=Yi,R=Yi),jt)switch(O){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,C=null,M=null,T=null,v.set(0,0,0),S=0,y=O,D=jt}return}Tt=Tt||lt,Ot=Ot||ht,Ht=Ht||gt,(lt!==_||Tt!==R)&&(n.blendEquationSeparate(at[lt],at[Tt]),_=lt,R=Tt),(ht!==w||gt!==C||Ot!==M||Ht!==T)&&(n.blendFuncSeparate(bt[ht],bt[gt],bt[Ot],bt[Ht]),w=ht,C=gt,M=Ot,T=Ht),(Jt.equals(v)===!1||ae!==S)&&(n.blendColor(Jt.r,Jt.g,Jt.b,ae),v.copy(Jt),S=ae),y=O,D=!1}function Xt(O,lt){O.side===ye?Et(n.CULL_FACE):qt(n.CULL_FACE);let ht=O.side===We;lt&&(ht=!ht),Nt(ht),O.blending===Ls&&O.transparent===!1?dt(Qn):dt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let gt=O.stencilWrite;l.setTest(gt),gt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?qt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function I(O){O!==pm?(qt(n.CULL_FACE),O!==$&&(O===Lh?n.cullFace(n.BACK):O===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),$=O}function A(O){O!==P&&(V&&n.lineWidth(O),P=O)}function nt(O,lt,ht){O?(qt(n.POLYGON_OFFSET_FILL),(U!==lt||H!==ht)&&(n.polygonOffset(lt,ht),U=lt,H=ht)):Et(n.POLYGON_OFFSET_FILL)}function Mt(O){O?qt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function ot(O){O===void 0&&(O=n.TEXTURE0+Z-1),K!==O&&(n.activeTexture(O),K=O)}function yt(O,lt,ht){ht===void 0&&(K===null?ht=n.TEXTURE0+Z-1:ht=K);let gt=_t[ht];gt===void 0&&(gt={type:void 0,texture:void 0},_t[ht]=gt),(gt.type!==O||gt.texture!==lt)&&(K!==ht&&(n.activeTexture(ht),K=ht),n.bindTexture(O,lt||Lt[O]),gt.type=O,gt.texture=lt)}function Gt(){let O=_t[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function zt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function b(O){It.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),It.copy(O))}function B(O){vt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),vt.copy(O))}function Q(O,lt){let ht=f.get(lt);ht===void 0&&(ht=new WeakMap,f.set(lt,ht));let gt=ht.get(O);gt===void 0&&(gt=n.getUniformBlockIndex(lt,O.name),ht.set(O,gt))}function tt(O,lt){let gt=f.get(lt).get(O);u.get(lt)!==gt&&(n.uniformBlockBinding(lt,gt,O.__bindingPointIndex),u.set(lt,gt))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},K=null,_t={},h={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,w=null,C=null,R=null,M=null,T=null,v=new Ut(0,0,0),S=0,D=!1,W=null,$=null,P=null,U=null,H=null,It.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:qt,disable:Et,bindFramebuffer:Wt,drawBuffers:k,useProgram:pt,setBlending:dt,setMaterial:Xt,setFlipSided:Nt,setCullFace:I,setLineWidth:A,setPolygonOffset:nt,setScissorTest:Mt,activeTexture:ot,bindTexture:yt,unbindTexture:Gt,compressedTexImage2D:zt,compressedTexImage3D:Bt,texImage2D:Zt,texImage3D:kt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:le,texStorage3D:ee,texSubImage2D:Yt,texSubImage3D:ie,compressedTexSubImage2D:wt,compressedTexSubImage3D:_e,scissor:b,viewport:B,reset:et}}function Zv(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function g(I,A){return h?new OffscreenCanvas(I,A):Oo("canvas")}function x(I,A,nt,Mt){let ot=1;if((I.width>Mt||I.height>Mt)&&(ot=Mt/Math.max(I.width,I.height)),ot<1||A===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap){let yt=A?Dc:Math.floor,Gt=yt(ot*I.width),zt=yt(ot*I.height);f===void 0&&(f=g(Gt,zt));let Bt=nt?g(Gt,zt):f;return Bt.width=Gt,Bt.height=zt,Bt.getContext("2d").drawImage(I,0,0,Gt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Gt+"x"+zt+")."),Bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function p(I){return mu(I.width)&&mu(I.height)}function m(I){return a?!1:I.wrapS!==Gn||I.wrapT!==Gn||I.minFilter!==Qe&&I.minFilter!==Pn}function y(I,A){return I.generateMipmaps&&A&&I.minFilter!==Qe&&I.minFilter!==Pn}function _(I){n.generateMipmap(I)}function w(I,A,nt,Mt,ot=!1){if(a===!1)return A;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt=A;if(A===n.RED&&(nt===n.FLOAT&&(yt=n.R32F),nt===n.HALF_FLOAT&&(yt=n.R16F),nt===n.UNSIGNED_BYTE&&(yt=n.R8)),A===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(yt=n.R8UI),nt===n.UNSIGNED_SHORT&&(yt=n.R16UI),nt===n.UNSIGNED_INT&&(yt=n.R32UI),nt===n.BYTE&&(yt=n.R8I),nt===n.SHORT&&(yt=n.R16I),nt===n.INT&&(yt=n.R32I)),A===n.RG&&(nt===n.FLOAT&&(yt=n.RG32F),nt===n.HALF_FLOAT&&(yt=n.RG16F),nt===n.UNSIGNED_BYTE&&(yt=n.RG8)),A===n.RGBA){let Gt=ot?Do:we.getTransfer(Mt);nt===n.FLOAT&&(yt=n.RGBA32F),nt===n.HALF_FLOAT&&(yt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(yt=Gt===Re?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function C(I,A,nt){return y(I,nt)===!0||I.isFramebufferTexture&&I.minFilter!==Qe&&I.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){return I===Qe||I===Oh||I===Wa?n.NEAREST:n.LINEAR}function M(I){let A=I.target;A.removeEventListener("dispose",M),v(A),A.isVideoTexture&&u.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),D(A)}function v(I){let A=i.get(I);if(A.__webglInit===void 0)return;let nt=I.source,Mt=d.get(nt);if(Mt){let ot=Mt[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(I),Object.keys(Mt).length===0&&d.delete(nt)}i.remove(I)}function S(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let nt=I.source,Mt=d.get(nt);delete Mt[A.__cacheKey],o.memory.textures--}function D(I){let A=I.texture,nt=i.get(I),Mt=i.get(A);if(Mt.__webglTexture!==void 0&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(nt.__webglFramebuffer[ot]))for(let yt=0;yt<nt.__webglFramebuffer[ot].length;yt++)n.deleteFramebuffer(nt.__webglFramebuffer[ot][yt]);else n.deleteFramebuffer(nt.__webglFramebuffer[ot]);nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer[ot])}else{if(Array.isArray(nt.__webglFramebuffer))for(let ot=0;ot<nt.__webglFramebuffer.length;ot++)n.deleteFramebuffer(nt.__webglFramebuffer[ot]);else n.deleteFramebuffer(nt.__webglFramebuffer);if(nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer),nt.__webglMultisampledFramebuffer&&n.deleteFramebuffer(nt.__webglMultisampledFramebuffer),nt.__webglColorRenderbuffer)for(let ot=0;ot<nt.__webglColorRenderbuffer.length;ot++)nt.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(nt.__webglColorRenderbuffer[ot]);nt.__webglDepthRenderbuffer&&n.deleteRenderbuffer(nt.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let ot=0,yt=A.length;ot<yt;ot++){let Gt=i.get(A[ot]);Gt.__webglTexture&&(n.deleteTexture(Gt.__webglTexture),o.memory.textures--),i.remove(A[ot])}i.remove(A),i.remove(I)}let W=0;function $(){W=0}function P(){let I=W;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){let nt=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.version>0&&nt.__version!==I.version){let Mt=I.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{It(nt,I,A);return}}e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+A)}function Z(I,A){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){It(nt,I,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+A)}function V(I,A){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){It(nt,I,A);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+A)}function X(I,A){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){vt(nt,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+A)}let J={[vn]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Pc]:n.MIRRORED_REPEAT},K={[Qe]:n.NEAREST,[Oh]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Gm]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},_t={[t0]:n.NEVER,[o0]:n.ALWAYS,[e0]:n.LESS,[wf]:n.LEQUAL,[n0]:n.EQUAL,[r0]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function j(I,A,nt){if(nt?(n.texParameteri(I,n.TEXTURE_WRAP_S,J[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,J[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,J[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,K[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,K[A.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==Gn||A.wrapT!==Gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,R(A.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,R(A.minFilter)),A.minFilter!==Qe&&A.minFilter!==Pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let Mt=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===Qe||A.minFilter!==Wa&&A.minFilter!==ji||A.type===wi&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===yn&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(n.texParameterf(I,Mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function ct(I,A){let nt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",M));let Mt=A.source,ot=d.get(Mt);ot===void 0&&(ot={},d.set(Mt,ot));let yt=U(A);if(yt!==I.__cacheKey){ot[yt]===void 0&&(ot[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ot[yt].usedTimes++;let Gt=ot[I.__cacheKey];Gt!==void 0&&(ot[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&S(A)),I.__cacheKey=yt,I.__webglTexture=ot[yt].texture}return nt}function It(I,A,nt){let Mt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Mt=n.TEXTURE_3D);let ot=ct(I,A),yt=A.source;e.bindTexture(Mt,I.__webglTexture,n.TEXTURE0+nt);let Gt=i.get(yt);if(yt.version!==Gt.__version||ot===!0){e.activeTexture(n.TEXTURE0+nt);let zt=we.getPrimaries(we.workingColorSpace),Bt=A.colorSpace===In?null:we.getPrimaries(A.colorSpace),Yt=A.colorSpace===In||zt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ie=m(A)&&p(A.image)===!1,wt=x(A.image,ie,!1,s.maxTextureSize);wt=Nt(A,wt);let _e=p(wt)||a,le=r.convert(A.format,A.colorSpace),ee=r.convert(A.type),Zt=w(A.internalFormat,le,ee,A.colorSpace,A.isVideoTexture);j(Mt,A,_e);let kt,b=A.mipmaps,B=a&&A.isVideoTexture!==!0&&Zt!==Sf,Q=Gt.__version===void 0||ot===!0,tt=C(A,wt,_e);if(A.isDepthTexture)Zt=n.DEPTH_COMPONENT,a?A.type===wi?Zt=n.DEPTH_COMPONENT32F:A.type===bi?Zt=n.DEPTH_COMPONENT24:A.type===Ji?Zt=n.DEPTH24_STENCIL8:Zt=n.DEPTH_COMPONENT16:A.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===$i&&Zt===n.DEPTH_COMPONENT&&A.type!==Ml&&A.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=bi,ee=r.convert(A.type)),A.format===Os&&Zt===n.DEPTH_COMPONENT&&(Zt=n.DEPTH_STENCIL,A.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ji,ee=r.convert(A.type))),Q&&(B?e.texStorage2D(n.TEXTURE_2D,1,Zt,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,wt.width,wt.height,0,le,ee,null));else if(A.isDataTexture)if(b.length>0&&_e){B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,O=b.length;et<O;et++)kt=b[et],B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,le,ee,kt.data):e.texImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,le,ee,kt.data);A.generateMipmaps=!1}else B?(Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,wt.width,wt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt.width,wt.height,le,ee,wt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,wt.width,wt.height,0,le,ee,wt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&Q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Zt,b[0].width,b[0].height,wt.depth);for(let et=0,O=b.length;et<O;et++)kt=b[et],A.format!==Vn?le!==null?B?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,wt.depth,le,kt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Zt,kt.width,kt.height,wt.depth,0,kt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,wt.depth,le,ee,kt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Zt,kt.width,kt.height,wt.depth,0,le,ee,kt.data)}else{B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,O=b.length;et<O;et++)kt=b[et],A.format!==Vn?le!==null?B?e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,le,kt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,le,ee,kt.data):e.texImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,le,ee,kt.data)}else if(A.isDataArrayTexture)B?(Q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Zt,wt.width,wt.height,wt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,le,ee,wt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,wt.width,wt.height,wt.depth,0,le,ee,wt.data);else if(A.isData3DTexture)B?(Q&&e.texStorage3D(n.TEXTURE_3D,tt,Zt,wt.width,wt.height,wt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,le,ee,wt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,wt.width,wt.height,wt.depth,0,le,ee,wt.data);else if(A.isFramebufferTexture){if(Q)if(B)e.texStorage2D(n.TEXTURE_2D,tt,Zt,wt.width,wt.height);else{let et=wt.width,O=wt.height;for(let lt=0;lt<tt;lt++)e.texImage2D(n.TEXTURE_2D,lt,Zt,et,O,0,le,ee,null),et>>=1,O>>=1}}else if(b.length>0&&_e){B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,O=b.length;et<O;et++)kt=b[et],B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,le,ee,kt):e.texImage2D(n.TEXTURE_2D,et,Zt,le,ee,kt);A.generateMipmaps=!1}else B?(Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,wt.width,wt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,le,ee,wt)):e.texImage2D(n.TEXTURE_2D,0,Zt,le,ee,wt);y(A,_e)&&_(Mt),Gt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function vt(I,A,nt){if(A.image.length!==6)return;let Mt=ct(I,A),ot=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+nt);let yt=i.get(ot);if(ot.version!==yt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+nt);let Gt=we.getPrimaries(we.workingColorSpace),zt=A.colorSpace===In?null:we.getPrimaries(A.colorSpace),Bt=A.colorSpace===In||Gt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Yt=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Yt&&!ie?wt[et]=x(A.image[et],!1,!0,s.maxCubemapSize):wt[et]=ie?A.image[et].image:A.image[et],wt[et]=Nt(A,wt[et]);let _e=wt[0],le=p(_e)||a,ee=r.convert(A.format,A.colorSpace),Zt=r.convert(A.type),kt=w(A.internalFormat,ee,Zt,A.colorSpace),b=a&&A.isVideoTexture!==!0,B=yt.__version===void 0||Mt===!0,Q=C(A,_e,le);j(n.TEXTURE_CUBE_MAP,A,le);let tt;if(Yt){b&&B&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,kt,_e.width,_e.height);for(let et=0;et<6;et++){tt=wt[et].mipmaps;for(let O=0;O<tt.length;O++){let lt=tt[O];A.format!==Vn?ee!==null?b?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O,0,0,lt.width,lt.height,ee,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O,kt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O,0,0,lt.width,lt.height,ee,Zt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O,kt,lt.width,lt.height,0,ee,Zt,lt.data)}}}else{tt=A.mipmaps,b&&B&&(tt.length>0&&Q++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,kt,wt[0].width,wt[0].height));for(let et=0;et<6;et++)if(ie){b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,ee,Zt,wt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,kt,wt[et].width,wt[et].height,0,ee,Zt,wt[et].data);for(let O=0;O<tt.length;O++){let ht=tt[O].image[et].image;b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O+1,0,0,ht.width,ht.height,ee,Zt,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O+1,kt,ht.width,ht.height,0,ee,Zt,ht.data)}}else{b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ee,Zt,wt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,kt,ee,Zt,wt[et]);for(let O=0;O<tt.length;O++){let lt=tt[O];b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O+1,0,0,ee,Zt,lt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,O+1,kt,ee,Zt,lt.image[et])}}}y(A,le)&&_(n.TEXTURE_CUBE_MAP),yt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Pt(I,A,nt,Mt,ot,yt){let Gt=r.convert(nt.format,nt.colorSpace),zt=r.convert(nt.type),Bt=w(nt.internalFormat,Gt,zt,nt.colorSpace);if(!i.get(A).__hasExternalTextures){let ie=Math.max(1,A.width>>yt),wt=Math.max(1,A.height>>yt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,yt,Bt,ie,wt,A.depth,0,Gt,zt,null):e.texImage2D(ot,yt,Bt,ie,wt,0,Gt,zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),dt(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,ot,i.get(nt).__webglTexture,0,bt(A)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,ot,i.get(nt).__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,A,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer&&!A.stencilBuffer){let Mt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(nt||dt(A)){let ot=A.depthTexture;ot&&ot.isDepthTexture&&(ot.type===wi?Mt=n.DEPTH_COMPONENT32F:ot.type===bi&&(Mt=n.DEPTH_COMPONENT24));let yt=bt(A);dt(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,Mt,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Mt,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,Mt,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(A.depthBuffer&&A.stencilBuffer){let Mt=bt(A);nt&&dt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,n.DEPTH24_STENCIL8,A.width,A.height):dt(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let Mt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ot=0;ot<Mt.length;ot++){let yt=Mt[ot],Gt=r.convert(yt.format,yt.colorSpace),zt=r.convert(yt.type),Bt=w(yt.internalFormat,Gt,zt,yt.colorSpace),Yt=bt(A);nt&&dt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Bt,A.width,A.height):dt(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let Mt=i.get(A.depthTexture).__webglTexture,ot=bt(A);if(A.depthTexture.format===$i)dt(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Os)dt(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Et(I){let A=i.get(I),nt=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");qt(A.__webglFramebuffer,I)}else if(nt){A.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Mt]),A.__webglDepthbuffer[Mt]=n.createRenderbuffer(),Lt(A.__webglDepthbuffer[Mt],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),Lt(A.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(I,A,nt){let Mt=i.get(I);A!==void 0&&Pt(Mt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&Et(I)}function k(I){let A=I.texture,nt=i.get(I),Mt=i.get(A);I.addEventListener("dispose",T),I.isWebGLMultipleRenderTargets!==!0&&(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=A.version,o.memory.textures++);let ot=I.isWebGLCubeRenderTarget===!0,yt=I.isWebGLMultipleRenderTargets===!0,Gt=p(I)||a;if(ot){nt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(a&&A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[zt]=[];for(let Bt=0;Bt<A.mipmaps.length;Bt++)nt.__webglFramebuffer[zt][Bt]=n.createFramebuffer()}else nt.__webglFramebuffer[zt]=n.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[zt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(yt)if(s.drawBuffers){let zt=I.texture;for(let Bt=0,Yt=zt.length;Bt<Yt;Bt++){let ie=i.get(zt[Bt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&dt(I)===!1){let zt=yt?A:[A];nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Bt=0;Bt<zt.length;Bt++){let Yt=zt[Bt];nt.__webglColorRenderbuffer[Bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt]);let ie=r.convert(Yt.format,Yt.colorSpace),wt=r.convert(Yt.type),_e=w(Yt.internalFormat,ie,wt,Yt.colorSpace,I.isXRRenderTarget===!0),le=bt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,_e,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(nt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),j(n.TEXTURE_CUBE_MAP,A,Gt);for(let zt=0;zt<6;zt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)Pt(nt.__webglFramebuffer[zt][Bt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Bt);else Pt(nt.__webglFramebuffer[zt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);y(A,Gt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){let zt=I.texture;for(let Bt=0,Yt=zt.length;Bt<Yt;Bt++){let ie=zt[Bt],wt=i.get(ie);e.bindTexture(n.TEXTURE_2D,wt.__webglTexture),j(n.TEXTURE_2D,ie,Gt),Pt(nt.__webglFramebuffer,I,ie,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,0),y(ie,Gt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let zt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?zt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(zt,Mt.__webglTexture),j(zt,A,Gt),a&&A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)Pt(nt.__webglFramebuffer[Bt],I,A,n.COLOR_ATTACHMENT0,zt,Bt);else Pt(nt.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,zt,0);y(A,Gt)&&_(zt),e.unbindTexture()}I.depthBuffer&&Et(I)}function pt(I){let A=p(I)||a,nt=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let Mt=0,ot=nt.length;Mt<ot;Mt++){let yt=nt[Mt];if(y(yt,A)){let Gt=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,zt=i.get(yt).__webglTexture;e.bindTexture(Gt,zt),_(Gt),e.unbindTexture()}}}function at(I){if(a&&I.samples>0&&dt(I)===!1){let A=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],nt=I.width,Mt=I.height,ot=n.COLOR_BUFFER_BIT,yt=[],Gt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(I),Bt=I.isWebGLMultipleRenderTargets===!0;if(Bt)for(let Yt=0;Yt<A.length;Yt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Yt=0;Yt<A.length;Yt++){yt.push(n.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&yt.push(Gt);let ie=zt.__ignoreDepthValues!==void 0?zt.__ignoreDepthValues:!1;if(ie===!1&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),Bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Yt]),ie===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Gt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Gt])),Bt){let wt=i.get(A[Yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,nt,Mt,0,0,nt,Mt,ot,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Bt)for(let Yt=0;Yt<A.length;Yt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Yt]);let ie=i.get(A[Yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}}function bt(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let A=i.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xt(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Nt(I,A){let nt=I.colorSpace,Mt=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Ic||nt!==li&&nt!==In&&(we.getTransfer(nt)===Re?a===!1?t.has("EXT_sRGB")===!0&&Mt===Vn?(I.format=Ic,I.minFilter=Pn,I.generateMipmaps=!1):A=Fo.sRGBToLinear(A):(Mt!==Vn||ot!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}this.allocateTextureUnit=P,this.resetTextureUnits=$,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=Wt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=dt}function Jv(n,t,e){let i=e.isWebGL2;function s(r,o=In){let a,c=we.getTransfer(o);if(r===Ai)return n.UNSIGNED_BYTE;if(r===_f)return n.UNSIGNED_SHORT_4_4_4_4;if(r===vf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Vm)return n.BYTE;if(r===Wm)return n.SHORT;if(r===Ml)return n.UNSIGNED_SHORT;if(r===xf)return n.INT;if(r===bi)return n.UNSIGNED_INT;if(r===wi)return n.FLOAT;if(r===yn)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Xm)return n.ALPHA;if(r===Vn)return n.RGBA;if(r===qm)return n.LUMINANCE;if(r===Ym)return n.LUMINANCE_ALPHA;if(r===$i)return n.DEPTH_COMPONENT;if(r===Os)return n.DEPTH_STENCIL;if(r===Ic)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Zm)return n.RED;if(r===yf)return n.RED_INTEGER;if(r===Jm)return n.RG;if(r===Mf)return n.RG_INTEGER;if(r===Ef)return n.RGBA_INTEGER;if(r===Xa||r===qa||r===Ya||r===Za)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fh||r===Hh||r===Bh||r===kh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Fh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Gh||r===Vh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Gh)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Vh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wh||r===Xh||r===qh||r===Yh||r===Zh||r===Jh||r===$h||r===Kh||r===Qh||r===jh||r===tu||r===eu||r===nu||r===iu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Wh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===$h)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jh)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===eu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===iu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ja||r===su||r===ru)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ja)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===su)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ru)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$m||r===ou||r===au||r===cu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ou)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===au)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Wc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},rn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$v={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xc=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,x=e.getContextAttributes(),p=null,m=null,y=[],_=[],w=new St,C=null,R=new tn;R.layers.enable(1),R.viewport=new Ce;let M=new tn;M.layers.enable(2),M.viewport=new Ce;let T=[R,M],v=new Wc;v.layers.enable(1),v.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=y[j];return ct===void 0&&(ct=new dr,y[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=y[j];return ct===void 0&&(ct=new dr,y[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=y[j];return ct===void 0&&(ct=new dr,y[j]=ct),ct.getHandSpace()};function W(j){let ct=_.indexOf(j.inputSource);if(ct===-1)return;let It=y[ct];It!==void 0&&(It.update(j.inputSource,j.frame,l||o),It.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",P);for(let j=0;j<y.length;j++){let ct=_[j];ct!==null&&(_[j]=null,y[j].disconnect(ct))}S=null,D=null,t.setRenderTarget(p),h=null,d=null,f=null,s=null,m=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),m=new en(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ct=null,It=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Os:$i,It=x.stencil?Ji:bi);let Pt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new en(d.textureWidth,d.textureHeight,{format:Vn,type:Ai,depthTexture:new Yo(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Lt=t.properties.get(m);Lt.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(j){for(let ct=0;ct<j.removed.length;ct++){let It=j.removed[ct],vt=_.indexOf(It);vt>=0&&(_[vt]=null,y[vt].disconnect(It))}for(let ct=0;ct<j.added.length;ct++){let It=j.added[ct],vt=_.indexOf(It);if(vt===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=_.length){_.push(It),vt=Lt;break}else if(_[Lt]===null){_[Lt]=It,vt=Lt;break}if(vt===-1)break}let Pt=y[vt];Pt&&Pt.connect(It)}}let U=new N,H=new N;function Z(j,ct,It){U.setFromMatrixPosition(ct.matrixWorld),H.setFromMatrixPosition(It.matrixWorld);let vt=U.distanceTo(H),Pt=ct.projectionMatrix.elements,Lt=It.projectionMatrix.elements,qt=Pt[14]/(Pt[10]-1),Et=Pt[14]/(Pt[10]+1),Wt=(Pt[9]+1)/Pt[5],k=(Pt[9]-1)/Pt[5],pt=(Pt[8]-1)/Pt[0],at=(Lt[8]+1)/Lt[0],bt=qt*pt,dt=qt*at,Xt=vt/(-pt+at),Nt=Xt*-pt;ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Nt),j.translateZ(Xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let I=qt+Xt,A=Et+Xt,nt=bt-Nt,Mt=dt+(vt-Nt),ot=Wt*Et/A*I,yt=k*Et/A*I;j.projectionMatrix.makePerspective(nt,Mt,ot,yt,I,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function V(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;v.near=M.near=R.near=j.near,v.far=M.far=R.far=j.far,(S!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,D=v.far);let ct=j.parent,It=v.cameras;V(v,ct);for(let vt=0;vt<It.length;vt++)V(It[vt],ct);It.length===2?Z(v,R,M):v.projectionMatrix.copy(R.projectionMatrix),X(j,v,ct)};function X(j,ct,It){It===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(It.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Lc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)};let J=null;function K(j,ct){if(u=ct.getViewerPose(l||o),g=ct,u!==null){let It=u.views;h!==null&&(t.setRenderTargetFramebuffer(m,h.framebuffer),t.setRenderTarget(m));let vt=!1;It.length!==v.cameras.length&&(v.cameras.length=0,vt=!0);for(let Pt=0;Pt<It.length;Pt++){let Lt=It[Pt],qt=null;if(h!==null)qt=h.getViewport(Lt);else{let Wt=f.getViewSubImage(d,Lt);qt=Wt.viewport,Pt===0&&(t.setRenderTargetTextures(m,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(m))}let Et=T[Pt];Et===void 0&&(Et=new tn,Et.layers.enable(Pt),Et.viewport=new Ce,T[Pt]=Et),Et.matrix.fromArray(Lt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Lt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(qt.x,qt.y,qt.width,qt.height),Pt===0&&(v.matrix.copy(Et.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),vt===!0&&v.cameras.push(Et)}}for(let It=0;It<y.length;It++){let vt=_[It],Pt=y[It];vt!==null&&Pt!==void 0&&Pt.update(vt,ct,l||o)}J&&J(j,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),g=null}let _t=new Cf;_t.setAnimationLoop(K),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}};function Kv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Rf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===We&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===We&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qv(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let w=_.program;i.uniformBlockBinding(y,w)}function l(y,_){let w=s[y.id];w===void 0&&(g(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(y,C);let R=t.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function u(y){let _=f();y.__bindingPointIndex=_;let w=n.createBuffer(),C=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,w),w}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],w=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,M=w.length;R<M;R++){let T=Array.isArray(w[R])?w[R]:[w[R]];for(let v=0,S=T.length;v<S;v++){let D=T[v];if(h(D,R,v,C)===!0){let W=D.__offset,$=Array.isArray(D.value)?D.value:[D.value],P=0;for(let U=0;U<$.length;U++){let H=$[U],Z=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,W+P,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,P),P+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,w,C){let R=y.value,M=_+"_"+w;if(C[M]===void 0)return typeof R=="number"||typeof R=="boolean"?C[M]=R:C[M]=R.clone(),!0;{let T=C[M];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return C[M]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function g(y){let _=y.uniforms,w=0,C=16;for(let M=0,T=_.length;M<T;M++){let v=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,D=v.length;S<D;S++){let W=v[S],$=Array.isArray(W.value)?W.value:[W.value];for(let P=0,U=$.length;P<U;P++){let H=$[P],Z=x(H),V=w%C;V!==0&&C-V<Z.boundary&&(w+=C-V),W.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=w,w+=Z.storage}}}let R=w%C;return R>0&&(w+=C-R),y.__size=w,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var yr=class{constructor(t={}){let{canvas:e=c0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let h=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=re,this._useLegacyLights=!1,this.toneMapping=Ti,this.toneMappingExposure=1;let _=this,w=!1,C=0,R=0,M=null,T=-1,v=null,S=new Ce,D=new Ce,W=null,$=new Ut(0),P=0,U=e.width,H=e.height,Z=1,V=null,X=null,J=new Ce(0,0,U,H),K=new Ce(0,0,U,H),_t=!1,j=new vr,ct=!1,It=!1,vt=null,Pt=new oe,Lt=new St,qt=new N,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return M===null?Z:1}let k=i;function pt(E,z){for(let G=0;G<E.length;G++){let F=E[G],Y=e.getContext(F,z);if(Y!==null)return Y}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){let z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&z.shift(),k=pt(z,E),k===null)throw pt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,bt,dt,Xt,Nt,I,A,nt,Mt,ot,yt,Gt,zt,Bt,Yt,ie,wt,_e,le,ee,Zt,kt,b,B;function Q(){at=new x_(k),bt=new u_(k,at,t),at.init(bt),kt=new Jv(k,at,bt),dt=new Yv(k,at,bt),Xt=new y_(k),Nt=new Nv,I=new Zv(k,at,dt,Nt,bt,kt,Xt),A=new d_(_),nt=new g_(_),Mt=new R0(k,bt),b=new l_(k,at,Mt,bt),ot=new __(k,Mt,Xt,b),yt=new b_(k,ot,Mt,Xt),le=new S_(k,bt,I),ie=new f_(Nt),Gt=new Uv(_,A,nt,at,bt,b,ie),zt=new Kv(_,Nt),Bt=new Ov,Yt=new Vv(at,bt),_e=new c_(_,A,nt,dt,yt,d,c),wt=new qv(_,yt,bt),B=new Qv(k,Xt,bt,dt),ee=new h_(k,at,Xt,bt),Zt=new v_(k,at,Xt,bt),Xt.programs=Gt.programs,_.capabilities=bt,_.extensions=at,_.properties=Nt,_.renderLists=Bt,_.shadowMap=wt,_.state=dt,_.info=Xt}Q();let tt=new Xc(_,k);this.xr=tt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(U,H,!1))},this.getSize=function(E){return E.set(U,H)},this.setSize=function(E,z,G=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,H=z,e.width=Math.floor(E*Z),e.height=Math.floor(z*Z),G===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(U*Z,H*Z).floor()},this.setDrawingBufferSize=function(E,z,G){U=E,H=z,Z=G,e.width=Math.floor(E*G),e.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(S)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,z,G,F){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,z,G,F),dt.viewport(S.copy(J).multiplyScalar(Z).floor())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,z,G,F){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,z,G,F),dt.scissor(D.copy(K).multiplyScalar(Z).floor())},this.getScissorTest=function(){return _t},this.setScissorTest=function(E){dt.setScissorTest(_t=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){X=E},this.getClearColor=function(E){return E.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(E=!0,z=!0,G=!0){let F=0;if(E){let Y=!1;if(M!==null){let ft=M.texture.format;Y=ft===Ef||ft===Mf||ft===yf}if(Y){let ft=M.texture.type,xt=ft===Ai||ft===bi||ft===Ml||ft===Ji||ft===_f||ft===vf,ut=_e.getClearColor(),At=_e.getClearAlpha(),Vt=ut.r,Rt=ut.g,Dt=ut.b;xt?(h[0]=Vt,h[1]=Rt,h[2]=Dt,h[3]=At,k.clearBufferuiv(k.COLOR,0,h)):(g[0]=Vt,g[1]=Rt,g[2]=Dt,g[3]=At,k.clearBufferiv(k.COLOR,0,g))}else F|=k.COLOR_BUFFER_BIT}z&&(F|=k.DEPTH_BUFFER_BIT),G&&(F|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Bt.dispose(),Yt.dispose(),Nt.dispose(),A.dispose(),nt.dispose(),yt.dispose(),b.dispose(),B.dispose(),Gt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ae),tt.removeEventListener("sessionend",jt),vt&&(vt.dispose(),vt=null),Me.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=Xt.autoReset,z=wt.enabled,G=wt.autoUpdate,F=wt.needsUpdate,Y=wt.type;Q(),Xt.autoReset=E,wt.enabled=z,wt.autoUpdate=G,wt.needsUpdate=F,wt.type=Y}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){let z=E.target;z.removeEventListener("dispose",ht),gt(z)}function gt(E){Tt(E),Nt.remove(E)}function Tt(E){let z=Nt.get(E).programs;z!==void 0&&(z.forEach(function(G){Gt.releaseProgram(G)}),E.isShaderMaterial&&Gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,G,F,Y,ft){z===null&&(z=Et);let xt=Y.isMesh&&Y.matrixWorld.determinant()<0,ut=q(E,z,G,F,Y);dt.setMaterial(F,xt);let At=G.index,Vt=1;if(F.wireframe===!0){if(At=ot.getWireframeAttribute(G),At===void 0)return;Vt=2}let Rt=G.drawRange,Dt=G.attributes.position,ne=Rt.start*Vt,fe=(Rt.start+Rt.count)*Vt;ft!==null&&(ne=Math.max(ne,ft.start*Vt),fe=Math.min(fe,(ft.start+ft.count)*Vt)),At!==null?(ne=Math.max(ne,0),fe=Math.min(fe,At.count)):Dt!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,Dt.count));let se=fe-ne;if(se<0||se===1/0)return;b.setup(Y,F,ut,G,At);let he,ue=ee;if(At!==null&&(he=Mt.get(At),ue=Zt,ue.setIndex(he)),Y.isMesh)F.wireframe===!0?(dt.setLineWidth(F.wireframeLinewidth*Wt()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if(Y.isLine){let te=F.linewidth;te===void 0&&(te=1),dt.setLineWidth(te*Wt()),Y.isLineSegments?ue.setMode(k.LINES):Y.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else Y.isPoints?ue.setMode(k.POINTS):Y.isSprite&&ue.setMode(k.TRIANGLES);if(Y.isBatchedMesh)ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)ue.renderInstances(ne,se,Y.count);else if(G.isInstancedBufferGeometry){let te=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xn=Math.min(G.instanceCount,te);ue.renderInstances(ne,se,xn)}else ue.render(ne,se)};function Ot(E,z,G){E.transparent===!0&&E.side===ye&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,pe(E,z,G),E.side=Ci,E.needsUpdate=!0,pe(E,z,G),E.side=ye):pe(E,z,G)}this.compile=function(E,z,G=null){G===null&&(G=E),p=Yt.get(G),p.init(),y.push(p),G.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),E!==G&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(_._useLegacyLights);let F=new Set;return E.traverse(function(Y){let ft=Y.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){let ut=ft[xt];Ot(ut,G,Y),F.add(ut)}else Ot(ft,G,Y),F.add(ft)}),y.pop(),p=null,F},this.compileAsync=function(E,z,G=null){let F=this.compile(E,z,G);return new Promise(Y=>{function ft(){if(F.forEach(function(xt){Nt.get(xt).currentProgram.isReady()&&F.delete(xt)}),F.size===0){Y(E);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ht=null;function Jt(E){Ht&&Ht(E)}function ae(){Me.stop()}function jt(){Me.start()}let Me=new Cf;Me.setAnimationLoop(Jt),typeof self!="undefined"&&Me.setContext(self),this.setAnimationLoop=function(E){Ht=E,tt.setAnimationLoop(E),E===null?Me.stop():Me.start()},tt.addEventListener("sessionstart",ae),tt.addEventListener("sessionend",jt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(z),z=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,M),p=Yt.get(E,y.length),p.init(),y.push(p),Pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(Pt),It=this.localClippingEnabled,ct=ie.init(this.clippingPlanes,It),x=Bt.get(E,m.length),x.init(),m.push(x),be(E,z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(V,X),this.info.render.frame++,ct===!0&&ie.beginShadows();let G=p.state.shadowsArray;if(wt.render(G,E,z),ct===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),_e.render(x,E),p.setupLights(_._useLegacyLights),z.isArrayCamera){let F=z.cameras;for(let Y=0,ft=F.length;Y<ft;Y++){let xt=F[Y];ve(x,E,xt,xt.viewport)}}else ve(x,E,z);M!==null&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),E.isScene===!0&&E.onAfterRender(_,E,z),b.resetDefaultState(),T=-1,v=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function be(E,z,G,F){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){F&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);let xt=yt.update(E),ut=E.material;ut.visible&&x.push(E,xt,ut,G,qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){let xt=yt.update(E),ut=E.material;if(F&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),qt.copy(xt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(ut)){let At=xt.groups;for(let Vt=0,Rt=At.length;Vt<Rt;Vt++){let Dt=At[Vt],ne=ut[Dt.materialIndex];ne&&ne.visible&&x.push(E,xt,ne,G,qt.z,Dt)}}else ut.visible&&x.push(E,xt,ut,G,qt.z,null)}}let ft=E.children;for(let xt=0,ut=ft.length;xt<ut;xt++)be(ft[xt],z,G,F)}function ve(E,z,G,F){let Y=E.opaque,ft=E.transmissive,xt=E.transparent;p.setupLightsView(G),ct===!0&&ie.setGlobalState(_.clippingPlanes,G),ft.length>0&&qe(Y,ft,z,G),F&&dt.viewport(S.copy(F)),Y.length>0&&Be(Y,z,G),ft.length>0&&Be(ft,z,G),xt.length>0&&Be(xt,z,G),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function qe(E,z,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ft=bt.isWebGL2;vt===null&&(vt=new en(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")?yn:Ai,minFilter:ji,samples:ft?4:0})),_.getDrawingBufferSize(Lt),ft?vt.setSize(Lt.x,Lt.y):vt.setSize(Dc(Lt.x),Dc(Lt.y));let xt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor($),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let ut=_.toneMapping;_.toneMapping=Ti,Be(E,G,F),I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt);let At=!1;for(let Vt=0,Rt=z.length;Vt<Rt;Vt++){let Dt=z[Vt],ne=Dt.object,fe=Dt.geometry,se=Dt.material,he=Dt.group;if(se.side===ye&&ne.layers.test(F.layers)){let ue=se.side;se.side=We,se.needsUpdate=!0,Fe(ne,G,F,fe,se,he),se.side=ue,se.needsUpdate=!0,At=!0}}At===!0&&(I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt)),_.setRenderTarget(xt),_.setClearColor($,P),_.toneMapping=ut}function Be(E,z,G){let F=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ft=E.length;Y<ft;Y++){let xt=E[Y],ut=xt.object,At=xt.geometry,Vt=F===null?xt.material:F,Rt=xt.group;ut.layers.test(G.layers)&&Fe(ut,z,G,At,Vt,Rt)}}function Fe(E,z,G,F,Y,ft){E.onBeforeRender(_,z,G,F,Y,ft),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(_,z,G,F,E,ft),Y.transparent===!0&&Y.side===ye&&Y.forceSinglePass===!1?(Y.side=We,Y.needsUpdate=!0,_.renderBufferDirect(G,z,F,Y,E,ft),Y.side=Ci,Y.needsUpdate=!0,_.renderBufferDirect(G,z,F,Y,E,ft),Y.side=ye):_.renderBufferDirect(G,z,F,Y,E,ft),E.onAfterRender(_,z,G,F,Y,ft)}function pe(E,z,G){z.isScene!==!0&&(z=Et);let F=Nt.get(E),Y=p.state.lights,ft=p.state.shadowsArray,xt=Y.state.version,ut=Gt.getParameters(E,Y.state,ft,z,G),At=Gt.getProgramCacheKey(ut),Vt=F.programs;F.environment=E.isMeshStandardMaterial?z.environment:null,F.fog=z.fog,F.envMap=(E.isMeshStandardMaterial?nt:A).get(E.envMap||F.environment),Vt===void 0&&(E.addEventListener("dispose",ht),Vt=new Map,F.programs=Vt);let Rt=Vt.get(At);if(Rt!==void 0){if(F.currentProgram===Rt&&F.lightsStateVersion===xt)return L(E,ut),Rt}else ut.uniforms=Gt.getUniforms(E),E.onBuild(G,ut,_),E.onBeforeCompile(ut,_),Rt=Gt.acquireProgram(ut,At),Vt.set(At,Rt),F.uniforms=ut.uniforms;let Dt=F.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=ie.uniform),L(E,ut),F.needsLights=st(E),F.lightsStateVersion=xt,F.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.directionalShadowMap.value=Y.state.directionalShadowMap,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotShadowMap.value=Y.state.spotShadowMap,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMap.value=Y.state.pointShadowMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),F.currentProgram=Rt,F.uniformsList=null,Rt}function ke(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Us.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function L(E,z){let G=Nt.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function q(E,z,G,F,Y){z.isScene!==!0&&(z=Et),I.resetTextureUnits();let ft=z.fog,xt=F.isMeshStandardMaterial?z.environment:null,ut=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:li,At=(F.isMeshStandardMaterial?nt:A).get(F.envMap||xt),Vt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Rt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Dt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,fe=!!G.morphAttributes.color,se=Ti;F.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(se=_.toneMapping);let he=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=he!==void 0?he.length:0,te=Nt.get(F),xn=p.state.lights;if(ct===!0&&(It===!0||E!==v)){let Rn=E===v&&F.id===T;ie.setState(F,E,Rn)}let Pe=!1;F.version===te.__version?(te.needsLights&&te.lightsStateVersion!==xn.state.version||te.outputColorSpace!==ut||Y.isBatchedMesh&&te.batching===!1||!Y.isBatchedMesh&&te.batching===!0||Y.isInstancedMesh&&te.instancing===!1||!Y.isInstancedMesh&&te.instancing===!0||Y.isSkinnedMesh&&te.skinning===!1||!Y.isSkinnedMesh&&te.skinning===!0||Y.isInstancedMesh&&te.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&te.instancingColor===!1&&Y.instanceColor!==null||te.envMap!==At||F.fog===!0&&te.fog!==ft||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ie.numPlanes||te.numIntersection!==ie.numIntersection)||te.vertexAlphas!==Vt||te.vertexTangents!==Rt||te.morphTargets!==Dt||te.morphNormals!==ne||te.morphColors!==fe||te.toneMapping!==se||bt.isWebGL2===!0&&te.morphTargetsCount!==ue)&&(Pe=!0):(Pe=!0,te.__version=F.version);let Jn=te.currentProgram;Pe===!0&&(Jn=pe(F,z,Y));let Hi=!1,$n=!1,Bi=!1,Ge=Jn.getUniforms(),ki=te.uniforms;if(dt.useProgram(Jn.program)&&(Hi=!0,$n=!0,Bi=!0),F.id!==T&&(T=F.id,$n=!0),Hi||v!==E){Ge.setValue(k,"projectionMatrix",E.projectionMatrix),Ge.setValue(k,"viewMatrix",E.matrixWorldInverse);let Rn=Ge.map.cameraPosition;Rn!==void 0&&Rn.setValue(k,qt.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&Ge.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ge.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,$n=!0,Bi=!0)}if(Y.isSkinnedMesh){Ge.setOptional(k,Y,"bindMatrix"),Ge.setOptional(k,Y,"bindMatrixInverse");let Rn=Y.skeleton;Rn&&(bt.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ge.setValue(k,"boneTexture",Rn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ge.setOptional(k,Y,"batchingTexture"),Ge.setValue(k,"batchingTexture",Y._matricesTexture,I));let Ga=G.morphAttributes;if((Ga.position!==void 0||Ga.normal!==void 0||Ga.color!==void 0&&bt.isWebGL2===!0)&&le.update(Y,G,Jn),($n||te.receiveShadow!==Y.receiveShadow)&&(te.receiveShadow=Y.receiveShadow,Ge.setValue(k,"receiveShadow",Y.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(ki.envMap.value=At,ki.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),$n&&(Ge.setValue(k,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&rt(ki,Bi),ft&&F.fog===!0&&zt.refreshFogUniforms(ki,ft),zt.refreshMaterialUniforms(ki,F,Z,H,vt),Us.upload(k,ke(te),ki,I)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Us.upload(k,ke(te),ki,I),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ge.setValue(k,"center",Y.center),Ge.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(k,"normalMatrix",Y.normalMatrix),Ge.setValue(k,"modelMatrix",Y.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Rn=F.uniformsGroups;for(let Va=0,dm=Rn.length;Va<dm;Va++)if(bt.isWebGL2){let Ih=Rn[Va];B.update(Ih,Jn),B.bind(Ih,Jn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Jn}function rt(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function st(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(E,z,G){Nt.get(E.texture).__webglTexture=z,Nt.get(E.depthTexture).__webglTexture=G;let F=Nt.get(E);F.__hasExternalTextures=!0,F.__hasExternalTextures&&(F.__autoAllocateDepthBuffer=G===void 0,F.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,z){let G=Nt.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,G=0){M=E,C=z,R=G;let F=!0,Y=null,ft=!1,xt=!1;if(E){let At=Nt.get(E);At.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(k.FRAMEBUFFER,null),F=!1):At.__webglFramebuffer===void 0?I.setupRenderTarget(E):At.__hasExternalTextures&&I.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);let Rt=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[z])?Y=Rt[z][G]:Y=Rt[z],ft=!0):bt.isWebGL2&&E.samples>0&&I.useMultisampledRTT(E)===!1?Y=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?Y=Rt[G]:Y=Rt,S.copy(E.viewport),D.copy(E.scissor),W=E.scissorTest}else S.copy(J).multiplyScalar(Z).floor(),D.copy(K).multiplyScalar(Z).floor(),W=_t;if(dt.bindFramebuffer(k.FRAMEBUFFER,Y)&&bt.drawBuffers&&F&&dt.drawBuffers(E,Y),dt.viewport(S),dt.scissor(D),dt.setScissorTest(W),ft){let At=Nt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,G)}else if(xt){let At=Nt.get(E.texture),Vt=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,G||0,Vt)}T=-1},this.readRenderTargetPixels=function(E,z,G,F,Y,ft,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(ut=ut[xt]),ut){dt.bindFramebuffer(k.FRAMEBUFFER,ut);try{let At=E.texture,Vt=At.format,Rt=At.type;if(Vt!==Vn&&kt.convert(Vt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=Rt===yn&&(at.has("EXT_color_buffer_half_float")||bt.isWebGL2&&at.has("EXT_color_buffer_float"));if(Rt!==Ai&&kt.convert(Rt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Rt===wi&&(bt.isWebGL2||at.has("OES_texture_float")||at.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-F&&G>=0&&G<=E.height-Y&&k.readPixels(z,G,F,Y,kt.convert(Vt),kt.convert(Rt),ft)}finally{let At=M!==null?Nt.get(M).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,At)}}},this.copyFramebufferToTexture=function(E,z,G=0){let F=Math.pow(2,-G),Y=Math.floor(z.image.width*F),ft=Math.floor(z.image.height*F);I.setTexture2D(z,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,E.x,E.y,Y,ft),dt.unbindTexture()},this.copyTextureToTexture=function(E,z,G,F=0){let Y=z.image.width,ft=z.image.height,xt=kt.convert(G.format),ut=kt.convert(G.type);I.setTexture2D(G,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment),z.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,E.x,E.y,Y,ft,xt,ut,z.image.data):z.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,E.x,E.y,z.mipmaps[0].width,z.mipmaps[0].height,xt,z.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,F,E.x,E.y,xt,ut,z.image),F===0&&G.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G,F,Y=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=E.max.x-E.min.x+1,xt=E.max.y-E.min.y+1,ut=E.max.z-E.min.z+1,At=kt.convert(F.format),Vt=kt.convert(F.type),Rt;if(F.isData3DTexture)I.setTexture3D(F,0),Rt=k.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)I.setTexture2DArray(F,0),Rt=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Dt=k.getParameter(k.UNPACK_ROW_LENGTH),ne=k.getParameter(k.UNPACK_IMAGE_HEIGHT),fe=k.getParameter(k.UNPACK_SKIP_PIXELS),se=k.getParameter(k.UNPACK_SKIP_ROWS),he=k.getParameter(k.UNPACK_SKIP_IMAGES),ue=G.isCompressedTexture?G.mipmaps[Y]:G.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,E.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,E.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?k.texSubImage3D(Rt,Y,z.x,z.y,z.z,ft,xt,ut,At,Vt,ue.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Rt,Y,z.x,z.y,z.z,ft,xt,ut,At,ue.data)):k.texSubImage3D(Rt,Y,z.x,z.y,z.z,ft,xt,ut,At,Vt,ue),k.pixelStorei(k.UNPACK_ROW_LENGTH,Dt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ne),k.pixelStorei(k.UNPACK_SKIP_PIXELS,fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,se),k.pixelStorei(k.UNPACK_SKIP_IMAGES,he),Y===0&&F.generateMipmaps&&k.generateMipmap(Rt),dt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){C=0,R=0,M=null,dt.reset(),b.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sl?"display-p3":"srgb",e.unpackColorSpace=we.workingColorSpace===la?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===re?Ki:bf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ki?re:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},qc=class extends yr{};qc.prototype.isWebGL1Renderer=!0;var Zo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Jo=class extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new oe,ju=new oe,bo=[],tf=new hi,jv=new oe,lr=new Ct,hr=new Ii,ge=class extends Ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),tf.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),hr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),ju.multiplyMatrices(i,As),lr.matrixWorld=ju,lr.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){let c=bo[o];c.instanceId=r,c.object=this,e.push(c)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ts=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ef=new N,nf=new N,sf=new oe,Mc=new ko,wo=new Ii,Mr=class extends nn{constructor(t=new Ee,e=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ef.fromBufferAttribute(e,s-1),nf.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ef.distanceTo(nf);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;sf.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new N,u=new N,f=new N,d=new N,h=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,w=y-1;_<w;_+=h){let C=g.getX(_),R=g.getX(_+1);if(l.fromBufferAttribute(p,C),u.fromBufferAttribute(p,R),Mc.distanceSqToSegment(l,u,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,w=y-1;_<w;_+=h){if(l.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),Mc.distanceSqToSegment(l,u,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},rf=new N,of=new N,$o=class extends Mr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rf.fromBufferAttribute(e,s),of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rf.distanceTo(of);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Se=class extends Ln{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new N,s=[],r=[],o=[],a=new N,c=new oe;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(je(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Er=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new St,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Er{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var To=new N,Ec=new wl,Sc=new wl,bc=new wl,Zc=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),l=To);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ec.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,x,p),Sc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,x,p),bc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Sc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),bc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(Ec.calc(c),Sc.calc(c),bc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function af(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ty(n,t){let e=1-n;return e*e*t}function ey(n,t){return 2*(1-n)*n*t}function ny(n,t){return n*n*t}function pr(n,t,e,i){return ty(n,t)+ey(n,e)+ny(n,i)}function iy(n,t){let e=1-n;return e*e*e*t}function sy(n,t){let e=1-n;return 3*e*e*n*t}function ry(n,t){return 3*(1-n)*n*n*t}function oy(n,t){return n*n*n*t}function mr(n,t,e,i,s){return iy(n,t)+sy(n,e)+ry(n,i)+oy(n,s)}var Ko=class extends Dn{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends Dn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y),mr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Dn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Dn{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends Dn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y),pr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(af(a,c.x,l.x,u.x,f.x),af(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Zc,CubicBezierCurve:Ko,CubicBezierCurve3:Jc,EllipseCurve:Er,LineCurve:Qo,LineCurve3:$c,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Kc,SplineCurve:ta}),jc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this}},ti=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qo(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jo(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ko(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Er(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class n extends Ee{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,f=new N,d=new St,h=new N,g=new N,x=new N,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-p,h.z=m*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let y=0;y<=e;y++){let _=i+y*u*s,w=Math.sin(_),C=Math.cos(_);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*w,f.y=t[R].y,f.z=t[R].x*C,o.push(f.x,f.y,f.z),d.x=y/e,d.y=R/(t.length-1),a.push(d.x,d.y);let M=c[3*R+0]*w,T=c[3*R+1],v=c[3*R+0]*C;l.push(M,T,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let w=_+y*t.length,C=w,R=w+t.length,M=w+t.length+1,T=w+1;r.push(C,R,T),r.push(M,T,R)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},es=class n extends Di{constructor(t=1,e=1,i=4,s=8){let r=new ti;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Sr=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,u=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=i+f/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],g=0,x=[],p=i/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(h,2));function y(){let w=new N,C=new N,R=0,M=(e-t)/i;for(let T=0;T<=r;T++){let v=[],S=T/r,D=S*(e-t)+t;for(let W=0;W<=s;W++){let $=W/s,P=$*c+a,U=Math.sin(P),H=Math.cos(P);C.x=D*U,C.y=-S*i+p,C.z=D*H,f.push(C.x,C.y,C.z),w.set(U,M,H).normalize(),d.push(w.x,w.y,w.z),h.push($,1-S),v.push(g++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let S=x[v][T],D=x[v+1][T],W=x[v+1][T+1],$=x[v][T+1];u.push(S,D,$),u.push(D,W,$),R+=6}l.addGroup(m,R,0),m+=R}function _(w){let C=g,R=new St,M=new N,T=0,v=w===!0?t:e,S=w===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,p*S,0),d.push(0,S,0),h.push(.5,.5),g++;let D=g;for(let W=0;W<=s;W++){let P=W/s*c+a,U=Math.cos(P),H=Math.sin(P);M.x=v*H,M.y=p*S,M.z=v*U,f.push(M.x,M.y,M.z),d.push(0,S,0),R.x=U*.5+.5,R.y=H*.5*S+.5,h.push(R.x,R.y),g++}for(let W=0;W<s;W++){let $=C+W,P=D+W;w===!0?u.push(P,P+1,$):u.push(P+1,P,$),T+=3}l.addGroup(m,T,w===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class n extends Te{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ae=class extends ti{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ti().fromJSON(s))}return this}},ay={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Nf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,h;if(i&&(r=fy(n,t,r,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let g=e;g<s;g+=e)f=n[g],d=n[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return br(r,o,e,a,c,h,0),o}};function Nf(n,t,e,i,s){let r,o;if(s===Sy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=cf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=cf(r,n[r],n[r+1],o);return o&&fa(o,o.next)&&(Tr(o),o=o.next),o}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fa(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function br(n,t,e,i,s,r,o){if(!n)return;!o&&r&&xy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ly(n,i,s,r):cy(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Tr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=hy(ns(n),t,e),br(n,t,e,i,s,r,2)):o===2&&uy(n,t,e,i,s,r):br(ns(n),t,e,i,s,r,1);break}}}function cy(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Is(s,a,r,c,o,l,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ly(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,h=a<c?a<l?a:l:c<l?c:l,g=u<f?u<d?u:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,p=u>f?u>d?u:d:f>d?f:d,m=tl(h,g,t,e,i),y=tl(x,p,t,e,i),_=n.prevZ,w=n.nextZ;for(;_&&_.z>=m&&w&&w.z<=y;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Is(a,u,c,f,l,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=h&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Is(a,u,c,f,l,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Is(a,u,c,f,l,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=y;){if(w.x>=h&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Is(a,u,c,f,l,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function hy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!fa(s,r)&&zf(s,i,i.next,r)&&wr(s,r)&&wr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Tr(i),Tr(i.next),i=n=r),i=i.next}while(i!==n);return ns(i)}function uy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yy(o,a)){let c=Of(o,a);o=ns(o,o.next),c=ns(c,c.next),br(o,t,e,i,s,r,0),br(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fy(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Nf(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(vy(l));for(s.sort(dy),r=0;r<s.length;r++)e=py(s[r],e);return e}function dy(n,t){return n.x-t.x}function py(n,t){let e=my(n,t);if(!e)return t;let i=Of(e,n);return ns(i,i.next),ns(e,e.next)}function my(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Is(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),wr(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&gy(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function gy(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function xy(n,t,e,i){let s=n;do s.z===0&&(s.z=tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_y(s)}function _y(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function vy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Is(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function yy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!My(n,t)&&(wr(n,t)&&wr(t,n)&&Ey(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||fa(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fa(n,t){return n.x===t.x&&n.y===t.y}function zf(n,t,e,i){let s=Ro(Ue(n,t,e)),r=Ro(Ue(n,t,i)),o=Ro(Ue(e,i,n)),a=Ro(Ue(e,i,t));return!!(s!==r&&o!==a||s===0&&Ao(n,e,t)||r===0&&Ao(n,i,t)||o===0&&Ao(e,n,i)||a===0&&Ao(e,t,i))}function Ao(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ro(n){return n>0?1:n<0?-1:0}function My(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wr(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function Ey(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Of(n,t){let e=new el(n.i,n.x,n.y),i=new el(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cf(n,t,e,i){let s=new el(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function el(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ri=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lf(t),hf(i,t);let o=t.length;e.forEach(lf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hf(i,e[c]);let a=ay.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var mn=class n extends Ee{constructor(t=new Ae([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:by,_,w=!1,C,R,M,T;m&&(_=m.getSpacedPoints(u),w=!0,d=!1,C=m.computeFrenetFrames(u,!1),R=new N,M=new N,T=new N),d||(p=0,h=0,g=0,x=0);let v=a.extractPoints(l),S=v.shape,D=v.holes;if(!Ri.isClockWise(S)){S=S.reverse();for(let k=0,pt=D.length;k<pt;k++){let at=D[k];Ri.isClockWise(at)&&(D[k]=at.reverse())}}let $=Ri.triangulateShape(S,D),P=S;for(let k=0,pt=D.length;k<pt;k++){let at=D[k];S=S.concat(at)}function U(k,pt,at){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(pt,at)}let H=S.length,Z=$.length;function V(k,pt,at){let bt,dt,Xt,Nt=k.x-pt.x,I=k.y-pt.y,A=at.x-k.x,nt=at.y-k.y,Mt=Nt*Nt+I*I,ot=Nt*nt-I*A;if(Math.abs(ot)>Number.EPSILON){let yt=Math.sqrt(Mt),Gt=Math.sqrt(A*A+nt*nt),zt=pt.x-I/yt,Bt=pt.y+Nt/yt,Yt=at.x-nt/Gt,ie=at.y+A/Gt,wt=((Yt-zt)*nt-(ie-Bt)*A)/(Nt*nt-I*A);bt=zt+Nt*wt-k.x,dt=Bt+I*wt-k.y;let _e=bt*bt+dt*dt;if(_e<=2)return new St(bt,dt);Xt=Math.sqrt(_e/2)}else{let yt=!1;Nt>Number.EPSILON?A>Number.EPSILON&&(yt=!0):Nt<-Number.EPSILON?A<-Number.EPSILON&&(yt=!0):Math.sign(I)===Math.sign(nt)&&(yt=!0),yt?(bt=-I,dt=Nt,Xt=Math.sqrt(Mt)):(bt=Nt,dt=I,Xt=Math.sqrt(Mt/2))}return new St(bt/Xt,dt/Xt)}let X=[];for(let k=0,pt=P.length,at=pt-1,bt=k+1;k<pt;k++,at++,bt++)at===pt&&(at=0),bt===pt&&(bt=0),X[k]=V(P[k],P[at],P[bt]);let J=[],K,_t=X.concat();for(let k=0,pt=D.length;k<pt;k++){let at=D[k];K=[];for(let bt=0,dt=at.length,Xt=dt-1,Nt=bt+1;bt<dt;bt++,Xt++,Nt++)Xt===dt&&(Xt=0),Nt===dt&&(Nt=0),K[bt]=V(at[bt],at[Xt],at[Nt]);J.push(K),_t=_t.concat(K)}for(let k=0;k<p;k++){let pt=k/p,at=h*Math.cos(pt*Math.PI/2),bt=g*Math.sin(pt*Math.PI/2)+x;for(let dt=0,Xt=P.length;dt<Xt;dt++){let Nt=U(P[dt],X[dt],bt);Pt(Nt.x,Nt.y,-at)}for(let dt=0,Xt=D.length;dt<Xt;dt++){let Nt=D[dt];K=J[dt];for(let I=0,A=Nt.length;I<A;I++){let nt=U(Nt[I],K[I],bt);Pt(nt.x,nt.y,-at)}}}let j=g+x;for(let k=0;k<H;k++){let pt=d?U(S[k],_t[k],j):S[k];w?(M.copy(C.normals[0]).multiplyScalar(pt.x),R.copy(C.binormals[0]).multiplyScalar(pt.y),T.copy(_[0]).add(M).add(R),Pt(T.x,T.y,T.z)):Pt(pt.x,pt.y,0)}for(let k=1;k<=u;k++)for(let pt=0;pt<H;pt++){let at=d?U(S[pt],_t[pt],j):S[pt];w?(M.copy(C.normals[k]).multiplyScalar(at.x),R.copy(C.binormals[k]).multiplyScalar(at.y),T.copy(_[k]).add(M).add(R),Pt(T.x,T.y,T.z)):Pt(at.x,at.y,f/u*k)}for(let k=p-1;k>=0;k--){let pt=k/p,at=h*Math.cos(pt*Math.PI/2),bt=g*Math.sin(pt*Math.PI/2)+x;for(let dt=0,Xt=P.length;dt<Xt;dt++){let Nt=U(P[dt],X[dt],bt);Pt(Nt.x,Nt.y,f+at)}for(let dt=0,Xt=D.length;dt<Xt;dt++){let Nt=D[dt];K=J[dt];for(let I=0,A=Nt.length;I<A;I++){let nt=U(Nt[I],K[I],bt);w?Pt(nt.x,nt.y+_[u-1].y,_[u-1].x+at):Pt(nt.x,nt.y,f+at)}}}ct(),It();function ct(){let k=s.length/3;if(d){let pt=0,at=H*pt;for(let bt=0;bt<Z;bt++){let dt=$[bt];Lt(dt[2]+at,dt[1]+at,dt[0]+at)}pt=u+p*2,at=H*pt;for(let bt=0;bt<Z;bt++){let dt=$[bt];Lt(dt[0]+at,dt[1]+at,dt[2]+at)}}else{for(let pt=0;pt<Z;pt++){let at=$[pt];Lt(at[2],at[1],at[0])}for(let pt=0;pt<Z;pt++){let at=$[pt];Lt(at[0]+H*u,at[1]+H*u,at[2]+H*u)}}i.addGroup(k,s.length/3-k,0)}function It(){let k=s.length/3,pt=0;vt(P,pt),pt+=P.length;for(let at=0,bt=D.length;at<bt;at++){let dt=D[at];vt(dt,pt),pt+=dt.length}i.addGroup(k,s.length/3-k,1)}function vt(k,pt){let at=k.length;for(;--at>=0;){let bt=at,dt=at-1;dt<0&&(dt=k.length-1);for(let Xt=0,Nt=u+p*2;Xt<Nt;Xt++){let I=H*Xt,A=H*(Xt+1),nt=pt+bt+I,Mt=pt+dt+I,ot=pt+dt+A,yt=pt+bt+A;qt(nt,Mt,ot,yt)}}}function Pt(k,pt,at){c.push(k),c.push(pt),c.push(at)}function Lt(k,pt,at){Et(k),Et(pt),Et(at);let bt=s.length/3,dt=y.generateTopUV(i,s,bt-3,bt-2,bt-1);Wt(dt[0]),Wt(dt[1]),Wt(dt[2])}function qt(k,pt,at,bt){Et(k),Et(pt),Et(bt),Et(pt),Et(at),Et(bt);let dt=s.length/3,Xt=y.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Wt(Xt[0]),Wt(Xt[1]),Wt(Xt[3]),Wt(Xt[1]),Wt(Xt[2]),Wt(Xt[3])}function Et(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function Wt(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return wy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qc[s.type]().fromJSON(s)),new n(i,t.options)}},by={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new St(r,o),new St(a,c),new St(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],h=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-f),new St(d,1-g),new St(x,1-m)]:[new St(a,1-c),new St(u,1-f),new St(h,1-g),new St(p,1-m)]}};function wy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Un=class n extends Ee{constructor(t=new Ae([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function l(u){let f=s.length/3,d=u.extractPoints(e),h=d.shape,g=d.holes;Ri.isClockWise(h)===!1&&(h=h.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];Ri.isClockWise(y)===!0&&(g[p]=y.reverse())}let x=Ri.triangulateShape(h,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];h=h.concat(y)}for(let p=0,m=h.length;p<m;p++){let y=h[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=x.length;p<m;p++){let y=x[p],_=y[0]+f,w=y[1]+f,C=y[2]+f;i.push(_,w,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ty(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Ty(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Mn=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new N,d=new N,h=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let y=[],_=m/i,w=0;m===0&&o===0?w=.5/e:m===i&&c===Math.PI&&(w=-.5/e);for(let C=0;C<=e;C++){let R=C/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(R+w,1-_),y.push(l++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=u[m][y+1],w=u[m][y],C=u[m+1][y],R=u[m+1][y+1];(m!==0||o>0)&&h.push(_,w,R),(m!==i-1||c<Math.PI)&&h.push(w,C,R)}this.setIndex(h),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var na=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ia=class extends mt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var is=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Co(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-i;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,c=2*i-e;break;case uu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-h)*p+(1.5+h)*x+.5*g,w=h*p-h*x;for(let C=0;C!==a;++C)r[C]=m*o[u+C]+y*o[l+C]+_*o[c+C]+w*o[f+C];return r}},il=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},sl=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ay(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Lo;var ss=class extends Wn{};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Io;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Wn{};rl.prototype.ValueTypeName="color";var ol=class extends Wn{};ol.prototype.ValueTypeName="number";var al=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ne.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ar=class extends Wn{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.DefaultInterpolation=Lo;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Wn{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Io;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Wn{};cl.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},Ry=new ll,hl=class{constructor(t){this.manager=t!==void 0?t:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},sa=class extends Rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wc=new oe,uf=new N,ff=new N,ra=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var df=new oe,ur=new N,Tc=new N,ul=class extends ra{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),i.position.copy(ur),Tc.copy(i.position),Tc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tc),i.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),df.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df)}},os=class extends Rr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ul}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fl=class extends ra{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var aa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=pf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function pf(){return(typeof performance=="undefined"?Date:performance).now()}var Tl="\\[\\]\\.:\\/",Cy=new RegExp("["+Tl+"]","g"),Al="[^"+Tl+"]",Py="[^"+Tl.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Al),Ly=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Ny=new RegExp("^"+Iy+Ly+Dy+Uy+"$"),zy=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(t){let e=Ny.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=dl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DE=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);var $e={x:30,z:30,half:10,h:16},Ir={x:30,z:46},Gf={x:210,z:137},Vf={x0:-180,x1:60,z0:-180,z1:180},Lr={x0:60,x1:360,z0:-120,z1:540};function Ws(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rl=(n,t)=>Math.round(n*100)+","+Math.round(t*100),Oy=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0};function Fy(n){let t=n.slice().sort((r,o)=>r.x-o.x||r.z-o.z),e=(r,o,a)=>(o.x-r.x)*(a.z-r.z)-(o.z-r.z)*(a.x-r.x),i=[],s=[];for(let r of t){for(;i.length>=2&&e(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return i.pop(),s.pop(),i.concat(s)}function Pr(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=t*o.x+e*o.z-i,l=t*a.x+e*a.z-i;if(c<=0&&s.push(o),c<0&&l>0||c>0&&l<0){let u=c/(c-l);s.push({x:o.x+(a.x-o.x)*u,z:o.z+(a.z-o.z)*u})}}return s}function Ff(n,t,e,i,s){let r=n;return r=Pr(r,1,0,e),r=Pr(r,-1,0,-t),r=Pr(r,0,1,s),r=Pr(r,0,-1,-i),r}function da(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i.x*s.z-s.x*i.z}return t/2}function Cl(n){let t=0,e=0;for(let i of n)t+=i.x,e+=i.z;return{x:t/n.length,z:e/n.length}}function Wf(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s)||1;return(i*(e.z-n.z)-s*(e.x-n.x))/r}function pa(n,t,e=0){for(let i=0;i<n.length;i++)if(Wf(n[i],n[(i+1)%n.length],t)<e)return!1;return!0}function Hy(n,t,e){let i=-1e5,s=1e5;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=a.x-o.x,l=a.z-o.z,u=c*(t.z-o.z)-l*(t.x-o.x),f=c*e.z-l*e.x;if(Math.abs(f)<1e-12){if(u<0)return null;continue}let d=-u/f;f>0?i=Math.max(i,d):s=Math.min(s,d)}return s>i?[i,s]:null}function By(n,t,e){for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=r.x-s.x,a=r.z-s.z,c=o*(t.z-s.z)-a*(t.x-s.x),l=o*e.z-a*e.x;if(Math.abs(c)<.01&&Math.abs(l)<1e-9)return!0}return!1}function Hf(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e].x-n[e-1].x,n[e].z-n[e-1].z));return t}function Bf(n,t,e){let i=n.length;e=Math.max(0,Math.min(t[i-1],e));let s=0,r=i-1;for(;r-s>1;){let h=s+r>>1;t[h]<=e?s=h:r=h}let o=n[s],a=n[Math.min(s+1,i-1)],c=t[Math.min(s+1,i-1)]-t[s]||1,l=(e-t[s])/c,u=a.x-o.x,f=a.z-o.z,d=Math.hypot(u,f)||1;return{x:o.x+u*l,z:o.z+f*l,tx:u/d,tz:f/d}}function kf(n,t,e){let i={x:n[0].x,z:n[0].z,s:0,d:1/0};for(let s=0;s+1<n.length;s++){let r=n[s],o=n[s+1],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c||1,u=Math.max(0,Math.min(1,((e.x-r.x)*a+(e.z-r.z)*c)/l)),f=r.x+a*u,d=r.z+c*u,h=Math.hypot(e.x-f,e.z-d);h<i.d&&(i={x:f,z:d,s:t[s]+Math.hypot(f-r.x,d-r.z),d:h})}return i}function ky(n,t){let e=i=>Math.hypot(Math.max(i.x0-n,0,n-i.x1),Math.max(i.z0-t,0,t-i.z1));return Math.min(e(Vf),e(Lr))}function ce(n,t){let e=Math.max(0,Math.min(1,(ky(n,t)-20)/60)),i=e*e*(3-2*e);return i<=0?0:(1.6*Math.sin(n*.0062+.7)*Math.cos(t*.0049+1.9)+1.1*Math.sin((n+t)*.0093+2.3)+.7*Math.cos((n-1.3*t)*.0117+.4))*i}function Xf(n=20260612){let t=Ws(n),e=[];for(let M=0;M<40;M++){let T=M/40*Math.PI*2+(t()-.5)*.08,v=395+30*Math.sin(3*T+1.3)+18*Math.sin(5*T+.4)+8*Math.sin(9*T+2.1);e.push({x:Math.cos(T)*v,z:Math.sin(T)*v})}let i=[[-180,-180],[60,-180],[60,180],[-180,180],[60,-120],[360,-120],[360,540],[60,540]];for(let[M,T]of i){let v=Math.hypot(M,T)||1;e.push({x:M+M/v*34,z:T+T/v*34})}let s=Fy(e),r=1e4,o=[];for(let[M,T]of[[Vf,"centre"],[Lr,"society"]])o.push({poly:Ff(s,M.x0,M.x1,M.z0,M.z1),pinned:T});let a=[[-r,-180,-r,r],[-180,60,180,r],[-180,60,-r,-180],[60,360,540,r],[60,360,-r,-120],[360,r,-r,r]];for(let M of a){let T=Ff(s,...M);if(T.length<3||Math.abs(da(T))<2e3)continue;let v=Math.abs(da(T)),S=Math.min(...T.map(H=>H.x)),D=Math.max(...T.map(H=>H.x)),W=Math.min(...T.map(H=>H.z)),$=Math.max(...T.map(H=>H.z)),P=Math.max(1,Math.round(v/4e4)),U=[];for(let H=0;H<2e3&&U.length<P;H++){let Z=S+t()*(D-S),V=W+t()*($-W);pa(T,{x:Z,z:V},12)&&(U.some(X=>Math.hypot(X.x-Z,X.z-V)<75)||U.push({x:Z,z:V}))}U.length===0&&U.push(Cl(T));for(let H=0;H<U.length;H++){let Z=U[H],V=T;for(let X=0;X<U.length;X++){if(X===H)continue;let J=U[X];if(V=Pr(V,J.x-Z.x,J.z-Z.z,(J.x*J.x+J.z*J.z-Z.x*Z.x-Z.z*Z.z)/2),V.length<3)break}V.length>=3&&Math.abs(da(V))>=4e3&&o.push({poly:V,pinned:null})}}o.forEach((M,T)=>{M.id=T});for(let M of o){let T=Cl(M.poly);if(M.area=Math.abs(da(M.poly)),M.pinned)M.frame={ox:0,oz:0,a:0,s:60};else{let S=(t()-.5)*.7,D=50+t()*24,W=D/2;M.frame={ox:T.x-W*(Math.cos(S)-Math.sin(S)),oz:T.z-W*(Math.sin(S)+Math.cos(S)),a:S,s:D}}let v=Math.hypot(T.x,T.z);M.pinned==="centre"?M.district="old":M.pinned==="society"?M.district="society":v<230?M.district=t()<.4?"market":"core":v<330?M.district=t()<.5?"residential":"market":M.district=t()<.5?"industrial":"residential"}let c=M=>{let T=Cl(M.poly);return Math.hypot(T.x,T.z)},l=o.filter(M=>!M.pinned).sort((M,T)=>c(M)-c(T));for(let M of l.slice(0,2))M.district="core";let u=[],f=new Set;for(let M of o)for(let T of M.poly){let v=Rl(T.x,T.z);f.has(v)||(f.add(v),u.push(T))}let d=new Map,h=(M,T)=>{let v=Rl(M.x,M.z),S=Rl(T.x,T.z);return v<S?v+"|"+S:S+"|"+v};for(let M of o){M.arts=[];for(let T=0;T<M.poly.length;T++){let v=M.poly[T],S=M.poly[(T+1)%M.poly.length],D=Math.hypot(S.x-v.x,S.z-v.z),W=[];for(let P of u){let U=((P.x-v.x)*(S.x-v.x)+(P.z-v.z)*(S.z-v.z))/(D*D);if(U<=1e-6||U>=1-1e-6)continue;let H=v.x+(S.x-v.x)*U,Z=v.z+(S.z-v.z)*U;Math.hypot(P.x-H,P.z-Z)<.05&&W.push({t:U,p:P})}W.sort((P,U)=>P.t-U.t);let $=[v,...W.map(P=>P.p),S];for(let P=0;P+1<$.length;P++){let U=$[P],H=$[P+1],Z=h(U,H);if(!d.has(Z)){let V=Math.hypot(H.x-U.x,H.z-U.z),X=Ws(Oy(Z)),J=Math.max(1,Math.floor(V/30)),K=-(H.z-U.z)/V,_t=(H.x-U.x)/V,j=M.pinned?0:Math.min(2,V*.03),ct=[U];for(let It=1;It<J;It++){let vt=It/J,Pt=(X()-.5)*2*j;ct.push({x:U.x+(H.x-U.x)*vt+K*Pt,z:U.z+(H.z-U.z)*vt+_t*Pt})}ct.push(H),d.set(Z,{a:U,b:H,pts:ct,cum:Hf(ct),nodes:[]})}M.arts.push(d.get(Z))}}}let g=[],x=new Map,p=(M,T)=>{let v=Math.floor(M/2),S=Math.floor(T/2);for(let $=-1;$<=1;$++)for(let P=-1;P<=1;P++){let U=x.get(v+$+","+(S+P));if(U){for(let H of U)if(Math.hypot(g[H].x-M,g[H].z-T)<1.2)return H}}let D=g.length;g.push({x:M,z:T,out:[]});let W=v+","+S;return x.has(W)||x.set(W,[]),x.get(W).push(D),D};for(let M of d.values())M.nodes.push({s:0,id:p(M.a.x,M.a.z)}),M.nodes.push({s:M.cum[M.cum.length-1],id:p(M.b.x,M.b.z)});let m=(M,T)=>{let v=Bf(M.pts,M.cum,T),S=p(v.x,v.z);return M.nodes.some(D=>D.id===S)||M.nodes.push({s:T,id:S}),S},y=[];for(let M of o){if(M.pinned==="society")continue;let{ox:T,oz:v,a:S,s:D}=M.frame,W={x:Math.cos(S),z:Math.sin(S)},$={x:-Math.sin(S),z:Math.cos(S)},P={x:T,z:v},U=Math.max(...M.poly.map(V=>Math.hypot(V.x-T,V.z-v)))+D,H=Math.ceil(U/D)+1,Z=[];for(let V=-H;V<=H;V++)for(let X of["u","v"]){let J=X==="u"?{x:P.x+V*D*W.x,z:P.z+V*D*W.z}:{x:P.x+V*D*$.x,z:P.z+V*D*$.z},K=X==="u"?$:W;if(By(M.poly,J,K))continue;let _t=Hy(M.poly,J,K);!_t||_t[1]-_t[0]<30||Z.push({fam:X,k:V,P0:J,D:K,t0:_t[0],t1:_t[1],params:[]})}for(let V of Z)for(let X of[V.t0,V.t1]){let J={x:V.P0.x+V.D.x*X,z:V.P0.z+V.D.z*X},K=null;for(let _t of M.arts){let j=kf(_t.pts,_t.cum,J);(!K||j.d<K.nr.d)&&(K={art:_t,nr:j})}V.params.push({id:m(K.art,K.nr.s),t:0})}for(let V of Z)for(let X of Z){if(V.fam!=="u"||X.fam!=="v")continue;let J=P.x+V.k*D*W.x+X.k*D*$.x,K=P.z+V.k*D*W.z+X.k*D*$.z,_t=X.k*D,j=V.k*D;if(_t<V.t0||_t>V.t1||j<X.t0||j>X.t1||!pa(M.poly,{x:J,z:K},.5))continue;let ct=p(J,K);V.params.push({id:ct,t:0}),X.params.push({id:ct,t:0})}for(let V of Z){for(let J of V.params){let K=g[J.id];J.t=(K.x-V.P0.x)*V.D.x+(K.z-V.P0.z)*V.D.z}V.params.sort((J,K)=>J.t-K.t);let X=[];for(let J of V.params)(!X.length||X[X.length-1].id!==J.id)&&X.push(J);for(let J=0;J+1<X.length;J++)y.push({a:X[J].id,b:X[J+1].id,cls:"street",pts:[g[X[J].id],g[X[J+1].id]]})}}for(let M of d.values()){M.nodes.sort((v,S)=>v.s-S.s);let T=[];for(let v of M.nodes)(!T.length||T[T.length-1].id!==v.id)&&T.push(v);for(let v=0;v+1<T.length;v++){let S=T[v].s,D=T[v+1].s,W=[g[T[v].id]];for(let $=0;$<M.pts.length;$++)M.cum[$]>S+.01&&M.cum[$]<D-.01&&W.push(M.pts[$]);W.push(g[T[v+1].id]),y.push({a:T[v].id,b:T[v+1].id,cls:"avenue",pts:W})}}let _=[];for(let M of y){if(M.a===M.b)continue;let T=M.pts.map(D=>({x:D.x,z:D.z})),v=Hf(T),S=v[v.length-1];S<1||_.push({id:_.length,a:M.a,b:M.b,cls:M.cls,pts:T,cum:v,len:S,w:M.cls==="avenue"?7*2:6*2})}for(let M of g)M.out=[];for(let M of _)g[M.a].out.push(M.id),g[M.b].out.push(M.id);let w=[];for(let M of o){if(M.pinned==="society")continue;let{ox:T,oz:v,a:S,s:D}=M.frame,W=Math.cos(S),$=Math.sin(S),P=(V,X)=>({x:T+V*W-X*$,z:v+V*$+X*W}),U=(M.pinned?10:12)-.05,H=Math.max(...M.poly.map(V=>Math.hypot(V.x-T,V.z-v)))+D,Z=Math.ceil(H/D)+1;for(let V=-Z;V<Z;V++)for(let X=-Z;X<Z;X++){let J=V*D+10,K=(V+1)*D-10,_t=X*D+10,j=(X+1)*D-10,ct=!1;for(let Et=0;Et<12;Et++){let k=[P(J,_t),P(K,_t),P(K,j),P(J,j)].map(pt=>!pa(M.poly,pt,U));if(!k.some(Boolean)){ct=!0;break}if(k[0]&&(J+=2,_t+=2),k[1]&&(K-=2,_t+=2),k[2]&&(K-=2,j-=2),k[3]&&(J+=2,j-=2),K-J<14||j-_t<14)break}if(!ct)continue;if(M.pinned==="centre"&&V===0&&X===0){w.push({id:w.length,cell:M.id,district:"old",kind:"hospital",park:!1,ox:0,oz:0,a:0,cu:$e.x,cv:$e.z,hu:$e.half,hv:$e.half});continue}let It=t(),vt=!M.pinned&&t()<(M.district==="outer"||M.district==="residential"?.2:.1),Pt=(J+K)/2,Lt=(_t+j)/2,qt=vt||It<.5?[[J,K,_t,j]]:It<.75?[[J,Pt-2,_t,j],[Pt+2,K,_t,j]]:[[J,K,_t,Lt-2],[J,K,Lt+2,j]];for(let[Et,Wt,k,pt]of qt)Wt-Et<10||pt-k<10||w.push({id:w.length,cell:M.id,district:M.district,kind:vt?"park":"lot",park:vt,ox:T,oz:v,a:S,cu:(Et+Wt)/2,cv:(k+pt)/2,hu:(Wt-Et)/2,hv:(pt-k)/2})}}let C=0;for(let M of w){if(C>=2)break;M.district==="outer"&&!M.park&&M.hu>12&&M.hv>12&&(M.kind="temple",M.hu=8,M.hv=8,C++)}let R={x0:Math.min(...s.map(M=>M.x)),x1:Math.max(...s.map(M=>M.x)),z0:Math.min(...s.map(M=>M.z)),z1:Math.max(...s.map(M=>M.z))};return{seed:n,outline:s,bounds:R,cells:o,nodes:g,pieces:_,lots:w,pointOn(M,T){let v=Bf(M.pts,M.cum,T);return{x:v.x,z:v.z,tx:v.tx,tz:v.tz}},nearestRoad(M,T,v){let S=null;for(let D of _){if(v&&!v(D))continue;let W=kf(D.pts,D.cum,{x:M,z:T});(!S||W.d<S.d)&&(S={piece:D,s:W.s,d:W.d,x:W.x,z:W.z})}return S},next(M,T,v){let S=T>0?M.b:M.a,D=g[S].out.filter(U=>U!==M.id),W=D.length?D[Math.floor(v()*D.length)]:M.id,$=_[W],P=$.a===S?1:-1;return{piece:$,dir:P,s:P>0?0:$.len}},inside(M,T,v=0){return pa(s,{x:M,z:T},v)},clamp(M,T=3){for(let v=0;v<2;v++)for(let S=0;S<s.length;S++){let D=s[S],W=s[(S+1)%s.length],$=Wf(D,W,M);if($<T){let P=W.x-D.x,U=W.z-D.z,H=Math.hypot(P,U)||1;M.x+=-U/H*(T-$),M.z+=P/H*(T-$)}}return M},groundY:ce}}var Gy=.16,qf=.35,Xs=9;function Pl(){return{p:[],uv:[],idx:[],n:0}}function Yf(n,t,e){let i=n.n;for(let s=0;s<t.length;s++)n.p.push(t[s][0],t[s][1],t[s][2],e[s][0],e[s][1],e[s][2]),n.uv.push(t[s][3],t[s][4],e[s][3],e[s][4]);for(let s=0;s+1<t.length;s++){let r=i+2*s,o=r+1,a=r+2,c=r+3;n.idx.push(r,a,o,o,a,c)}n.n+=2*t.length}function Vy(n,t,e,i,s,r=18){let o=n.n;n.p.push(t,e,i),n.uv.push(.5,.5);for(let a=0;a<=r;a++){let c=a/r*Math.PI*2;n.p.push(t+Math.cos(c)*s,e,i+Math.sin(c)*s),n.uv.push(.5+Math.cos(c)*.5,.5+Math.sin(c)*.5)}for(let a=0;a<r;a++)n.idx.push(o,o+2+a,o+1+a);n.n+=r+2}function Il(n){let t=new Ee;return t.setAttribute("position",new $t(n.p,3)),t.setAttribute("uv",new $t(n.uv,2)),t.setIndex(n.idx),t.computeVertexNormals(),t}function Zf(n,t,e,i,s,r,o,a,c,l){n.push({x:t,y:e,z:i,nx:s,nz:r,tx:o,tz:a,sx:c,sy:l})}function Jf(n,t,e){let i=Pl(),s=Pl(),r=Pl(),o=[],a=[],c=[],l=[],u=[],f=6.9,d=C=>t.nodes[C].out.length>=3;for(let C of t.pieces){let R=C.w/2,M=Math.max(2,Math.ceil(C.len/2)),T=[];for(let U=0;U<=M;U++){let H=U/M*C.len,Z=t.pointOn(C,H);T.push({x:Z.x,z:Z.z,tx:Z.tx,tz:Z.tz,s:H})}let v=[],S=[];for(let U of T){let H=-U.tz,Z=U.tx,V=ce(U.x,U.z)+.03;v.push([U.x+H*R,V,U.z+Z*R,U.s/8,R/6]),S.push([U.x-H*R,V,U.z-Z*R,U.s/8,-R/6])}Yf(i,v,S);let D=d(C.a),W=d(C.b),$=D?Xs:0,P=C.len-(W?Xs:0);if(P-$>2){let U=Math.max(2,Math.ceil((P-$)/2));for(let H of[1,-1]){let Z=[],V=[];for(let X=0;X<=U;X++){let J=$+X/U*(P-$),K=t.pointOn(C,J),_t=-K.tz*H,j=K.tx*H,ct=ce(K.x,K.z)+Gy;Z.push([K.x+_t*R,ct,K.z+j*R,0,0]),V.push([K.x+_t*(R+qf),ct,K.z+j*(R+qf),1,0])}Yf(s,Z,V)}}if(C.cls==="avenue"&&C.len>24)for(let U=Xs+2;U<C.len-Xs-2;U+=8){let H=t.pointOn(C,U);Zf(o,H.x,ce(H.x,H.z)+.05,H.z,-H.tz,H.tx,H.tx,H.tz,.22,3)}if(C.len>40)for(let U=Xs+12;U<C.len-Xs-12;U+=26)for(let H of[1,-1]){let Z=t.pointOn(C,U),V=R+2.2;l.push([Z.x-Z.tz*V*H,Z.z+Z.tx*V*H])}if(C.len>30)for(let U of[1,-1]){let H=R+2.2;for(let Z=0;Z+10<=C.len;Z+=10){let V=t.pointOn(C,Z),X=t.pointOn(C,Z+10);u.push(V.x-V.tz*H*U,f+ce(V.x,V.z),V.z+V.tx*H*U,X.x-X.tz*H*U,f+ce(X.x,X.z),X.z+X.tx*H*U)}}}for(let C of t.nodes){if(!C.out.length)continue;let R=0;for(let M of C.out)R=Math.max(R,t.pieces[M].w/2);if(Vy(r,C.x,ce(C.x,C.z)+.035,C.z,R+.3),!(C.out.length<3)){for(let M of C.out){let T=t.pieces[M],S=T.a===C.id?10:T.len-10;if(T.len<24)continue;let D=t.pointOn(T,S),W=T.w/2,$=-D.tz,P=D.tx;for(let U=0;U<6;U++){let H=(U-2.5)*1.1,Z=D.x+D.tx*H,V=D.z+D.tz*H;Zf(a,Z,ce(Z,V)+.04,V,$,P,D.tx,D.tz,W*1.7,.55)}}for(let M of[-1,1])for(let T of[-1,1])c.push([C.x+M*7.6,C.z+T*7.6])}}let h=(C,R,M=!1)=>{let T=new Ct(C,R);return T.receiveShadow=!0,T.castShadow=M,n.add(T),T};h(Il(i),e.asphalt),h(Il(r),e.asphalt),h(Il(s),e.kerb,!0);let g=new ze(1,1),x=new Ne,p=new N,m=new N,y=new oe,_=(C,R)=>{let M=new ge(g,C,R.length);return R.forEach((T,v)=>{y.makeBasis(new N(T.nx,0,T.nz),new N(T.tx,0,T.tz),new N(0,1,0)),x.setFromRotationMatrix(y),p.set(T.x,T.y,T.z),m.set(T.sx,T.sy,1),y.compose(p,x,m),M.setMatrixAt(v,y)}),M.receiveShadow=!0,n.add(M),M};_(e.paint,o),_(e.zebra,a);let w=new Ee;return w.setAttribute("position",new $t(u,3)),n.add(new $o(w,new ts({color:1907997}))),{lampSpots:c,treeSpots:l}}var Ll=new Kt(1,1,1),Dl=new Te(1,1,1,20),$f=new jn,Kf=new Ne,Qf=new oe,Wy=new N,Xy=new N,qy=new Ut,jf=.045;function Ul(n,t,e){return{x:n.wx+t*Math.cos(n.a)-e*Math.sin(n.a),z:n.wz+t*Math.sin(n.a)+e*Math.cos(n.a)}}function qs(n,t,e,i){if(!e.length)return;let s=new mt({color:16777215,roughness:.75}),r=new ge(t,s,e.length);e.forEach((o,a)=>{$f.set(o.tilt||0,o.turn||0,0,"YXZ"),Kf.setFromEuler($f),Qf.compose(Wy.set(o.p[0],o.p[1],o.p[2]),Kf,Xy.set(o.s[0],o.s[1],o.s[2])),r.setMatrixAt(a,Qf),r.setColorAt(a,qy.set(o.c))}),r.name=i,r.castShadow=!0,r.receiveShadow=!0,n.add(r)}function td(n,t){let e=Ws(7717),i=[],s=[],r=[],o=a=>a[Math.floor(e()*a.length)];for(let{lot:a,y:c}of t){let{hu:l,hv:u}=a,f=-a.a,d=h=>Ul(a,(e()*2-1)*(l-h),(e()*2-1)*(u-h));if(l>4&&u>4&&e()<.4){let h=d(2.5);i.push({p:[h.x,c+3.5,h.z],s:[.16,7,.16],c:12568011}),i.push({p:[h.x,c+6,h.z],turn:f+.4,s:[2.4,.08,.08],c:9081496}),i.push({p:[h.x,c+4.8,h.z],turn:f+.4,s:[1.7,.08,.08],c:9081496})}if(e()<.4){let h=d(2.5);i.push({p:[h.x,c+.8,h.z],s:[.12,1.6,.12],c:10133670}),r.push({p:[h.x,c+1.9,h.z],turn:e()*Math.PI*2,tilt:-.9,s:[.8,.07,.8],c:15330543})}if(e()<.3){let h=d(3);i.push({p:[h.x,c+.4,h.z],turn:f,s:[2.4,.8,1.4],c:7304314}),i.push({p:[h.x,c+1.4,h.z],turn:f,tilt:.5,s:[2.6,.1,1.4],c:1845814})}if(e()<.35){let h=d(2.5);i.push({p:[h.x,c+.35,h.z],turn:f,s:[1.3,.7,1.3],c:5988712}),s.push({p:[h.x,c+1.35,h.z],s:[.7,1.3,.7],c:o([15987697,4159672,2830132])})}if(e()<.3){let h=e()<.5,g=Math.min(8,2*(h?u:l)-3);if(g>2){let x=e()<.5?-1:1,p=e()*2-1,m=h?x*(l-1.2):p*(l-g/2-.5),y=h?p*(u-g/2-.5):x*(u-1.2),_=Ul(a,m,y);i.push({p:[_.x,c+.475,_.z],turn:f,s:h?[.05,.95,g]:[g,.95,.05],c:14672870})}}}qs(n,Ll,i,"roof-clutter"),qs(n,Dl,s,"roof-drums"),qs(n,Dl,r,"roof-dishes")}function ed(n,t,e){let i=Ws(8128),s=[],r=[],o=[],a=[3046706,7173243,1989288],c=[15909424,2781104,15262938],l=[12172995,11120822,13222576];for(let u of t.pieces){if(u.len<30)continue;let f=u.w/2;for(let d=0;d<Math.floor(u.len/40);d++){let h=12+i()*(u.len-24),g=i()<.5?-1:1,x=t.pointOn(u,h),p=-x.tz*g,m=x.tx*g,y=i();if(y<.5){let _=x.x+p*(f+1.1),w=x.z+m*(f+1.1);s.push({p:[_,ce(_,w)+.55,w],s:[.34,1.1,.34],c:a[Math.floor(i()*a.length)]})}else if(y<.72){let _=x.x+p*(f+3.4),w=x.z+m*(f+3.4);r.push({p:[_,ce(_,w)+1.4,w],turn:Math.atan2(-x.tz,x.tx),s:[4.5,2.8,.12],c:c[Math.floor(i()*c.length)]})}}}for(let u of e){if(i()>.4)continue;let f=Ul(u.lot,u.u,-u.lot.hv-.16);o.push({p:[f.x,u.base+1.1,f.z],turn:-u.lot.a,s:[u.w,2.2,.12],c:l[Math.floor(i()*l.length)]})}qs(n,Dl,s,"street-bins"),qs(n,Ll,r,"street-hoardings"),qs(n,Ll,o,"shop-shutters")}var Nl=class{constructor(){this.p=[],this.c=[],this.i=[]}shape(t,e,i){let s=this.p.length/3;t.forEach((r,o)=>{this.p.push(r[0],r[1],r[2]),this.c.push(e[0],e[1],e[2],i[o])});for(let r=1;r+1<t.length;r++)this.i.push(s,s+r,s+r+1)}mesh(t){if(!this.i.length)return;let e=new Ee;e.setAttribute("position",new $t(this.p,3)),e.setAttribute("color",new $t(this.c,4)),e.setIndex(this.i);let i=new Ct(e,new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));i.renderOrder=2,t.add(i)}};function Ui(n,t,e,i,s){let r=n.pointOn(t,e),o=r.x-r.tz*i*s,a=r.z+r.tx*i*s;return[o,ce(o,a)+jf,a]}function nd(n,t){let e=Ws(9009),i=new Nl,s=[8221282,13222836,6186608];for(let r of t.pieces){let o=r.w/2;for(let a of[1,-1]){let c=Math.max(2,Math.ceil(r.len/3));for(let l=0;l<c;l++){let u=r.len*l/c,f=r.len*(l+1)/c;i.shape([Ui(t,r,u,a,o-.45),Ui(t,r,u,a,o-.02),Ui(t,r,f,a,o-.02),Ui(t,r,f,a,o-.45)],[.1,.1,.12],[0,.35,.35,0])}for(let l=2;l<r.len-4.8;l+=2.4){if(e()<.35)continue;let u=s[Math.floor(e()*s.length)],f=.16+e()*.08;i.shape([Ui(t,r,l,a,o+.5),Ui(t,r,l,a,o+1.7),Ui(t,r,l+2.4,a,o+1.7),Ui(t,r,l+2.4,a,o+.5)],[(u>>16&255)/255,(u>>8&255)/255,(u&255)/255],[f,f,f,f])}}for(let a=0;a<Math.floor(r.len/35);a++){let c=e()*r.len,l=(e()*2-1)*(o-2.2),u=1.2+e()*1.6,f=.9+e()*1.1,d=t.pointOn(r,c),h=[];for(let g=0;g<10;g++){let x=g/10*Math.PI*2,p=Math.cos(x)*u,m=Math.sin(x)*f+l,y=d.x+d.tx*p-d.tz*m,_=d.z+d.tz*p+d.tx*m;h.push([y,ce(y,_)+jf,_])}i.shape(h,[.12,.12,.13],h.map(()=>.22))}}i.mesh(n)}var Yy=900,Dr=new _r(128,{generateMipmaps:!0,minFilter:ji}),Xn={glow:16747069,glowStrength:1.1,band:.9,horizon:16751194,horizonMix:.75,zenith:4865390,zenithMix:.55,cloud:16748362,cloudMix:.8,cloudShade:7035518,cloudShadeMix:.6},Zy=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Jy=`
precision highp float;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunCol;
uniform vec3 uSunDir;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform float uDay;
uniform float uNight;
uniform float uWarm;
uniform float uSunVis;
uniform float uTime;
uniform float uCover;
uniform vec3 uGlow;
uniform float uGlowStrength;
uniform float uBand;
varying vec3 vDir;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}
float stars(vec3 d) {
  vec3 g = floor(d * 240.0);
  float h = fract(sin(dot(g, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  return step(0.9968, h) * (0.45 + 0.55 * fract(h * 91.7));
}

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;

  // the gradient: pale at the horizon (the same colour as the fog), deeper overhead
  float up = smoothstep(0.0, 0.62, y);
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.72));

  // the sun: a wide soft glow, a tighter halo and a small disc
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 4.0) * 0.12 + pow(sd, 22.0) * 0.22) * uSunVis;
  col += uSunCol * pow(sd, 900.0) * 5.0 * uSunVis;
  // the sunset: a warm gold wash along the horizon, deepest round the sun. It blends the colour in rather than adding
  // light, so the tone mapping does not bleach it to white.
  float warmWash = uWarm * uGlowStrength * (0.2 + 0.8 * pow(sd, 2.0)) * (1.0 - smoothstep(0.0, 0.45, y));
  col = mix(col, uGlow * 1.2, clamp(warmWash, 0.0, 1.0));
  float band = uWarm * pow(sd, 2.5) * (1.0 - smoothstep(0.0, 0.4, y));
  col = mix(col, uSunCol * 0.9 + vec3(0.18, 0.05, 0.0), band * uBand);

  // clouds: noise projected onto a plane above the player, drifting slowly with the wind
  if (y > 0.0) {
    vec2 uv = d.xz / (y + 0.12) * 1.25 + uTime * vec2(0.012, 0.005);
    float dens = fbm(uv);
    float cl = smoothstep(uCover, uCover + 0.2, dens) * smoothstep(0.015, 0.2, y);
    float edge = clamp((dens - uCover) * 3.2, 0.0, 1.0);          // thin edges catch more light
    vec3 cLit = mix(uCloudShade, uCloudLit, clamp(0.5 + 0.4 * edge + 0.3 * sd, 0.0, 1.0));
    cLit = mix(cLit, uGlow * 1.1, uWarm * sd * sd * 0.6);      // at sunset the clouds by the sun take its gold
    col = mix(col, cLit, cl * 0.94);
  }

  // below the horizon, the far ground (the terrain covers the rest of the view)
  col = mix(col, uGround, 1.0 - smoothstep(-0.04, 0.01, y));

  // stars come out as the sun goes down
  col += vec3(0.82, 0.88, 1.0) * stars(d) * uNight * smoothstep(0.05, 0.3, y);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function id(n){let t={uZenith:{value:new Ut(2912194)},uHorizon:{value:new Ut(14673642)},uGround:{value:new Ut(8359794)},uSunCol:{value:new Ut(16773596)},uSunDir:{value:new N(0,1,0)},uCloudLit:{value:new Ut(16777215)},uCloudShade:{value:new Ut(11845839)},uDay:{value:1},uNight:{value:0},uWarm:{value:0},uSunVis:{value:1},uTime:{value:0},uCover:{value:.5},uGlow:{value:new Ut(Xn.glow)},uGlowStrength:{value:Xn.glowStrength},uBand:{value:Xn.band}},e=new Ye({uniforms:t,vertexShader:Zy,fragmentShader:Jy,side:We,depthWrite:!1,fog:!1,toneMapped:!0}),i=new Ct(new Mn(Yy,48,24),e);i.renderOrder=-1,i.frustumCulled=!1,i.name="sky",n.add(i),i.layers.set(1);let s=new xr(1,2e3,Dr);s.layers.set(1),n.add(s);let r=0,o=new Ut(2912194),a=new Ut(Xn.zenith),c=new Ut(725540),l=new Ut(8359794),u=new Ut(1777434),f=new Ut(Xn.horizon),d=new Ut(16777215),h=new Ut(Xn.cloud),g=new Ut(3885674),x=new Ut(11845839),p=new Ut(856608),m=new Ut(Xn.cloudShade);return{mesh:i,setLight({dir:y,sunColor:_,fogColor:w}){let C=t,R=y.y,M=D=>Math.min(1,Math.max(0,D)),T=M((R+.1)/.25),v=M(1-Math.abs(R)/.22),S=M(-R/.1);C.uSunDir.value.copy(y).normalize(),C.uDay.value=T,C.uNight.value=S,C.uWarm.value=v,C.uSunVis.value=M((R+.03)/.06),_&&C.uSunCol.value.copy(_),C.uZenith.value.copy(c).lerp(o,T).lerp(a,v*Xn.zenithMix),w&&C.uHorizon.value.copy(w).lerp(f,v*Xn.horizonMix),C.uGround.value.copy(u).lerp(l,T),C.uCloudLit.value.copy(g).lerp(d,T).lerp(h,v*Xn.cloudMix),C.uCloudShade.value.copy(p).lerp(x,T).lerp(m,v*Xn.cloudShadeMix)},tick(y){t.uTime.value+=y},updateEnv(y,_,w){r-=w,!(r>0)&&(r=.5,s.position.copy(_),s.update(y,n))}}}var ud=3.4,Oe=3.2,Ys=4,Qt=128,un=Ys*Qt,fd=Ys*ud,dd=Ys*Oe;function pd(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $y(){let n=document.createElement("canvas"),t=document.createElement("canvas");return n.width=n.height=t.width=t.height=un,{ga:n.getContext("2d"),gh:t.getContext("2d")}}var md=n=>{let t=Math.round(255*n);return`rgb(${t},${t},${t})`};function xe(n,t,e,i,s,r,o){i<=0||s<=0||(n.ga.fillStyle=r,n.ga.fillRect(t,e,i,s),n.gh.fillStyle=md(o),n.gh.fillRect(t,e,i,s))}function Ur(n,t,e,i,s){let r=n.ga.createLinearGradient(0,t,0,t+e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function Hl(n,t,e,i,s,r){xe(n,t-4,e-4,i+8,s+8,r.frame,.45),xe(n,t,e,i,s,Ur(n,e,s,r.glassTop,r.glassBottom),.2),r.mullion&&xe(n,t+i/2-1.5,e,3,s,r.frame,.4),r.transom&&xe(n,t,e+s*.6,i,2.5,r.frame,.4),xe(n,t-7,e+s+4,i+14,5,r.stone,.95),xe(n,t-6,e+s+9,i+12,3,"#6b6459",.6),xe(n,t-6,e-10,i+12,4,r.stone,.9),r.shutters&&(xe(n,t-14,e-2,8,s+4,r.shutters,.7),xe(n,t+i+6,e-2,8,s+4,r.shutters,.7)),r.ac&&(xe(n,t+3,e+s-16,24,14,"#b9c0c6",.85),xe(n,t+5,e+s-9,20,2,"#6d757c",.9))}function ga(n,t,e,i,s){xe(n,t,e+Qt-7,Qt,7,i,.95),xe(n,t,e+Qt-7,Qt,2,s,1)}function Ky(n,t,e,i){xe(n,t,e,Qt,Qt,Ur(n,e,Qt,"#8fb6cc","#1b2d3b"),.2);let s=i();s<.35?xe(n,t,e,Qt,Qt,"rgba(255,255,255,0.12)",.2):s<.6&&xe(n,t,e,Qt,Qt,"rgba(0,0,0,0.18)",.2),i()<.2&&xe(n,t+5,e+12,Qt-10,30,"#d7d0bf",.22),i()<.06&&xe(n,t+20,e+34,44,28,"#f0c878",.2),xe(n,t,e+Qt-38,Qt,32,"#2a343c",.5),xe(n,t,e+Qt-38,Qt,2,"#8c979f",.6),xe(n,t,e,5,Qt,"#2b333a",.9),xe(n,t+Qt-5,e,5,Qt,"#2b333a",.9),xe(n,t,e+Qt-40,Qt,4,"#2b333a",.9),xe(n,t,e+Qt-6,Qt,6,"#6e7880",.92)}function sd(n,t,e,i,s=!1){let r=["#e8e1d0","#ddd4c0","#efe9db","#d6cdb9","#e4d8c2"][Math.floor(i()*5)];xe(n,t,e,Qt,Qt,r,.75);for(let o=0;o<2;o++)if(i()<.45){let a=t+i()*(Qt-14),c=5+i()*9;xe(n,a,e,c,Qt-8,Ur(n,e,Qt,"rgba(70,60,44,0.22)","rgba(70,60,44,0)"),.75)}if(!s&&i()>.12){let o=i()<.55,a=o?48:36,c=o?60:50;Hl(n,t+(Qt-a)/2,e+24,a,c,{frame:i()<.5?"#f3efe6":"#3b4046",stone:"#ece6d8",glassTop:"#8fa9bc",glassBottom:"#2a3b4b",mullion:o&&i()<.6,shutters:!o&&i()<.25?"#4d6e5c":null,ac:i()<.15})}ga(n,t,e,"#cfc6b3","#f4efe4")}function rd(n,t,e,i,s=!1){xe(n,t,e,Qt,Qt,"#8e8478",.42);for(let r=0;r*8<Qt-8;r++){let o=r%2?8:0;for(let a=-o;a<Qt;a+=17){let c=i(),l=Math.max(0,a),u=Math.min(Qt,a+16),f=`rgb(${148+c*42|0},${68+c*22|0},${50+c*16|0})`;xe(n,t+l,e+r*8+1,u-l,6,f,.85)}}!s&&i()>.1&&Hl(n,t+(Qt-46)/2,e+24,46,58,{frame:"#e6e1d6",stone:"#d9cfbd",glassTop:"#6f8797",glassBottom:"#263540",mullion:i()<.5,ac:i()<.1}),ga(n,t,e,"#c7bba6","#ebe3d2")}function od(n,t,e,i,s=!1){xe(n,t,e,Qt,Qt,"#c4c9ce",.7);let r=t+9,o=e+8,a=Qt-18,c=Qt-36;if(!s){xe(n,r-3,o-3,a+6,c+6,"#4a5258",.45),xe(n,r,o,a,c,Ur(n,o,c,"#a7c2d1","#2a3d4c"),.2);for(let l=1;l<3;l++)xe(n,r+a*l/3-1.5,o,3,c,"#4a5258",.4);xe(n,r,o+c*.55,a,2,"#4a5258",.4),xe(n,r,o+c+4,a,Qt-(o+c+4)-10,"#3e4850",.55)}ga(n,t,e,"#9aa1a8","#e3e6e9")}function ad(n,t,e,i,s=!1){let r=["#c8b898","#b9a886","#d4c4a3","#bfae92"][Math.floor(i()*4)];xe(n,t,e,Qt,Qt,r,.72),xe(n,t,e,Qt,26,Ur(n,e,26,"rgba(55,46,34,0.32)","rgba(55,46,34,0)"),.7),i()<.35&&xe(n,t+i()*Qt*.6,e+Qt*.5+i()*Qt*.3,12+i()*18,10+i()*12,"rgba(80,95,80,0.28)",.6),i()<.3&&xe(n,t+i()*Qt*.7,e+i()*Qt*.5,10+i()*16,8+i()*14,"#9b8a70",.5),!s&&i()>.1&&Hl(n,t+(Qt-40)/2,e+20,40,84,{frame:"#e8e0cd",stone:"#d9cdb5",glassTop:"#7b8f8e",glassBottom:"#243033",shutters:"#3e5d4a"}),ga(n,t,e,"#9e907a","#d9cdb8")}function Qy(n){let t=n.getContext("2d").getImageData(0,0,un,un).data,e=document.createElement("canvas");e.width=e.height=un;let i=e.getContext("2d"),s=i.createImageData(un,un),r=s.data,o=(c,l)=>t[((l+un)%un*un+(c+un)%un)*4]/255,a=2.5;for(let c=0;c<un;c++)for(let l=0;l<un;l++){let u=-(o(l+1,c)-o(l-1,c))*a,f=(o(l,c+1)-o(l,c-1))*a,d=Math.sqrt(u*u+f*f+1),h=(c*un+l)*4;r[h]=(u/d*.5+.5)*255,r[h+1]=(f/d*.5+.5)*255,r[h+2]=(.5/d+.5)*255,r[h+3]=255}return i.putImageData(s,0,0),e}function cd(n,t){let e=new Se(n);return e.wrapS=e.wrapT=vn,t&&(e.colorSpace=re),e.anisotropy=4,e}function di(n,t){let e=$y(),i=pd(t);for(let s=0;s<Ys;s++)for(let r=0;r<Ys;r++)n(e,r*Qt,(Ys-1-s)*Qt,i);return e.ga.fillStyle="#77736c",e.ga.fillRect(0,0,12,12),e.gh.fillStyle=md(.5),e.gh.fillRect(0,0,12,12),{map:cd(e.ga.canvas,!0),normal:cd(Qy(e.gh.canvas),!1),roof:[6/un,1-6/un]}}function gd(){return{plaster:di(sd,101),brick:di(rd,202),commercial:di(od,303),colonial:di(ad,404),curtain:{...di(Ky,505),env:Dr.texture},bareColonial:di((n,t,e,i)=>ad(n,t,e,i,!0),333),bareCommercial:di((n,t,e,i)=>od(n,t,e,i,!0),444),barePlaster:di((n,t,e,i)=>sd(n,t,e,i,!0),111),bareBrick:di((n,t,e,i)=>rd(n,t,e,i,!0),222)}}function Nr(n,t,e,i,s,r,o,a,c=16777215,l=.85,u=0){let f=e-t,d=s-i,h=o-r,g=new Kt(f,h,d);g.translate(0,h/2,0);let x=g.attributes.position,p=g.attributes.normal,m=g.attributes.uv;for(let w=0;w<x.count;w++){let C,R;if(Math.abs(p.getX(w))>.5)C=x.getZ(w)+d/2,R=x.getY(w);else if(Math.abs(p.getY(w))>.5){m.setXY(w,a.roof[0],a.roof[1]);continue}else C=x.getX(w)+f/2,R=x.getY(w);m.setXY(w,C/fd,R/dd)}m.needsUpdate=!0;let y=new mt({map:a.map,normalMap:a.normal,normalScale:new St(1,1),color:c,roughness:l,metalness:u});a.env&&(y.envMap=a.env,y.envMapIntensity=1);let _=new Ct(g,y);return _.position.set((t+e)/2,r,(i+s)/2),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}var xd=.35,jy=.9,tM=1.8,eM=1.5,ld=["#4d6e5c","#3b5f7a","#8c3b2e","#e9e3d4"],nM="#c4cbd1",iM="#e6e0d2",sM="#f3efe6",rM="#3b4046",oM={plaster:"barePlaster",brick:"bareBrick",colonial:"bareColonial",commercial:"bareCommercial"};function zl(n,t,e,i,s){let r=xd;if(n==="front"||n==="back"){let c=2*t/i,l=n==="front";return{s0:-t,s1:t,count:i,sp:c,c:u=>-t+(u+.5)*c,P:l?(u,f,d)=>[u,f,-e+d]:(u,f,d)=>[u,f,e-d],nrm:l?[0,0,-1]:[0,0,1],floorMin:l?1:0}}let o=2*e/s,a=n==="left";return{s0:-(e-r),s1:e-r,count:s,sp:o,c:c=>-e+(c+.5)*o,P:a?(c,l,u)=>[-t+u,l,c]:(c,l,u)=>[t-u,l,c],nrm:a?[-1,0,0]:[1,0,0],floorMin:0}}function aM(n,t,e,i){let s=Math.min(eM,n.sp-1),r=[];if(s<.8)return r;for(let o=Math.max(n.floorMin,Math.ceil(t/Oe-1e-6));o*Oe+Oe<=e+1e-6;o++){let a=o*Oe,c=jy*(.8+.3*i()),l=tM*(.85+.25*i()),u=a+c,f=Math.min(a+c+l,a+Oe-.5);for(let d=0;d<n.count;d++){if(i()>=.85)continue;let h=n.c(d),g=s*(.75+.25*i()),x=i()<.5,p=i()<.12,m=i()<.2?ld[Math.floor(i()*ld.length)]:null;r.push({a:h-g/2,b:h+g/2,c:u,d:f,dark:x,ac:p,shutters:m})}}return r}function cM(n,t,e,i,s){let r=[e,i];for(let c of s)r.push(c.c,c.d);let o=[...new Set(r.filter(c=>c>=e&&c<=i))].sort((c,l)=>c-l),a=[];for(let c=0;c+1<o.length;c++){let l=o[c],u=o[c+1],f=(l+u)/2,d=s.filter(g=>g.c<=f&&g.d>=f).sort((g,x)=>g.a-x.a),h=n;for(let g of d)g.a>h+1e-6&&a.push([h,g.a,l,u]),h=Math.max(h,g.b);h<t-1e-6&&a.push([h,t,l,u])}return a}function as(n,t,e,i,s,r,o){let a=[];for(let f of[t,e])for(let d of[i,s])for(let h of[r,o])a.push(n.P(f,d,h));let c=a.map(f=>f[0]),l=a.map(f=>f[1]),u=a.map(f=>f[2]);return{u0:Math.min(...c),u1:Math.max(...c),y0:Math.min(...l),y1:Math.max(...l),v0:Math.min(...u),v1:Math.max(...u)}}var zi=new N,ma=new N,Ni=class{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.col=[],this.idx=[]}quad(t,e,i,s,r){ma.set(i[0],i[1],i[2]).transformDirection(t);let o=ma.x,a=ma.y,c=ma.z,l=this.pos.length/3;for(let C=0;C<4;C++)zi.set(e[C][0],e[C][1],e[C][2]).applyMatrix4(t),this.pos.push(zi.x,zi.y,zi.z),this.nrm.push(o,a,c),this.uv.push(s[C][0],s[C][1]),this.col.push(r[0],r[1],r[2]);let u=this.pos,f=l*3,d=u[f+3]-u[f],h=u[f+4]-u[f+1],g=u[f+5]-u[f+2],x=u[f+6]-u[f],p=u[f+7]-u[f+1],m=u[f+8]-u[f+2],y=h*m-g*p,_=g*x-d*m,w=d*p-h*x;y*o+_*a+w*c<0?this.idx.push(l,l+2,l+1,l,l+3,l+2):this.idx.push(l,l+1,l+2,l,l+2,l+3)}geometry(){let t=new Ee;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("normal",new $t(this.nrm,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("color",new $t(this.col,3)),t.setIndex(this.idx),this.pos=this.nrm=this.uv=this.col=this.idx=[],t}};function cs(n,t,e,i,s,r,o){let{u0:a,u1:c,v0:l,v1:u,y0:f,y1:d}=e,h=(x,p)=>o?[x/fd,p/dd]:[0,0],g=o?o.roof:[0,0];n.quad(t,[[c,f,l],[c,f,u],[c,d,u],[c,d,l]],[1,0,0],[h(l,f),h(u,f),h(u,d),h(l,d)],r),n.quad(t,[[a,f,u],[a,f,l],[a,d,l],[a,d,u]],[-1,0,0],[h(u,f),h(l,f),h(l,d),h(u,d)],r),n.quad(t,[[a,f,u],[c,f,u],[c,d,u],[a,d,u]],[0,0,1],[h(a,f),h(c,f),h(c,d),h(a,d)],r),n.quad(t,[[a,f,l],[c,f,l],[c,d,l],[a,d,l]],[0,0,-1],[h(a,f),h(c,f),h(c,d),h(a,d)],r),f>i+1e-6&&n.quad(t,[[a,f,l],[c,f,l],[c,f,u],[a,f,u]],[0,-1,0],[g,g,g,g],r),d<s-1e-6&&n.quad(t,[[a,d,l],[c,d,l],[c,d,u],[a,d,u]],[0,1,0],[g,g,g,g],r)}function hd(n){let t=document.createElement("canvas");t.width=96,t.height=144;let e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,96,144);let i=e.createLinearGradient(0,8,0,136);i.addColorStop(0,"#8fa9bc"),i.addColorStop(1,"#263a4a"),e.fillStyle=i,e.fillRect(8,8,80,128),e.fillStyle=n,e.fillRect(46,8,4,128),e.fillRect(8,90,80,4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(14,14,14,62);let s=new Se(t);return s.colorSpace=re,s.anisotropy=4,s}function lM(){let n=document.createElement("canvas");n.width=96,n.height=144;let t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,96,144);let e=t.createLinearGradient(0,8,0,136);e.addColorStop(0,"#ffd08a"),e.addColorStop(1,"#ffffff"),t.fillStyle=e,t.fillRect(8,8,80,128),t.fillStyle="#000",t.fillRect(46,8,4,128),t.fillRect(8,90,80,4);let i=new Se(n);return i.colorSpace=re,i.anisotropy=4,i}function Ol(n){return new oe().makeTranslation(n.wx,n.base,n.wz).multiply(new oe().makeRotationY(-n.a))}function ei(n){let t=new Ut(n);return[t.r,t.g,t.b]}var Fl=class{constructor(){this.pos=[],this.col=[],this.idx=[]}quad(t,e,i){let s=this.pos.length/3;for(let r=0;r<4;r++)zi.set(e[r][0],e[r][1],e[r][2]).applyMatrix4(t),this.pos.push(zi.x,zi.y,zi.z),this.col.push(0,0,0,i[r]);this.idx.push(s,s+1,s+2,s,s+2,s+3)}geometry(){let t=new Ee;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("color",new $t(this.col,4)),t.setIndex(this.idx),t}};function _d(n){let t={},e=v=>(t[v]||(t[v]={B:new Ni,style:n[oM[v]]}),t[v]),i=new Ni,s=new Ni,r=new Ni,o=new Ni,a=new Ni,c=(v,S,D,W)=>{let $=Math.sin((v.wx+S)*12.9898+(v.wz+W)*78.233+D*37.719)*43758.5453;return $-Math.floor($)<.2},l=new Fl,u=.03,f=(v,S,D,W,$,P,U,H)=>{let Z=zl(S,v.hu,v.hv,1,1),V=Ol(v);l.quad(V,[Z.P(D,$,-u),Z.P(W,$,-u),Z.P(W,P,-u),Z.P(D,P,-u)],[U,U,H,H])},d=pd(6006),h=["front","back","left","right"],g=ei(iM),x=ei(nM),p=ei("#ffffff"),m=(v,S,D,W,$,P,U,H,Z)=>{H=H||d;let V=Z&&Z.nU||Math.max(1,Math.floor(2*S/3.6)),X=Z&&Z.nV||Math.max(1,Math.floor(2*D/3.6)),J=Ol(v),K=xd,_t=ei(U),j=e(P),ct=h.map(vt=>zl(vt,S,D,V,X)),It=ct.map(vt=>aM(vt,W,$,H));ct.forEach((vt,Pt)=>{for(let[Lt,qt,Et,Wt]of cM(vt.s0,vt.s1,W,$,It[Pt]))cs(j.B,J,as(vt,Lt,qt,Et,Wt,0,K),W,$,_t,j.style);for(let Lt of It[Pt]){let qt=vt.P((Lt.a+Lt.b)/2,(Lt.c+Lt.d)/2,K);if((c(v,qt[0],qt[1],qt[2])?o:Lt.dark?r:s).quad(J,[vt.P(Lt.a,Lt.c,K),vt.P(Lt.b,Lt.c,K),vt.P(Lt.b,Lt.d,K),vt.P(Lt.a,Lt.d,K)],vt.nrm,[[0,0],[1,0],[1,1],[0,1]],p),cs(i,J,as(vt,Lt.a-.12,Lt.b+.12,Lt.c-.12,Lt.c,-.14,.02),-1/0,1/0,g,null),Lt.ac&&cs(i,J,as(vt,Lt.b-.95,Lt.b-.05,Lt.c-.78,Lt.c-.3,-.5,.02),-1/0,1/0,x,null),Lt.shutters){let Wt=ei(Lt.shutters);for(let k of[Lt.a-.42,Lt.b+.04])cs(i,J,as(vt,k,k+.38,Lt.c,Lt.d,-.06,.02),-1/0,1/0,Wt,null)}}}),j.B.quad(J,[[-S,$,-D],[S,$,-D],[S,$,D],[-S,$,D]],[0,1,0],[j.style.roof,j.style.roof,j.style.roof,j.style.roof],_t)},y=hd(sM),_=hd(rM),w=new mt({map:_,roughness:.3,metalness:.05,emissive:16758886,emissiveMap:lM(),emissiveIntensity:0,side:ye}),C=v=>new mt({map:v,roughness:.2,metalness:.1,envMap:Dr.texture,envMapIntensity:.9,side:ye}),R=v=>{let S=(D,W,$)=>{let P=new Ct(D,W);P.castShadow=$,P.receiveShadow=!0,v.add(P)};for(let D of Object.keys(t)){let W=t[D];W.B.idx.length&&S(W.B.geometry(),new mt({map:W.style.map,normalMap:W.style.normal,normalScale:new St(1,1),vertexColors:!0,roughness:.85,side:ye}),!0)}if(i.idx.length&&S(i.geometry(),new mt({vertexColors:!0,roughness:.7,side:ye}),!0),s.idx.length&&S(s.geometry(),C(y),!1),r.idx.length&&S(r.geometry(),C(_),!1),o.idx.length&&S(o.geometry(),w,!1),a.idx.length&&S(a.geometry(),new mt({vertexColors:!0,roughness:.15,metalness:.35,envMap:Dr.texture,envMapIntensity:1,side:ye}),!1),l.idx.length){let D=new Ct(l.geometry(),new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));D.receiveShadow=!1,D.castShadow=!1,v.add(D)}},M=[ei("#6f98ad"),ei("#8fb6cc"),ei("#4f7488")];return{body:m,frame:(v,S,D,W,$)=>{let P=Ol(v),U=ei("#2b333a"),H=ei("#6e7880");for(let Z of h){let V=zl(Z,S,D,1,1),X=Z==="left"||Z==="right"?D:S;V.s0=-X,V.s1=X;let J=[];for(let K=-X;K<=X+1e-6;K+=ud)J.push(K);J[J.length-1]<X-.5&&J.push(X);for(let K of J)cs(i,P,as(V,K-.06,K+.06,W,$,-.14,.02),-1/0,1/0,U,null);for(let K=W+Oe;K<=$+1e-6;K+=Oe)cs(i,P,as(V,-X,X,K-.12,K+.12,-.22,.02),-1/0,1/0,H,null);for(let K=0;K+1<J.length;K++){let _t=J[K]+.07,j=J[K+1]-.07;if(!(j<=_t))for(let ct=W;ct+Oe<=$+1e-6;ct+=Oe){let It=Math.abs(Math.sin(J[K]*12.9898+ct*78.233+S*3.1))*3,vt=M[Math.min(2,Math.floor(It))];cs(a,P,as(V,_t,j,ct+1,ct+Oe-.12,-.08,-.04),-1/0,1/0,vt,null)}}}},shadeFace:f,build:R,litMat:w}}function Bl(n,t,e,i,s,r,o,a,c,l,u){if(!n.walls)return Nr(t,e,i,s,r,0,o,l,c,u);n.walls.body(yd(t),(i-e)/2,(r-s)/2,0,o,a,c)}function yd(n){return{wx:n.position.x,base:n.position.y,wz:n.position.z,a:-n.rotation.y}}var hM=new Kt(1,1,1);function _a(n,t=1,e=1){let i=new Se(n);return i.wrapS=i.wrapT=vn,i.repeat.set(t,e),i.colorSpace=re,i.anisotropy=4,i}function uM(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function kl(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fn(n,t,e,i,s,r,o,a,c=!0){let l=new Ct(hM,a);return l.scale.set(e-t,o-r,s-i),l.position.set((t+e)/2,(r+o)/2,(i+s)/2),l.castShadow=c,l.receiveShadow=!0,n.add(l),l}function Gl(n,t,e,i,s,r,o){let a=new Ct(new Te(r,r,s-i,8),o);return a.position.set(t,(i+s)/2,e),a.castShadow=!0,n.add(a),a}function fM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=kl(11);e.fillStyle="#b9b2a6",e.fillRect(0,0,256,256);for(let s=0;s*8<256;s++){let r=s%2?11:0;for(let o=-r;o<256;o+=23){let a=i();e.fillStyle=`rgb(${Math.round(150+a*40)},${Math.round(70+a*20)},${Math.round(52+a*14)})`,e.fillRect(o+1,s*8+1,21,6)}}for(let s=0;s<30;s++){let r=i()*256,o=4+i()*10,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(40,36,30,0.18)"),a.addColorStop(1,"rgba(40,36,30,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}return _a(t)}function dM(){let e=document.createElement("canvas");e.width=128,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);return s.addColorStop(0,"#7aa0b8"),s.addColorStop(1,"#2b4256"),i.fillStyle=s,i.fillRect(0,0,128,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.moveTo(20,0),i.lineTo(60,0),i.lineTo(20,216),i.lineTo(-20,216),i.fill(),i.fillStyle="#c4cbd1",i.fillRect(0,0,6,256),i.fillRect(122,0,6,256),i.fillRect(0,222,128,34),_a(e)}function pM(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),s=kl(23);for(let r=0;r<128;r+=16){let o=i.createLinearGradient(r,0,r+16,0);o.addColorStop(0,"#7d868e"),o.addColorStop(.5,"#d2d9df"),o.addColorStop(1,"#7d868e"),i.fillStyle=o,i.fillRect(r,0,16,128)}for(let r=0;r<14;r++)i.fillStyle=`rgba(150,80,40,${.12+s()*.14})`,i.fillRect(s()*128,128*.4+s()*128*.6,3+s()*5,128*.6);return _a(e)}function mM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=kl(37);e.fillStyle="#c2b59b",e.fillRect(0,0,256,256);for(let s=0;s<26;s++){let r=i()*256,o=6+i()*16,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(70,60,45,0.2)"),a.addColorStop(1,"rgba(70,60,45,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}e.fillStyle="rgba(60,70,60,0.22)",e.fillRect(0,216,256,40);for(let s=0;s<6;s++)e.fillStyle="#9d5a44",e.fillRect(i()*256,i()*256,14+i()*26,10+i()*22);e.strokeStyle="rgba(50,40,30,0.5)",e.lineWidth=1.5;for(let s=0;s<6;s++){e.beginPath();let r=i()*256,o=i()*256;e.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*30,o+=8+i()*10,e.lineTo(r,o);e.stroke()}return _a(t)}function Md(n){return{brick:new mt({map:fM(),roughness:.9}),glass:new mt({map:dM(),roughness:.25,metalness:.2}),corrugated:new mt({map:pM(),roughness:.55,metalness:.35}),oldPlaster:new mt({map:mM(),roughness:.95}),facade:n,steel:new mt({color:7041657,roughness:.5,metalness:.5}),roofSheet:new mt({color:12173510,roughness:.7,metalness:0}),dark:new mt({color:2042419,roughness:.3,metalness:.2}),door:new mt({color:3877408,roughness:.6}),trim:new mt({color:15854560,roughness:.7}),parapet:new mt({color:13222580,roughness:.8}),stairHead:new mt({color:14275267,roughness:.8}),roofTile:new mt({color:8149576,roughness:.8}),sign:new mt({color:16765562,emissive:16758858,emissiveIntensity:.9})}}function zr(n){if(!n.front)return null;let[t,e]=n.front,i=n.x1-n.x0,s=n.z1-n.z0,r=(n.x0+n.x1)/2+t*i/2,o=(n.z0+n.z1)/2+e*s/2;return{cx:r,cz:o,dx:t,dz:e,w:i,d:s,slab:(l,u,f,d,h,g,x,p)=>{let m=Math.min(h,g),y=Math.max(h,g),_=Math.min(l,u),w=Math.max(l,u),C=t!==0?[r+t*m,r+t*y]:[r+_,r+w],R=t!==0?[o+_,o+w]:[o+e*m,o+e*y];return fn(p,Math.min(...C),Math.max(...C),Math.min(...R),Math.max(...R),f,d,x)},at:(l,u)=>t!==0?[r+t*u,o+l]:[r+l,o+e*u]}}function xa(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=.45,u=.9;if(fn(n,s,r,o,o+l,c,c+u,t.parapet),fn(n,s,r,a-l,a,c,c+u,t.parapet),fn(n,s,s+l,o,a,c,c+u,t.parapet),fn(n,r-l,r,o,a,c,c+u,t.parapet),r-s>8&&a-o>8){let f=s+(r-s)*(.5+i()*.25),d=o+1.6;fn(n,f,f+2.4,d,d+2.8,c,c+2.6,t.stairHead),fn(n,f+.8,f+1.6,d+2.8,d+2.86,c,c+2.1,t.door,!1),fn(n,s+2,s+3.6,a-3.2,a-1.8,c,c+1.1,t.steel),fn(n,r-4.5,r-2.9,a-3.2,a-1.8,c,c+1.1,t.steel)}}function Vl(n,t,e){if(e){e.slab(-.9,.9,0,.25,0,.12,t.trim,n),e.slab(-1,-.8,0,2.7,0,.14,t.trim,n),e.slab(.8,1,0,2.7,0,.14,t.trim,n),e.slab(-1,1,2.7,2.95,0,.14,t.trim,n),e.slab(-.8,.8,.25,2.7,-.25,.02,t.door,n),e.slab(-1.5,1.5,3.05,3.25,0,1.3,t.dark,n);for(let i of[-1.35,1.35]){let[s,r]=e.at(i,1.25);Gl(n,s,r,0,3.05,.07,t.steel)}}}var vd=[16777215,11064524,15127206,11782374,13686492];function gM(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,u=a-o,f=vd[Math.abs(Math.round(s*7+o*13))%vd.length];Nr(n,s,r,o,a,0,c,t.styles.curtain,f,.2,.35),t.walls&&t.walls.frame(yd(n),(r-s)/2,(a-o)/2,0,c);let d=c;c>=30?(fn(n,s+3,r-3,o+3,a-3,c,c+5,t.steel),d=c+5,xa(n,t,{x0:s+3,x1:r-3,z0:o+3,z1:a-3,h:d},i)):xa(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i),fn(n,s+l*.3,s+l*.3+4,o+u*.4,o+u*.4+3,d,d+2.4,t.steel),Vl(n,t,zr(e))}function xM(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,u=a-o;Bl(t,n,s,r,o,a,c,"plaster",15854560,t.styles.plaster,.85),xa(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let f=zr(e);if(f){f.slab(-l/2+2,l/2-2,c-2.6,c+1.8,0,.35,t.sign,n),f.slab(-l/2+1,l/2-1,4.5,4.8,0,2.4,t.trim,n);for(let d of[-5,-2,2,5]){let[h,g]=f.at(d,2.2);Gl(n,h,g,0,4.5,.22,t.trim)}Vl(n,t,f)}}function _M(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,u=a-o,f=new mt({map:uM(t.corrugated.map,Math.max(1,l/1.6),1),color:[16777215,12109004,14272931][Math.floor(i()*3)],roughness:.55,metalness:.35});fn(n,s,r,o,a,0,c,f);let d=new Ae;d.moveTo(-l/2-.6,0),d.lineTo(l/2+.6,0),d.lineTo(0,2.4),d.closePath();let h=new Ct(new mn(d,{depth:u,bevelEnabled:!1}),t.roofSheet);h.position.set((s+r)/2,c,o),h.castShadow=!0,h.receiveShadow=!0,n.add(h);let g=zr(e);if(g)for(let x of[-l/4,l/4])g.slab(x-1.8,x+1.8,0,3.8,-.1,.05,t.dark,n);Gl(n,s+l*.3,o+u*.4,c,c+3.5,.25,t.steel)}function vM(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s;Bl(t,n,s,r,o,a,c,"commercial",16777215,t.styles.commercial,.7),xa(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let u=zr(e);if(!u)return;let f=new mt({color:[13840175,2001125,4431943,16485376][Math.floor(i()*4)],roughness:.6});u.slab(-l/2+1,l/2-1,.4,6,0,.15,t.dark,n),u.slab(-l/2+.5,l/2-.5,6.4,7.6,0,1.4,t.trim,n),u.slab(-l/2+1,l/2-1,8,9.6,0,.25,f,n);for(let d=-l/2+1;d<l/2-1;d+=6)u.slab(d,d+.6,0,9,0,.5,t.trim,n)}function yM(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,u=a-o;Bl(t,n,s,r,o,a,c,"colonial",16777215,t.styles.colonial,.95),fn(n,s,r,o,o+.4,c,c+.8,t.parapet),i()<.6&&fn(n,s+l*.5,r,a-.4,a,c,c+.8,t.parapet);for(let f=3.2;f<c-.5;f+=3.2)fn(n,r,r+1.1,o+2,o+6,f,f+.12,t.steel),fn(n,r+1.05,r+1.1,o+2,o+6,f,f+1,t.steel,!1);Vl(n,t,zr(e))}function Ed(n,t,e,i,s){e==="office"?gM(n,t,i,s):e==="hotel"?xM(n,t,i,s):e==="shopping"?vM(n,t,i,s):e==="industrial"?_M(n,t,i,s):e==="old"&&yM(n,t,i,s)}var Zl=[];for(let n=1;n<=5;n++)for(let t=0;t<=10;t++)Zl.push([n,t]);var Zs={x:210,z:137},MM={x0:69,x1:351,z0:-111.5,z1:531,t:.6,h:1.6},Wl=[{side:"W",at:-30,name:"CARNESIA"},{side:"S",at:90,name:"ZINNIA"},{side:"S",at:270,name:"PAEONIA"}],Sd=-2;function va(n,t,e){let i=[],s=n;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))r>s&&i.push([s,r]),s=Math.max(s,o);return s<t&&i.push([s,t]),i}function Xl(n,t,e){let i=new Ae;return i.moveTo(-n+e,-t),i.lineTo(n-e,-t),i.quadraticCurveTo(n,-t,n,-t+e),i.lineTo(n,t-e),i.quadraticCurveTo(n,t,n-e,t),i.lineTo(-n+e,t),i.quadraticCurveTo(-n,t,-n,t-e),i.lineTo(-n,-t+e),i.quadraticCurveTo(-n,-t,-n+e,-t),i}function Or(n,t,e,i=0){for(let s=0;s<e;s++){let r=i+s/e*Math.PI*2;s===0?n.moveTo(Math.cos(r)*t,Math.sin(r)*t):n.lineTo(Math.cos(r)*t,Math.sin(r)*t)}return n.closePath(),n}function ql(n,t,e,i){for(let s=0;s<i*2;s++){let r=Math.PI/2+s/(i*2)*Math.PI*2,o=s%2===0?t:e;s===0?n.moveTo(Math.cos(r)*o,Math.sin(r)*o):n.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function Yl(n,t){let e=14+t,i=4+t,s=18+t;return n.moveTo(-e,-i),n.lineTo(e,-i),n.bezierCurveTo(e+2.5,-i,s,-i*.55,s,0),n.bezierCurveTo(s,i*.55,e+2.5,i,e,i),n.lineTo(-e,i),n.bezierCurveTo(-e-2.5,i,-s,i*.55,-s,0),n.bezierCurveTo(-s,-i*.55,-e-2.5,-i,-e,-i),n}function bd(n,t,e,i){let s=(u,f,d,h)=>{let g=[];for(let x=0;x<=6;x++){let p=d+(h-d)*x/6;g.push([u+e*Math.cos(p),f+e*Math.sin(p)])}return g},r=s(n-e,-t+e,-Math.PI/2,0),o=s(n-e,t-e,0,Math.PI/2),a=s(-n+e,t-e,Math.PI/2,Math.PI),c=s(-n+e,-t+e,Math.PI,1.5*Math.PI),l=i>0?[[i,t],[-i,t]]:[];return[...r,...o,...l,...a,...c]}function EM(n,t,e,i,s,r){let o=bd(n,t,e,s),a=bd(n-i,t-i,Math.max(.4,e-i),s),c=o.length,l=a.length,u=o.findIndex(p=>p[0]===s&&p[1]===t),f=(u+1)%c,d=a.findIndex(p=>p[0]===s&&p[1]===t-i),h=(d+1)%l,g=[];for(let p=f;g.push(o[p]),p!==u;p=(p+1)%c);for(let p=d;g.push(a[p]),p!==h;p=(p-1+l)%l);let x=r>0?-1:1;return new Ae(g.map(([p,m])=>new St(p,x*m)))}function wd(n,t){let{STEP:e,INSET:i,solids:s,trees:r,TREE:o,addBox:a,tiled:c,facade:l,grassMat:u,glassDark:f,lampMat:d}=t,h=new mt({color:15722194,roughness:.75}),g=new mt({color:14732196,roughness:.8,side:ye}),x=new mt({color:9076595,roughness:.8}),p=new mt({color:10508346,roughness:.7}),m=new mt({color:15328474,roughness:.35}),y=new mt({color:15854296,roughness:.6}),_=new mt({color:15854296,roughness:.6,side:ye}),w=new mt({color:14275005,roughness:.9}),C=new mt({color:3909577,roughness:.08,metalness:.1}),R=new mt({color:4157344,roughness:.7}),M=new mt({color:16053492,roughness:.6}),T=new mt({color:14864282,roughness:1}),v=new mt({color:9080726,roughness:.5,metalness:.6}),S=new mt({color:14242639,roughness:.6}),D=new mt({color:15777856,roughness:.6}),W=new mt({color:14275267,roughness:.85}),$=new mt({color:13220250,roughness:.85}),P=new Kt(2.2,.22,1.1),U=new Te(.42,.46,5.5,8),H=new oe,Z=new Ne,V=new N(0,1,0),X=new N(1,1,1),J=new Ae;J.moveTo(-.6,0),J.lineTo(.6,0),J.lineTo(.6,1.6),J.absarc(0,1.6,.6,0,Math.PI,!1),J.lineTo(-.6,0);let K=new Un(J),_t=new mt({color:5063222,roughness:.95,side:ye}),j=()=>{let b=document.createElement("canvas");b.width=b.height=64;let B=b.getContext("2d");B.fillStyle="#1f8fbf",B.fillRect(0,0,64,64),B.strokeStyle="#9ad9ee",B.lineWidth=2;for(let tt=0;tt<=64;tt+=8)B.beginPath(),B.moveTo(tt,0),B.lineTo(tt,64),B.moveTo(0,tt),B.lineTo(64,tt),B.stroke();let Q=new Se(b);return Q.colorSpace=re,Q.wrapS=Q.wrapT=vn,new mt({map:Q,roughness:.12,metalness:.05})},ct=(b,B,Q,tt,et,O)=>{let lt=new Ct(new ze(B-b,tt-Q),et);return lt.rotation.x=-Math.PI/2,lt.position.set((b+B)/2,O,(Q+tt)/2),lt.receiveShadow=!0,n.add(lt),lt},It=(b,B,Q,tt,et,O)=>{let lt=new Ct(new Un(b),et);return lt.rotation.x=O?-Math.PI/2:Math.PI/2,lt.position.set(B,Q,tt),lt.receiveShadow=!0,n.add(lt),lt},vt=(b,B,Q,tt,et,O,lt)=>{let ht=new Ct(new Kt(B-b,tt-Q,O-et),lt);return ht.position.set((b+B)/2,(Q+tt)/2,(et+O)/2),ht.castShadow=!0,ht.receiveShadow=!0,n.add(ht),ht},Pt=(b,B,Q,tt,et)=>{s.push({x0:b,x1:B,z0:Q,z1:tt,h:et})},Lt=(b,B,Q,tt)=>ct(b,B,Q,tt,u,.05),qt=(b,B,Q,tt)=>ct(b,B,Q,tt,w,.06),Et=(b,B)=>{o.neem.push([b,B]),r.push({x:b,z:B,r:.5})},Wt=(b,B,Q,tt,et,O)=>{a(b,B,Q,tt,et,O),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et})},k=[],pt=(b,B)=>{k.push([b,B])},at=(b,B)=>({x0:e*b+i,x1:e*(b+1)-i,z0:e*(B+Sd)+i,z1:e*(B+Sd+1)-i}),bt=(b,B,Q,tt,et,O,lt,ht)=>{let gt=Math.max(.1,Math.min(lt,(B-b)/2-.1,(tt-Q)/2-.1)),Tt=new Ae;Tt.moveTo(b+gt,Q),Tt.lineTo(B-gt,Q),Tt.lineTo(B,Q+gt),Tt.lineTo(B,tt-gt),Tt.lineTo(B-gt,tt),Tt.lineTo(b+gt,tt),Tt.lineTo(b,tt-gt),Tt.lineTo(b,Q+gt);let Ot=new Ct(new mn(Tt,{depth:O-et,bevelEnabled:!1}),ht);return Ot.rotation.x=Math.PI/2,Ot.position.y=O,Ot.castShadow=!0,Ot.receiveShadow=!0,n.add(Ot),Ot},dt=(b,B,Q,tt,et,O,lt)=>{bt(b,B,Q,tt,0,et,1.2,O),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et}),lt&&bt(b-.3,B+.3,Q-.3,tt+.3,et-1,et,1.5,f)},Xt=[14205853,15128764,13809034,13483942],Nt=2,I=(b,B,Q,tt,et,O={})=>{let lt=Xt[Math.floor(Math.abs(b*7.3+Q*3.1))%Xt.length],ht=new mt({map:c(l,1/3.5,1/3.2),color:lt,roughness:.85});bt(b,B,Q,tt,0,et,Nt,ht),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et});let gt=Math.max(.1,Math.min(Nt,(B-b)/2-.1,(tt-Q)/2-.1)),Tt=b+gt,Ot=B-gt,Ht=Q+gt,Jt=tt-gt,ae=[],jt=Math.max(1,Math.floor((Ot-Tt)/3.4)),Me=Math.max(1,Math.floor((Jt-Ht)/3.4));for(let q=0;q<jt;q++){let rt=Tt+(q+.5)*(Ot-Tt)/jt;ae.push([rt,Q-.05,Math.PI],[rt,tt+.05,0])}for(let q=0;q<Me;q++){let rt=Ht+(q+.5)*(Jt-Ht)/Me;ae.push([b-.05,rt,-Math.PI/2],[B+.05,rt,Math.PI/2])}let be=new ge(K,_t,ae.length);ae.forEach(([q,rt,st],E)=>{Z.setFromAxisAngle(V,st),H.compose(new N(q,.4,rt),Z,X),be.setMatrixAt(E,H)}),be.receiveShadow=!0,n.add(be),bt(b-.5,B+.5,Q-.5,tt+.5,et,et+.55,Nt+.5,h),bt(b-.3,B+.3,Q-.3,tt+.3,et-1,et,Nt+.3,f);let ve=[],qe=O.floors||33,Be=et/qe,Fe=Math.max(1,Math.floor((Ot-Tt)/3.5)),pe=Math.max(1,Math.floor((Jt-Ht)/3.5));for(let q=1;q<qe;q++){let rt=q*Be+.2;for(let st=0;st<Fe;st++){let E=Tt+(st+.5)*(Ot-Tt)/Fe;ve.push([E,rt,Q-.55,0],[E,rt,tt+.55,0])}for(let st=0;st<pe;st++){let E=Ht+(st+.5)*(Jt-Ht)/pe;ve.push([b-.55,rt,E,Math.PI/2],[B+.55,rt,E,Math.PI/2])}}if(O.balconies!==!1){let q=new ge(P,h,ve.length);ve.forEach(([rt,st,E,z],G)=>{Z.setFromAxisAngle(V,z),H.compose(new N(rt,st,E),Z,X),q.setMatrixAt(G,H)}),q.castShadow=!0,n.add(q)}bt(b+.4,B-.4,Q+.4,tt-.4,et,et+1.6,Nt-.4,x);let ke=(B-b)*.25,L=(tt-Q)*.25;bt(b+ke,B-ke,Q+L,tt-L,et+1.6,et+5.1,1.2,p)},A=(b,B,Q,tt,et,O,lt,ht,gt,Tt,Ot)=>{let Ht=new Ct(new mn(EM(Q,tt,et,O,lt,gt),{depth:ht,bevelEnabled:!1,curveSegments:1}),Ot);Ht.rotation.x=-Math.PI/2,Ht.position.set(b,0,B),Ht.castShadow=!0,Ht.receiveShadow=!0,n.add(Ht),It(Xl(Q,tt,et),b,ht,B,x,!0);let Jt=Math.max(.4,et-O);It(Xl(Q-O,tt-O,Jt),b,.08,B,m,!0),It(Xl(Q-O,tt-O,Jt),b,Tt,B,_,!1);let ae=B-gt*(tt-O-1);vt(b-1.3,b+1.3,0,.9,ae-.35,ae+.35,h),Pt(b-1.3,b+1.3,ae-.35,ae+.35,.9),Pt(b-Q,b-Q+O,B-tt+et,B+tt-et,ht),Pt(b+Q-O,b+Q,B-tt+et,B+tt-et,ht);let[jt,Me,be,ve]=gt>0?[B+tt-O,B+tt,B-tt,B-tt+O]:[B-tt,B-tt+O,B+tt-O,B+tt];Pt(b-Q+et,b-lt,jt,Me,ht),Pt(b+lt,b+Q-et,jt,Me,ht),Pt(b-Q+et,b+Q-et,be,ve,ht);for(let qe of[-1,1])for(let Be of[-1,1])r.push({x:b+qe*(Q-et),z:B+Be*(tt-et),r:et})},nt=(b,B,Q,tt)=>{ct(b,B,Q,tt,R,.06);let et=(lt,ht,gt,Tt)=>ct(lt,ht,gt,Tt,M,.075),O=.12;et(b,B,Q,Q+O),et(b,B,tt-O,tt),et(b,b+O,Q,tt),et(B-O,B,Q,tt),et((b+B)/2-O/2,(b+B)/2+O/2,Q,tt)},Mt=(b,B)=>{vt(b-1.6,b+1.6,2.2,2.4,B-.06,B+.06,v);for(let tt of[-1.5,1.5])vt(tt-.06,tt+.06,0,2.4,B-.06,B+.06,v);for(let tt of[-.6,.6])vt(b+tt-.05,b+tt+.05,1,2.2,B-.02,B+.02,D);vt(b+4,b+4.6,0,1.5,B-.5,B+.5,S);let Q=new Ct(new Kt(.9,.1,3.2),D);Q.position.set(b+3,.9,B),Q.rotation.z=-.5,Q.castShadow=!0,n.add(Q)};for(let[b,B]of Zl){let Q=at(b,B);ct(Q.x0,Q.x1,Q.z0,Q.z1,u,.03)}let ot=MM,yt=[-60,0,60,120,180,240,300,360,420,480],Gt=[120,180,240,300],zt=yt.map(b=>[b-6,b+6]),Bt=Gt.map(b=>[b-6,b+6]),Yt=Wl.filter(b=>b.side==="W").map(b=>[b.at-7,b.at+7]),ie=Wl.filter(b=>b.side==="S").map(b=>[b.at-7,b.at+7]);for(let[b,B]of va(ot.z0,ot.z1,[...zt,...Yt]))Wt(ot.x0,ot.x0+ot.t,b,B,ot.h,h);for(let[b,B]of va(ot.z0,ot.z1,zt))Wt(ot.x1-ot.t,ot.x1,b,B,ot.h,h);for(let[b,B]of va(ot.x0,ot.x1,Bt))Wt(b,B,ot.z0,ot.z0+ot.t,ot.h,h);for(let[b,B]of va(ot.x0,ot.x1,[...Bt,...ie]))Wt(b,B,ot.z1-ot.t,ot.z1,ot.h,h);let wt=b=>{let B=b.at,Q=document.createElement("canvas");Q.width=1024,Q.height=256;let tt=Q.getContext("2d");tt.fillStyle="#efe2c4",tt.fillRect(0,0,1024,256),tt.fillStyle="#7a5630",tt.textAlign="center",tt.textBaseline="middle",tt.font="bold 70px serif",tt.fillText("PRATEEK GRAND",512,72),tt.font="italic bold 120px serif",tt.fillText(b.name,512,186);let et=new Se(Q);et.colorSpace=re;let O=new mt({map:et,roughness:.6,side:ye});if(b.side==="W"){let Ot=ot.x0+ot.t,Ht=Ot+4;vt(Ot,Ht,0,5.5,B-7,B-2,g),Pt(Ot,Ht,B-7,B-2,5.5),vt(Ot,Ht,0,5.5,B+2,B+7,g),Pt(Ot,Ht,B+2,B+7,5.5),vt(Ot,Ht,5.5,7.2,B-5,B+5,g),vt(Ot-.2,Ht+.3,7.2,7.5,B-5.4,B+5.4,p);for(let ae of[B-5.6,B-2.4,B+2.4,B+5.6]){let jt=new Ct(U,y);jt.position.set(Ot-.5,2.75,ae),jt.castShadow=!0,n.add(jt),r.push({x:Ot-.5,z:ae,r:.42})}let Jt=new Ct(new ze(8,2),O);Jt.position.set(Ot-.05,6.35,B),Jt.rotation.y=-Math.PI/2,n.add(Jt);return}let lt=b.side==="N",ht=lt?ot.z0+ot.t:ot.z1-ot.t-4,gt=ht+4;vt(B-7,B-2,0,5.5,ht,gt,g),Pt(B-7,B-2,ht,gt,5.5),vt(B+2,B+7,0,5.5,ht,gt,g),Pt(B+2,B+7,ht,gt,5.5),vt(B-5,B+5,5.5,7.2,ht+.4,gt,g),vt(B-5.4,B+5.4,7.2,7.5,ht+.2,gt+.3,p);for(let Ot of[B-5.6,B-2.4,B+2.4,B+5.6]){let Ht=new Ct(U,y),Jt=lt?ht-.5:gt+.5;Ht.position.set(Ot,2.75,Jt),Ht.castShadow=!0,n.add(Ht),r.push({x:Ot,z:Jt,r:.42})}let Tt=new Ct(new ze(8,2),O);Tt.position.set(B,6.35,lt?ht-.05:gt+.05),Tt.rotation.y=lt?Math.PI:0,n.add(Tt)};for(let b of Wl)wt(b);{let b=at(1,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,W,!0),pt(b.x0+1,b.z1-1)}{let b=at(2,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,W,!0),pt(b.x0+1,b.z1-1)}{let b=at(2,10);for(let B=0;B<3;B++)vt(b.x0+6,b.x1-6,0,.3*(B+1),b.z0+2+B*2,b.z0+4+B*2,h);Et(b.x0+6,b.z0+14),Et(b.x1-6,b.z0+14),pt(b.x0+2,b.z0+14)}{let b=at(2,4),B=document.createElement("canvas");B.width=B.height=256;let Q=B.getContext("2d"),tt=["#d94a3d","#2f7fc1","#f0c040","#3f9c5a"];for(let Tt=0;Tt<8;Tt++)for(let Ot=0;Ot<8;Ot++)Q.fillStyle=tt[(Tt+Ot)%4],Q.fillRect(Tt*32,Ot*32,32,32);let et=new Se(B);et.colorSpace=re,ct(b.x0+4,b.x0+18,b.z0+6,b.z0+18,new mt({map:et,roughness:.9}),.07);let O=new mt({color:3112897,roughness:.6}),lt=b.x0+11,ht=b.z0+12;vt(lt-2,lt+2,0,1.5,ht-2,ht+2,S),vt(lt-2.4,lt+2.4,1.5,1.7,ht-2.4,ht+2.4,O),vt(lt-.8,lt+.8,0,1.7,ht-2.5,ht-2.3,D);let gt=new Ct(new Kt(3.4,.08,.8),D);gt.position.set(lt+3.6,.85,ht),gt.rotation.z=-.42,gt.castShadow=!0,n.add(gt),Mt(b.x1-9,b.z0+12),Et(b.x0+4,b.z1-4),Et(b.x1-4,b.z1-4),pt(b.x1-2,b.z1-2)}{let b=at(3,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,W,!0),pt(b.x0+1,b.z1-1)}{let b=at(3,4),B=Or(new Ae,5.2,8,Math.PI/8);B.holes.push(Or(new ti,4.2,8,Math.PI/8)),It(B,Zs.x,.07,Zs.z,w,!0),Et(b.x0+6,b.z0+6),Et(b.x1-6,b.z0+6),Et(b.x0+6,b.z1-6),Et(b.x1-6,b.z1-6),pt(Zs.x-7,Zs.z),pt(Zs.x+7,Zs.z-4)}{let b=at(3,2),B=b.x0+20;A(B,b.z0+6.5,19.5,5.5,1.2,.5,1,9,1,4,h);{let ut=b.z0+6.5,At=new Ie({color:16769712});for(let Rt of[-12,-4,4,12])for(let Dt of[-2.2,2.2]){let ne=new Ct(new Sr(.2,10),At);ne.rotation.x=Math.PI/2,ne.position.set(B+Rt,3.97,ut+Dt),n.add(ne)}let Vt=new os(16767398,22,18,2);Vt.position.set(B,3.2,ut),n.add(Vt)}let Q=(ut,At,Vt)=>{let Rt=new ge(ut,At,Vt.length);Vt.forEach(([Dt,ne,fe,se=0],he)=>{Z.setFromAxisAngle(V,se),H.compose(new N(Dt,ne,fe),Z,X),Rt.setMatrixAt(he,H)}),Rt.castShadow=!0,Rt.receiveShadow=!0,n.add(Rt)},tt=new mt({color:10701359,roughness:.75,side:ye});((ut,At,Vt,Rt,Dt,ne)=>{let fe=Rt-Vt,se=(ut+At)/2,he=(Vt+Rt)/2,ue=Math.max(0,(At-ut)/2-fe/2),te=[ut,Dt,Vt],xn=[At,Dt,Vt],Pe=[At,Dt,Rt],Jn=[ut,Dt,Rt],Hi=[se-ue,ne,he],$n=[se+ue,ne,he],Bi=new Ee;Bi.setAttribute("position",new $t([te,xn,$n,te,$n,Hi,Pe,Jn,Hi,Pe,Hi,$n,Jn,te,Hi,xn,Pe,$n].flat(),3)),Bi.computeVertexNormals();let Ge=new Ct(Bi,tt);Ge.castShadow=!0,Ge.receiveShadow=!0,n.add(Ge)})(214,230,b.z0+.5,b.z0+12.5,9,12.6);let O=new Ae;O.moveTo(-1,0),O.lineTo(1,0),O.lineTo(1,4),O.absarc(0,4,1,0,Math.PI,!1),O.lineTo(-1,0),Q(new Un(O),f,[[B+7,1,b.z0+12.04],[B+13,1,b.z0+12.04]]);let lt=b.z0+14,ht=1.2,gt=4.2,Tt=b.x0+.6,Ot=b.x1-.6,Ht=[];for(let ut=-4;ut<=4;ut++)Ht.push(B+4*ut);let Jt=new Ae;Jt.moveTo(Tt,0),Jt.lineTo(Ot,0),Jt.lineTo(Ot,gt),Jt.lineTo(Tt,gt),Jt.lineTo(Tt,0);for(let ut of Ht){let At=new ti,Vt=1.1,Rt=2.6;At.moveTo(ut-Vt,.15),At.lineTo(ut-Vt,Rt),At.absarc(ut,Rt,Vt,Math.PI,0,!0),At.lineTo(ut+Vt,.15),At.closePath(),Jt.holes.push(At)}let ae=new Ct(new mn(Jt,{depth:ht,bevelEnabled:!1,curveSegments:12}),h);ae.position.z=lt,ae.castShadow=!0,ae.receiveShadow=!0,n.add(ae);let jt=[[Tt,Ht[0]-1.1]];for(let ut=0;ut+1<Ht.length;ut++)jt.push([Ht[ut]+1.1,Ht[ut+1]-1.1]);jt.push([Ht[Ht.length-1]+1.1,Ot]);for(let[ut,At]of jt)Pt(ut,At,lt,lt+ht,gt);vt(Tt,Ot,gt,gt+.12,lt-.05,lt+ht+.1,h);let Me=[];for(let ut=Tt+.2;ut<=Ot-.2;ut+=.4)Me.push([ut,gt+.57,lt+ht/2]);Q(new Kt(.14,.9,.14),h,Me),vt(Tt,Ot,gt+.95,gt+1.07,lt-.02,lt+ht+.02,h),Q(new Un(ql(new Ae,.55,.36,4)),x,Ht.slice(0,-1).map(ut=>[ut+2,3.2,lt+ht+.02]));let be=document.createElement("canvas");be.width=1024,be.height=56;let ve=be.getContext("2d");ve.fillStyle="#efe6d2",ve.fillRect(0,0,1024,56),ve.fillStyle="#4b3b2c",ve.font="bold 34px serif",ve.textAlign="center",ve.textBaseline="middle",ve.fillText("THE CLUB - Cabanas & Pergolas",512,29);let qe=new Se(be);qe.colorSpace=re;let Be=new Ct(new ze(7.2,.4),new mt({map:qe,roughness:.6}));Be.position.set(B,3.95,lt+ht+.03),n.add(Be),qt(b.x0+4,b.x1-4,b.z0+12,b.z1-4);let Fe=b.x0+6,pe=b.x0+34,ke=b.z0+17,L=b.z0+25,q={x:(Fe+pe)/2,z:(ke+L)/2},rt=new Ct(new Un(Yl(new Ae,0)),j());rt.rotation.x=-Math.PI/2,rt.position.set(q.x,.09,q.z),rt.receiveShadow=!0,n.add(rt);let st=Yl(new Ae,.4);st.holes.push(Yl(new ti,0));let E=new Ct(new mn(st,{depth:.12,bevelEnabled:!1,curveSegments:12}),h);E.rotation.x=-Math.PI/2,E.position.set(q.x,0,q.z),E.castShadow=!0,E.receiveShadow=!0,n.add(E);let z=L+.6;vt(Fe,pe,.95,1,z-.02,z+.02,v);let G=[];for(let ut=Fe;ut<=pe;ut+=2)G.push([ut,.475,z]);Q(new Kt(.05,.95,.05),v,G);let F=new mt({color:14104363,roughness:.6}),Y=[196.5,199.5,202.5,217.5,220.5,223.5].map(ut=>[ut,0,L+2.2]);Q(new Kt(.6,.38,1),F,Y.map(([ut,,At])=>[ut,.19,At])),Q(new Kt(.6,.08,1.2),F,Y.map(([ut,,At])=>[ut,.42,At])),Q(new Kt(.6,.6,.08),F,Y.map(([ut,,At])=>[ut,.76,At-.56]));let ft=new mt({color:4160826,roughness:.9}),xt=[198,204,216,222];Q(new Te(.5,.45,.6,8),h,xt.map(ut=>[ut,.3,45.5])),Q(new Te(.05,.05,1.3,6),x,xt.map(ut=>[ut,1.25,45.5])),Q(new ea(.55,2,7),ft,xt.map(ut=>[ut,2,45.5])),Lt(b.x0+6,b.x1-6,b.z1-4,b.z1-2),Et(b.x0+3,b.z1-3),Et(b.x1-3,b.z1-3),pt(b.x0+4,b.z1-4),pt(b.x1-4,b.z1-4)}{let b=at(3,2),B=(F,Y,ft)=>{let xt=new ge(F,Y,ft.length);ft.forEach(([ut,At,Vt,Rt=0,Dt=0],ne)=>{Z.setFromEuler(new jn(Rt,Dt,0,"YXZ")),H.compose(new N(ut,At,Vt),Z,X),xt.setMatrixAt(ne,H)}),xt.castShadow=!0,xt.receiveShadow=!0,n.add(xt)},Q=new mt({color:2961976,roughness:.5,metalness:.5}),tt=new mt({color:1382170,roughness:.9}),et=document.createElement("canvas");et.width=256,et.height=256;let O=et.getContext("2d");for(let F=0;F<8;F++)O.fillStyle=["#b87f4c","#a8703f","#c08c57"][F%3],O.fillRect(0,F*32,256,32);O.fillStyle="rgba(60,35,15,0.35)";for(let F=0;F<8;F++)O.fillRect(0,F*32,256,2),O.fillRect(F*97%256,F*32,2,32);let lt=new Se(et);lt.colorSpace=re;let ht=new Ct(new ze(13.5,9),new mt({map:lt,roughness:.6}));ht.rotation.x=-Math.PI/2,ht.position.set(198.25,.1,16.5),ht.receiveShadow=!0,n.add(ht);let gt=new Ct(new ze(12.5,2.4),new mt({color:15923193,metalness:.5,roughness:.06,envMapIntensity:2}));gt.position.set(198.25,1.9,11.56),n.add(gt);let Tt=new mt({color:5988712,roughness:.5,metalness:.6});B(new Kt(12.5,.08,.5),Tt,[[198.25,.5,12.2],[198.25,1,12.2]]);let Ot=[];for(let F=192.4;F<=204.2;F+=.42)Ot.push([F,.63,12.2]),Ot.push([F,1.13,12.2]);B(new Kt(.36,.18,.18),tt,Ot);let Ht=14.5,Jt=[193.2,195.7,198.2,200.7];B(new Kt(.9,.22,2),Q,Jt.map(F=>[F,.2,Ht])),B(new Kt(.78,.04,1.7),tt,Jt.map(F=>[F,.33,Ht+.05])),B(new Kt(.1,1.2,.1),Q,Jt.flatMap(F=>[[F-.36,.8,Ht-1.1],[F+.36,.8,Ht-1.1]])),B(new Kt(.7,.4,.1),tt,Jt.map(F=>[F,1.35,Ht-1.1])),Jt.forEach(F=>Pt(F-.5,F+.5,Ht-1,Ht+1,1.4));let ae=[193.5,197,200.5];B(new Kt(.4,.35,1),Q,ae.map(F=>[F,.18,18.6])),B(new Kt(.5,.12,1.2),tt,ae.map(F=>[F,.5,18.6])),ae.forEach(F=>Pt(F-.3,F+.3,18,19.2,.6)),B(new Kt(.1,2.4,.1),Q,[[202.9,1.2,19.4],[204.1,1.2,19.4]]),B(new Kt(.42,1.2,.24),tt,[[203.5,.6,19.4]]),Pt(202.6,204.4,19,19.8,2.4);let jt=new Ie({color:16769712});B(new Kt(12.5,.1,.45),jt,[[198.25,3.9,13],[198.25,3.9,20]]);let Me=[];for(let F of[193,198,203])for(let Y of[13.5,16.5,19.5])Me.push([F,3.985,Y,Math.PI/2,0]);B(new Sr(.16,8),jt,Me);let be=new os(16767398,30,16,2);be.position.set(198.25,3.4,16.5),n.add(be);let ve=new Ct(new ze(14.5,3.4),new mt({color:3361114,roughness:.1,metalness:.3}));ve.position.set(198.5,2.5,22.04),n.add(ve),B(new Kt(.1,3.4,.06),h,[191.8,194.8,197.8,200.8,203.8].map(F=>[F,2.5,22.07]));let qe=new mt({color:9426672,roughness:.2});B(new Un(ql(new Ae,1,.5,8)),qe,[[203,.096,31,-Math.PI/2,0],[217,.096,31,-Math.PI/2,0]]),B(new Kt(27.6,.01,.1),new mt({color:15267064,roughness:.4}),[29,31,33].map(F=>[210,.095,F]));let Be=new Ct(new Kt(28,.85,.02),new mt({color:13625845,transparent:!0,opacity:.22,roughness:.05,metalness:.2}));Be.position.set(210,.52,35.6),n.add(Be);let Fe=document.createElement("canvas");Fe.width=Fe.height=512;let pe=Fe.getContext("2d");pe.fillStyle="#d8c7a4",pe.fillRect(0,0,512,512);let ke=(F,Y,ft)=>{pe.beginPath();for(let xt=0;xt<16;xt++){let ut=Math.PI/2+xt/16*Math.PI*2,At=xt%2===0?F:Y,Vt=256+Math.cos(ut)*At,Rt=256+Math.sin(ut)*At;xt===0?pe.moveTo(Vt,Rt):pe.lineTo(Vt,Rt)}pe.closePath(),ft?pe.fill():pe.stroke()};pe.fillStyle="#c9ad84",ke(250,150,!0),pe.strokeStyle="#7a5a3a",pe.lineWidth=8,ke(250,150,!1),ke(190,114,!1),pe.fillStyle="#b08a5e",ke(120,72,!0);let L=new Se(Fe);L.colorSpace=re,L.repeat.set(1/7.2,1/7.2),L.offset.set(.5,.5);let q=new Ct(new Un(ql(new Ae,3.6,2.16,8)),new mt({map:L,roughness:.7}));q.rotation.x=-Math.PI/2,q.position.set(210,.075,41),q.receiveShadow=!0,n.add(q);let rt=[[192.3,39.5],[228.3,39.5],[195.5,43.5],[224.5,43.5]];B(new Te(.18,.28,6,8),new mt({color:9071178,roughness:.9}),rt.map(([F,Y])=>[F,3,Y]));let st=[];for(let[F,Y]of rt)for(let ft=0;ft<7;ft++){let xt=ft/7*Math.PI*2,ut=.5,At=Math.cos(ut)*Math.sin(xt),Vt=-Math.sin(ut),Rt=Math.cos(ut)*Math.cos(xt);st.push([F+At*1.6,6.2+Vt*1.6,Y+Rt*1.6,ut,xt])}let E=new Ae;E.moveTo(0,-1.6),E.bezierCurveTo(.45,-.7,.45,.7,0,1.6),E.bezierCurveTo(-.45,.7,-.45,-.7,0,-1.6);let z=new Un(E);z.rotateX(-Math.PI/2),B(z,new mt({color:4160826,roughness:.8,side:ye}),st);let G=new mt({color:3107636,roughness:.9});B(new Kt(.8,.9,8.5),G,[[190.8,.45,31]]),B(new Kt(32,.9,.8),G,[[210,.45,47.6]])}let _e=[[5,6,26],[5,7,28],[3,9,26],[4,6,28],[1,9,28],[1,7,26],[2,8,26],[3,8,28],[4,8,26]],le=[[3,1],[2,1],[1,2],[1,3],[1,4],[4,5],[5,5],[4,4],[4,3],[4,2],[3,3],[2,3]],ee=(b,B)=>_e.find(([Q,tt])=>Q===b&&tt===B),Zt=(b,B)=>le.some(([Q,tt])=>Q===b&&tt===B);{let b=at(4,0);qt(270-1.2,270+1.2,ot.z0+ot.t+4,b.z1),Lt(b.x0,b.x1,b.z0,b.z1);let B=new Ct(new Un(Or(new Ae,3.5,8,Math.PI/8)),C);B.rotation.x=-Math.PI/2,B.position.set(270,.09,b.z0+24),B.receiveShadow=!0,n.add(B);let Q=Or(new Ae,3.9,8,Math.PI/8);Q.holes.push(Or(new ti,3.5,8,Math.PI/8));let tt=new Ct(new mn(Q,{depth:.3,bevelEnabled:!1}),h);tt.rotation.x=-Math.PI/2,tt.position.set(270,0,b.z0+24),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt),Et(b.x0+5,b.z0+9),Et(b.x1-5,b.z0+9),Et(b.x0+5,b.z1-5),Et(b.x1-5,b.z1-5),pt(265,b.z0+6),pt(275,b.z0+6)}{let b=at(1,10);Lt(b.x0,b.x1,b.z0,b.z1),qt(90-1.2,90+1.2,b.z0,ot.z1-ot.t-4),Et(b.x0+5,b.z0+5),Et(b.x1-5,b.z0+5),Et(b.x0+5,b.z1-5),Et(b.x1-5,b.z1-5),pt(b.x1-2,b.z1-2)}{let b=at(4,7);qt(b.x0+4,b.x1-4,b.z0+4,b.z1-4),Et(b.x0+3,b.z1-3),Et(b.x1-3,b.z1-3),pt(b.x0+2,b.z0+2)}{let b=at(2,9);nt(b.x0+12,b.x0+28,b.z0+10,b.z0+22),Et(b.x0+4,b.z0+4),Et(b.x1-4,b.z1-4),Et(b.x1-4,b.z0+4),pt(b.x0+2,b.z1-2),pt(b.x1-2,b.z0+2)}{let b=at(5,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,12,h,!0),pt(b.x0+1,b.z1-1)}{let b=at(5,9);dt(b.x0+2,b.x1-2,b.z0+2,b.z0+26,9,$,!1),Lt(b.x0,b.x1,b.z0+27,b.z1),Et(b.x0+4,b.z1-4),Et(b.x1-4,b.z1-4),pt(b.x0+2,b.z1-2)}{let b=at(5,8);dt(b.x0+6,b.x1-6,b.z0+6,b.z1-6,8,h,!1),pt(b.x1-2,b.z1-2)}for(let[b,B]of[[[1,5],[2,5]],[[1,6],[2,6]],[[3,5],[3,6]]]){let Q=at(...b),tt=at(...B),et=Math.min(Q.x0,tt.x0)+8,O=Math.max(Q.x1,tt.x1)-8,lt=Math.min(Q.z0,tt.z0)+8,ht=Math.max(Q.z1,tt.z1)-8,gt=[26,27,28][(b[0]+b[1])%3];I(et,O,lt,ht,gt*3.1,{floors:gt}),Et(Q.x0+4,Q.z0+4),pt(Q.x0+2,Q.z1-2)}let kt=new Set(["1,0","2,0","3,0","2,10","2,4","3,2","3,4","4,0","1,10","4,7","2,9","4,9","5,0","5,9","5,8","1,5","2,5","1,6","2,6","3,5","3,6"]);for(let[b,B]of Zl){if(kt.has(`${b},${B}`))continue;let Q=at(b,B),tt=ee(b,B);if(tt||Zt(b,B)){let et=tt?tt[2]:[26,27,28][(b+B)%3];I(Q.x0+8,Q.x1-8,Q.z0+8,Q.z1-8,et*3.1,{floors:et}),Et(Q.x0+4,Q.z0+4),Et(Q.x1-4,Q.z1-4),pt(Q.x0+2,Q.z1-2)}else Et(Q.x0+5,Q.z0+5),Et(Q.x1-5,Q.z1-5),pt(Q.x0+2,Q.z1-2)}{let b=at(4,9),B=(b.x0+b.x1)/2,Q=b.z0+9.94,tt=Q+20.12;ct(B-1.52,B+1.52,Q,tt,new mt({color:14073996,roughness:1}),.07);for(let et of[Q+1.22,tt-1.22])ct(B-1.6,B+1.6,et-.04,et+.04,M,.08);Et(b.x0+5,b.z0+5),Et(b.x1-5,b.z1-5),pt(b.x0+2,b.z1-2)}{let b={"C-1":[[3,1]],"C-2":[[2,1]],"C-3":[[1,2]],"C-4":[[1,3]],"C-5":[[1,4]],"C-6":[[1,5],[2,5]],"C-7":[[1,6],[2,6]],"C-8":[[3,5],[3,6]],"C-9":[[4,5]],"C-10":[[5,5]],"C-11":[[4,4]],"C-12":[[4,3]],"C-13":[[4,2]],"C-14":[[3,3]],"C-15":[[2,3]],"P-1":[[4,8]],"P-2":[[3,8]],"P-3":[[2,8]],"P-4":[[1,7]],"P-5":[[1,9]],"P-6":[[3,9]],"P-7":[[4,6]],"P-8":[[5,6]],"P-9":[[5,7]]},B=new mt({color:4086382,roughness:.15,metalness:.3}),Q=new mt({color:11570490,roughness:.4,metalness:.6});for(let[tt,et]of Object.entries(b)){let O=et.map(([pe,ke])=>at(pe,ke)),lt=Math.min(...O.map(pe=>pe.x0))+8,ht=Math.max(...O.map(pe=>pe.x1))-8,gt=Math.max(...O.map(pe=>pe.z1))-8,Tt=(lt+ht)/2,Ot=gt+2.5,Ht=new Ct(new Kt(14,6.4,5),B);Ht.position.set(Tt,3.2,Ot),Ht.castShadow=!0,Ht.receiveShadow=!0,n.add(Ht),Pt(Tt-7,Tt+7,gt,gt+5,6.4);for(let pe of[-6.4,6.4]){let ke=new Ct(new Te(.4,.4,6.8,10),h);ke.position.set(Tt+pe,3.4,Ot+2.2),ke.castShadow=!0,n.add(ke)}let Jt=new Ct(new Kt(15,.5,6),h);Jt.position.set(Tt,7.05,Ot+.5),Jt.castShadow=!0,Jt.receiveShadow=!0,n.add(Jt);let ae=Tt+9.2,jt=new Ct(new Te(.07,.07,3.5,6),v);jt.position.set(ae,1.75,Ot),jt.castShadow=!0,n.add(jt);let Me=new Ct(new Kt(2.6,.06,.06),v);Me.position.set(ae+1.3,3.47,Ot),n.add(Me);let be=document.createElement("canvas");be.width=512,be.height=192;let ve=be.getContext("2d");ve.fillStyle="#1b1f25",ve.fillRect(0,0,512,192),ve.strokeStyle="#e9c46a",ve.lineWidth=10,ve.strokeRect(5,5,502,182),ve.fillStyle="#d9d2bf",ve.textAlign="center",ve.textBaseline="middle",ve.font="bold 34px sans-serif",ve.fillText(tt[0]==="C"?"CARNESIA":"PAEONIA",256,56),ve.fillStyle="#ffffff",ve.font="bold 84px sans-serif",ve.fillText(tt,256,130);let qe=new Se(be);qe.colorSpace=re;let Be=new mt({map:qe,roughness:.5}),Fe=new Ct(new Kt(2.4,.9,.08),[Q,Q,Q,Q,Be,Be]);Fe.position.set(ae+1.2,2.95,Ot),Fe.castShadow=!0,n.add(Fe)}}if(k.length){let b=k.length,B=new ge(new Te(.07,.09,4.2,6),v,b),Q=new ge(new Kt(.8,.18,.35),d,b);k.forEach(([tt,et],O)=>{H.makeTranslation(tt,2.1,et),B.setMatrixAt(O,H),H.makeTranslation(tt,4.3,et),Q.setMatrixAt(O,H)}),B.castShadow=!0,Q.castShadow=!0,n.add(B,Q)}}var ya=7.3,SM=3.2,bM=.3,wM=20;function TM(){let n=new Te(bM,SM,ya,wM,1,!0);n.translate(0,ya/2,0);let t=n.attributes.position,e=new Float32Array(t.count*4);for(let i=0;i<t.count;i++){let s=Math.min(1,Math.max(0,t.getY(i)/ya));e[i*4]=1,e[i*4+1]=.85,e[i*4+2]=.55,e[i*4+3]=.5*s*s}return n.setAttribute("color",new on(e,4)),n}function AM(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,230,170,1)"),e.addColorStop(.2,"rgba(255,200,120,0.6)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new Se(n);return i.colorSpace=re,i}function Td(n,t){let e=Math.max(1,t.length),i=new Ie({vertexColors:!0,transparent:!0,opacity:0,blending:Qi,depthWrite:!1,side:We}),s=new Ie({map:AM(),transparent:!0,opacity:0,blending:Qi,depthWrite:!1}),r=new ge(TM(),i,e),o=new ge(new ze(2.6,2.6),s,e);o.instanceMatrix.setUsage(ha),r.frustumCulled=o.frustumCulled=!1,r.count=o.count=t.length,r.visible=o.visible=!1;let a=new nn;t.forEach(([l,u,f],d)=>{a.position.set(l,u,f),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,n.add(r,o);let c=t.map(([l,u,f])=>new N(l,u+ya,f));return{setNight(l){i.opacity=.9*l,s.opacity=l,r.visible=o.visible=l>.02},draw(l){o.visible&&(c.forEach((u,f)=>{a.position.copy(u),a.lookAt(l.position),a.updateMatrix(),o.setMatrixAt(f,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}var Fr=class n extends Ct{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new tn;let i=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new kn,f=new N,d=new N,h=new N,g=new oe,x=new N(0,0,-1),p=new Ce,m=new N,y=new N,_=new Ce,w=new oe,C=this.camera,R=new en(r,o,{samples:l,type:yn}),M=new Ye({name:c.name!==void 0?c.name:"unspecified",uniforms:fi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=R.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(T,v,S){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(d,h),m.dot(f)>0)return;m.reflect(f).negate(),m.add(d),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),y.subVectors(d,x),y.reflect(f).negate(),y.add(d),C.position.copy(m),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(f),C.lookAt(y),C.far=S.far,C.updateMatrixWorld(),C.projectionMatrix.copy(S.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(C.projectionMatrix),w.multiply(C.matrixWorldInverse),w.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(C.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=C.projectionMatrix;_.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],_.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],_.z=-1,_.w=(1+D.elements[10])/D.elements[14],p.multiplyScalar(2/p.dot(_)),D.elements[2]=p.x,D.elements[6]=p.y,D.elements[10]=p.z+1-a,D.elements[14]=p.w,i.visible=!1;let W=T.getRenderTarget(),$=T.xr.enabled,P=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(R),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(v,C),T.xr.enabled=$,T.shadowMap.autoUpdate=P,T.setRenderTarget(W);let U=S.viewport;U!==void 0&&T.state.viewport(U),i.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),i.material.dispose()}}};Fr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ma=16,Ad=2.4,RM=.03,CM={name:"WetPuddle",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},opacity:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float fade;
    varying vec4 vUv;
    varying float vFade;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vFade = fade;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float opacity;
    varying vec4 vUv;
    varying float vFade;
    void main() {
      vec4 base = texture2DProj(tDiffuse, vUv);
      gl_FragColor = vec4(base.rgb * color, vFade * opacity);
    }`};function Rd(n,t){let e=[],i=[],s=[];t.forEach(([l,u])=>{let f=e.length/3;e.push(l,-u,0),i.push(1);for(let d=0;d<Ma;d++){let h=d/Ma*Math.PI*2;e.push(l+Math.cos(h)*Ad,-u+Math.sin(h)*Ad,0),i.push(0)}for(let d=0;d<Ma;d++)s.push(f,f+1+d,f+1+(d+1)%Ma)});let r=new Ee;r.setAttribute("position",new $t(e,3)),r.setAttribute("fade",new $t(i,1)),r.setIndex(s);let o=new Fr(r,{textureWidth:512,textureHeight:512,multisample:0,color:10465988,clipBias:.003,shader:CM});o.rotation.x=-Math.PI/2,o.position.y=RM,o.material.transparent=!0,o.material.depthWrite=!1,o.material.side=ye,o.visible=!1,n.add(o);let a=0,c=o.onBeforeRender;return o.onBeforeRender=function(l,u,f){a++&1||c.call(this,l,u,f)},{setNight(l){o.visible=l>.02,o.material.uniforms.opacity.value=.75*l}}}var IM=60,Ea=440;var Ld=13228259,Nn={lampMat:null,shopGlowMat:null},De={L:null};function wn(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var zn=[],qn=[],Cd=[15919832,13220250,10135218,11885130,14275267,14926723,9417640,10978682,7307153],Pd=[16777215,15984860,15127485],Id={old:[["old",.35],["shopping",.2],["house",.2],["apartment",.25]],core:[["office",.45],["hotel",.15],["shopping",.15],["apartment",.25]],market:[["shopping",.3],["old",.15],["apartment",.35],["house",.2]],residential:[["house",.4],["apartment",.5],["shopping",.1]],industrial:[["industrial",.6],["old",.2],["shopping",.2]]};function Js(n,t,e=1,i=1){let s=document.createElement("canvas");s.width=s.height=n,t(s.getContext("2d"),n);let r=new Se(s);return r.wrapS=r.wrapT=vn,r.repeat.set(e,i),r.colorSpace=re,r.anisotropy=4,r}function Jl(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function $l(n,t,e,i,s,r){for(let o=0;o<r;o++){let a=Math.round(i+(e()-.5)*s);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(e()*t,e()*t,2,2)}}function LM(n,t,e){let r=new ze(1200,1200,150,150);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=[];for(let l=0;l<o.count;l++){let u=o.getX(l),f=o.getZ(l);o.setY(l,ce(u,f));let h=t.inside(u,f,-4)?[1,1,1]:[.55,.7,.42];a.push(h[0],h[1],h[2])}r.setAttribute("color",new $t(a,3)),r.computeVertexNormals();let c=new Ct(r,e);c.receiveShadow=!0,n.add(c)}function Dd(n){let t=Xf();De.L=t;let e=wn(20260612),i=wn(99),s=new Kt(1,1,1),r=new oe,o=new oe,a=new N(0,1,0),c=(L,q,rt)=>{let st=Math.cos(L.a),E=Math.sin(L.a);return{x:L.wx+q*st-rt*E,z:L.wz+q*E+rt*st}},l=(L,q,rt,st,E,z,G,F=!0)=>{let Y=new Ct(s,G);return Y.scale.set(rt-q,z,E-st),Y.position.set((q+rt)/2,z/2,(st+E)/2),Y.castShadow=F,Y.receiveShadow=!0,L.add(Y),Y},u=(L,q,rt,st,E,z)=>{let G=(q+rt)/2,F=(st+E)/2,Y=c(L,G,F),ft=[c(L,q,st),c(L,rt,st),c(L,rt,E),c(L,q,E)],xt=ft.map(At=>At.x),ut=ft.map(At=>At.z);zn.push({cx:Y.x,cz:Y.z,hu:(rt-q)/2,hv:(E-st)/2,a:L.a,h:z,x0:Math.min(...xt),x1:Math.max(...xt),z0:Math.min(...ut),z1:Math.max(...ut)})},f=Js(128,(L,q)=>{L.fillStyle="#4a4e55",L.fillRect(0,0,q,q),$l(L,q,i,80,70,1400)},1,1),d=Js(128,(L,q)=>{L.fillStyle="#bfc4c9",L.fillRect(0,0,q,q),$l(L,q,i,185,40,500),L.strokeStyle="#9ba2a9",L.lineWidth=3;for(let rt=0;rt<=q;rt+=q/2)L.beginPath(),L.moveTo(rt,0),L.lineTo(rt,q),L.stroke(),L.beginPath(),L.moveTo(0,rt),L.lineTo(q,rt),L.stroke()},1,1),h=Js(128,(L,q)=>{L.fillStyle="#4f8f4a",L.fillRect(0,0,q,q),$l(L,q,i,110,90,1600)},1,1),g=Js(128,(L,q)=>{L.fillStyle="#ffffff",L.fillRect(0,0,q,q),L.fillStyle="#c9c9c9",L.fillRect(0,q-6,q,6);let rt=26,st=22,E=76,z=62,G=L.createLinearGradient(0,st,0,st+z);G.addColorStop(0,"#3e5a72"),G.addColorStop(1,"#16222e"),L.fillStyle="#e8e8e8",L.fillRect(rt-4,st-4,E+8,z+8),L.fillStyle=G,L.fillRect(rt,st,E,z),L.fillStyle="rgba(255,255,255,0.18)",L.fillRect(rt+6,st+4,18,z-8),L.fillStyle="#d9d9d9",L.fillRect(rt-6,st+z+4,E+12,4)},1,1),x=new mt({map:Jl(h,60,60),roughness:1}),p=new mt({map:Jl(d,70,70),vertexColors:!0,roughness:.95}),m=new mt({map:f,roughness:.9}),y=new Ie({color:15913546}),_=new mt({color:7031339,roughness:1}),w=[3112250,4033087,2780724].map(L=>new mt({color:L,roughness:.9,flatShading:!0})),C=new mt({color:16053492,roughness:.7}),R=new mt({color:13840175,roughness:.6}),M=new mt({color:2902622,roughness:.2,metalness:.3}),T=new mt({color:15527148,roughness:.9}),v=new mt({color:13883355,roughness:.8}),S=new mt({color:15722194,roughness:.75}),D=new mt({color:9076595,roughness:.8}),W=new mt({color:15328474,roughness:.35}),$=new mt({color:15854296,roughness:.6}),P=document.createElement("canvas");P.width=256,P.height=128;let U=P.getContext("2d");U.fillStyle="#ffffff",U.fillRect(0,6,256,14),U.fillRect(0,106,256,14);for(let L=4;L<256;L+=16)U.fillRect(L,20,5,86);let H=new Se(P);H.colorSpace=re;let Z=new mt({map:H,alphaTest:.5,side:ye,roughness:.6}),V=new mt({color:10508346,roughness:.7});LM(n,t,p);let X=Jf(n,t,{asphalt:m,kerb:v,paint:y,zebra:T});nd(n,t);let J=X.lampSpots.filter(([L,q])=>t.inside(L,q,0));J.forEach(([L,q])=>qn.push({x:L,z:q,r:.25}));let K=new ge(new Te(.1,.14,7.5,16),new mt({color:3817286,roughness:.5,metalness:.6}),Math.max(1,J.length)),_t=new mt({color:16774358,emissive:16771504,emissiveIntensity:.4});Nn.lampMat=_t;let j=new ge(new Kt(.8,.18,.35),_t,Math.max(1,J.length));J.forEach(([L,q],rt)=>{let st=ce(L,q);r.makeTranslation(L,st+3.75,q),K.setMatrixAt(rt,r),r.makeTranslation(L,st+7.3,q),j.setMatrixAt(rt,r)}),K.castShadow=!0,j.castShadow=!0,n.add(K,j),Nn.lampBeams=Td(n,J.map(([L,q])=>[L,ce(L,q),q])),Nn.puddles=Rd(n,J.filter(([L,q])=>ce(L,q)===0));let ct=document.createElement("canvas");ct.width=ct.height=128;let It=ct.getContext("2d"),vt=It.createRadialGradient(64,64,0,64,64,64);vt.addColorStop(0,"rgba(255,214,150,1)"),vt.addColorStop(.5,"rgba(255,200,120,0.35)"),vt.addColorStop(1,"rgba(255,200,120,0)"),It.fillStyle=vt,It.fillRect(0,0,128,128);let Pt=new Se(ct);Pt.colorSpace=re;let Lt=new Ie({map:Pt,transparent:!0,depthWrite:!1,blending:Qi,opacity:0});Nn.poolMat=Lt;let qt=new ze(1,1);qt.rotateX(-Math.PI/2);let Et=new ge(qt,Lt,Math.max(1,J.length));J.forEach(([L,q],rt)=>{r.compose(new N(L,ce(L,q)+.07,q),new Ne,new N(14,1,14)),Et.setMatrixAt(rt,r)}),n.add(Et);let Wt={neem:[],cone:[],umbrella:[]};wd(n,{STEP:IM,INSET:10,solids:zn,trees:qn,TREE:Wt,addBox:(L,q,rt,st,E,z,G=!0)=>{let F=new Ct(s,z);return F.scale.set(q-L,E,st-rt),F.position.set((L+q)/2,E/2,(rt+st)/2),F.castShadow=G,F.receiveShadow=!0,n.add(F),F},tiled:Jl,facade:g,grassMat:x,glassDark:M,lampMat:_t});for(let[L,q]of X.treeSpots){if(!t.inside(L,q,4))continue;let rt=e();Wt[rt<.5?"neem":rt<.8?"cone":"umbrella"].push([L,q]),qn.push({x:L,z:q,r:.5})}let k=new mt({color:16742938,roughness:.8,side:ye}),pt={tanks:[],acs:[],signs:[],stalls:[]},at=[],bt=[],dt=[],Xt=[],Nt=[],I=[],A=(L,q,rt,st,E)=>{for(let z of[-L.hv,L.hv]){let G=c(L,0,z+Math.sign(z)*(st/2-.02));E.push([G.x,q,G.z,-L.a,2*L.hu,rt,st])}for(let z of[-L.hu,L.hu]){let G=c(L,z+Math.sign(z)*(st/2-.02),0);E.push([G.x,q,G.z,Math.PI/2-L.a,2*L.hv,rt,st])}},nt=[],Mt=[],ot=(L,q,rt,st,E,z,G,F,Y)=>{let ft=c(L,q,rt);nt.push([ft.x,st,ft.z,E,z,G,F,Y])},yt={front:(L,q,rt)=>c(L,q,-L.hv-rt),back:(L,q,rt)=>c(L,q,L.hv+rt),left:(L,q,rt)=>c(L,-L.hu-rt,q),right:(L,q,rt)=>c(L,L.hu+rt,q)},Gt=(L,q,rt,st,E,z,G,F,Y)=>{let ft=yt[q](L,rt,st),xt=q==="front"||q==="back";Nt.push([ft.x,E,ft.z,xt?-L.a:Math.PI/2-L.a,z,G,F,Y])},zt=[11840926,10854289,12893613],Bt=[3883592,3093819,3883592],Yt=(L,q,rt,st,E,z,G)=>{let F=zt[Math.floor(G()*zt.length)],Y=Bt[Math.floor(G()*Bt.length)];Gt(L,q,rt,z/2,st,E,.2,z,F),Gt(L,q,rt-E/2+.05,z/2,st+.55,.1,.9,z,F),Gt(L,q,rt+E/2-.05,z/2,st+.55,.1,.9,z,F),Gt(L,q,rt-E*.3,z*.35,st-.21,.22,.22,z*.7,F),Gt(L,q,rt+E*.3,z*.35,st-.21,.22,.22,z*.7,F),B.shadeFace(L,q,rt-E/2,rt+E/2,st-L.base+.1,st-L.base+.9,.4,0);let ft=yt[q](L,rt,z-.04),xt=q==="front"||q==="back";I.push([ft.x,st+.55,ft.z,xt?-L.a:Math.PI/2-L.a,E,.9,Y])},ie=(L,q,rt,st)=>{for(let E of[-1,1])for(let z of[-1,1]){let G=c(L,E*L.hu,z*L.hv);Nt.push([G.x,(q+rt)/2,G.z,-L.a,.8,rt-q,.8,st])}},wt=(L,q,rt,st,E,z=!1)=>{let{hu:G,hv:F}=q,Y=q.base+st;if(rt==="apartment"&&E()<.3){let At=(E()*2-1)*(G-3.2);z||Nr(L,At-2,At+2,-F-1.2,-F,0,st-.5,b.styles.barePlaster,16777215,.85)}if(E()<(rt==="old"?.4:.35)){Mt.push([q.wx,Y,q.wz,-q.a-Math.PI/2,2*F,Math.min(4,F*.5),2*G]);return}let ft=.35,xt=.9,ut=13222580;if(rt==="apartment"&&(ot(q,0,F-ft/2,Y+xt/2,-q.a,2*G,xt,ft,ut),ot(q,0,-F+ft/2,Y+xt/2,-q.a,2*G,xt,ft,ut),ot(q,G-ft/2,0,Y+xt/2,Math.PI/2-q.a,2*F,xt,ft,ut),ot(q,-G+ft/2,0,Y+xt/2,Math.PI/2-q.a,2*F,xt,ft,ut)),E()<.5){let At=(E()*2-1)*(G-3),Vt=(E()*2-1)*(F-3);ot(q,At,Vt,Y+1.3,-q.a,2.6,2.6,2.6,14275267)}rt==="apartment"&&st>=24&&E()<.5&&ot(q,0,0,Y+2.5,-q.a,Math.max(2,2*G-7),5,Math.max(2,2*F-7),13617078)},_e=[12597547,3050327,15105570,2912176,15921906],le=[["SHARMA MEDICAL","#c62828","#ffffff"],["GUPTA SWEETS","#ef6c00","#4e1d00"],["NEW STAR TAILORS","#2e7d32","#ffffff"],["MOBILE & REPAIR","#1565c0","#ffffff"],["KRISHNA DHABA","#f9a825","#3e2000"],["SHIV CHAI","#5d4037","#ffd54f"],["PHOTOSTAT","#f5f5f5","#111111"],["HAIR CUT SALON","#6a1b9a","#ffffff"],["COMPUTER CLASSES","#00838f","#ffffff"],["DR. AGARWAL CLINIC","#ffffff","#1565c0"]],ee=(L,q,rt)=>{let st=document.createElement("canvas");st.width=512,st.height=180;let E=st.getContext("2d");E.fillStyle=q,E.fillRect(0,0,512,180),E.fillStyle=rt,E.textAlign="center",E.textBaseline="middle";let z=96;for(E.font=`bold ${z}px sans-serif`;E.measureText(L).width>480&&z>24;)z-=4,E.font=`bold ${z}px sans-serif`;E.fillText(L,256,92);let G=new Se(st);return G.colorSpace=re,G},Zt=L=>{let q=kt(L);l(q,-7.5,7.5,-7.5,7.5,.8,W),l(q,-3.5,3.5,6,8.5,.4,W),l(q,-5,5,-5,5,5,S),u(L,-5,5,-5,5,L.base+5);for(let z=0;z<8;z++){let G=z*Math.PI/4,F=Math.cos(G)*6.4,Y=Math.sin(G)*6.4,ft=new Ct(new Te(.4,.45,5.5,10),$);ft.position.set(F,2.75,Y),ft.castShadow=!0,q.add(ft);let xt=c(L,F,Y);qn.push({x:xt.x,z:xt.z,r:.5})}let rt=new Ct(new Mn(4.2,28,14,0,Math.PI*2,0,Math.PI/2),S);rt.position.set(0,5,0),rt.castShadow=!0,q.add(rt);let st=new Ct(new Te(.05,.05,3,6),D);st.position.set(0,10.7,0),q.add(st);let E=new Ct(new ze(1.4,.9),k);E.position.set(.75,11.6,0),q.add(E)},kt=L=>{let q=new rn;return q.position.set(L.wx,L.base,L.wz),q.rotation.y=-L.a,n.add(q),q},b=Md(g);b.styles=gd();let B=_d(b.styles);b.walls=B;let Q=wn(5150),tt=wn(7331),et=wn(4417);for(let L of t.lots){let q=Math.cos(L.a),rt=Math.sin(L.a);L.wx=L.ox+L.cu*q-L.cv*rt,L.wz=L.oz+L.cu*rt+L.cv*q;let st=[[-L.hu,-L.hv],[L.hu,-L.hv],[L.hu,L.hv],[-L.hu,L.hv]].map(([E,z])=>c(L,E,z));L.base=Math.min(ce(L.wx,L.wz),...st.map(E=>ce(E.x,E.z)))}for(let L of t.lots){if(L.kind==="hospital"){let Rt=kt(L),Dt=$e.half;l(Rt,-Dt,Dt,-Dt,Dt,$e.h,C),l(Rt,-2,2,-Dt-.25,-Dt+.05,3,R,!1),l(Rt,-.8,.8,-Dt-.3,-Dt+.1,6,R,!1),u(L,-Dt,Dt,-Dt,Dt,L.base+$e.h);continue}if(L.kind==="temple"){Zt(L);continue}if(L.park){let Rt=kt(L),Dt=new Ct(new ze(L.hu*2,L.hv*2),x);Dt.rotation.x=-Math.PI/2,Dt.position.set(0,.04,0),Dt.receiveShadow=!0,Rt.add(Dt);for(let ne=0;ne<7;ne++){let fe=(e()*2-1)*(L.hu-3),se=(e()*2-1)*(L.hv-3),he=c(L,fe,se);Wt.neem.push([he.x,he.z]),qn.push({x:he.x,z:he.z,r:.5})}continue}let q=Id[L.district]||Id.residential,rt=e(),st=q[q.length-1][0],E=0;for(let[Rt,Dt]of q)if(E+=Dt,rt<E){st=Rt;break}let z=L.hu,G=L.hv,F=st==="house"?6+Math.floor(e()*3)*1.5:st==="office"?36+Math.floor(e()*5)*6:st==="hotel"?24+Math.floor(e()*3)*3:st==="shopping"?10+Math.floor(e()*2)*2:st==="industrial"?7+Math.floor(e()*2)*1.5:st==="old"?13+Math.floor(e()*2)*3:8+Math.floor(e()*9)*4,Y=kt(L),ft=[0,-1],xt=st==="apartment"&&F>=24&&z>5&&G>5&&et()<.5,ut=xt?Oe*Math.floor((F-2*Oe)/Oe):F,At=xt?{...L,hu:z-2.2,hv:G-2.2}:L;if(st!=="house"&&st!=="apartment"){if(Ed(Y,b,st,{x0:-z,x1:z,z0:-G,z1:G,h:F,front:ft},Q),st==="hotel"||st==="old")for(let Rt=1;Rt*Oe<F-1;Rt++)A(L,L.base+Rt*Oe,.22,.3,dt);st==="hotel"&&A(L,L.base+F-.45,.9,.36,Xt)}else{let Rt=Cd[Math.floor(e()*Cd.length)],Dt=tt()<.4,ne=Dt?Pd[Math.floor(tt()*Pd.length)]:Rt,fe={nU:Math.max(1,Math.floor(2*z/4)),nV:Math.max(1,Math.floor(2*G/4))};if(B.body(L,z,G,0,ut,Dt?"brick":"plaster",ne,et,fe),xt&&B.body(L,At.hu,At.hv,ut,F,Dt?"brick":"plaster",ne,et,fe),st==="apartment"){A(At,L.base+F-.45,.9,.36,Xt);for(let se=1;se*Oe<F-1;se++)A(se*Oe>ut?At:L,L.base+se*Oe,.22,.3,dt)}if(st==="house"){let se=2*z,he=new Ae;he.moveTo(-se/2-.6,0),he.lineTo(se/2+.6,0),he.lineTo(0,3.2),he.closePath();let ue=new Ct(new mn(he,{depth:2*G,bevelEnabled:!1}),V);ue.position.set(0,F,-G),ue.castShadow=!0,ue.receiveShadow=!0,Y.add(ue)}}if(u(L,-z,z,-G,G,L.base+F),st==="apartment"){let Rt=[14998731,14275784,15788760][Math.floor(et()*3)];if(ie(L,L.base,L.base+(xt?ut:F),Rt),xt&&ie(At,L.base+ut,L.base+F,Rt),et()<.4){let fe=xt?ut:F,se=et()<.5?-1:1;Gt(L,"front",se*(z-1),.12,L.base+fe/2,.14,fe,.14,10133668)}let Dt=Math.max(1,Math.floor(2*z/4)),ne=Math.max(1,Math.floor(2*G/4));for(let fe=1;fe*Oe<F-1;fe++){let se=L.base+fe*Oe,he=xt&&fe*Oe>ut?At:L;for(let ue=0;ue<Dt;ue++)if(e()<.3){let te=-he.hu+(ue+.5)*2*he.hu/Dt,xn=Math.min(3.2,2*he.hu/Dt-.8);xn>=1.6&&(Yt(he,"front",te,se,xn,1.3,et),Yt(he,"back",te,se,xn,1.3,et))}for(let ue=0;ue<ne;ue++)if(e()<.3){let te=-he.hv+(ue+.5)*2*he.hv/ne,xn=Math.min(3.2,2*he.hv/ne-.8);xn>=1.6&&(Yt(he,"left",te,se,xn,1.3,et),Yt(he,"right",te,se,xn,1.3,et))}}e()<.6&&bt.push({lot:L,u:0,w:Math.min(12,2*z-2),c:Math.floor(e()*_e.length),base:L.base})}if((st==="apartment"||st==="old")&&wt(Y,At,st,F,tt,xt),st!=="house"&&at.push({lot:xt?At:L,y:L.base+F}),e()<.6){let Rt=c(L,-z+2+e()*(2*z-4),-G+2+e()*(2*G-4));pt.tanks.push([Rt.x,L.base+F,Rt.z,e()<.5?0:1])}for(let Rt=1;Rt*3.2<F-2;Rt++)if(e()<.3){let Dt=Math.floor(e()*4),ne=L.base+Rt*3.2+1.6,fe,se,he;Dt===0?(fe=-z+1+e()*(2*z-2),se=-G-.25,he=0):Dt===1?(fe=-z+1+e()*(2*z-2),se=G+.25,he=0):Dt===2?(fe=-z-.25,se=-G+1+e()*(2*G-2),he=Math.PI/2):(fe=z+.25,se=-G+1+e()*(2*G-2),he=Math.PI/2);let ue=c(L,fe,se);pt.acs.push([ue.x,ne,ue.z,he-L.a])}if((st==="apartment"||st==="shopping"||st==="old"||st==="house")&&e()<.55){let Rt=c(L,(e()*2-1)*(z-1.5),-G-.1);pt.signs.push([Rt.x,Rt.z,Math.min(12,2*z-2),Math.floor(e()*le.length),L.base+3.5,Math.PI-L.a])}if(e()<.2){let Rt=c(L,(e()*2-1)*(z-3),-G-2.2);pt.stalls.push([Rt.x,Rt.z,-L.a])}}let O=new mt({color:2902622,roughness:.2,metalness:.3,emissive:16758886,emissiveIntensity:0,emissiveMap:Js(64,(L,q)=>{L.fillStyle="#ffffff",L.fillRect(0,0,q,q),L.fillStyle="#202020",L.fillRect(0,0,q,q*.06),L.fillRect(0,q*.94,q,q*.06),L.fillRect(0,0,q*.05,q),L.fillRect(q*.95,0,q*.05,q)})});Nn.shopGlowMat=O;let lt=new ge(s,O,Math.max(1,bt.length)),ht=new ge(s,new mt({color:16777215,roughness:.8}),Math.max(1,bt.length)),gt=new Ne;if(bt.forEach((L,q)=>{let rt=c(L.lot,L.u,-L.lot.hv-.12),st=c(L.lot,L.u,-L.lot.hv-.7);gt.setFromAxisAngle(a,-L.lot.a),r.compose(new N(rt.x,L.base+1.1,rt.z),gt,new N(L.w,2.2,.1)),lt.setMatrixAt(q,r),r.compose(new N(st.x,L.base+2.4,st.z),gt,new N(L.w+.4,.12,1.2)),ht.setMatrixAt(q,r),ht.setColorAt(q,new Ut(_e[L.c]))}),lt.castShadow=!0,ht.castShadow=!0,n.add(lt,ht),B.build(n),Nn.windowMat=B.litMat,ed(n,t,bt),td(n,at),Nt.length){let L=new ge(s,new mt({color:16777215,roughness:.8}),Nt.length);Nt.forEach(([q,rt,st,E,z,G,F,Y],ft)=>{gt.setFromAxisAngle(a,E),r.compose(new N(q,rt,st),gt,new N(z,G,F)),L.setMatrixAt(ft,r),L.setColorAt(ft,new Ut(Y))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(I.length){let L=new ge(new ze(1,1),Z,I.length);I.forEach(([q,rt,st,E,z,G,F],Y)=>{gt.setFromAxisAngle(a,E),r.compose(new N(q,rt,st),gt,new N(z,G,1)),L.setMatrixAt(Y,r),L.setColorAt(Y,new Ut(F))}),L.receiveShadow=!0,n.add(L)}let Tt=(L,q)=>{if(!L.length)return;let rt=new ge(s,q,L.length);L.forEach(([st,E,z,G,F,Y,ft],xt)=>{gt.setFromAxisAngle(a,G),r.compose(new N(st,E,z),gt,new N(F,Y,ft)),rt.setMatrixAt(xt,r)}),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt)};if(Tt(dt,new mt({color:15130573,roughness:.85})),Tt(Xt,new mt({color:13879990,roughness:.8})),nt.length){let L=new ge(s,new mt({color:16777215,roughness:.85}),nt.length);nt.forEach(([q,rt,st,E,z,G,F,Y],ft)=>{gt.setFromAxisAngle(a,E),r.compose(new N(q,rt,st),gt,new N(z,G,F)),L.setMatrixAt(ft,r),L.setColorAt(ft,new Ut(Y))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(Mt.length){let L=new Ae;L.moveTo(-.5,0),L.lineTo(.5,0),L.lineTo(0,1),L.closePath();let q=new mn(L,{depth:1,bevelEnabled:!1});q.translate(0,0,-.5);let rt=new ge(q,V,Mt.length);Mt.forEach(([st,E,z,G,F,Y,ft],xt)=>{gt.setFromAxisAngle(a,G),r.compose(new N(st,E,z),gt,new N(F,Y,ft)),rt.setMatrixAt(xt,r)}),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt)}let Ot={neem:{trunk:3.6,crown:7.4,r:[4.2,3.3,4.2],blobs:26,w:3.6,h:3.6,palette:["#2f7d3a","#3d8a3f","#2a6e34","#4a9a3e","#5aa84a"]},cone:{trunk:1.8,crown:5.8,r:[1.6,4,1.6],blobs:18,w:2,h:3.4,palette:["#245c2e","#1f5227","#2b6a36","#1a4a24"]},umbrella:{trunk:3,crown:6.6,r:[5,1.6,5],blobs:28,w:3.4,h:3.4,palette:["#2f7d3a","#3d8a3f","#4a9a3e"],flowers:["#d9542b","#e8762d","#c0392b","#f0a040"]}},Ht=(L,q)=>{let rt=wn(q);return Js(256,(st,E)=>{for(let z=0;z<120;z++){let G=rt()*E,F=rt()*E,Y=rt()*Math.PI*2,ft=18+rt()*16;st.save(),st.translate(G,F),st.rotate(Y),st.fillStyle=L.palette[Math.floor(rt()*L.palette.length)],st.beginPath(),st.moveTo(0,0),st.quadraticCurveTo(ft*.5,-ft*.42,ft,0),st.quadraticCurveTo(ft*.5,ft*.42,0,0),st.fill(),st.restore()}if(L.flowers)for(let z=0;z<50;z++)st.fillStyle=L.flowers[Math.floor(rt()*L.flowers.length)],st.beginPath(),st.arc(rt()*E,rt()*E,3+rt()*3,0,Math.PI*2),st.fill()})},Jt=wn(5577),ae=[[1,1,1],[.9,1.08,.82],[.78,.95,.8],[1.06,1,.8],[.95,.86,.72],[.84,1,.9]],jt=new Ne,Me=new jn,be=new N(1,1,1),ve={neem:11,cone:22,umbrella:33};for(let L of["neem","cone","umbrella"]){let q=Ot[L],rt=Wt[L];if(!rt.length)continue;let st=new ge(new Te(.22,.32,1,7),_,rt.length),E=new ge(new ze(q.w,q.h),new mt({map:Ht(q,ve[L]),alphaTest:.4,side:ye,roughness:.8}),rt.length*q.blobs),z=0;rt.forEach(([G,F],Y)=>{let ft=ce(G,F),xt=.78+Jt()*.5,ut=ae[Math.floor(Jt()*ae.length)],At=new N(xt,xt,xt),Vt=new Ut(ut[0],ut[1],ut[2]);o.compose(new N(G,ft+q.trunk*xt/2,F),new Ne,new N(1,q.trunk*xt,1)),st.setMatrixAt(Y,o);for(let Rt=0;Rt<q.blobs;Rt++){let Dt=Math.acos(2*e()-1),ne=2*Math.PI*e(),fe=.45+.5*e();Me.set(e()*.4-.2,e()*Math.PI*2,e()*.4-.2),o.compose(new N(G+q.r[0]*fe*xt*Math.sin(Dt)*Math.cos(ne),ft+q.crown*xt+q.r[1]*fe*xt*Math.cos(Dt),F+q.r[2]*fe*xt*Math.sin(Dt)*Math.sin(ne)),jt.setFromEuler(Me),At),E.setMatrixAt(z,o),E.setColorAt(z,Vt),z++}}),st.castShadow=!0,n.add(st),E.receiveShadow=!0,n.add(E)}let qe=new ge(new Te(1.3,1.3,2.2,10),new mt({color:16777215,roughness:.55,metalness:.05}),Math.max(1,pt.tanks.length));pt.tanks.forEach(([L,q,rt,st],E)=>{r.makeTranslation(L,q+1.1,rt),qe.setMatrixAt(E,r),qe.setColorAt(E,new Ut(st?2829099:3043248))}),qe.castShadow=!0,n.add(qe);let Be=new ge(new Kt(.9,.6,.5),new mt({color:15001578,roughness:.6}),Math.max(1,pt.acs.length));pt.acs.forEach(([L,q,rt,st],E)=>{gt.setFromAxisAngle(a,st),r.compose(new N(L,q,rt),gt,new N(1,1,1)),Be.setMatrixAt(E,r)}),Be.castShadow=!0,n.add(Be),le.forEach(([L,q,rt],st)=>{let E=pt.signs.filter(G=>G[3]===st);if(!E.length)return;let z=new ge(new ze(1,1),new mt({map:ee(L,q,rt),roughness:.7}),E.length);E.forEach(([G,F,Y,,ft,xt],ut)=>{gt.setFromAxisAngle(a,xt),r.compose(new N(G,ft+0,F),gt,new N(Y,1.8,1)),z.setMatrixAt(ut,r)}),n.add(z)});let Fe=new ge(new Kt(1.6,1.3,2.2),new mt({color:10133670,roughness:.5,metalness:.3}),Math.max(1,pt.stalls.length)),pe=new ge(new Kt(2,.1,2.6),new mt({color:16777215,roughness:.8}),Math.max(1,pt.stalls.length)),ke=[12597547,3050327,15921906];return pt.stalls.forEach(([L,q,rt],st)=>{let E=ce(L,q);gt.setFromAxisAngle(a,rt),r.compose(new N(L,E+.65,q),gt,new N(1,1,1)),Fe.setMatrixAt(st,r),r.compose(new N(L,E+2.25,q),gt,new N(1,1,1)),pe.setMatrixAt(st,r),pe.setColorAt(st,new Ut(ke[st%ke.length])),qn.push({x:L,z:q,r:.9})}),Fe.castShadow=!0,pe.castShadow=!0,n.add(Fe,pe),{hospital:$e,spawn:Ir,start:Gf,signs:pt.signs.map(L=>[L[0],L[1]])}}function Oi(n,t,e){let i=!1;for(let s of zn)if(!(e>=s.h))if(s.a===void 0){let r=Math.max(s.x0,Math.min(n.x,s.x1)),o=Math.max(s.z0,Math.min(n.z,s.z1)),a=n.x-r,c=n.z-o,l=a*a+c*c;if(l>=t*t)continue;if(i=!0,l>1e-9){let u=Math.sqrt(l),f=(t-u)/u;n.x+=a*f,n.z+=c*f}else{let u=n.x-s.x0,f=s.x1-n.x,d=n.z-s.z0,h=s.z1-n.z,g=Math.min(u,f,d,h);g===u?n.x=s.x0-t:g===f?n.x=s.x1+t:g===d?n.z=s.z0-t:n.z=s.z1+t}}else{let r=Math.cos(s.a),o=Math.sin(s.a),a=n.x-s.cx,c=n.z-s.cz,l=a*r+c*o,u=-a*o+c*r,f=Math.max(-s.hu,Math.min(l,s.hu)),d=Math.max(-s.hv,Math.min(u,s.hv)),h=l-f,g=u-d,x=h*h+g*g;if(x>=t*t)continue;i=!0;let p,m;if(x>1e-9){let y=Math.sqrt(x),_=(t-y)/y;p=l+h*_,m=u+g*_}else{let y=l+s.hu,_=s.hu-l,w=u+s.hv,C=s.hv-u,R=Math.min(y,_,w,C);p=l,m=u,R===y?p=-s.hu-t:R===_?p=s.hu+t:R===w?m=-s.hv-t:m=s.hv+t}n.x=s.cx+p*r-m*o,n.z=s.cz+p*o+m*r}for(let s of qn){let r=n.x-s.x,o=n.z-s.z,a=s.r+t,c=r*r+o*o;if(c>=a*a||c<1e-9)continue;let l=Math.sqrt(c),u=(a-l)/l;n.x+=r*u,n.z+=o*u,i=!0}return De.L?De.L.clamp(n,3):(n.x=Math.max(-Ea,Math.min(Ea,n.x)),n.z=Math.max(-Ea,Math.min(Ea,n.z))),i}var $s=1024,Hr=512;function DM(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Ud(n){let t=document.createElement("canvas");t.width=$s,t.height=Hr;let e=t.getContext("2d"),i=DM(2026),s=Hr/2,r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#04070e"),r.addColorStop(.5,"#0d1830"),r.addColorStop(1,"#4a3a30"),e.fillStyle=r,e.fillRect(0,0,$s,s);let o=e.createLinearGradient(0,s,0,Hr);o.addColorStop(0,"#2c2824"),o.addColorStop(1,"#080808"),e.fillStyle=o,e.fillRect(0,s,$s,Hr-s);for(let d=0;d<520;d++){let h=i()<.12;e.fillStyle=`rgba(255,255,255,${.35+i()*.65})`,e.fillRect(i()*$s,i()*s*.7,h?2:1,h?2:1)}e.globalCompositeOperation="lighter";for(let d=0;d<460;d++){let h=i()*$s,g=s-4-i()*70,x=3+i()*20,m=i()<.8?"255,190,110":"190,215,255",y=e.createRadialGradient(h,g,0,h,g,x);y.addColorStop(0,`rgba(${m},${.45+i()*.55})`),y.addColorStop(1,`rgba(${m},0)`),e.fillStyle=y,e.fillRect(h-x,g-x,x*2,x*2)}let a=$s*.3,c=Hr*.16,l=34,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"rgba(255,250,235,1)"),u.addColorStop(.45,"rgba(230,236,255,0.9)"),u.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2),e.globalCompositeOperation="source-over";let f=new Se(t);return f.mapping=gr,f.colorSpace=re,new Li(n).fromEquirectangular(f).texture}var Nd=1024,Sa=45,Kl=120,UM=24,NM=9,ba={day:16773596,dusk:16757370,night:9414358},Ks={day:13624309,night:2373458,ground:7170655,groundNight:2040358},Ql={day:14673642,night:1712690,dusk:15116426},zd=n=>Math.min(1,Math.max(0,n)),Qs=new Ut;function Od(n){let t=Math.PI*(n-6)/12;return new N(Math.cos(t),Math.sin(t),.45).normalize()}function Fd(n,t,e,i){let s=new sa(Ks.day,Ks.ground,.8);n.add(s);let r=new oa(ba.day,2.2);r.castShadow=!0,r.shadow.mapSize.set(Nd,Nd),Object.assign(r.shadow.camera,{left:-Sa,right:Sa,top:Sa,bottom:-Sa,near:1,far:320}),r.shadow.bias=-5e-4,r.shadow.normalBias=.03,n.add(r,r.target);let o=NM,a=Od(o),c=n.environment,l=Ud(t),u=!1,f=h=>{h!==u&&(u=h,n.environment=h?l:c)},d=()=>{a=Od(o);let h=a.y,g=zd((h+.05)/.2),x=zd(1-Math.max(h,0)/.4);r.color.set(ba.day).lerp(Qs.set(ba.dusk),x).lerp(Qs.set(ba.night),1-g),r.intensity=2.2*g,s.intensity=.22+(.8-.22)*g,s.color.set(Ks.night).lerp(Qs.set(Ks.day),g),s.groundColor.set(Ks.groundNight).lerp(Qs.set(Ks.ground),g),n.fog&&n.fog.color.set(Ql.night).lerp(Qs.set(Ql.day),g).lerp(Qs.set(Ql.dusk),x*g*.5),e.setLight({dir:a,day:g,warm:x,sunColor:r.color,fogColor:n.fog?n.fog.color:null}),f(g<(u?.45:.3)),i.lampMat&&(i.lampMat.emissiveIntensity=.4+(1-g)*2.6),i.shopGlowMat&&(i.shopGlowMat.emissiveIntensity=(1-g)*.9),i.carLampMat&&(i.carLampMat.emissiveIntensity=.5+(1-g)*1.4),i.lampBeams&&i.lampBeams.setNight(1-g),i.puddles&&i.puddles.setNight(1-g),i.windowMat&&(i.windowMat.emissiveIntensity=(1-g)*1.3),i.poolMat&&(i.poolMat.opacity=(1-g)*.6),t.toneMappingExposure=1.05+(1-g)*.12};return d(),{tick(h){o=(o+h*24/(UM*60))%24,d(),e.tick(h)},follow(h,g){r.target.position.set(h,0,g),r.position.set(h+a.x*Kl,a.y*Kl,g+a.z*Kl)},setHour(h){o=(h%24+24)%24,d()},getHour(){return o},sun:r}}function Hd(n){let t=new Set;n.traverse(e=>{if(e.material)for(let i of Array.isArray(e.material)?e.material:[e.material])!i.isMeshStandardMaterial||t.has(i)||(t.add(i),i.metalness>=.4?i.envMapIntensity=1.1:i.roughness<=.35?i.envMapIntensity=.9:i.envMapIntensity=.3)})}var Bd=.6,zM=.06,Fi=.04,wa=2,kd=1.6,OM=3;function FM(n,t){let e=Math.floor(n/8)*8,i=Math.floor(t/8)*8,s=(n-e)/8,r=(t-i)/8,o=ce(e,i),a=ce(e+8,i),c=ce(e,i+8),l=ce(e+8,i+8);return(o+(a-o)*s)*(1-r)+(c+(l-c)*s)*r}function HM(n){if(n.a!==void 0){let t=Math.cos(n.a),e=Math.sin(n.a),i=(s,r)=>[n.cx+s*t-r*e,n.cz+s*e+r*t];return{c:[n.cx,n.cz],p:[i(-n.hu,-n.hv),i(n.hu,-n.hv),i(n.hu,n.hv),i(-n.hu,n.hv)]}}return{c:[(n.x0+n.x1)/2,(n.z0+n.z1)/2],p:[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]]}}function Gd(n,t){let e=[],i=[],s=[],r=c=>{let l=e.length/3;for(let[u,f,d,h]of c)e.push(u,FM(u,f)+zM+h,f),i.push(0,0,0,d);s.push(l,l+1,l+2,l,l+2,l+3)};for(let c of t){if(c.h<1.2)continue;let{c:l,p:u}=HM(c);for(let f=0;f<4;f++){let d=u[f],h=u[(f+1)%4],g=(d[0]+h[0])/2-l[0],x=(d[1]+h[1])/2-l[1],p=Math.hypot(g,x)||1,m=g/p,y=x/p,_=h[0]-d[0],w=h[1]-d[1],C=Math.hypot(_,w)||1e-6,R=_/C,M=w/C,T=Math.max(1,Math.ceil(C/OM));for(let W=0;W<T;W++){let $=[d[0]+_*(W/T),d[1]+w*(W/T)],P=[d[0]+_*((W+1)/T),d[1]+w*((W+1)/T)];r([[$[0],$[1],Bd,0],[P[0],P[1],Bd,0],[P[0]+m*wa,P[1]+y*wa,0,0],[$[0]+m*wa,$[1]+y*wa,0,0]]);let U=[$[0]+m*Fi,$[1]+y*Fi],H=[P[0]+m*Fi,P[1]+y*Fi];r([[U[0],U[1],.5,0],[H[0],H[1],.5,0],[H[0],H[1],0,kd],[U[0],U[1],0,kd]])}let v=Math.min(.7,C),S=[d[0]+m*Fi,d[1]+y*Fi],D=[d[0]+R*v+m*Fi,d[1]+M*v+y*Fi];r([[S[0],S[1],.35,0],[D[0],D[1],.35,0],[D[0],D[1],0,3.2],[S[0],S[1],0,3.2]])}}if(!s.length)return;let o=new Ee;o.setAttribute("position",new $t(e,3)),o.setAttribute("color",new $t(i,4)),o.setIndex(s);let a=new Ct(o,new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.name="contact-shade",a.renderOrder=1,n.add(a)}var jl={};function Br(n,t,e,i,s){if(jl[n])return jl[n];let r=document.createElement("canvas");r.width=r.height=t,e(r.getContext("2d"),t);let o=new Se(r);return o.wrapS=o.wrapT=vn,o.repeat.set(i,s),o.colorSpace=re,o.anisotropy=4,jl[n]=o,o}function eh(){return Br("fabric",128,(n,t)=>{n.fillStyle="#f2f2f2",n.fillRect(0,0,t,t);let e=t/16;for(let i=0;i<16;i++){let s=i%2===0?.5:.22;n.fillStyle=`rgba(190,190,190,${s})`,n.fillRect(i*e,0,e*.5,t),n.fillStyle=`rgba(176,176,176,${s*.5})`,n.fillRect(0,i*e+e*.5,t,e*.5)}},6,6)}function Vd(){return Br("paint",256,(n,t)=>{n.fillStyle="#f4f4f4",n.fillRect(0,0,t,t);let e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<2600;s++){let r=226+Math.floor(i()*30);n.fillStyle=`rgba(${r},${r},${r},0.5)`,n.beginPath(),n.arc(i()*t,i()*t,.6+i()*1.6,0,Math.PI*2),n.fill()}},3,3)}function Wd(){return Br("glass",256,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#ffffff"),e.addColorStop(1,"#7d8e97"),n.fillStyle=e,n.fillRect(0,0,t,t),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.moveTo(t*.14,0),n.lineTo(t*.3,0),n.lineTo(t*.06,t),n.lineTo(-t*.1,t),n.closePath(),n.fill(),n.beginPath(),n.moveTo(t*.5,0),n.lineTo(t*.56,0),n.lineTo(t*.42,t),n.lineTo(t*.36,t),n.closePath(),n.fill()},1,1)}function Xd(){return Br("rim",256,(n,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,t,t),n.fillStyle="#7f858c";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()},1,1)}var th={};function kr(n,t,e,i){if(th[n])return th[n];let s=new Se(i());return s.wrapS=s.wrapT=vn,s.repeat.set(t,e),s.anisotropy=4,th[n]=s,s}function nh(n,t){let e=document.createElement("canvas");return e.width=e.height=n,t(e.getContext("2d"),n),e}function BM(n){let t=n.width,e=n.getContext("2d").getImageData(0,0,t,t).data,i=new Float32Array(t*t);for(let s=0;s<t*t;s++)i[s]=e[s*4]/255;return i}function ih(n,t,e){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d"),r=s.createImageData(n,n),o=(a,c)=>t[(c+n)%n*n+(a+n)%n];for(let a=0;a<n;a++)for(let c=0;c<n;c++){let l=-(o(c+1,a)-o(c-1,a))*e,u=(o(c,a+1)-o(c,a-1))*e,f=Math.hypot(l,u,1),d=(a*n+c)*4;r.data[d]=(l/f*.5+.5)*255,r.data[d+1]=(u/f*.5+.5)*255,r.data[d+2]=(1/f*.5+.5)*255,r.data[d+3]=255}return s.putImageData(r,0,0),i}function kM(n,t,e,i){return nh(n,s=>{let r=s.createImageData(n,n),o=i;for(let a=0;a<n*n;a++){o=o*16807%2147483647;let c=t+o/2147483647*(e-t);r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=c,r.data[a*4+3]=255}s.putImageData(r,0,0)})}function sh(){return kr("fabricNormal",6,6,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.25*Math.sin(2*Math.PI*16*i/128)+.25*Math.sin(2*Math.PI*16*e/128);return ih(128,t,2.5)})}function qd(){return kr("paintNormal",3,3,()=>{let n=nh(256,(t,e)=>{t.fillStyle="#808080",t.fillRect(0,0,e,e);let i=11,s=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){let o=s()*e,a=s()*e,c=3+s()*5,l=t.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,"#ffffff"),l.addColorStop(1,"rgba(128,128,128,0)"),t.fillStyle=l,t.fillRect(o-c,a-c,c*2,c*2)}});return ih(256,BM(n),.6)})}function Yd(){return kr("paintRough",3,3,()=>kM(256,215,255,23))}function Zd(){return kr("rimMetal",1,1,()=>nh(256,(n,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,t,t),n.fillStyle="#8a8a8a";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()}))}function Jd(){return kr("treadNormal",1,1,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.5*Math.sin(2*Math.PI*6*e/128);return ih(128,t,2)})}function rh(){return Br("lens",64,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#202020"),e.addColorStop(.5,"#ffffff"),e.addColorStop(1,"#202020"),n.fillStyle=e,n.fillRect(0,0,t,t)},1,1)}var oh=26,$d=8,ah=1.8,GM=2.8,Aa=[12597547,2388387,15844367,1999945,8207512,14673641,2899536,15105570],VM=n=>new ia({color:n,map:Vd(),normalMap:qd(),normalScale:new St(.3,.3),roughnessMap:Yd(),roughness:.34,metalness:.15,clearcoat:1,clearcoatRoughness:.1}),WM=new mt({color:3822950,map:Wd(),roughness:.08,metalness:.6}),XM=new mt({color:1381653,normalMap:Jd(),normalScale:new St(.7,.7),roughness:.9}),qM=new mt({color:12107462,map:Xd(),metalnessMap:Zd(),roughness:.3,metalness:.8}),np=new mt({color:16774064,emissive:16773280,emissiveMap:rh(),emissiveIntensity:1.6}),YM=new mt({color:7998476,emissive:16719904,emissiveMap:rh(),emissiveIntensity:1.1}),Kd=new mt({color:2105376,roughness:.7}),Ta=null;function Qd(n,t,e){let i=t-2*e,s=new mn(n,{depth:i,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:8,curveSegments:24});return s.translate(0,0,-i/2),s.rotateY(-Math.PI/2),s}function ip(){if(Ta)return Ta;let n=new Ae;n.moveTo(-2.1,.36),n.lineTo(-2.1,.72),n.quadraticCurveTo(-2.1,.98,-1.8,1),n.lineTo(1.55,1),n.quadraticCurveTo(2.1,.94,2.1,.62),n.lineTo(2.1,.36),n.quadraticCurveTo(2.1,.22,1.96,.22),n.lineTo(-1.96,.22),n.quadraticCurveTo(-2.1,.22,-2.1,.36);let t=new Ae;return t.moveTo(-1.25,.94),t.quadraticCurveTo(-.95,1.5,-.5,1.52),t.lineTo(.45,1.52),t.quadraticCurveTo(.95,1.48,1.22,.94),t.lineTo(-1.25,.94),Ta={body:Qd(n,1.9,.08),cabin:Qd(t,1.6,.08),tyre:(()=>{let e=new Te(.4,.4,.3,48);return e.rotateZ(Math.PI/2),e})(),rim:(()=>{let e=new Te(.22,.22,.32,36);return e.rotateZ(Math.PI/2),e})(),bumper:(()=>{let e=new es(.11,1.5,8,24);return e.rotateZ(Math.PI/2),e})(),bar:(()=>{let e=new es(.1,.9,8,24);return e.rotateZ(Math.PI/2),e})(),dome:new Mn(.15,28,20)},Ta}var sp=64,jd=[[-.95,.4,-1.3],[.95,.4,-1.3],[-.95,.4,1.3],[.95,.4,1.3]],ZM=[{geo:"tyre",mat:XM,at:jd,scale:[1,1,1]},{geo:"rim",mat:qM,at:jd,scale:[1,1,1]},{geo:"bumper",mat:Kd,at:[[0,.36,2.12],[0,.36,-2.12]],scale:[1,1,1]},{geo:"dome",mat:Kd,at:[[-.98,1.02,.5],[.98,1.02,.5]],scale:[.6,.8,1.3]},{geo:"dome",mat:np,at:[[-.62,.7,2.1],[.62,.7,2.1]],scale:[2,.6,.45]},{geo:"dome",mat:YM,at:[[-.62,.74,-2.1],[.62,.74,-2.1]],scale:[2,.6,.45]}],Gr=null;function JM(n){if(Nn.carLampMat=np,Gr)return;let t=ip();Gr=ZM.map(e=>{let i=new ge(t[e.geo],e.mat,sp*e.at.length);i.instanceMatrix.setUsage(ha),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,n.add(i);let s=e.at.map(([r,o,a])=>new oe().compose(new N(r,o,a),new Ne,new N(...e.scale)));return{mesh:i,local:s}})}var tp=new oe,ep=new oe;function rp(n){if(!Gr)return;let t=Math.min(n.length,sp);for(let e=0;e<t;e++){let i=n[e];i.g.updateMatrix(),tp.copy(i.g.matrix);for(let s of Gr){let r=s.local.length;for(let o=0;o<r;o++)ep.multiplyMatrices(tp,s.local[o]),s.mesh.setMatrixAt(e*r+o,ep)}}for(let e of Gr)e.mesh.count=t*e.local.length,e.mesh.instanceMatrix.needsUpdate=!0}function $M(n,t){let e=ip(),i=new rn,s=(o,a,c,l,u,f=1,d=1,h=1)=>{let g=new Ct(o,a);return g.position.set(c,l,u),g.scale.set(f,d,h),g.castShadow=!0,g.receiveShadow=!0,i.add(g),g},r=VM(n);if(s(e.body,r,0,0,0),s(e.cabin,[WM,r],0,0,0),t){s(e.bar,new mt({color:16777215,roughness:.4}),0,1.6,-.1);let o=s(e.dome,new Ie({color:16722731}),-.35,1.68,-.1,1.2,.8,1.2),a=s(e.dome,new Ie({color:2845695}),.35,1.68,-.1,1.2,.8,1.2);i.userData.lights=[o,a]}return i}function ch(n,t,e,i,s,r){let o=t==="police";JM(n);let a=$M(o?1845299:r,o);n.add(a);let c={g:a,kind:t,x:e,z:i,h:s,v:0,hp:100,colour:r,fireCd:0,stuck:0,unstick:0,lane:0,flicker:0,p:null,s:0,dir:1,cruise:9,off:!1};return ls(c),c}function ls(n){n.g.position.set(n.x,ce(n.x,n.z),n.z),n.g.rotation.y=n.h}function op(n,t,e,i,s){e>0?n.v+=e*12*(1-Math.max(n.v,0)/oh)*t:e<0?n.v>.5?n.v-=16*-e*t:n.v=Math.max(-$d,n.v-6*-e*t):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),3*t),s&&(n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),14*t)),n.v=Math.max(-$d,Math.min(oh,n.v));let r=Math.min(1,Math.abs(n.v)/7)*(1-.4*Math.min(1,Math.abs(n.v)/oh)),o=n.v<0?-1:1;n.h-=i*2.4*r*o*(s?1.5:1)*t,n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let a={x:n.x,z:n.z};Oi(a,ah,0)&&(n.x=a.x,n.z=a.z,n.v*=.25)}function ap(n,t){for(let e of t){if(e===n)continue;let i=n.x-e.x,s=n.z-e.z,r=Math.hypot(i,s),o=ah*2-.4;if(r<o&&r>1e-6){let a=(o-r)/r;n.x+=i*a*.5,n.z+=s*a*.5,e.x-=i*a*.5,e.z-=s*a*.5,n.v*=.6}}}function lh(n,t,e){if(e.a===void 0)return n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1;let i=Math.cos(e.a),s=Math.sin(e.a),r=n-e.cx,o=t-e.cz;return Math.abs(r*i+o*s)<e.hu&&Math.abs(-r*s+o*i)<e.hv}function hh(n,t,e,i){for(let r=1;r<24;r++){let o=r/24,a=n+(e-n)*o,c=t+(i-t)*o;for(let l of zn)if(l.h>1.5&&lh(a,c,l))return!0}return!1}function uh(n){let t=De.L.pointOn(n.p,n.s),e=GM*n.dir,i=-t.tz*e,s=t.tx*e;n.x=t.x+i,n.z=t.z+s,n.h=Math.atan2(t.tx*n.dir,t.tz*n.dir)}function cp(n,t,e,i){let s=De.L;n.s+=n.dir*t;for(let r=0;r<4&&(n.s>n.p.len||n.s<0);r++){let o=n.s>n.p.len?1:-1,a=o>0?n.s-n.p.len:-n.s,c=o>0?n.p.b:n.p.a,l=s.nodes[c].out.filter(h=>h!==n.p.id);if(!l.length){n.dir=-n.dir,n.s=o>0?n.p.len-a:a;continue}let u=l[Math.floor(e()*l.length)];if(i){let h=1/0;for(let g of l){let x=s.pieces[g],p=x.a===c?s.nodes[x.b]:s.nodes[x.a],m=Math.hypot(p.x-i.x,p.z-i.z);m<h&&(h=m,u=g)}}let f=s.pieces[u],d=f.a===c?1:-1;n.p=f,n.dir=d,n.s=d>0?a:f.len-a}n.s=Math.max(0,Math.min(n.p.len,n.s)),uh(n)}function lp(n,t,e,i){let s=!1;for(let o of e){if(o===n||o.p!==n.p||o.dir!==n.dir)continue;let a=(o.s-n.s)*n.dir;if(a>0&&a<9){s=!0;break}}let r=s?0:n.cruise;n.v+=Math.max(-10*t,Math.min(10*t,r-n.v)),cp(n,n.v*t,i,null)}var KM=n=>Math.atan2(Math.sin(n),Math.cos(n));function hp(n,t,e,i,s){let r=e-n.x,o=i-n.z,a=Math.hypot(r,o);if(a<34&&!hh(n.x,n.z,e,i)){n.off=!0;let l=Math.atan2(r,o),u=KM(l-n.h);n.h+=Math.max(-2.5*t,Math.min(2.5*t,u));let f=a>10?14:0;n.v=f,n.x+=Math.sin(n.h)*f*t,n.z+=Math.cos(n.h)*f*t;let d={x:n.x,z:n.z};return Oi(d,ah,0)&&(n.x=d.x,n.z=d.z),{shoot:a<34,d:a}}if(n.off||!n.p){let l=De.L.nearestRoad(n.x,n.z);n.p=l.piece,n.s=l.s,n.off=!1;let u=De.L.pointOn(n.p,n.s);n.dir=u.tx*Math.sin(n.h)+u.tz*Math.cos(n.h)>=0?1:-1}return n.cruise=15,n.v+=Math.max(-12*t,Math.min(12*t,n.cruise-n.v)),cp(n,n.v*t,s,{x:e,z:i}),{shoot:!1,d:a}}function up(n,t,e,i,s,r){let o=De.L;for(let a=0;a<t;a++){let c=o.pieces[Math.floor(r()*o.pieces.length)],l=r()*c.len,u=o.pointOn(c,l);if(Math.hypot(u.x-i,u.z-s)<60)continue;let f=ch(n,"traffic",u.x,u.z,0,Aa[Math.floor(r()*Aa.length)]);f.p=c,f.s=l,f.dir=r()<.5?1:-1,f.cruise=7+r()*5,uh(f),ls(f),e.push(f)}}function fp(n,t,e,i,s,r){let o=De.L,a=0;for(let c=s.filter(l=>l.kind==="police").length;c<i&&a<400;a++){let l=o.pieces[Math.floor(r()*o.pieces.length)],u=r()*l.len,f=o.pointOn(l,u),d=Math.hypot(f.x-t,f.z-e);if(d<60||d>80)continue;let h=ch(n,"police",f.x,f.z,0,0);h.p=l,h.s=u;let g=(t-f.x)*f.tx+(e-f.z)*f.tz;h.dir=g>=0?1:-1,h.cruise=15,uh(h),ls(h),s.push(h),c++}}function dp(n,t,e,i){let s=De.L;for(let r=0,o=0;r<t&&o<2e3;o++){let a=s.pieces[Math.floor(i()*s.pieces.length)];if(a.len<30)continue;let c=12+i()*(a.len-24),l=s.pointOn(a,c),f=(i()<.5?1:-1)*(a.w/2-1.8),d=l.x-l.tz*f,h=l.z+l.tx*f,g=ch(n,"parked",d,h,Math.atan2(l.tx,l.tz)+(i()<.5?0:Math.PI),Aa[Math.floor(i()*Aa.length)]);e.push(g),r++}}var QM=2,jM=20,pp=1.9,tE=6.2,mp=60,eE=100,nE=[12597547,2719929,2600544,15844367,9323693,15528177,3426654,15105570],iE=[2899536,8359053,1976110,6111287,3754411],sE=[15843965,14724201,13010498,9262372,16767916],rE={w:.1,hgt:.125,d:.1,jaw:.2,chin:.02,nose:.02,brow:.01,face:{ve:.53,vc:.9,vch:.17,ucx:.5},hl:.05},oE={shoulder:.15,chest:.155,waist:.13,hip:.15,thigh:.072,arm:.046,depth:.7},aE=.3,cE={1:{shirt:9215142,pants:2831426,skin:7029552,hair:1314316,hairStyle:"curly",sleeve:"short",head:{w:.098,hgt:.127,d:.1,jaw:.16,chin:.02,nose:.02,brow:.012,face:{ve:.52,vc:.93,vch:.12,ucx:.43},hl:.05},build:{shoulder:.15,chest:.145,waist:.12,hip:.14,thigh:.066,arm:.042,depth:.62}},2:{shirt:9313068,pants:9313068,skin:14262394,hair:1314832,hairStyle:"long",dress:"gown",sleeve:"short",head:{w:.092,hgt:.131,d:.096,jaw:.3,chin:.04,nose:.02,brow:.008,face:{ve:.46,vc:.9,vch:.13,ucx:.5},hl:.07},build:{shoulder:.14,chest:.14,waist:.105,hip:.145,thigh:.062,arm:.038,depth:.6}},3:{shirt:5909538,pants:5909538,skin:10250831,hair:854538,hairStyle:"longCurly",dress:"mini",sleeve:"short",head:{w:.108,hgt:.126,d:.104,jaw:.14,chin:.02,nose:.03,brow:.015,face:{ve:.52,vc:.86,vch:.2,ucx:.44},hl:.05},build:{shoulder:.17,chest:.18,waist:.16,hip:.2,thigh:.082,arm:.05,depth:.8}},4:{shirt:15790058,pants:3104670,skin:13209451,hair:1315860,hairStyle:"short",jacket:12565684,sleeve:"long",head:{w:.1,hgt:.13,d:.1,jaw:.3,chin:.04,nose:.03,brow:.018,face:{ve:.77,vc:.94,vch:.3,ucx:.3},hl:.075},build:{shoulder:.165,chest:.155,waist:.125,hip:.15,thigh:.072,arm:.046,depth:.66}}},lE=[1776411,3877404,8018486,2763306,12092939];function xp(n,t,e,i=0){let s=(r,o,a,c,l,u)=>Math.exp(-(((r-a)/l)**2+((o-c)/u)**2));for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=Math.max(0,-a),u=1-t.jaw*l*l,f=o*t.w*e*u,d=a*t.hgt*e,h=c*t.d*e*(1-.4*t.jaw*l*l);if(c>0&&(h+=c*(t.chin*s(o,a,0,-.85,.35,.22)+t.nose*s(o,a,0,-.15,.12,.3)+t.brow*s(o,a,0,.3,.5,.12))),i&&h>.02){let g=i*(1+.5*o*o),p=.9+.1*Math.min(1,Math.max(0,(d-(g-.03))/.05));f*=p,d*=p,h*=p}n.setXYZ(r,f,d,h)}n.needsUpdate=!0}function hE(n,t){return n>=.05?t.ve+(t.vc-t.ve)*(n-.05)/.95:t.ve+(t.ve-t.vch)*(n-.05)/1.05}function uE(n){let t=new Mn(1,84,56),e=t.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s);e.getZ(s)>-.02?(i[2*s]=n.face.ucx+aE*r,i[2*s+1]=hE(o,n.face)):(i[2*s]=r<0?.02:.98,i[2*s+1]=.5)}return xp(e,n,1),t.setAttribute("uv",new on(i,2)),t.computeVertexNormals(),t}function fE(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=new Se(i);r.colorSpace=re;let o="#"+t.toString(16).padStart(6,"0");if((()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let c=u=>u*e,l=u=>(1-u)*e;s.fillStyle="#1b1b1b";for(let u of[.38,.62])s.beginPath(),s.ellipse(c(u),l(.53),e*.04,e*.025,0,0,Math.PI*2),s.fill();s.strokeStyle="#7a2e2e",s.lineWidth=e*.03,s.lineCap="round",s.beginPath(),s.arc(c(.5),l(.36),e*.1,.25,Math.PI-.25),s.stroke(),r.needsUpdate=!0})(),n){let c=new Image;c.onload=()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let l=document.createElement("canvas");l.width=l.height=e;let u=l.getContext("2d");u.drawImage(c,0,0,e,e),u.globalCompositeOperation="destination-in";let f=u.createRadialGradient(e/2,e/2,e*.27,e/2,e/2,e*.45);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(.6,"rgba(0,0,0,0.85)"),f.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=f,u.fillRect(0,0,e,e),s.drawImage(l,0,0),r.needsUpdate=!0},c.onerror=()=>{},c.src=n}return r}function gp(n){let t=n.shoulder,e=n.chest,i=n.waist,s=n.hip;return[[0,.93],[s,.93],[s*1.03,.99],[i,1.07],[i*.98,1.13],[e,1.24],[e*1.02,1.33],[t,1.42],[t*.6,1.49],[0,1.5]].map(([r,o])=>new St(r,o))}function fh(n,t=null){let e={...rE,...n.head},i={...oE,...n.build},s=n.hairStyle||(n.long?n.curly?"longCurly":"long":n.curly?"curly":"short"),r=new rn,o=(P,U=.8)=>new mt({color:P,roughness:U}),a=P=>new mt({color:P,map:eh(),normalMap:sh(),normalScale:new St(.5,.5),roughness:.85}),c=(P,U,H,Z,V,X)=>{let J=new Ct(P,U);return J.position.set(Z,V,X),J.castShadow=!0,(H||r).add(J),J},l=(P,U,H,Z,V,X,J,K,_t)=>{let j=c(new Mn(P,28,20),U,_t,H,Z,V);return j.scale.set(X,J,K),j},u=(P,U,H,Z,V,X,J)=>c(new es(P,U,8,24),H,J,Z,V,X),f=o(n.skin),d=a(n.shirt),h=a(n.pants),g=o(n.hair,.55),x=o(1907997,.5),p=n.jacket!==void 0?a(n.jacket):d,m=i.hip*.6,y=new rn,_=new rn;if(y.position.set(-m,.92,0),_.position.set(m,.92,0),r.add(y,_),n.dress!=="gown"){let P=n.dress==="mini"?f:h;u(i.thigh,.6,P,0,-.42,0,y),u(i.thigh,.6,P,0,-.42,0,_)}if(l(.075,x,0,-.87,.04,.9,.6,1.7,y),l(.075,x,0,-.87,.04,.9,.6,1.7,_),n.dress||l(i.hip*1.02,h,0,.9,0,1,.75,i.depth*.9),c(new Di(gp(i),40),d,null,0,0,0).scale.z=i.depth,n.jacket!==void 0){let P=gp(i).slice(1,-2).map(U=>new St(U.x*1.07+.01,U.y));c(new Di(P,40),p,null,0,0,0).scale.z=i.depth*1.06}c(new Te(.05,.055,.12,24),f,null,0,1.56,0);let w=i.hip/.15,C=new mt({color:n.shirt,map:eh(),normalMap:sh(),normalScale:new St(.5,.5),roughness:.75,side:ye});if(n.dress==="mini"){let P=[[.15,.98],[.19,.9],[.23,.74],[.26,.6]].map(([U,H])=>new St(U*w,H));c(new Di(P,40),C,null,0,0,0).scale.z=i.depth*1.02}else if(n.dress==="gown"){let P=[[.15,.98],[.19,.9],[.2,.8],[.25,.55],[.31,.3],[.36,.1],[.37,.05]].map(([U,H])=>new St(U*w,H));c(new Di(P,40),C,null,0,0,0).scale.z=i.depth*1.02}let R=new rn;R.position.set(0,1.68,0),r.add(R);let M=new mt({map:fE(t,n.skin,t?512:256),roughness:.85,envMapIntensity:.3}),T=new Ct(uE(e),M);T.castShadow=!0,R.add(T),l(.026,f,-e.w-.002,0,0,.5,1,.8,R),l(.026,f,e.w+.002,0,0,.5,1,.8,R);let v=new Mn(1,72,48,0,Math.PI*2,0,Math.PI*.62);xp(v.attributes.position,e,1.07,e.hl),v.computeVertexNormals();let S=new Ct(v,g);if(S.castShadow=!0,R.add(S),s==="curly"||s==="longCurly"){let U=Math.PI*(3-Math.sqrt(5));for(let H=0;H<34;H++){let Z=.3+H/34*1.85,V=H*U,X=Math.sin(Z)*Math.cos(V),J=Math.cos(Z),K=Math.sin(Z)*Math.sin(V);K>.15&&J<.7||c(new Mn(.028+.005*(H%3),20,14),g,R,X*e.w*1.1,J*e.hgt*1.08,K*e.d*1.1)}}if(s==="long"&&u(.072,.5,g,0,-.3,-.1,R),s==="longCurly")for(let P=0;P<9;P++)for(let U of[-1,1])c(new Mn(.046,20,14),g,R,U*.07,-.08-P*.042,-.1-P%2*.02);let D=i.shoulder+.035,W=new rn,$=new rn;W.position.set(-D,1.42,0),$.position.set(D,1.42,0),r.add(W,$);for(let P of[W,$])l(i.arm+.012,p,0,0,0,1,1,1,P),n.sleeve==="short"?(u(i.arm+.012,.12,p,0,-.1,0,P),u(i.arm,.3,f,0,-.31,0,P)):u(i.arm+.008,.42,p,0,-.27,0,P),l(i.arm+.004,f,0,-.52,.01,.85,1.1,.7,P);return r.userData={legL:y,legR:_,armL:W,armR:$,head:R},r}function _p(n,t,e){let i=wn(777),s=h=>h[Math.floor(i()*h.length)],r=[];function o(h,g,x,p){let m=De.L.pointOn(h,g),y=x*(h.w/2+QM);return{x:m.x-m.tz*y,z:m.z+m.tx*y,pc:h,s:g,side:x,dir:p}}function a(h,g,x){let p=De.L;for(let m=0;m<40;m++){let y=p.pieces[Math.floor(i()*p.pieces.length)],_=i()*y.len,w=p.pointOn(y,_);if(Math.hypot(w.x-h,w.z-g)>=x)return o(y,_,i()<.5?-1:1,i()<.5?-1:1)}return o(p.pieces[0],0,1,1)}function c(h,g){if(h.s+=h.dir*g,h.s<0||h.s>h.pc.len){let p=h.s>h.pc.len?1:-1,m=p>0?h.s-h.pc.len:-h.s,y=De.L.next(h.pc,p,i);h.pc=y.piece,h.dir=y.dir,h.s=y.dir>0?m:y.piece.len-m}h.s=Math.max(0,Math.min(h.pc.len,h.s));let x=o(h.pc,h.s,h.side,h.dir);h.x=x.x,h.z=x.z}function l(h,g){h.x=g.x,h.z=g.z,h.pc=g.pc,h.s=g.s,h.side=g.side,h.dir=g.dir,h.hp=h.friend?eE:mp,h.alive=!0,h.state="walk",h.timer=8+i()*12,h.fall=0,h.root.visible=!0,h.root.rotation.x=0,h.root.position.set(h.x,ce(h.x,h.z),h.z)}function u(h,g,x,p){let m=De.L;for(let y=0;y<60;y++){let _=i()*Math.PI*2,w=x+i()*(p-x),C=m.nearestRoad(h+Math.cos(_)*w,g+Math.sin(_)*w);if(!C)continue;let R=o(C.piece,C.s,i()<.5?-1:1,i()<.5?-1:1);if(!m.inside(R.x,R.z,3))continue;let M=Math.hypot(R.x-h,R.z-g);if(M>=x&&M<=p&&!hh(R.x,R.z,h,g))return R}return a(h,g,x)}function f(h,g){let x=s(sE),p=g?t[h]:null,m=i(),y=g?cE[h]:{shirt:s(nE),pants:s(iE),skin:x,hair:s(lE),hairStyle:m<.3?"long":m<.55?"curly":"short",sleeve:i()<.5?"short":"long",build:{shoulder:.13+i()*.04,chest:.135+i()*.04,waist:.1+i()*.04,hip:.13+i()*.04,thigh:.06+i()*.02,arm:.04+i()*.01,depth:.6+i()*.15}},_=fh(y,p);g||_.scale.setScalar(.9+i()*.12),n.add(_);let w={root:_,friend:g,idx:h,name:g?e[h]:null,speed:g?pp+.2:pp+i()*.4,phase:i()*6};return l(w,a(0,0,0)),r.push(w),w}for(let h=1;h<5;h++)f(h,!0);for(let h=0;h<jM;h++)f(-1,!1);function d(h,g,x){l(h,a(g,x,70))}return{list:r,update(h,g,x){for(let p of r){if(!p.alive){p.fall=Math.min(1,p.fall+h*2.5),p.root.rotation.x=-Math.PI/2*p.fall,p.root.position.y=ce(p.x,p.z)+.2*p.fall,p.timer-=h,p.timer<=0&&d(p,g,x);continue}if(p.moving=!0,p.state==="follow"){let w=g-p.x,C=x-p.z,R=Math.hypot(w,C);if(p.fT=(p.fT||0)+h,p.fT>3){if(p.fBestD!==void 0&&R>p.fBestD-1&&R>2.5||R>30){let T=u(g,x,12,22);p.x=T.x,p.z=T.z,p.pc=T.pc,p.s=T.s,p.side=T.side,p.dir=T.dir,w=g-p.x,C=x-p.z,R=Math.hypot(w,C)}p.fBestD=R,p.fT=0}if(p.moving=R>2.5,p.moving){let M=Math.min((R>8?6:3.4)*h,R);p.x+=w/R*M,p.z+=C/R*M}p.root.rotation.y=Math.atan2(w,C)}else if(p.state==="flee"){let w=p.x-g,C=p.z-x,R=Math.hypot(w,C)||1,M=tE*h;p.x+=w/R*M,p.z+=C/R*M,p.root.rotation.y=Math.atan2(w,C),p.timer-=h,p.timer<=0&&d(p,g,x)}else{p.timer-=h,p.timer<=0&&(p.dir=-p.dir,p.timer=8+i()*12),c(p,p.speed*h);let w=De.L.pointOn(p.pc,p.s);p.root.rotation.y=Math.atan2(w.tx*p.dir,w.tz*p.dir)}Oi(p,.35,0)&&p.state==="walk"&&(p.dir=-p.dir),p.root.position.set(p.x,ce(p.x,p.z),p.z),p.phase+=h*p.speed*6;let y=p.root.userData,_=Math.sin(p.phase)*.6*(p.moving?1:0);y.legL.rotation.x=_,y.legR.rotation.x=-_,y.armL.rotation.x=-_*.7,y.armR.rotation.x=_*.7}},witnesses(h,g,x){let p=0;for(let m of r)!m.alive||m.state==="flee"||m.state==="follow"||Math.hypot(m.x-h,m.z-g)<=x&&(m.state="flee",m.timer=12,p++);return p},runOver(h,g,x,p=!1){let m=0;for(let y of r)y.alive&&(y.state==="follow"&&p||Math.hypot(y.x-h,y.z-g)<x+.4&&(y.alive=!1,y.hp=0,y.fall=0,y.timer=14,m++));return m},shoot(h,g,x,p,m,y,_){let w=null;for(let C of r){if(!C.alive)continue;let R=ce(C.x,C.z),M=R+1,T=C.x-h,v=M-g,S=C.z-x,D=T*p+v*m+S*y;if(D<0||D>_)continue;let W=h+p*D-C.x,$=g+m*D-M,P=x+y*D-C.z;if(Math.hypot(W,$,P)>.5)continue;let H=g+m*D>R+1.4;(!w||D<w.dist)&&(w={person:C,dist:D,head:H})}return w},hurt(h,g,x){return h.alive?(h.hp-=x?mp*3:g,h.hp<=0?(h.alive=!1,h.hp=0,h.fall=0,h.timer=14,!0):(h.state="flee",h.timer=12,!1)):!1},callFriend(h,g,x){let p=r.find(m=>m.friend&&m.idx===h);if(!p||!p.alive)return!1;if(p.state!=="follow"){let m=u(g,x,30,50);p.x=m.x,p.z=m.z,p.pc=m.pc,p.s=m.s,p.side=m.side,p.dir=m.dir,p.state="follow",p.fBestD=void 0,p.fT=0}return!0},dismissAll(){for(let h of r)h.friend&&h.state==="follow"&&(h.state="walk",h.timer=10)}}}var vp=260,yp=[12038307,10985876,12894131,10395809,11837316,9279649,13814459,8358033,11055800];function Mp(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d");i.fillStyle=n,i.fillRect(0,0,64,64),i.fillStyle=t;for(let r=4;r<64;r+=8)for(let o=3;o<64;o+=8)i.fillRect(o,r,4,4);let s=new Se(e);return s.colorSpace=re,s}function Ep(n){let t=wn(90817),e=new Kt(1,1,1),i=[];for(let h=0;h<vp;h++){let g=h/vp*Math.PI*2+(t()-.5)*.03,x=465+t()*70+12*Math.sin(g*3),p=Math.cos(g)*x,m=Math.sin(g)*x,y=16+t()*30,_=14+t()*26,w=12+t()*t()*60;t()<.12&&(w=60+t()*50),t()<.03&&(w=120+t()*60);let C=-g+(t()-.5)*.4,R=yp[Math.floor(t()*yp.length)],M=w>40&&t()<.35,T=w>25&&t()<.45,v=w>60&&t()<.5,S=3+t()*5,D=8+t()*14;i.push({x:p,z:m,w:y,d:_,h:w,turn:C,colour:R,glassy:M,crown:T,spire:v,ch:S,sh:D,base:ce(p,m)-1})}let s=new is({map:Mp("#ffffff","rgba(40,56,72,0.55)"),fog:!0}),r=new is({map:Mp("#6f96ad","rgba(205,225,235,0.55)"),fog:!0}),o=new is({color:14275525,fog:!0}),a=new is({color:5857386,fog:!0}),c=new Ne,l=new oe,u=new N(0,1,0),f=(h,g,x,p,m)=>{if(!h.length)return null;let y=new ge(e,g,h.length);return y.name=m,y.castShadow=!1,y.receiveShadow=!1,h.forEach((_,w)=>{let[C,R]=x(_);c.setFromAxisAngle(u,_.turn),l.compose(C,c,R),y.setMatrixAt(w,l),p&&y.setColorAt(w,new Ut(p(_)))}),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),n.add(y),y},d=N;return f(i.filter(h=>!h.glassy),s,h=>[new d(h.x,h.base+h.h/2,h.z),new d(h.w,h.h,h.d)],h=>h.colour,"skyline"),f(i.filter(h=>h.glassy),r,h=>[new d(h.x,h.base+h.h/2,h.z),new d(h.w,h.h,h.d)],null,"skyline-glass"),f(i.filter(h=>h.crown),o,h=>[new d(h.x,h.base+h.h+h.ch/2,h.z),new d(h.w*.6,h.ch,h.d*.6)],null,"skyline-crown"),f(i.filter(h=>h.spire),a,h=>[new d(h.x,h.base+h.h+(h.crown?h.ch:0)+h.sh/2,h.z),new d(.5,h.sh,.5)],null,"skyline-spire"),n.getObjectByName("skyline")}var Ra=new Set,pi=new Set,gn={sx:0,sy:0,fire:!1,jump:!1,run:!1},dh=0,ph=0;window.addEventListener("keydown",n=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),Ra.add(n.code),!n.repeat&&(n.code==="KeyE"&&pi.add("act"),n.code==="KeyR"&&pi.add("reload"),n.code==="KeyQ"&&pi.add("phone"),n.code==="Space"&&pi.add("jump"))});window.addEventListener("keyup",n=>Ra.delete(n.code));window.addEventListener("blur",()=>Ra.clear());function Sp(){let n=i=>Ra.has(i),t=Math.max(-1,Math.min(1,(n("KeyD")?1:0)-(n("KeyA")?1:0)+gn.sx)),e=Math.max(-1,Math.min(1,(n("KeyW")?1:0)-(n("KeyS")?1:0)+gn.sy));return{sx:t,sy:e,turn:(n("ArrowRight")?1:0)-(n("ArrowLeft")?1:0),tilt:(n("ArrowDown")?1:0)-(n("ArrowUp")?1:0),fire:n("KeyF")||gn.fire,brake:n("Space")||gn.jump,run:n("ShiftLeft")||n("ShiftRight")||gn.run}}function js(n){return pi.has(n)?(pi.delete(n),!0):!1}function mh(){let n={dx:dh,dy:ph};return dh=0,ph=0,n}var Vr=(n,t,e)=>{n.addEventListener("pointerdown",s=>{s.preventDefault(),t();try{n.setPointerCapture(s.pointerId)}catch(r){}});let i=s=>{s.preventDefault(),e()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)};function bp(){let n=t=>document.getElementById(t);Vr(n("btn-fire"),()=>{gn.fire=!0},()=>{gn.fire=!1}),Vr(n("btn-jump"),()=>{gn.jump=!0,pi.add("jump")},()=>{gn.jump=!1}),Vr(n("btn-run"),()=>{gn.run=!0},()=>{gn.run=!1}),Vr(n("btn-act"),()=>{pi.add("act")},()=>{}),Vr(n("btn-reload"),()=>{pi.add("reload")},()=>{})}function wp(n,t){let i=null,s=0,r=0,o=c=>{if(c.pointerId!==i)return;let l=c.clientX-s,u=c.clientY-r,f=Math.hypot(l,u),d=f>55?55/f:1;l*=d,u*=d,t.style.transform=`translate(${l}px, ${u}px)`,gn.sx=l/55,gn.sy=-u/55};n.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId;let l=n.getBoundingClientRect();s=l.left+l.width/2,r=l.top+l.height/2,o(c);try{n.setPointerCapture(i)}catch(u){}}),n.addEventListener("pointermove",o);let a=c=>{c.pointerId===i&&(i=null,gn.sx=0,gn.sy=0,t.style.transform="translate(0px, 0px)")};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}function Tp(n,t){let e=null;n.addEventListener("pointerdown",i=>{let s=performance.now();e&&s-e.t<350&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<30?(e=null,t()):e={t:s,x:i.clientX,y:i.clientY}})}function Ap(n){let t=null,e=0,i=0;n.addEventListener("pointerdown",r=>{r.preventDefault(),t=r.pointerId,e=r.clientX,i=r.clientY;try{n.setPointerCapture(t)}catch(o){}}),n.addEventListener("pointermove",r=>{r.pointerId===t&&(dh+=r.clientX-e,ph+=r.clientY-i,e=r.clientX,i=r.clientY)});let s=r=>{r.pointerId===t&&(t=null)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var Ca=70;function Rp(n){let t=n.getContext("2d"),e=n.width,i=e/2,s=i/Ca;return function(o,a,c){t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,i-1,0,Math.PI*2),t.clip(),t.fillStyle="#20252b",t.fillRect(0,0,e,e);let l=[Math.sin(o.camYaw),Math.cos(o.camYaw)],u=[-Math.cos(o.camYaw),Math.sin(o.camYaw)];t.setTransform(s*u[0],-s*l[0],s*u[1],-s*l[1],i,i),t.translate(-o.x,-o.z);let f=Ca+12,d=De.L;t.lineCap="butt",t.lineJoin="round";for(let h of["road","centre"])for(let g of d.pieces){let x=g.pts[0];if(!(Math.abs(x.x-o.x)>f+g.len&&Math.abs(x.z-o.z)>f+g.len)){if(h==="road")t.strokeStyle="#3b3f45",t.lineWidth=g.w;else{if(g.cls!=="avenue")continue;t.strokeStyle="#f2d24a",t.lineWidth=.35}t.beginPath(),t.moveTo(g.pts[0].x,g.pts[0].z);for(let p=1;p<g.pts.length;p++)t.lineTo(g.pts[p].x,g.pts[p].z);t.stroke()}}for(let h of zn)if(h.a===void 0){if(Math.abs(h.x0-o.x)>f+30||Math.abs(h.z0-o.z)>f+30)continue;t.fillStyle=h.h===$e.h?"#f4f4f4":"#7b838c",t.fillRect(h.x0,h.z0,h.x1-h.x0,h.z1-h.z0)}else{if(Math.abs(h.cx-o.x)>f+30||Math.abs(h.cz-o.z)>f+30)continue;t.save(),t.translate(h.cx,h.cz),t.rotate(h.a),t.fillStyle=h.h===$e.h?"#f4f4f4":"#7b838c",t.fillRect(-h.hu,-h.hv,h.hu*2,h.hv*2),t.restore()}for(let h of a)Math.hypot(h.x-o.x,h.z-o.z)>Ca+10||(t.save(),t.translate(h.x,h.z),t.rotate(-h.h),t.fillStyle=h.kind==="player"?"#52e07a":h.kind==="police"?"#ff4d4d":"#b0b8c0",t.fillRect(-1,-2.2,2,4.4),t.restore());for(let h of c)h.alive&&(Math.hypot(h.x-o.x,h.z-o.z)>Ca+10||(t.fillStyle=h.friend?"#5aa0ff":"#e2e7ec",t.beginPath(),t.arc(h.x,h.z,1.1,0,Math.PI*2),t.fill()));t.restore(),t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(45,212,255,0.8)",t.lineWidth=2,t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(i,i-9),t.lineTo(i+6,i+6),t.lineTo(i-6,i+6),t.closePath(),t.fill()}}var dE=2,Cp=3.5,Pp=1.1,On={off:"#171c21",ground:"#20252b",edge:"#4a5560",society:"#26372c",road:"#3b3f45",avenue:"#f2d24a",tree:"#2f5a3a",low:"#6b737b",mid:"#7f8891",tall:"#98a2ab",hospital:"#f4f4f4"};function Ip(n,t){n.beginPath(),t.forEach((e,i)=>i?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.stroke()}function pE(){let n=De.L.bounds,t=12,e=n.x0-t,i=n.z0-t,s=n.x1-n.x0+2*t,r=n.z1-n.z0+2*t,o=Math.min(dE,2048/Math.max(s,r)),a=document.createElement("canvas");a.width=Math.ceil(s*o),a.height=Math.ceil(r*o);let c=a.getContext("2d");c.setTransform(o,0,0,o,-e*o,-i*o),c.lineJoin="round",c.fillStyle=On.off,c.fillRect(e,i,s,r),c.beginPath(),De.L.outline.forEach((f,d)=>d?c.lineTo(f.x,f.z):c.moveTo(f.x,f.z)),c.closePath(),c.fillStyle=On.ground,c.fill(),c.lineWidth=2,c.strokeStyle=On.edge,c.stroke();let l=Lr;c.fillStyle=On.society,c.fillRect(l.x0,l.z0,l.x1-l.x0,l.z1-l.z0),c.lineCap="butt";let u=De.L.pieces;c.strokeStyle=On.road;for(let f of u)c.lineWidth=f.w,Ip(c,f.pts);c.strokeStyle=On.avenue,c.lineWidth=.4;for(let f of u)f.cls==="avenue"&&Ip(c,f.pts);c.fillStyle=On.tree;for(let f of qn)c.beginPath(),c.arc(f.x,f.z,Math.max(1.8,f.r*2.4),0,Math.PI*2),c.fill();for(let f of zn)c.fillStyle=f.h===$e.h?On.hospital:f.h>=40?On.tall:f.h>=12?On.mid:On.low,f.a===void 0?c.fillRect(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0):(c.save(),c.translate(f.cx,f.cz),c.rotate(f.a),c.fillRect(-f.hu,-f.hv,f.hu*2,f.hv*2),c.restore());return{canvas:a,X0:e,Z0:i,Wm:s,Hm:r}}function Lp(n,t){let e=t.getContext("2d"),i={cx:0,cz:0,z:Pp},s=new Map,r=null,o=!1,a=1,c=1,l=1,u=.2,f=null,d=0;function h(){l=Math.min(window.devicePixelRatio||1,2),a=window.innerWidth,c=window.innerHeight,t.width=Math.round(a*l),t.height=Math.round(c*l),r&&(u=Math.min(a/r.Wm,c/r.Hm)*.95)}function g(){let T=De.L.bounds;i.cx=Math.min(T.x1,Math.max(T.x0,i.cx)),i.cz=Math.min(T.z1,Math.max(T.z0,i.cz))}function x(T,v,S){let D=Math.min(Cp,Math.max(u,T)),W=i.cx+(v-a/2)/i.z,$=i.cz+(S-c/2)/i.z;i.z=D,i.cx=W-(v-a/2)/D,i.cz=$-(S-c/2)/D,g()}let p=T=>{let v=t.getBoundingClientRect();return{x:T.clientX-v.left,y:T.clientY-v.top}};function m(){let[T,v]=[...s.values()];return{d:Math.hypot(T.x-v.x,T.y-v.y),x:(T.x+v.x)/2,y:(T.y+v.y)/2}}t.addEventListener("pointerdown",T=>{try{t.setPointerCapture(T.pointerId)}catch(v){}s.set(T.pointerId,p(T)),s.size===2&&(d=m().d)}),t.addEventListener("pointermove",T=>{let v=s.get(T.pointerId);if(!v)return;let S=p(T);if(s.set(T.pointerId,S),s.size===1)i.cx-=(S.x-v.x)/i.z,i.cz-=(S.y-v.y)/i.z,g();else if(s.size===2){let D=m();d>0&&D.d>0&&x(i.z*D.d/d,D.x,D.y),d=D.d}});let y=T=>{s.delete(T.pointerId),d=s.size===2?m().d:0};t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y),t.addEventListener("wheel",T=>{T.preventDefault();let v=p(T);x(i.z*(T.deltaY<0?1.15:1/1.15),v.x,v.y)},{passive:!1});function _(T){r||(r=pE()),f=T,h(),i.z=Math.min(Cp,Math.max(u,Pp)),i.cx=T.x,i.cz=T.z,g(),o=!0,n.classList.remove("hidden")}function w(){o=!1,s.clear(),n.classList.add("hidden")}n.querySelector("#fm-close").addEventListener("click",w),n.querySelector("#fm-in").addEventListener("click",()=>x(i.z*1.5,a/2,c/2)),n.querySelector("#fm-out").addEventListener("click",()=>x(i.z/1.5,a/2,c/2)),n.querySelector("#fm-me").addEventListener("click",()=>{f&&(i.cx=f.x,i.cz=f.z,g())}),window.addEventListener("keydown",T=>{o&&T.code==="Escape"&&w()}),window.addEventListener("resize",()=>{o&&(h(),g())});function C(T,v,S,D,W){T.lineWidth=3,T.strokeStyle="rgba(5,8,11,0.9)",T.strokeText(v,S,D),T.fillStyle=W,T.fillText(v,S,D)}function R(T,v,S,D,W){T.beginPath(),T.arc(v,S,D,0,Math.PI*2),T.fillStyle=W,T.fill(),T.lineWidth=1.5,T.strokeStyle="#05080b",T.stroke()}function M(T,v,S){if(!o||!r)return;let D=i.z,W=X=>a/2+(X-i.cx)*D,$=X=>c/2+(X-i.cz)*D;e.setTransform(l,0,0,l,0,0),e.fillStyle=On.off,e.fillRect(0,0,a,c),e.setTransform(l*D,0,0,l*D,l*(a/2-i.cx*D),l*(c/2-i.cz*D)),e.imageSmoothingEnabled=!0,e.drawImage(r.canvas,r.X0,r.Z0,r.Wm,r.Hm),e.setTransform(l,0,0,l,0,0),e.font="bold 12px monospace",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";let P=Lr;C(e,"SOCIETY",W((P.x0+P.x1)/2),$((P.z0+P.z1)/2),"#7ff0a6"),C(e,"HOSPITAL",W($e.x),$($e.z)-18,"#ffffff");for(let X of v)X.kind==="police"&&R(e,W(X.x),$(X.z),4.5,"#ff4d4d");for(let X of S)X.alive&&X.friend&&R(e,W(X.x),$(X.z),4,"#5aa0ff");let U=W(T.x),H=$(T.z),Z=Math.sin(T.camYaw),V=Math.cos(T.camYaw);e.beginPath(),e.arc(U,H,16,0,Math.PI*2),e.fillStyle="rgba(45,212,255,0.25)",e.fill(),e.save(),e.translate(U,H),e.rotate(Math.atan2(V,Z)),e.beginPath(),e.moveTo(12,0),e.lineTo(-7,7),e.lineTo(-4,0),e.lineTo(-7,-7),e.closePath(),e.fillStyle="#ffffff",e.strokeStyle="#05080b",e.lineWidth=2,e.fill(),e.stroke(),e.restore()}return{open:_,close:w,isOpen:()=>o,draw:M,state:()=>({open:o,cx:i.cx,cz:i.cz,z:i.z,zMin:u})}}var Pa=class extends Bs{constructor(t=null){super();let e=new Kt;e.deleteAttribute("uv");let i=new mt({side:We}),s=new mt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new os(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ct(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ct(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ct(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new Ct(e,s);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let f=new Ct(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new Ct(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let h=new Ct(e,s);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let g=new Ct(e,tr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ct(e,tr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Ct(e,tr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ct(e,tr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let y=new Ct(e,tr(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new Ct(e,tr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function tr(n){let t=new Ie;return t.color.setScalar(n),t}function Dp({contacts:n,faces:t,onCall:e,onDone:i}){let s=y=>document.getElementById(y),r=s("phone"),o=s("ph-list"),a=s("ph-call"),c=s("ph-who"),l=s("ph-status"),u=null,f=0,d=null,h=!1;for(let y of n){let _=document.createElement("div");_.className="ph-row";let w=document.createElement("div");w.className="ph-av",t[y.idx]?w.style.backgroundImage=`url("${t[y.idx]}")`:w.textContent=y.name[0];let C=document.createElement("div");C.className="ph-name",C.textContent=y.name;let R=document.createElement("button");R.className="ph-call-btn",R.textContent="CALL",R.addEventListener("click",()=>p(y)),_.append(w,C,R),o.appendChild(_)}function g(){u=null,d=null,a.classList.add("hidden"),o.classList.remove("hidden")}function x(y,_){o.classList.add("hidden"),a.classList.remove("hidden"),c.textContent=y.name,l.textContent=_}function p(y){u||(d=y,u="ringing",f=0,x(y,"Calling..."))}function m(y){if(u){if(f+=y,u==="ringing"&&f>2.2)h=!!e(d.idx),u="talk",f=0,l.textContent=h?'"'+d.line+'"':d.name+" is not picking up";else if(u==="talk"&&f>2.6){let _=d.name;g(),r.classList.add("hidden"),i(_,h)}}}return{update:m,open(){r.classList.remove("hidden")},close(){r.classList.add("hidden")},toggle(){r.classList.toggle("hidden")},hangUp(){u&&g()},isCalling(){return!!u},bind(){s("ph-close").addEventListener("click",()=>r.classList.add("hidden")),s("ph-end").addEventListener("click",()=>g())}}}var Up={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mE=new Hs(-1,1,1,-1,0,1),gh=class extends Ee{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},gE=new gh,mi=class{constructor(t){this._mesh=new Ct(gE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ia=class extends Tn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new mi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wr=class extends Tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},La=class extends Tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Da=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new St);this._width=i.width,this._height=i.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ia(Up),this.copyPass.material.blending=Qn,this.clock=new aa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wr!==void 0&&(o instanceof Wr?i=!0:o instanceof La&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ua=class extends Tn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Np={name:"AfterimageShader",uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float damp;

		uniform sampler2D tOld;
		uniform sampler2D tNew;

		varying vec2 vUv;

		vec4 when_gt( vec4 x, float y ) {

			return max( sign( x - y ), 0.0 );

		}

		void main() {

			vec4 texelOld = texture2D( tOld, vUv );
			vec4 texelNew = texture2D( tNew, vUv );

			texelOld *= damp * when_gt( texelOld, 0.1 );

			gl_FragColor = max(texelNew, texelOld);

		}`};var Na=class extends Tn{constructor(t=.96){super(),this.shader=Np,this.uniforms=fi.clone(this.shader.uniforms),this.uniforms.damp.value=t,this.textureComp=new en(window.innerWidth,window.innerHeight,{magFilter:Qe,type:yn}),this.textureOld=new en(window.innerWidth,window.innerHeight,{magFilter:Qe,type:yn}),this.compFsMaterial=new Ye({uniforms:this.uniforms,vertexShader:this.shader.vertexShader,fragmentShader:this.shader.fragmentShader}),this.compFsQuad=new mi(this.compFsMaterial),this.copyFsMaterial=new Ie,this.copyFsQuad=new mi(this.copyFsMaterial)}render(t,e,i){this.uniforms.tOld.value=this.textureOld.texture,this.uniforms.tNew.value=i.texture,t.setRenderTarget(this.textureComp),this.compFsQuad.render(t),this.copyFsQuad.material.map=this.textureComp.texture,this.renderToScreen?(t.setRenderTarget(null),this.copyFsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.copyFsQuad.render(t));let s=this.textureOld;this.textureOld=this.textureComp,this.textureComp=s}setSize(t,e){this.textureComp.setSize(t,e),this.textureOld.setSize(t,e)}dispose(){this.textureComp.dispose(),this.textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this.compFsQuad.dispose(),this.copyFsQuad.dispose()}};var zp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var za=class extends Tn{constructor(){super();let t=zp;this.uniforms=fi.clone(t.uniforms),this.material=new na({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Op(n,t,e){let i=new en(1,1,{samples:4,type:yn}),s=new Da(n,i);s.setPixelRatio(n.getPixelRatio()),s.addPass(new Ua(t,e));let r=new Na(0);s.addPass(r),s.addPass(new za);let o=0;return{setSize(a,c){s.setSize(a,c)},setAmount(a){o=a,r.uniforms.damp.value=a},render(){o>0?s.render():n.render(t,e)}}}var En=null,gi=null,xh=null,Fp=!1,er=!1,Xr=null,qr=null,Hp=.7;function Yr(){if(En)return En;if(Fp)return null;Fp=!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{En=new n}catch(e){return null}gi=En.createGain(),gi.gain.value=er?0:Hp,gi.connect(En.destination),xh=En.createBuffer(1,Math.floor(En.sampleRate*.6),En.sampleRate);let t=xh.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return En}document.addEventListener("visibilitychange",()=>{En&&(document.hidden?En.suspend().catch(()=>{}):En.resume().catch(()=>{}))});function Bp(){let n=Yr();n&&n.state==="suspended"&&n.resume().catch(()=>{})}function Zr(n,t,e,i,s){let r=Yr();if(!r)return;let o=r.currentTime,a=r.createOscillator(),c=r.createGain();a.type=n,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+i),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+i),a.connect(c),c.connect(gi),a.start(o),a.stop(o+i+.02)}function _h(n,t,e){let i=Yr();if(!i)return;let s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter(),a=i.createGain();r.buffer=xh,o.type="lowpass",o.frequency.value=n,a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(gi),r.start(s,Math.random()*.2),r.stop(s+t+.02)}function vh(n=1){_h(2200,.12,.5*n),Zr("sine",160,45,.18,.7*n)}function kp(){Zr("sine",140,40,.3,.8),_h(500,.15,.25)}function Gp(){Zr("triangle",700,1300,.14,.18)}function Vp(){_h(700,.45,.6),Zr("sine",90,30,.35,.6)}function yh(n){Zr("square",n?520:780,n?780:520,.06,.1)}function Mh(n){let t=Yr();if(t){if(n&&!Xr){let e=t.createOscillator(),i=t.createOscillator(),s=t.createGain(),r=t.createGain();e.type="triangle",e.frequency.value=820,i.frequency.value=.9,s.gain.value=240,i.connect(s),s.connect(e.frequency),r.gain.value=.06,e.connect(r),r.connect(gi),e.start(),i.start(),Xr={o:e,lfo:i,g:r}}else if(!n&&Xr){let{o:e,lfo:i,g:s}=Xr;Xr=null,s.gain.setTargetAtTime(0,t.currentTime,.05),e.stop(t.currentTime+.3),i.stop(t.currentTime+.3)}}}function Eh(n,t){let e=Yr();if(!e)return;if(t&&!qr){let s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",r.type="lowpass",r.frequency.value=500,o.gain.value=0,s.connect(r),r.connect(o),o.connect(gi),s.start(),qr={o:s,g:o}}if(!qr)return;let i=e.currentTime;qr.o.frequency.setTargetAtTime(38+Math.min(40,n)*2.2,i,.1),qr.g.gain.setTargetAtTime(t?.035+Math.min(.03,n*.002):0,i,.1)}function Wp(){return er}function Xp(){return er=!er,En&&gi&&gi.gain.setTargetAtTime(er?0:Hp,En.currentTime,.05),er}var He=n=>document.getElementById(n),_E=4.2,vE=7.6,qp=1.8,$r=15,Sh=1.4,yE=.13,bh=130,ME=.8,EE=9,SE=window.FACE_NAMES||["YOU","B2","PARI","SITARA","RUDRANSH"],bE=[{idx:1,name:"B2",line:"yo, where you at?"},{idx:2,name:"PARI",line:"come get me, I'm bored"},{idx:3,name:"SITARA",line:"I'm close, on my way"},{idx:4,name:"RUDRANSH",line:"bro, wait up, coming"}],Ah=window.FACE_PHOTOS||[];var Zn=new yr({canvas:He("gl"),antialias:!0});Zn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));Zn.shadowMap.enabled=!0;Zn.shadowMap.type=ml;Zn.toneMapping=Cr;Zn.toneMappingExposure=1.05;var dn=new Bs;dn.fog=new Zo(Ld,190,680);dn.environment=new Li(Zn).fromScene(new Pa,.04).texture;var _i=new tn(60,1,.1,1e3);_i.layers.enable(1);var wh=Op(Zn,dn,_i);function tm(){Zn.setSize(window.innerWidth,window.innerHeight,!1),wh.setSize(window.innerWidth,window.innerHeight),_i.aspect=window.innerWidth/window.innerHeight,_i.updateProjectionMatrix()}window.addEventListener("resize",tm);tm();var jr=Dd(dn),Rh=id(dn),wE=Rh.mesh;Ep(dn);var Ha=Fd(dn,Zn,Rh,Nn);Hd(dn);Gd(dn,zn);var An=_p(dn,Ah,SE),TE=14724201,nr=fh({shirt:2976991,pants:2899536,skin:TE,hair:1776411,curly:!1,long:!1,sleeve:"long"},Ah[0]||null);nr.scale.setScalar(1.7/1.81);dn.add(nr);var Xe=[],Kr=wn(4242);dp(dn,16,Xe,Kr);up(dn,8,Xe,jr.start.x,jr.start.z,Kr);var it={x:jr.start.x,z:jr.start.z,h:0,y:0,vy:0,hp:100,ammo:$r,reload:0,fireCd:0,inCar:null,dead:0,lastHurt:-99,kills:0,camYaw:0},cn={yaw:0,pitch:.35},ir=!1,Yn=0,an=0,Ba=-99,Yp=-99,Oa=0,Qr=0,Zp=0,AE=Rp(He("minimap")),xi=Lp(He("fullmap"),He("fm-canvas"));Tp(He("minimap"),()=>{ir&&!xi.isOpen()&&xi.open(it)});var em=new Ee,ka=new Mr(em,new ts({color:16773536}));ka.visible=!1;dn.add(ka);var Ch=n=>[Math.sin(n),Math.cos(n)],nm=n=>[-Math.cos(n),Math.sin(n)],Jp=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*Math.min(1,e);function hs(n,t=2.5){let e=He("banner");e.textContent=n,e.style.opacity="1",Qr=t;let i=He("feed"),s=document.createElement("div");for(s.className="fe",s.textContent=n,i.appendChild(s);i.children.length>4;)i.removeChild(i.firstChild);Oa=4}function im(n){an=Math.min(5,an+n),Ba=Yn}function Th(){for(let n of Xe)n.kind==="police"&&(n.expire=6)}function RE(n,t,e,i,s){let r=Math.hypot(e,i)||1,o=e/r,a=i/r;for(let c=.5;c<s;c+=.5){let l=n+o*c,u=t+a*c;for(let f of zn)if(f.h>1&&lh(l,u,f))return c}return s}function CE(n,t,e,i,s,r,o){em.setFromPoints([new N(n,t,e),new N(n+i*o,t+s*o,e+r*o)]),ka.visible=!0,Fa=.06}var Fa=0;function sm(){it.ammo--,it.fireCd=yE,vh();let n=Math.cos(cn.pitch),t=Math.sin(cn.pitch),[e,i]=Ch(cn.yaw),s=e*n,r=-t,o=i*n,a=ce(it.x,it.z)+(it.inCar?1.2:1.45),c=it.x,l=it.z,u=RE(c,l,s,o,bh),f=An.shoot(c,a,l,s,r,o,Math.min(bh,u));CE(c,a,l,s,r,o,f?f.dist:Math.min(bh,u)),An.witnesses(it.x,it.z,25)>0&&Yn-Yp>2&&(Yp=Yn,im(1),hs("WITNESSED!",1.5)),f&&An.hurt(f.person,60,f.head)&&(it.kills++,Gp(),hs(f.person.friend?f.person.name+" DOWN":"DOWN",1.2))}function rm(){it.hp=0,it.dead=3.5,Mh(!1),Eh(0,!1),it.inCar&&(it.inCar.kind="parked",it.inCar.v=0,it.inCar=null),an=0,Th(),An.dismissAll(),to.hangUp(),He("banner").style.opacity="1",He("banner").textContent="WASTED",Qr=3.5}function om(n){it.dead>0||(kp(),it.hp-=n,it.lastHurt=Yn,it.hp<=0&&rm())}function Ph(n){let t=null,e=n;for(let i of Xe){if(i.kind==="police"||i.kind==="player")continue;let s=Math.hypot(i.x-it.x,i.z-it.z);s<e&&(t=i,e=s)}return t}function am(n){n.kind="player",it.inCar=n,it.y=0,it.vy=0,yh(!0),hs("IN CAR",1.2)}function PE(){let n=it.inCar,[t,e]=nm(n.h);n.kind="parked",n.v=0,it.inCar=null,yh(!1),it.x=n.x+t*2.4,it.z=n.z+e*2.4,Oi(it,.4,ce(it.x,it.z))}function cm(n){Ha.tick(n),Yn+=n,js("phone")&&to.toggle();let t=Sp(),e=mh();if(cn.yaw-=t.turn*2.4*n+e.dx*.006,cn.pitch=Math.max(.05,Math.min(1.1,cn.pitch+t.tilt*1.2*n+e.dy*.004)),it.dead>0)it.dead-=n,it.dead<=0&&(it.x=Ir.x,it.z=Ir.z,it.y=0,it.hp=100,it.ammo=$r,it.dead=0,He("banner").style.opacity="0",hs("Taken to the hospital",2));else if(it.inCar){let i=it.inCar;Math.abs(t.turn)<.01&&Math.abs(e.dx)<.01&&(cn.yaw=Jp(cn.yaw,i.h,1.5*n)),op(i,n,t.sy,t.sx,t.brake),ap(i,Xe),ls(i),it.x=i.x,it.z=i.z,it.h=i.h,js("act")&&PE()}else{let[i,s]=Ch(cn.yaw),[r,o]=nm(cn.yaw),a=r*t.sx+i*t.sy,c=o*t.sx+s*t.sy,l=Math.min(1,Math.hypot(t.sx,t.sy)),u=Math.hypot(a,c);if(l>.05&&u>0){let f=(t.run?vE:_E)*l*n;it.x+=a/u*f,it.z+=c/u*f,it.h=Jp(it.h,Math.atan2(a,c),12*n)}if(l>.05&&(it.phase=(it.phase||0)+n*(t.run?14:9)),js("jump")&&it.y<=0&&(it.vy=7),it.vy-=20*n,it.y=Math.max(0,it.y+it.vy*n),it.y===0&&(it.vy=0),Oi(it,.4,ce(it.x,it.z)+it.y),js("act")){let f=Ph(4.5);f&&am(f)}}it.inCar&&(it.x=it.inCar.x,it.z=it.inCar.z),it.reload>0&&(it.reload-=n,it.reload<=0&&(it.ammo=$r)),js("reload")&&it.ammo<$r&&it.reload<=0&&it.dead<=0&&(it.reload=Sh),it.fireCd-=n,t.fire&&it.dead<=0&&it.reload<=0&&it.fireCd<=0&&(it.ammo>0?sm():it.reload=Sh),it.ammo===0&&it.reload<=0&&it.dead<=0&&(it.reload=Sh);for(let i of Xe)if(i.kind==="traffic"&&(lp(i,n,Xe,Kr),ls(i)),i.kind==="player"&&Math.abs(i.v)>4){let s=An.runOver(i.x,i.z,qp,!1);s&&(it.kills+=s,im(1),Vp(),hs("HIT AND RUN",1.5))}else i.kind!=="player"&&Math.abs(i.v)>4&&An.runOver(i.x,i.z,qp,!0);for(let i=Xe.length-1;i>=0;i--){let s=Xe[i];if(s.kind!=="police")continue;let r=hp(s,n,it.x,it.z,Kr);ls(s),s.fireCd-=n,r.shoot&&s.fireCd<=0&&it.dead<=0&&(s.fireCd=ME,vh(.4),Math.random()<.3+.06*an&&om(EE)),s.expire!==void 0?(s.expire-=n,s.expire<=0&&$p(i)):r.d>170&&$p(i)}if(an===0&&Th(),Mh(an>0&&it.dead<=0),an>0&&Yn-Zp>1&&it.dead<=0){let i=Math.min(4,an);Xe.filter(s=>s.kind==="police").length<i&&fp(dn,it.x,it.z,i,Xe,Kr),Zp=Yn}if(an>0&&Yn-Ba>20&&(an--,Ba=Yn-10,an===0&&Th()),it.dead<=0&&it.hp<100){let i=Math.hypot(it.x-$e.x,it.z-$e.z)<16;(i||Yn-it.lastHurt>8)&&(it.hp=Math.min(100,it.hp+(i?20:6)*n))}Eh(it.inCar?Math.abs(it.inCar.v):0,!!it.inCar&&it.dead<=0),An.update(n,it.x,it.z),to.update(n),LE(n)}function $p(n){let t=Xe[n];dn.remove(t.g),Xe.splice(n,1)}function IE(){let n=it.inCar,t=it.x,e=it.z,i=ce(t,e)+(n?1.2:it.y+1.6),s=n?9:5.2,r=Math.cos(cn.pitch),o=Math.sin(cn.pitch),[a,c]=Ch(cn.yaw);_i.position.set(t-a*s*r,i+s*o+.8,e-c*s*r),_i.lookAt(t,i+.4,e),Ha.follow(it.x,it.z),wE.position.copy(_i.position),it.camYaw=cn.yaw}var Kp=-1,Qp=-1;function Jr(n,t,e){let i=He(n);i[e]!==t&&(i[e]=t,i.textContent=t)}function LE(n){Qr>0&&(Qr-=n,Qr<=0&&(He("banner").style.opacity="0")),Oa>0&&(Oa-=n,Oa<=0&&(He("feed").innerHTML="")),Fa>0&&(Fa-=n,Fa<=0&&(ka.visible=!1)),an!==Kp&&(Kp=an,Jr("stars","\u2605".repeat(an)+"\u2606".repeat(5-an),"_t"));let t=Math.round(it.hp);t!==Qp&&(Qp=t,He("hpfill").style.width=t+"%");let e=it.reload>0?"RELOADING":it.ammo+" / "+$r;Jr("ammo",e,"_t");let i=it.inCar?Math.round(Math.abs(it.inCar.v)*3.6)+" km/h":"";Jr("speed",i,"_t");let s="";it.dead>0?s="":it.inCar?s="E  GET OUT":Ph(4.5)&&(s="E  GET IN"),Jr("prompt",s,"_t"),Jr("kills","KO "+it.kills,"_t")}function lm(n){requestAnimationFrame(lm);let t=Math.min(.05,(n-jp)/1e3);jp=n,ir&&!xi.isOpen()?cm(t):mh(),IE(),rp(Xe),Nn.lampBeams&&Nn.lampBeams.draw(_i),xi.isOpen()?xi.draw(it,Xe,An.list):(Rh.updateEnv(Zn,_i.position,t),wh.setAmount(it.inCar&&it.dead<=0?Math.min(1,Math.max(0,(Math.abs(it.inCar.v)-12)/14))*.78:0),wh.render(),ir&&AE(it,Xe,An.list)),nr.visible=!it.inCar&&it.dead<=0,nr.position.set(it.x,ce(it.x,it.z)+it.y,it.z),nr.rotation.y=it.h;let e=nr.userData,i=it.phase&&it.y===0?Math.sin(it.phase)*.6:0;e.legL.rotation.x=i,e.legR.rotation.x=-i,e.armL.rotation.x=-i*.7,e.armR.rotation.x=i*.7}var jp=performance.now();requestAnimationFrame(lm);function hm(){Bp(),ir=!0,He("menu").classList.add("hidden"),He("hud").classList.remove("hidden"),hs("Welcome to Prateek Finest",2)}He("btn-play").addEventListener("click",hm);bp();wp(He("stick"),He("knob"));Ap(He("look"));var to=Dp({contacts:bE,faces:Ah,onCall:n=>An.callFriend(n,it.x,it.z),onDone:(n,t)=>hs(t?n+" is on the way":n+" is not around",2.5)});to.bind();He("btn-phone").addEventListener("pointerdown",n=>{n.preventDefault(),to.open()});var um=He("btn-mute"),fm=()=>{um.textContent=Wp()?"SOUND OFF":"SOUND ON"};um.addEventListener("pointerdown",n=>{n.preventDefault(),Xp(),fm()});fm();window.city={start:hm,advance(n){let t=Math.round(n*60);for(let e=0;e<t;e++)cm(1/60)},state(){let n=Xe.filter(t=>t.kind==="police").length;return{running:ir,inCar:!!it.inCar,carKind:it.inCar?it.inCar.kind:null,hp:Math.round(it.hp),dead:it.dead>0,stars:an,ammo:it.ammo,reloading:it.reload>0,kills:it.kills,x:it.x,z:it.z,h:it.h,yaw:cn.yaw,pitch:cn.pitch,carV:it.inCar?it.inCar.v:0,police:n,alive:An.list.filter(t=>t.alive).length,people:An.list.length,cars:Xe.length}},debug:{P:it,cam:cn,cars:Xe,people:An,trees:qn,renderer:Zn,lighting:Ha,setHour(n){Ha.setHour(n)},signs:jr.signs,setStars(n){an=n,Ba=Yn},openMap(){ir&&xi.open(it)},closeMap(){xi.close()},mapOpen:()=>xi.isOpen(),mapState:()=>xi.state(),clearPolice(){for(let n of Xe)n.kind==="police"&&(n.expire=.01)},teleport(n,t,e){it.inCar?(it.inCar.x=n,it.inCar.z=t,e!==void 0&&(it.inCar.h=e)):(it.x=n,it.z=t,e!==void 0&&(it.h=e))},nearestCar:n=>Ph(n),getIn(n){am(n)},hurtPlayer:om,killHp(){it.hp=0,rm()},fire:sm}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

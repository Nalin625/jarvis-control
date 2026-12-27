(()=>{var Zc="160";var wp=0,nh=1,Tp=2;var Ou=1,Jc=2,ei=3,Si=0,Ke=1,Me=2;var vi=0,ws=1,xo=2,ih=3,sh=4,Ap=5,ki=100,Rp=101,Cp=102,rh=103,oh=104,Pp=200,Ip=201,Lp=202,Dp=203,oc=204,ac=205,Up=206,Np=207,zp=208,Op=209,Fp=210,Hp=211,Bp=212,kp=213,Gp=214,Vp=0,Wp=1,Xp=2,_o=3,qp=4,Yp=5,Zp=6,Jp=7,$c=0,$p=1,Kp=2,yi=0,Qp=1,jp=2,tm=3,Kc=4,em=5,nm=6;var Fu=300,Rs=301,Cs=302,cc=303,lc=304,Jo=306,Mn=1e3,zn=1001,hc=1002,hn=1003,ah=1004;var Sa=1005;var Tn=1006,im=1007;var qi=1008;var Mi=1009,sm=1010,rm=1011,Qc=1012,Hu=1013,xi=1014,_i=1015,cr=1016,Bu=1017,ku=1018,Vi=1020,om=1021,On=1023,am=1024,cm=1025,Wi=1026,Ps=1027,lm=1028,Gu=1029,hm=1030,Vu=1031,Wu=1033,ba=33776,wa=33777,Ta=33778,Aa=33779,ch=35840,lh=35841,hh=35842,uh=35843,Xu=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,xh=37811,_h=37812,vh=37813,yh=37814,Mh=37815,Eh=37816,Sh=37817,bh=37818,wh=37819,Th=37820,Ah=37821,Ra=36492,Rh=36494,Ch=36495,um=36283,Ph=36284,Ih=36285,Lh=36286;var vo=2300,yo=2301,Ca=2302,Dh=2400,Uh=2401,Nh=2402;var qu=3e3,Xi=3001,fm=3200,dm=3201,jc=0,pm=1,An="",ue="srgb",si="srgb-linear",tl="display-p3",$o="display-p3-linear",Mo="linear",Ce="srgb",Eo="rec709",So="p3";var ss=7680;var zh=519,mm=512,gm=513,xm=514,Yu=515,_m=516,vm=517,ym=518,Mm=519,Oh=35044,Zu=35048;var Fh="300 es",uc=1035,ii=2e3,bo=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,fc=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function Em(n,t){return(n%t+t)%t}function Ia(n,t,e){return(1-e)*n+e*t}function Hh(n){return(n&n-1)===0&&n!==0}function dc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],_=s[4],w=s[7],C=s[2],R=s[5],E=s[8];return r[0]=o*x+a*M+c*C,r[3]=o*p+a*_+c*R,r[6]=o*m+a*w+c*E,r[1]=l*x+h*M+f*C,r[4]=l*p+h*_+f*R,r[7]=l*m+h*w+f*E,r[2]=d*x+u*M+g*C,r[5]=d*p+u*_+g*R,r[8]=d*m+u*w+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new me;function Ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sm(){let n=wo("canvas");return n.style.display="block",n}var Bh={};function sr(n){n in Bh||(Bh[n]=!0,console.warn(n))}var kh=new me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gr={[si]:{transfer:Mo,primaries:Eo,toReference:n=>n,fromReference:n=>n},[ue]:{transfer:Ce,primaries:Eo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[$o]:{transfer:Mo,primaries:So,toReference:n=>n.applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(kh)},[tl]:{transfer:Ce,primaries:So,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(kh).convertLinearToSRGB()}},bm=new Set([si,$o]),Se={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!bm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Gr[t].toReference,s=Gr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Gr[n].primaries},getTransfer:function(n){return n===An?Mo:Gr[n].transfer}};function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,To=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=wo("canvas")),rs.width=t.width,rs.height=t.height;let i=rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wm=0,Ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ns(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ua(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?To.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,Rn=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zn,s=zn,r=Tn,o=qi,a=On,c=Mi,l=n.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ns(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Xi?ue:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ue?Xi:qu}set encoding(t){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Xi?ue:An}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Fu;Rn.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,w=(u+1)/2,C=(m+1)/2,R=(h+d)/4,E=(f+x)/4,A=(g+p)/4;return _>w&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=E/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=R/s,r=A/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends bi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Xi?ue:An),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends pc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ro=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mc=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let p=1-a,m=c*d+l*u+h*g+f*x,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),R=Math.atan2(C,m*M);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let w=a*M;if(c=c*p+d*w,l=l*p+u*w,h=h*p+g*w,f=f*p+x*w,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new F,Vh=new Ue,oi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Wr.subVectors(this.max,Ks),os.subVectors(t.a,Ks),as.subVectors(t.b,Ks),cs.subVectors(t.c,Ks),fi.subVectors(as,os),di.subVectors(cs,as),zi.subVectors(os,cs);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-zi.z,zi.y,fi.z,0,-fi.x,di.z,0,-di.x,zi.z,0,-zi.x,-fi.y,fi.x,0,-di.y,di.x,0,-zi.y,zi.x,0];return!za(e,os,as,cs,Wr)||(e=[1,0,0,0,1,0,0,0,1],!za(e,os,as,cs,Wr))?!1:(Xr.crossVectors(fi,di),e=[Xr.x,Xr.y,Xr.z],za(e,os,as,cs,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new F,new F,new F,new F,new F,new F,new F,new F],Dn=new F,Vr=new oi,os=new F,as=new F,cs=new F,fi=new F,di=new F,zi=new F,Ks=new F,Wr=new F,Xr=new F,Oi=new F;function za(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Am=new oi,Qs=new F,Oa=new F,wi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Am.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Oa)),this.expandByPoint(Qs.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new F,Fa=new F,qr=new F,pi=new F,Ha=new F,Yr=new F,Ba=new F,Co=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qr),a=pi.dot(this.direction),c=-pi.dot(qr),l=pi.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fa).addScaledVector(qr,d),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,s,r){Ha.subVectors(e,t),Yr.subVectors(i,t),Ba.crossVectors(Ha,Yr);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let c=a*this.direction.dot(Yr.crossVectors(pi,Yr));if(c<0)return null;let l=a*this.direction.dot(Ha.cross(pi));if(l<0||c+l>o)return null;let h=-a*pi.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,i){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),mi.crossVectors(i,vn),mi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),mi.crossVectors(i,vn)),mi.normalize(),Zr.crossVectors(vn,mi),s[0]=mi.x,s[4]=Zr.x,s[8]=vn.x,s[1]=mi.y,s[5]=Zr.y,s[9]=vn.y,s[2]=mi.z,s[6]=Zr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],_=i[7],w=i[11],C=i[15],R=s[0],E=s[4],A=s[8],v=s[12],S=s[1],D=s[5],X=s[9],$=s[13],P=s[2],U=s[6],H=s[10],Y=s[14],V=s[3],W=s[7],J=s[11],K=s[15];return r[0]=o*R+a*S+c*P+l*V,r[4]=o*E+a*D+c*U+l*W,r[8]=o*A+a*X+c*H+l*J,r[12]=o*v+a*$+c*Y+l*K,r[1]=h*R+f*S+d*P+u*V,r[5]=h*E+f*D+d*U+u*W,r[9]=h*A+f*X+d*H+u*J,r[13]=h*v+f*$+d*Y+u*K,r[2]=g*R+x*S+p*P+m*V,r[6]=g*E+x*D+p*U+m*W,r[10]=g*A+x*X+p*H+m*J,r[14]=g*v+x*$+p*Y+m*K,r[3]=M*R+_*S+w*P+C*V,r[7]=M*E+_*D+w*U+C*W,r[11]=M*A+_*X+w*H+C*J,r[15]=M*v+_*$+w*Y+C*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=f*p*l-x*d*l+x*c*u-a*p*u-f*c*m+a*d*m,_=g*d*l-h*p*l-g*c*u+o*p*u+h*c*m-o*d*m,w=h*x*l-g*f*l+g*a*u-o*x*u-h*a*m+o*f*m,C=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,R=e*M+i*_+s*w+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return t[0]=M*E,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*m-i*d*m)*E,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*E,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*E,t[4]=_*E,t[5]=(h*p*r-g*d*r+g*s*u-e*p*u-h*s*m+e*d*m)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*E,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*E,t[8]=w*E,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*m-e*f*m)*E,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*E,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*E,t[12]=C*E,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*p+e*f*p)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*E,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,x=o*h,p=o*f,m=a*f,M=c*l,_=c*h,w=c*f,C=i.x,R=i.y,E=i.z;return s[0]=(1-(x+m))*C,s[1]=(u+w)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(u-w)*R,s[5]=(1-(d+m))*R,s[6]=(p+M)*R,s[7]=0,s[8]=(g+_)*E,s[9]=(p-M)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let l=1/r,h=1/o,f=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ii){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),u,g;if(a===ii)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===bo)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ii){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),d=(e+t)*l,u=(i+s)*h,g,x;if(a===ii)g=(o+r)*f,x=-2*f;else if(a===bo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new F,Un=new le,Rm=new F(0,0,0),Cm=new F(1,1,1),mi=new F,Zr=new F,vn=new F,Wh=new le,Xh=new Ue,Yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,qh=new F,hs=new Ue,Qn=new le,Jr=new F,js=new F,Im=new F,Lm=new Ue,Yh=new F(1,0,0),Zh=new F(0,1,0),Jh=new F(0,0,1),Dm={type:"added"},Um={type:"removed"},rn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Yn,i=new Ue,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new me}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jr.copy(t):Jr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(js,Jr,this.up):Qn.lookAt(Jr,js,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Qn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Dm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Um)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new F(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new F,jn=new F,ka=new F,ti=new F,us=new F,fs=new F,$h=new F,Ga=new F,Va=new F,Wa=new F,$r=!1,Ms=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),jn.subVectors(i,e),ka.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(jn),c=Nn.dot(ka),l=jn.dot(jn),h=jn.dot(ka),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getUV(t,e,i,s,r,o,a,c){return $r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$r=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),jn.subVectors(t,e),Nn.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Nn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return $r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$r=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,i),fs.subVectors(r,i),Ga.subVectors(t,i);let c=us.dot(Ga),l=fs.dot(Ga);if(c<=0&&l<=0)return e.copy(i);Va.subVectors(t,s);let h=us.dot(Va),f=fs.dot(Va);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(us,o);Wa.subVectors(t,r);let u=us.dot(Wa),g=fs.dot(Wa);if(g>=0&&u<=g)return e.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(fs,a);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return $h.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector($h,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Xa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Em(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xa(o,r,t+1/3),this.g=Xa(o,r,t),this.b=Xa(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let i=$u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return Se.fromWorkingColorSpace(nn.copy(this),t),Math.round($e(nn.r*255,0,255))*65536+Math.round($e(nn.g*255,0,255))*256+Math.round($e(nn.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ue){Se.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Kr);let i=Ia(gi.h,Kr.h,e),s=Ia(gi.s,Kr.s,e),r=Ia(gi.l,Kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ft;Ft.NAMES=$u;var Nm=0,ai=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ws,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new F,Qr=new Rt,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$s(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$s(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$s(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$s(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}};var Io=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}};var zm=0,wn=new le,qa=new rn,ds=new F,yn=new oi,tr=new oi,Je=new F,be=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?Lo:Io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(yn.min,tr.min),yn.expandByPoint(Je),Je.addVectors(yn.max,tr.max),yn.expandByPoint(Je)):(yn.expandByPoint(tr.min),yn.expandByPoint(tr.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(t,l),Je.add(ds)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new F,h[S]=new F;let f=new F,d=new F,u=new F,g=new Rt,x=new Rt,p=new Rt,m=new F,M=new F;function _(S,D,X){f.fromArray(s,S*3),d.fromArray(s,D*3),u.fromArray(s,X*3),g.fromArray(o,S*2),x.fromArray(o,D*2),p.fromArray(o,X*2),d.sub(f),u.sub(f),x.sub(g),p.sub(g);let $=1/(x.x*p.y-p.x*x.y);isFinite($)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-x.y).multiplyScalar($),M.copy(u).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar($),l[S].add(m),l[D].add(m),l[X].add(m),h[S].add(M),h[D].add(M),h[X].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let S=0,D=w.length;S<D;++S){let X=w[S],$=X.start,P=X.count;for(let U=$,H=$+P;U<H;U+=3)_(i[U+0],i[U+1],i[U+2])}let C=new F,R=new F,E=new F,A=new F;function v(S){E.fromArray(r,S*3),A.copy(E);let D=l[S];C.copy(D),C.sub(E.multiplyScalar(E.dot(D))).normalize(),R.crossVectors(A,D);let $=R.dot(h[S])<0?-1:1;c[S*4]=C.x,c[S*4+1]=C.y,c[S*4+2]=C.z,c[S*4+3]=$}for(let S=0,D=w.length;S<D;++S){let X=w[S],$=X.start,P=X.count;for(let U=$,H=$+P;U<H;U+=3)v(i[U+0]),v(i[U+1]),v(i[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new un(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new le,Fi=new Co,jr=new wi,Qh=new F,ps=new F,ms=new F,gs=new F,Ya=new F,to=new F,eo=new Rt,no=new Rt,io=new Rt,jh=new F,tu=new F,eu=new F,so=new F,ro=new F,It=class extends rn{constructor(t=new be,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Ya.fromBufferAttribute(f,t),o?to.addScaledVector(Ya,h):to.addScaledVector(Ya.sub(e),h))}e.add(to)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(jr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(jr,Qh)===null||Fi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let w=M,C=_;w<C;w+=3){let R=a.getX(w),E=a.getX(w+1),A=a.getX(w+2);s=oo(this,m,t,i,l,h,f,R,E,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),_=a.getX(p+1),w=a.getX(p+2);s=oo(this,o,t,i,l,h,f,M,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let w=M,C=_;w<C;w+=3){let R=w,E=w+1,A=w+2;s=oo(this,m,t,i,l,h,f,R,E,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let M=p,_=p+1,w=p+2;s=oo(this,o,t,i,l,h,f,M,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Om(n,t,e,i,s,r,o,a){let c;if(t.side===Ke?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Si,a),c===null)return null;ro.copy(a),ro.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ro);return l<e.near||l>e.far?null:{distance:l,point:ro.clone(),object:n}}function oo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ps),n.getVertexPosition(c,ms),n.getVertexPosition(l,gs);let h=Om(n,t,e,i,ps,ms,gs,so);if(h){s&&(eo.fromBufferAttribute(s,a),no.fromBufferAttribute(s,c),io.fromBufferAttribute(s,l),h.uv=Ms.getInterpolation(so,ps,ms,gs,eo,no,io,new Rt)),r&&(eo.fromBufferAttribute(r,a),no.fromBufferAttribute(r,c),io.fromBufferAttribute(r,l),h.uv1=Ms.getInterpolation(so,ps,ms,gs,eo,no,io,new Rt),h.uv2=h.uv1),o&&(jh.fromBufferAttribute(o,a),tu.fromBufferAttribute(o,c),eu.fromBufferAttribute(o,l),h.normal=Ms.getInterpolation(so,ps,ms,gs,jh,tu,eu,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};Ms.getNormal(ps,ms,gs,f.normal),h.face=f}return h}var $t=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function g(x,p,m,M,_,w,C,R,E,A,v){let S=w/E,D=C/A,X=w/2,$=C/2,P=R/2,U=E+1,H=A+1,Y=0,V=0,W=new F;for(let J=0;J<H;J++){let K=J*D-$;for(let _t=0;_t<U;_t++){let j=_t*S-X;W[x]=j*M,W[p]=K*_,W[m]=P,l.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[m]=R>0?1:-1,h.push(W.x,W.y,W.z),f.push(_t/E),f.push(1-J/A),Y+=1}}for(let J=0;J<A;J++)for(let K=0;K<E;K++){let _t=d+K+U*J,j=d+K+U*(J+1),ct=d+(K+1)+U*(J+1),Pt=d+(K+1)+U*J;c.push(_t,j,Pt),c.push(j,ct,Pt),V+=6}a.addGroup(u,V,v),u+=V,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var Hm={clone:Is,merge:ln},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,_s=1,lr=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new sn(xs,_s,t,e);r.layers=this.layers,this.add(r);let o=new sn(xs,_s,t,e);o.layers=this.layers,this.add(o);let a=new sn(xs,_s,t,e);a.layers=this.layers,this.add(a);let c=new sn(xs,_s,t,e);c.layers=this.layers,this.add(c);let l=new sn(xs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends Rn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hr=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Xi?ue:An),this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:vi});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Tn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Za=new F,Gm=new F,Vm=new me,ni=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Za.subVectors(i,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vm.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new wi,ao=new F,ur=class{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],g=s[9],x=s[10],p=s[11],m=s[12],M=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-r,d-l,p-u,w-m).normalize(),i[1].setComponents(c+r,d+l,p+u,w+m).normalize(),i[2].setComponents(c+o,d+h,p+g,w+M).normalize(),i[3].setComponents(c-o,d-h,p-g,w-M).normalize(),i[4].setComponents(c-a,d-f,p-x,w-_).normalize(),e===ii)i[5].setComponents(c+a,d+f,p+x,w+_).normalize();else if(e===bo)i[5].setComponents(a,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wm(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let f=l.array,d=l.usage,u=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,f){let d=h.array,u=h._updateRange,g=h.updateRanges;if(n.bindBuffer(f,l),u.count===-1&&g.length===0&&n.bufferSubData(f,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];e?n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var ke=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*d-o;for(let _=0;_<l;_++){let w=_*f-r;g.push(w,-M,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let _=M+l*m,w=M+l*(m+1),C=M+1+l*(m+1),R=M+1+l*m;u.push(_,w,R),u.push(w,C,R)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`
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
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,W0=`struct PhysicalMaterial {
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:$m,aomap_fragment:Km,aomap_pars_fragment:Qm,batching_pars_vertex:jm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:l0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:M0,colorspace_pars_fragment:E0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:P0,fog_pars_fragment:I0,gradientmap_pars_fragment:L0,lightmap_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:z0,lights_pars_begin:O0,lights_toon_fragment:H0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:K0,map_fragment:Q0,map_pars_fragment:j0,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:cg,normal_fragment_maps:lg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:Eg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:zg,tonemapping_pars_fragment:Og,transmission_fragment:Fg,transmission_pars_fragment:Hg,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:$g,depth_frag:Kg,distanceRGBA_vert:Qg,distanceRGBA_frag:jg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:cx,meshmatcap_frag:lx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:vx,shadow_vert:yx,shadow_frag:Mx,sprite_vert:Ex,sprite_frag:Sx},Ot={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},qn={basic:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:ln([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:ln([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:ln([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:ln([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:ln([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:ln([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:ln([Ot.common,Ot.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:ln([Ot.lights,Ot.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};qn.physical={uniforms:ln([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var co={r:0,b:0,g:0};function bx(n,t,e,i,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(p,m){let M=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Jo)?(h===void 0&&(h=new It(new $t(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Is(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ce,(f!==_||d!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new ke(2,2),new Fn({name:"BackgroundMaterial",uniforms:Is(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(co,Ku(n)),i.buffers.color.setClear(co.r,co.g,co.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function wx(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function f(P,U,H,Y,V){let W=!1;if(o){let J=x(Y,H,U);l!==J&&(l=J,u(l.object)),W=m(P,Y,H,V),W&&M(P,Y,H,V)}else{let J=U.wireframe===!0;(l.geometry!==Y.id||l.program!==H.id||l.wireframe!==J)&&(l.geometry=Y.id,l.program=H.id,l.wireframe=J,W=!0)}V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,A(P,U,H,Y),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,U,H){let Y=H.wireframe===!0,V=a[P.id];V===void 0&&(V={},a[P.id]=V);let W=V[U.id];W===void 0&&(W={},V[U.id]=W);let J=W[Y];return J===void 0&&(J=p(d()),W[Y]=J),J}function p(P){let U=[],H=[],Y=[];for(let V=0;V<s;V++)U[V]=0,H[V]=0,Y[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:Y,object:P,attributes:{},index:null}}function m(P,U,H,Y){let V=l.attributes,W=U.attributes,J=0,K=H.getAttributes();for(let _t in K)if(K[_t].location>=0){let ct=V[_t],Pt=W[_t];if(Pt===void 0&&(_t==="instanceMatrix"&&P.instanceMatrix&&(Pt=P.instanceMatrix),_t==="instanceColor"&&P.instanceColor&&(Pt=P.instanceColor)),ct===void 0||ct.attribute!==Pt||Pt&&ct.data!==Pt.data)return!0;J++}return l.attributesNum!==J||l.index!==Y}function M(P,U,H,Y){let V={},W=U.attributes,J=0,K=H.getAttributes();for(let _t in K)if(K[_t].location>=0){let ct=W[_t];ct===void 0&&(_t==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),_t==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));let Pt={};Pt.attribute=ct,ct&&ct.data&&(Pt.data=ct.data),V[_t]=Pt,J++}l.attributes=V,l.attributesNum=J,l.index=Y}function _(){let P=l.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function w(P){C(P,0)}function C(P,U){let H=l.newAttributes,Y=l.enabledAttributes,V=l.attributeDivisors;H[P]=1,Y[P]===0&&(n.enableVertexAttribArray(P),Y[P]=1),V[P]!==U&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),V[P]=U)}function R(){let P=l.newAttributes,U=l.enabledAttributes;for(let H=0,Y=U.length;H<Y;H++)U[H]!==P[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(P,U,H,Y,V,W,J){J===!0?n.vertexAttribIPointer(P,U,H,V,W):n.vertexAttribPointer(P,U,H,Y,V,W)}function A(P,U,H,Y){if(i.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let V=Y.attributes,W=H.getAttributes(),J=U.defaultAttributeValues;for(let K in W){let _t=W[K];if(_t.location>=0){let j=V[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ct=j.normalized,Pt=j.itemSize,vt=e.get(j);if(vt===void 0)continue;let Ct=vt.buffer,Lt=vt.type,qt=vt.bytesPerElement,Et=i.isWebGL2===!0&&(Lt===n.INT||Lt===n.UNSIGNED_INT||j.gpuType===Hu);if(j.isInterleavedBufferAttribute){let Wt=j.data,k=Wt.stride,pt=j.offset;if(Wt.isInstancedInterleavedBuffer){for(let at=0;at<_t.locationSize;at++)C(_t.location+at,Wt.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let at=0;at<_t.locationSize;at++)w(_t.location+at);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let at=0;at<_t.locationSize;at++)E(_t.location+at,Pt/_t.locationSize,Lt,ct,k*qt,(pt+Pt/_t.locationSize*at)*qt,Et)}else{if(j.isInstancedBufferAttribute){for(let Wt=0;Wt<_t.locationSize;Wt++)C(_t.location+Wt,j.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Wt=0;Wt<_t.locationSize;Wt++)w(_t.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let Wt=0;Wt<_t.locationSize;Wt++)E(_t.location+Wt,Pt/_t.locationSize,Lt,ct,Pt*qt,Pt/_t.locationSize*Wt*qt,Et)}}else if(J!==void 0){let ct=J[K];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(_t.location,ct);break;case 3:n.vertexAttrib3fv(_t.location,ct);break;case 4:n.vertexAttrib4fv(_t.location,ct);break;default:n.vertexAttrib1fv(_t.location,ct)}}}}R()}function v(){X();for(let P in a){let U=a[P];for(let H in U){let Y=U[H];for(let V in Y)g(Y[V].object),delete Y[V];delete U[H]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let U=a[P.id];for(let H in U){let Y=U[H];for(let V in Y)g(Y[V].object),delete Y[V];delete U[H]}delete a[P.id]}function D(P){for(let U in a){let H=a[U];if(H[P.id]===void 0)continue;let Y=H[P.id];for(let V in Y)g(Y[V].object),delete Y[V];delete H[P.id]}}function X(){$(),h=!0,l!==c&&(l=c,u(l.object))}function $(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:X,resetDefaultState:$,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:w,disableUnusedAttributes:R}}function Tx(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(h[g],f[g]);else{u.multiDrawArraysWEBGL(r,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Ax(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,w=o||t.has("OES_texture_float"),C=_&&w,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:C,maxSamples:R}}function Rx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ni,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let M=r?0:i,_=M*4,w=m.clippingState||null;c.value=w,w=h(g,d,_,u);for(let C=0;C!==_;++C)w[C]=e[C];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=u;_!==x;++_,w+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Cx(n){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=Rs:a===lc&&(o.mapping=Cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===lc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hr(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var No=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,nu=[.125,.215,.35,.446,.526,.582],Gi=20,Ja=new No,iu=new Ft,$a=null,Ka=0,Qa=0,Bi=(1+Math.sqrt(5))/2,vs=1/Bi,su=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Bi,vs),new F(0,Bi,-vs),new F(vs,0,Bi),new F(-vs,0,Bi),new F(Bi,vs,0),new F(-Bi,vs,0)],Ls=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$a=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,Ka,Qa),t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:cr,format:On,colorSpace:si,depthBuffer:!1},s=ru(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Px(r)),this._blurMaterial=Ix(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,i,s){let a=new sn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(iu),h.toneMapping=yi,h.autoClear=!1;let u=new Be({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new It(new $t,u),x=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,x=!0):(u.color.copy(iu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;lo(s,M*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;lo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ja)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=su[(s-1)%su.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new It(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Gi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);let m=[],M=0;for(let E=0;E<Gi;++E){let A=E/x,v=Math.exp(-A*A/2);m.push(v),E===0?M+=v:E<p&&(M+=2*v)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let w=this._sizeLods[s],C=3*w*(s>_-Es?s-_+Es:0),R=4*(this._cubeSize-w);lo(e,C,R,3*w,2*w),c.setRenderTarget(e),c.render(f,Ja)}};function Px(n){let t=[],e=[],i=[],s=n,r=n-Es+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Es?c=nu[o-n+Es-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*u),_=new Float32Array(p*g*u),w=new Float32Array(m*g*u);for(let R=0;R<u;R++){let E=R%3*2/3-1,A=R>2?0:-1,v=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(v,x*g*R),_.set(d,p*g*R);let S=[R,R,R,R,R,R];w.set(S,m*g*R)}let C=new be;C.setAttribute("position",new un(M,x)),C.setAttribute("uv",new un(_,p)),C.setAttribute("faceIndex",new un(w,m)),t.push(C),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ru(n,t,e){let i=new ri(n,t,e);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ix(n,t,e){let i=new Float32Array(Gi),s=new F(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ou(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function au(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Lx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cc||c===lc,h=c===Rs||c===Cs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Ls(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Ls(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ux(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let M=u.array;x=u.version;for(let _=0,w=M.length;_<w;_+=3){let C=M[_+0],R=M[_+1],E=M[_+2];d.push(C,R,R,E,E,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,w=M.length/3-1;_<w;_+=3){let C=_+0,R=_+1,E=_+2;d.push(C,R,R,E,E,C)}}else return;let p=new(Ju(d)?Lo:Io)(d,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Nx(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){n.drawElements(r,g,a,u*c),e.update(g,r,1)}function f(u,g,x){if(x===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,u*c,x),e.update(g,r,x)}function d(u,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(u[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,u,0,x);let m=0;for(let M=0;M<x;M++)m+=g[M];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function zx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ox(n,t){return n[0]-t[0]}function Fx(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Hx(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ie,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,x=r.get(h);if(x===void 0||x.count!==g){let P=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],A=0;M===!0&&(A=1),_===!0&&(A=2),w===!0&&(A=3);let v=h.attributes.position.count*A,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let D=new Float32Array(v*S*4*g),X=new Ro(D,v,S,g);X.type=_i,X.needsUpdate=!0;let $=A*4;for(let U=0;U<g;U++){let H=C[U],Y=R[U],V=E[U],W=v*S*4*U;for(let J=0;J<H.count;J++){let K=J*$;M===!0&&(o.fromBufferAttribute(H,J),D[W+K+0]=o.x,D[W+K+1]=o.y,D[W+K+2]=o.z,D[W+K+3]=0),_===!0&&(o.fromBufferAttribute(Y,J),D[W+K+4]=o.x,D[W+K+5]=o.y,D[W+K+6]=o.z,D[W+K+7]=0),w===!0&&(o.fromBufferAttribute(V,J),D[W+K+8]=o.x,D[W+K+9]=o.y,D[W+K+10]=o.z,D[W+K+11]=V.itemSize===4?o.w:1)}}x={count:g,texture:X,size:new Rt(v,S)},r.set(h,x),h.addEventListener("dispose",P)}let p=0;for(let M=0;M<d.length;M++)p+=d[M];let m=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let u=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<u;_++){let w=g[_];w[0]=_,w[1]=d[_]}g.sort(Fx);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Ox);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let w=a[_],C=w[0],R=w[1];C!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+_)!==x[C]&&h.setAttribute("morphTarget"+_,x[C]),p&&h.getAttribute("morphNormal"+_)!==p[C]&&h.setAttribute("morphNormal"+_,p[C]),s[_]=R,m+=R):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let M=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Bx(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var zo=class extends Rn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Wi,h!==Wi&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Wi&&(i=xi),i===void 0&&h===Ps&&(i=Vi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ju=new Rn,tf=new zo(1,1);tf.compareFunction=Yu;var ef=new Ro,nf=new mc,sf=new Uo,cu=[],lu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function zs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ko(n,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;fu.set(i),n.uniformMatrix2fv(this.addr,!1,fu),Ye(e,i)}}function qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),Ye(e,i)}}function Yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),Ye(e,i)}}function Zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?tf:ju;e.setTexture2D(t||r,s)}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nf,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||sf,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ef,s)}function o_(n){switch(n){case 5126:return kx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(n,t){n.uniform1fv(this.addr,t)}function c_(n,t){let e=zs(t,this.size,2);n.uniform2fv(this.addr,e)}function l_(n,t){let e=zs(t,this.size,3);n.uniform3fv(this.addr,e)}function h_(n,t){let e=zs(t,this.size,4);n.uniform4fv(this.addr,e)}function u_(n,t){let e=zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f_(n,t){let e=zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function d_(n,t){let e=zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p_(n,t){n.uniform1iv(this.addr,t)}function m_(n,t){n.uniform2iv(this.addr,t)}function g_(n,t){n.uniform3iv(this.addr,t)}function x_(n,t){n.uniform4iv(this.addr,t)}function __(n,t){n.uniform1uiv(this.addr,t)}function v_(n,t){n.uniform2uiv(this.addr,t)}function y_(n,t){n.uniform3uiv(this.addr,t)}function M_(n,t){n.uniform4uiv(this.addr,t)}function E_(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ju,r[o])}function S_(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function b_(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sf,r[o])}function w_(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function T_(n){switch(n){case 5126:return a_;case 35664:return c_;case 35665:return l_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return w_}}var gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T_(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ja=/(\w+)(\])?(\[|\.)?/g;function du(n,t){n.seq.push(t),n.map[t.id]=t}function A_(n,t,e){let i=n.name,s=i.length;for(ja.lastIndex=0;;){let r=ja.exec(i),o=ja.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){du(e,l===void 0?new gc(a,n,t):new xc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new _c(a),du(e,f)),e=f}}}var As=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);A_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function pu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var R_=37297,C_=0;function P_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function I_(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===So&&e===Eo?i="LinearDisplayP3ToLinearSRGB":t===Eo&&e===So&&(i="LinearSRGBToLinearDisplayP3"),n){case si:case $o:return[i,"LinearTransferOETF"];case ue:case tl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function mu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+P_(n.getShaderSource(t),o)}else return s}function L_(n,t){let e=I_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function D_(n,t){let e;switch(t){case Qp:e="Linear";break;case jp:e="Reinhard";break;case tm:e="OptimizedCineon";break;case Kc:e="ACESFilmic";break;case nm:e="AgX";break;case em:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function U_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function N_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ss).join(`
`)}function z_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ss(n){return n!==""}function gu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(F_,B_)}var H_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function B_(n,t){let e=de[t];if(e===void 0){let i=H_.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(n){return n.replace(k_,G_)}function G_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function V_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function W_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function q_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $c:t="ENVMAP_BLENDING_MULTIPLY";break;case $p:t="ENVMAP_BLENDING_MIX";break;case Kp:t="ENVMAP_BLENDING_ADD";break}return t}function Y_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Z_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=V_(e),l=W_(e),h=X_(e),f=q_(e),d=Y_(e),u=e.isWebGL2?"":U_(e),g=N_(e),x=z_(r),p=s.createProgram(),m,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ss).join(`
`),m.length>0&&(m+=`
`),M=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ss).join(`
`),M.length>0&&(M+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),M=[u,vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?de.tonemapping_pars_fragment:"",e.toneMapping!==yi?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=vc(o),o=gu(o,e),o=xu(o,e),a=vc(a),a=gu(a,e),a=xu(a,e),o=_u(o),a=_u(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=_+m+o,C=_+M+a,R=pu(s,s.VERTEX_SHADER,w),E=pu(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(X){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(R).trim(),U=s.getShaderInfoLog(E).trim(),H=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,E);else{let V=mu(s,R,"vertex"),W=mu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+V+`
`+W)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(P===""||U==="")&&(Y=!1);Y&&(X.diagnostics={runnable:H,programLog:$,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:M}})}s.deleteShader(R),s.deleteShader(E),v=new As(s,p),S=O_(s,p)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,R_)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=E,this}var J_=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function $_(n,t,e,i,s,r,o){let a=new Po,c=new yc,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,S,D,X,$){let P=X.fog,U=$.geometry,H=v.isMeshStandardMaterial?X.environment:null,Y=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),V=Y&&Y.mapping===Jo?Y.image.height:null,W=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=J!==void 0?J.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let j,ct,Pt,vt;if(W){let re=qn[W];j=re.vertexShader,ct=re.fragmentShader}else j=v.vertexShader,ct=v.fragmentShader,c.update(v),Pt=c.getVertexShaderID(v),vt=c.getFragmentShaderID(v);let Ct=n.getRenderTarget(),Lt=$.isInstancedMesh===!0,qt=$.isBatchedMesh===!0,Et=!!v.map,Wt=!!v.matcap,k=!!Y,pt=!!v.aoMap,at=!!v.lightMap,St=!!v.bumpMap,dt=!!v.normalMap,Xt=!!v.displacementMap,Ut=!!v.emissiveMap,I=!!v.metalnessMap,T=!!v.roughnessMap,nt=v.anisotropy>0,Mt=v.clearcoat>0,ot=v.iridescence>0,yt=v.sheen>0,Gt=v.transmission>0,Nt=nt&&!!v.anisotropyMap,Bt=Mt&&!!v.clearcoatMap,Yt=Mt&&!!v.clearcoatNormalMap,ie=Mt&&!!v.clearcoatRoughnessMap,bt=ot&&!!v.iridescenceMap,xe=ot&&!!v.iridescenceThicknessMap,oe=yt&&!!v.sheenColorMap,ee=yt&&!!v.sheenRoughnessMap,Zt=!!v.specularMap,kt=!!v.specularColorMap,b=!!v.specularIntensityMap,B=Gt&&!!v.transmissionMap,Q=Gt&&!!v.thicknessMap,tt=!!v.gradientMap,et=!!v.alphaMap,z=v.alphaTest>0,lt=!!v.alphaHash,ht=!!v.extensions,gt=!!U.attributes.uv1,wt=!!U.attributes.uv2,zt=!!U.attributes.uv3,Ht=yi;return v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Ht=n.toneMapping),{isWebGL2:h,shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:ct,defines:v.defines,customVertexShaderID:Pt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:qt,instancing:Lt,instancingColor:Lt&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:si,map:Et,matcap:Wt,envMap:k,envMapMode:k&&Y.mapping,envMapCubeUVHeight:V,aoMap:pt,lightMap:at,bumpMap:St,normalMap:dt,displacementMap:d&&Xt,emissiveMap:Ut,normalMapObjectSpace:dt&&v.normalMapType===pm,normalMapTangentSpace:dt&&v.normalMapType===jc,metalnessMap:I,roughnessMap:T,anisotropy:nt,anisotropyMap:Nt,clearcoat:Mt,clearcoatMap:Bt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ie,iridescence:ot,iridescenceMap:bt,iridescenceThicknessMap:xe,sheen:yt,sheenColorMap:oe,sheenRoughnessMap:ee,specularMap:Zt,specularColorMap:kt,specularIntensityMap:b,transmission:Gt,transmissionMap:B,thicknessMap:Q,gradientMap:tt,opaque:v.transparent===!1&&v.blending===ws,alphaMap:et,alphaTest:z,alphaHash:lt,combine:v.combine,mapUv:Et&&x(v.map.channel),aoMapUv:pt&&x(v.aoMap.channel),lightMapUv:at&&x(v.lightMap.channel),bumpMapUv:St&&x(v.bumpMap.channel),normalMapUv:dt&&x(v.normalMap.channel),displacementMapUv:Xt&&x(v.displacementMap.channel),emissiveMapUv:Ut&&x(v.emissiveMap.channel),metalnessMapUv:I&&x(v.metalnessMap.channel),roughnessMapUv:T&&x(v.roughnessMap.channel),anisotropyMapUv:Nt&&x(v.anisotropyMap.channel),clearcoatMapUv:Bt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(v.sheenRoughnessMap.channel),specularMapUv:Zt&&x(v.specularMap.channel),specularColorMapUv:kt&&x(v.specularColorMap.channel),specularIntensityMapUv:b&&x(v.specularIntensityMap.channel),transmissionMapUv:B&&x(v.transmissionMap.channel),thicknessMapUv:Q&&x(v.thicknessMap.channel),alphaMapUv:et&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||nt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:gt,vertexUv2s:wt,vertexUv3s:zt,pointsUvs:$.isPoints===!0&&!!U.attributes.uv&&(Et||et),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:$.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&Se.getTransfer(v.map.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Me,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ht&&v.extensions.derivatives===!0,extensionFragDepth:ht&&v.extensions.fragDepth===!0,extensionDrawBuffers:ht&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(M(S,v),_(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function w(v){let S=g[v.type],D;if(S){let X=qn[S];D=Hm.clone(X.uniforms)}else D=v.uniforms;return D}function C(v,S){let D;for(let X=0,$=l.length;X<$;X++){let P=l[X];if(P.cacheKey===S){D=P,++D.usedTimes;break}}return D===void 0&&(D=new Z_(n,S,v,r),l.push(D)),D}function R(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),v.destroy()}}function E(v){c.remove(v)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:C,releaseProgram:R,releaseShaderCache:E,programs:l,dispose:A}}function K_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,u,g,x,p){let m=o(f,d,u,g,x,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,g,x,p){let m=o(f,d,u,g,x,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||Q_),i.length>1&&i.sort(d||yu),s.length>1&&s.sort(d||yu)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function j_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mu,n.set(i,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function tv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var nv=0;function iv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sv(n,t){let e=new tv,i=ev(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,o=new le,a=new le;function c(h,f){let d=0,u=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let x=0,p=0,m=0,M=0,_=0,w=0,C=0,R=0,E=0,A=0,v=0;h.sort(iv);let S=f===!0?Math.PI:1;for(let X=0,$=h.length;X<$;X++){let P=h[X],U=P.color,H=P.intensity,Y=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=U.r*H*S,u+=U.g*H*S,g+=U.b*H*S;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],H);v++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let J=P.shadow,K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.directionalShadow[x]=K,s.directionalShadowMap[x]=V,s.directionalShadowMatrix[x]=P.shadow.matrix,w++}s.directional[x]=W,x++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(U).multiplyScalar(H*S),W.distance=Y,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[m]=W;let J=P.shadow;if(P.map&&(s.spotLightMap[E]=P.map,E++,J.updateMatrices(P),P.castShadow&&A++),s.spotLightMatrix[m]=J.matrix,P.castShadow){let K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.spotShadow[m]=K,s.spotShadowMap[m]=V,R++}m++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(U).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[M]=W,M++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),W.distance=P.distance,W.decay=P.decay,P.castShadow){let J=P.shadow,K=i.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,s.pointShadow[p]=K,s.pointShadowMap[p]=V,s.pointShadowMatrix[p]=P.shadow.matrix,C++}s.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(H*S),W.groundColor.copy(P.groundColor).multiplyScalar(H*S),s.hemi[_]=W,_++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_FLOAT_1,s.rectAreaLTC2=Ot.LTC_FLOAT_2):(s.rectAreaLTC1=Ot.LTC_HALF_1,s.rectAreaLTC2=Ot.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_FLOAT_1,s.rectAreaLTC2=Ot.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_HALF_1,s.rectAreaLTC2=Ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==p||D.spotLength!==m||D.rectAreaLength!==M||D.hemiLength!==_||D.numDirectionalShadows!==w||D.numPointShadows!==C||D.numSpotShadows!==R||D.numSpotMaps!==E||D.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+E-A,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=v,D.directionalLength=x,D.pointLength=p,D.spotLength=m,D.rectAreaLength=M,D.hemiLength=_,D.numDirectionalShadows=w,D.numPointShadows=C,D.numSpotShadows=R,D.numSpotMaps=E,D.numLightProbes=v,s.version=nv++)}function l(h,f){let d=0,u=0,g=0,x=0,p=0,m=f.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){let w=h[M];if(w.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(w.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(w.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let C=s.point[u];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Eu(n,t){let e=new sv(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rv(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Eu(n,t),e.set(r,[c])):o>=a.length?(c=new Eu(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ec=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function cv(n,t,e){let i=new ur,s=new Rt,r=new Rt,o=new Ie,a=new Ec({depthPacking:dm}),c=new Sc,l={},h=e.maxTextureSize,f={[Si]:Ke,[Ke]:Si,[Me]:Me},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:ov,fragmentShader:av}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let m=this.type;this.render=function(R,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),X=n.state;X.setBlending(vi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let $=m!==ei&&this.type===ei,P=m===ei&&this.type!==ei;for(let U=0,H=R.length;U<H;U++){let Y=R[U],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();if(s.multiply(W),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,V.mapSize.y=r.y)),V.map===null||$===!0||P===!0){let K=this.type!==ei?{minFilter:hn,magFilter:hn}:{};V.map!==null&&V.map.dispose(),V.map=new ri(s.x,s.y,K),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let J=V.getViewportCount();for(let K=0;K<J;K++){let _t=V.getViewport(K);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),X.viewport(o),V.updateMatrices(Y,K),i=V.getFrustum(),w(E,A,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===ei&&M(V,A),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,S,D)};function M(R,E){let A=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,x,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(E,null,A,u,x,null)}function _(R,E,A,v){let S=null,D=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)S=D;else if(S=A.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let X=S.uuid,$=E.uuid,P=l[X];P===void 0&&(P={},l[X]=P);let U=P[$];U===void 0&&(U=S.clone(),P[$]=U,E.addEventListener("dispose",C)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,v===ei?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:f[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=n.properties.get(S);X.light=A}return S}function w(R,E,A,v,S){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===ei)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let $=t.update(R),P=R.material;if(Array.isArray(P)){let U=$.groups;for(let H=0,Y=U.length;H<Y;H++){let V=U[H],W=P[V.materialIndex];if(W&&W.visible){let J=_(R,W,v,S);R.onBeforeShadow(n,R,E,A,$,J,V),n.renderBufferDirect(A,null,$,J,R,V),R.onAfterShadow(n,R,E,A,$,J,V)}}}else if(P.visible){let U=_(R,P,v,S);R.onBeforeShadow(n,R,E,A,$,U,null),n.renderBufferDirect(A,null,$,U,R,null),R.onAfterShadow(n,R,E,A,$,U,null)}}let X=R.children;for(let $=0,P=X.length;$<P;$++)w(X[$],E,A,v,S)}function C(R){R.target.removeEventListener("dispose",C);for(let A in l){let v=l[A],S=R.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function lv(n,t,e){let i=e.isWebGL2;function s(){let z=!1,lt=new Ie,ht=null,gt=new Ie(0,0,0,0);return{setMask:function(wt){ht!==wt&&!z&&(n.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){z=wt},setClear:function(wt,zt,Ht,Jt,re){re===!0&&(wt*=Jt,zt*=Jt,Ht*=Jt),lt.set(wt,zt,Ht,Jt),gt.equals(lt)===!1&&(n.clearColor(wt,zt,Ht,Jt),gt.copy(lt))},reset:function(){z=!1,ht=null,gt.set(-1,0,0,0)}}}function r(){let z=!1,lt=null,ht=null,gt=null;return{setTest:function(wt){wt?qt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(wt){lt!==wt&&!z&&(n.depthMask(wt),lt=wt)},setFunc:function(wt){if(ht!==wt){switch(wt){case Vp:n.depthFunc(n.NEVER);break;case Wp:n.depthFunc(n.ALWAYS);break;case Xp:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case qp:n.depthFunc(n.EQUAL);break;case Yp:n.depthFunc(n.GEQUAL);break;case Zp:n.depthFunc(n.GREATER);break;case Jp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){z=wt},setClear:function(wt){gt!==wt&&(n.clearDepth(wt),gt=wt)},reset:function(){z=!1,lt=null,ht=null,gt=null}}}function o(){let z=!1,lt=null,ht=null,gt=null,wt=null,zt=null,Ht=null,Jt=null,re=null;return{setTest:function(Qt){z||(Qt?qt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Qt){lt!==Qt&&!z&&(n.stencilMask(Qt),lt=Qt)},setFunc:function(Qt,ye,Ee){(ht!==Qt||gt!==ye||wt!==Ee)&&(n.stencilFunc(Qt,ye,Ee),ht=Qt,gt=ye,wt=Ee)},setOp:function(Qt,ye,Ee){(zt!==Qt||Ht!==ye||Jt!==Ee)&&(n.stencilOp(Qt,ye,Ee),zt=Qt,Ht=ye,Jt=Ee)},setLocked:function(Qt){z=Qt},setClear:function(Qt){re!==Qt&&(n.clearStencil(Qt),re=Qt)},reset:function(){z=!1,lt=null,ht=null,gt=null,wt=null,zt=null,Ht=null,Jt=null,re=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},u={},g=new WeakMap,x=[],p=null,m=!1,M=null,_=null,w=null,C=null,R=null,E=null,A=null,v=new Ft(0,0,0),S=0,D=!1,X=null,$=null,P=null,U=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=W>=1):J.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=W>=2);let K=null,_t={},j=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Pt=new Ie().fromArray(j),vt=new Ie().fromArray(ct);function Ct(z,lt,ht,gt){let wt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(z,zt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<ht;Ht++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(lt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(lt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return zt}let Lt={};Lt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Lt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),qt(n.DEPTH_TEST),c.setFunc(_o),Ut(!1),I(nh),qt(n.CULL_FACE),dt(vi);function qt(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function Et(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function Wt(z,lt){return u[z]!==lt?(n.bindFramebuffer(z,lt),u[z]=lt,i&&(z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt)),!0):!1}function k(z,lt){let ht=x,gt=!1;if(z)if(ht=g.get(lt),ht===void 0&&(ht=[],g.set(lt,ht)),z.isWebGLMultipleRenderTargets){let wt=z.texture;if(ht.length!==wt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,Ht=wt.length;zt<Ht;zt++)ht[zt]=n.COLOR_ATTACHMENT0+zt;ht.length=wt.length,gt=!0}}else ht[0]!==n.COLOR_ATTACHMENT0&&(ht[0]=n.COLOR_ATTACHMENT0,gt=!0);else ht[0]!==n.BACK&&(ht[0]=n.BACK,gt=!0);gt&&(e.isWebGL2?n.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function pt(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let at={[ki]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};if(i)at[rh]=n.MIN,at[oh]=n.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(at[rh]=z.MIN_EXT,at[oh]=z.MAX_EXT)}let St={[Pp]:n.ZERO,[Ip]:n.ONE,[Lp]:n.SRC_COLOR,[oc]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Np]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(z,lt,ht,gt,wt,zt,Ht,Jt,re,Qt){if(z===vi){m===!0&&(Et(n.BLEND),m=!1);return}if(m===!1&&(qt(n.BLEND),m=!0),z!==Ap){if(z!==M||Qt!==D){if((_!==ki||R!==ki)&&(n.blendEquation(n.FUNC_ADD),_=ki,R=ki),Qt)switch(z){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,C=null,E=null,A=null,v.set(0,0,0),S=0,M=z,D=Qt}return}wt=wt||lt,zt=zt||ht,Ht=Ht||gt,(lt!==_||wt!==R)&&(n.blendEquationSeparate(at[lt],at[wt]),_=lt,R=wt),(ht!==w||gt!==C||zt!==E||Ht!==A)&&(n.blendFuncSeparate(St[ht],St[gt],St[zt],St[Ht]),w=ht,C=gt,E=zt,A=Ht),(Jt.equals(v)===!1||re!==S)&&(n.blendColor(Jt.r,Jt.g,Jt.b,re),v.copy(Jt),S=re),M=z,D=!1}function Xt(z,lt){z.side===Me?Et(n.CULL_FACE):qt(n.CULL_FACE);let ht=z.side===Ke;lt&&(ht=!ht),Ut(ht),z.blending===ws&&z.transparent===!1?dt(vi):dt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let gt=z.stencilWrite;l.setTest(gt),gt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),nt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?qt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(z){X!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),X=z)}function I(z){z!==wp?(qt(n.CULL_FACE),z!==$&&(z===nh?n.cullFace(n.BACK):z===Tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),$=z}function T(z){z!==P&&(V&&n.lineWidth(z),P=z)}function nt(z,lt,ht){z?(qt(n.POLYGON_OFFSET_FILL),(U!==lt||H!==ht)&&(n.polygonOffset(lt,ht),U=lt,H=ht)):Et(n.POLYGON_OFFSET_FILL)}function Mt(z){z?qt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function ot(z){z===void 0&&(z=n.TEXTURE0+Y-1),K!==z&&(n.activeTexture(z),K=z)}function yt(z,lt,ht){ht===void 0&&(K===null?ht=n.TEXTURE0+Y-1:ht=K);let gt=_t[ht];gt===void 0&&(gt={type:void 0,texture:void 0},_t[ht]=gt),(gt.type!==z||gt.texture!==lt)&&(K!==ht&&(n.activeTexture(ht),K=ht),n.bindTexture(z,lt||Lt[z]),gt.type=z,gt.texture=lt)}function Gt(){let z=_t[K];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function b(z){Pt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Pt.copy(z))}function B(z){vt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),vt.copy(z))}function Q(z,lt){let ht=f.get(lt);ht===void 0&&(ht=new WeakMap,f.set(lt,ht));let gt=ht.get(z);gt===void 0&&(gt=n.getUniformBlockIndex(lt,z.name),ht.set(z,gt))}function tt(z,lt){let gt=f.get(lt).get(z);h.get(lt)!==gt&&(n.uniformBlockBinding(lt,gt,z.__bindingPointIndex),h.set(lt,gt))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},K=null,_t={},u={},g=new WeakMap,x=[],p=null,m=!1,M=null,_=null,w=null,C=null,R=null,E=null,A=null,v=new Ft(0,0,0),S=0,D=!1,X=null,$=null,P=null,U=null,H=null,Pt.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:qt,disable:Et,bindFramebuffer:Wt,drawBuffers:k,useProgram:pt,setBlending:dt,setMaterial:Xt,setFlipSided:Ut,setCullFace:I,setLineWidth:T,setPolygonOffset:nt,setScissorTest:Mt,activeTexture:ot,bindTexture:yt,unbindTexture:Gt,compressedTexImage2D:Nt,compressedTexImage3D:Bt,texImage2D:Zt,texImage3D:kt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:oe,texStorage3D:ee,texSubImage2D:Yt,texSubImage3D:ie,compressedTexSubImage2D:bt,compressedTexSubImage3D:xe,scissor:b,viewport:B,reset:et}}function hv(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function g(I,T){return u?new OffscreenCanvas(I,T):wo("canvas")}function x(I,T,nt,Mt){let ot=1;if((I.width>Mt||I.height>Mt)&&(ot=Mt/Math.max(I.width,I.height)),ot<1||T===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap){let yt=T?dc:Math.floor,Gt=yt(ot*I.width),Nt=yt(ot*I.height);f===void 0&&(f=g(Gt,Nt));let Bt=nt?g(Gt,Nt):f;return Bt.width=Gt,Bt.height=Nt,Bt.getContext("2d").drawImage(I,0,0,Gt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Gt+"x"+Nt+")."),Bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function p(I){return Hh(I.width)&&Hh(I.height)}function m(I){return a?!1:I.wrapS!==zn||I.wrapT!==zn||I.minFilter!==hn&&I.minFilter!==Tn}function M(I,T){return I.generateMipmaps&&T&&I.minFilter!==hn&&I.minFilter!==Tn}function _(I){n.generateMipmap(I)}function w(I,T,nt,Mt,ot=!1){if(a===!1)return T;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt=T;if(T===n.RED&&(nt===n.FLOAT&&(yt=n.R32F),nt===n.HALF_FLOAT&&(yt=n.R16F),nt===n.UNSIGNED_BYTE&&(yt=n.R8)),T===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(yt=n.R8UI),nt===n.UNSIGNED_SHORT&&(yt=n.R16UI),nt===n.UNSIGNED_INT&&(yt=n.R32UI),nt===n.BYTE&&(yt=n.R8I),nt===n.SHORT&&(yt=n.R16I),nt===n.INT&&(yt=n.R32I)),T===n.RG&&(nt===n.FLOAT&&(yt=n.RG32F),nt===n.HALF_FLOAT&&(yt=n.RG16F),nt===n.UNSIGNED_BYTE&&(yt=n.RG8)),T===n.RGBA){let Gt=ot?Mo:Se.getTransfer(Mt);nt===n.FLOAT&&(yt=n.RGBA32F),nt===n.HALF_FLOAT&&(yt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(yt=Gt===Ce?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function C(I,T,nt){return M(I,nt)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){return I===hn||I===ah||I===Sa?n.NEAREST:n.LINEAR}function E(I){let T=I.target;T.removeEventListener("dispose",E),v(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),D(T)}function v(I){let T=i.get(I);if(T.__webglInit===void 0)return;let nt=I.source,Mt=d.get(nt);if(Mt){let ot=Mt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(I),Object.keys(Mt).length===0&&d.delete(nt)}i.remove(I)}function S(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let nt=I.source,Mt=d.get(nt);delete Mt[T.__cacheKey],o.memory.textures--}function D(I){let T=I.texture,nt=i.get(I),Mt=i.get(T);if(Mt.__webglTexture!==void 0&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(nt.__webglFramebuffer[ot]))for(let yt=0;yt<nt.__webglFramebuffer[ot].length;yt++)n.deleteFramebuffer(nt.__webglFramebuffer[ot][yt]);else n.deleteFramebuffer(nt.__webglFramebuffer[ot]);nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer[ot])}else{if(Array.isArray(nt.__webglFramebuffer))for(let ot=0;ot<nt.__webglFramebuffer.length;ot++)n.deleteFramebuffer(nt.__webglFramebuffer[ot]);else n.deleteFramebuffer(nt.__webglFramebuffer);if(nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer),nt.__webglMultisampledFramebuffer&&n.deleteFramebuffer(nt.__webglMultisampledFramebuffer),nt.__webglColorRenderbuffer)for(let ot=0;ot<nt.__webglColorRenderbuffer.length;ot++)nt.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(nt.__webglColorRenderbuffer[ot]);nt.__webglDepthRenderbuffer&&n.deleteRenderbuffer(nt.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let ot=0,yt=T.length;ot<yt;ot++){let Gt=i.get(T[ot]);Gt.__webglTexture&&(n.deleteTexture(Gt.__webglTexture),o.memory.textures--),i.remove(T[ot])}i.remove(T),i.remove(I)}let X=0;function $(){X=0}function P(){let I=X;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function U(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function H(I,T){let nt=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.version>0&&nt.__version!==I.version){let Mt=I.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(nt,I,T);return}}e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+T)}function Y(I,T){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){Pt(nt,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+T)}function V(I,T){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){Pt(nt,I,T);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+T)}function W(I,T){let nt=i.get(I);if(I.version>0&&nt.__version!==I.version){vt(nt,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+T)}let J={[Mn]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},K={[hn]:n.NEAREST,[ah]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[im]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},_t={[mm]:n.NEVER,[Mm]:n.ALWAYS,[gm]:n.LESS,[Yu]:n.LEQUAL,[xm]:n.EQUAL,[ym]:n.GEQUAL,[_m]:n.GREATER,[vm]:n.NOTEQUAL};function j(I,T,nt){if(nt?(n.texParameteri(I,n.TEXTURE_WRAP_S,J[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,J[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,J[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,K[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,K[T.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==zn||T.wrapT!==zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,R(T.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,R(T.minFilter)),T.minFilter!==hn&&T.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let Mt=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===hn||T.minFilter!==Sa&&T.minFilter!==qi||T.type===_i&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===cr&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(I,Mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function ct(I,T){let nt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",E));let Mt=T.source,ot=d.get(Mt);ot===void 0&&(ot={},d.set(Mt,ot));let yt=U(T);if(yt!==I.__cacheKey){ot[yt]===void 0&&(ot[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ot[yt].usedTimes++;let Gt=ot[I.__cacheKey];Gt!==void 0&&(ot[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&S(T)),I.__cacheKey=yt,I.__webglTexture=ot[yt].texture}return nt}function Pt(I,T,nt){let Mt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Mt=n.TEXTURE_3D);let ot=ct(I,T),yt=T.source;e.bindTexture(Mt,I.__webglTexture,n.TEXTURE0+nt);let Gt=i.get(yt);if(yt.version!==Gt.__version||ot===!0){e.activeTexture(n.TEXTURE0+nt);let Nt=Se.getPrimaries(Se.workingColorSpace),Bt=T.colorSpace===An?null:Se.getPrimaries(T.colorSpace),Yt=T.colorSpace===An||Nt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ie=m(T)&&p(T.image)===!1,bt=x(T.image,ie,!1,s.maxTextureSize);bt=Ut(T,bt);let xe=p(bt)||a,oe=r.convert(T.format,T.colorSpace),ee=r.convert(T.type),Zt=w(T.internalFormat,oe,ee,T.colorSpace,T.isVideoTexture);j(Mt,T,xe);let kt,b=T.mipmaps,B=a&&T.isVideoTexture!==!0&&Zt!==Xu,Q=Gt.__version===void 0||ot===!0,tt=C(T,bt,xe);if(T.isDepthTexture)Zt=n.DEPTH_COMPONENT,a?T.type===_i?Zt=n.DEPTH_COMPONENT32F:T.type===xi?Zt=n.DEPTH_COMPONENT24:T.type===Vi?Zt=n.DEPTH24_STENCIL8:Zt=n.DEPTH_COMPONENT16:T.type===_i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Wi&&Zt===n.DEPTH_COMPONENT&&T.type!==Qc&&T.type!==xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=xi,ee=r.convert(T.type)),T.format===Ps&&Zt===n.DEPTH_COMPONENT&&(Zt=n.DEPTH_STENCIL,T.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Vi,ee=r.convert(T.type))),Q&&(B?e.texStorage2D(n.TEXTURE_2D,1,Zt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,bt.width,bt.height,0,oe,ee,null));else if(T.isDataTexture)if(b.length>0&&xe){B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,z=b.length;et<z;et++)kt=b[et],B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,oe,ee,kt.data):e.texImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,oe,ee,kt.data);T.generateMipmaps=!1}else B?(Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,bt.width,bt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,oe,ee,bt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,bt.width,bt.height,0,oe,ee,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&Q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Zt,b[0].width,b[0].height,bt.depth);for(let et=0,z=b.length;et<z;et++)kt=b[et],T.format!==On?oe!==null?B?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,bt.depth,oe,kt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Zt,kt.width,kt.height,bt.depth,0,kt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,bt.depth,oe,ee,kt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Zt,kt.width,kt.height,bt.depth,0,oe,ee,kt.data)}else{B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,z=b.length;et<z;et++)kt=b[et],T.format!==On?oe!==null?B?e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,oe,kt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,kt.width,kt.height,oe,ee,kt.data):e.texImage2D(n.TEXTURE_2D,et,Zt,kt.width,kt.height,0,oe,ee,kt.data)}else if(T.isDataArrayTexture)B?(Q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Zt,bt.width,bt.height,bt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,oe,ee,bt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,oe,ee,bt.data);else if(T.isData3DTexture)B?(Q&&e.texStorage3D(n.TEXTURE_3D,tt,Zt,bt.width,bt.height,bt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,oe,ee,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,oe,ee,bt.data);else if(T.isFramebufferTexture){if(Q)if(B)e.texStorage2D(n.TEXTURE_2D,tt,Zt,bt.width,bt.height);else{let et=bt.width,z=bt.height;for(let lt=0;lt<tt;lt++)e.texImage2D(n.TEXTURE_2D,lt,Zt,et,z,0,oe,ee,null),et>>=1,z>>=1}}else if(b.length>0&&xe){B&&Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,b[0].width,b[0].height);for(let et=0,z=b.length;et<z;et++)kt=b[et],B?e.texSubImage2D(n.TEXTURE_2D,et,0,0,oe,ee,kt):e.texImage2D(n.TEXTURE_2D,et,Zt,oe,ee,kt);T.generateMipmaps=!1}else B?(Q&&e.texStorage2D(n.TEXTURE_2D,tt,Zt,bt.width,bt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,ee,bt)):e.texImage2D(n.TEXTURE_2D,0,Zt,oe,ee,bt);M(T,xe)&&_(Mt),Gt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function vt(I,T,nt){if(T.image.length!==6)return;let Mt=ct(I,T),ot=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+nt);let yt=i.get(ot);if(ot.version!==yt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+nt);let Gt=Se.getPrimaries(Se.workingColorSpace),Nt=T.colorSpace===An?null:Se.getPrimaries(T.colorSpace),Bt=T.colorSpace===An||Gt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let et=0;et<6;et++)!Yt&&!ie?bt[et]=x(T.image[et],!1,!0,s.maxCubemapSize):bt[et]=ie?T.image[et].image:T.image[et],bt[et]=Ut(T,bt[et]);let xe=bt[0],oe=p(xe)||a,ee=r.convert(T.format,T.colorSpace),Zt=r.convert(T.type),kt=w(T.internalFormat,ee,Zt,T.colorSpace),b=a&&T.isVideoTexture!==!0,B=yt.__version===void 0||Mt===!0,Q=C(T,xe,oe);j(n.TEXTURE_CUBE_MAP,T,oe);let tt;if(Yt){b&&B&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,kt,xe.width,xe.height);for(let et=0;et<6;et++){tt=bt[et].mipmaps;for(let z=0;z<tt.length;z++){let lt=tt[z];T.format!==On?ee!==null?b?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z,0,0,lt.width,lt.height,ee,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z,kt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z,0,0,lt.width,lt.height,ee,Zt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z,kt,lt.width,lt.height,0,ee,Zt,lt.data)}}}else{tt=T.mipmaps,b&&B&&(tt.length>0&&Q++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,kt,bt[0].width,bt[0].height));for(let et=0;et<6;et++)if(ie){b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,bt[et].width,bt[et].height,ee,Zt,bt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,kt,bt[et].width,bt[et].height,0,ee,Zt,bt[et].data);for(let z=0;z<tt.length;z++){let ht=tt[z].image[et].image;b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z+1,0,0,ht.width,ht.height,ee,Zt,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z+1,kt,ht.width,ht.height,0,ee,Zt,ht.data)}}else{b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ee,Zt,bt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,kt,ee,Zt,bt[et]);for(let z=0;z<tt.length;z++){let lt=tt[z];b?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z+1,0,0,ee,Zt,lt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,z+1,kt,ee,Zt,lt.image[et])}}}M(T,oe)&&_(n.TEXTURE_CUBE_MAP),yt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ct(I,T,nt,Mt,ot,yt){let Gt=r.convert(nt.format,nt.colorSpace),Nt=r.convert(nt.type),Bt=w(nt.internalFormat,Gt,Nt,nt.colorSpace);if(!i.get(T).__hasExternalTextures){let ie=Math.max(1,T.width>>yt),bt=Math.max(1,T.height>>yt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,yt,Bt,ie,bt,T.depth,0,Gt,Nt,null):e.texImage2D(ot,yt,Bt,ie,bt,0,Gt,Nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),dt(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,ot,i.get(nt).__webglTexture,0,St(T)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,ot,i.get(nt).__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,T,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer&&!T.stencilBuffer){let Mt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(nt||dt(T)){let ot=T.depthTexture;ot&&ot.isDepthTexture&&(ot.type===_i?Mt=n.DEPTH_COMPONENT32F:ot.type===xi&&(Mt=n.DEPTH_COMPONENT24));let yt=St(T);dt(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,Mt,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Mt,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,Mt,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(T.depthBuffer&&T.stencilBuffer){let Mt=St(T);nt&&dt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,n.DEPTH24_STENCIL8,T.width,T.height):dt(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let Mt=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ot=0;ot<Mt.length;ot++){let yt=Mt[ot],Gt=r.convert(yt.format,yt.colorSpace),Nt=r.convert(yt.type),Bt=w(yt.internalFormat,Gt,Nt,yt.colorSpace),Yt=St(T);nt&&dt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Bt,T.width,T.height):dt(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Bt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let Mt=i.get(T.depthTexture).__webglTexture,ot=St(T);if(T.depthTexture.format===Wi)dt(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===Ps)dt(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Et(I){let T=i.get(I),nt=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");qt(T.__webglFramebuffer,I)}else if(nt){T.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Mt]),T.__webglDepthbuffer[Mt]=n.createRenderbuffer(),Lt(T.__webglDepthbuffer[Mt],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),Lt(T.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(I,T,nt){let Mt=i.get(I);T!==void 0&&Ct(Mt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&Et(I)}function k(I){let T=I.texture,nt=i.get(I),Mt=i.get(T);I.addEventListener("dispose",A),I.isWebGLMultipleRenderTargets!==!0&&(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=T.version,o.memory.textures++);let ot=I.isWebGLCubeRenderTarget===!0,yt=I.isWebGLMultipleRenderTargets===!0,Gt=p(I)||a;if(ot){nt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(a&&T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Nt]=[];for(let Bt=0;Bt<T.mipmaps.length;Bt++)nt.__webglFramebuffer[Nt][Bt]=n.createFramebuffer()}else nt.__webglFramebuffer[Nt]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)nt.__webglFramebuffer[Nt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(yt)if(s.drawBuffers){let Nt=I.texture;for(let Bt=0,Yt=Nt.length;Bt<Yt;Bt++){let ie=i.get(Nt[Bt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&dt(I)===!1){let Nt=yt?T:[T];nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Nt.length;Bt++){let Yt=Nt[Bt];nt.__webglColorRenderbuffer[Bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt]);let ie=r.convert(Yt.format,Yt.colorSpace),bt=r.convert(Yt.type),xe=w(Yt.internalFormat,ie,bt,Yt.colorSpace,I.isXRRenderTarget===!0),oe=St(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,xe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(nt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),j(n.TEXTURE_CUBE_MAP,T,Gt);for(let Nt=0;Nt<6;Nt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Bt=0;Bt<T.mipmaps.length;Bt++)Ct(nt.__webglFramebuffer[Nt][Bt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Bt);else Ct(nt.__webglFramebuffer[Nt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);M(T,Gt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){let Nt=I.texture;for(let Bt=0,Yt=Nt.length;Bt<Yt;Bt++){let ie=Nt[Bt],bt=i.get(ie);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),j(n.TEXTURE_2D,ie,Gt),Ct(nt.__webglFramebuffer,I,ie,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,0),M(ie,Gt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let Nt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?Nt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Nt,Mt.__webglTexture),j(Nt,T,Gt),a&&T.mipmaps&&T.mipmaps.length>0)for(let Bt=0;Bt<T.mipmaps.length;Bt++)Ct(nt.__webglFramebuffer[Bt],I,T,n.COLOR_ATTACHMENT0,Nt,Bt);else Ct(nt.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Nt,0);M(T,Gt)&&_(Nt),e.unbindTexture()}I.depthBuffer&&Et(I)}function pt(I){let T=p(I)||a,nt=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let Mt=0,ot=nt.length;Mt<ot;Mt++){let yt=nt[Mt];if(M(yt,T)){let Gt=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Nt=i.get(yt).__webglTexture;e.bindTexture(Gt,Nt),_(Gt),e.unbindTexture()}}}function at(I){if(a&&I.samples>0&&dt(I)===!1){let T=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],nt=I.width,Mt=I.height,ot=n.COLOR_BUFFER_BIT,yt=[],Gt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(I),Bt=I.isWebGLMultipleRenderTargets===!0;if(Bt)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){yt.push(n.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&yt.push(Gt);let ie=Nt.__ignoreDepthValues!==void 0?Nt.__ignoreDepthValues:!1;if(ie===!1&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),Bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Yt]),ie===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Gt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Gt])),Bt){let bt=i.get(T[Yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,nt,Mt,0,0,nt,Mt,ot,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Bt)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Yt]);let ie=i.get(T[Yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}}function St(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let T=i.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ut(I,T){let nt=I.colorSpace,Mt=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===uc||nt!==si&&nt!==An&&(Se.getTransfer(nt)===Ce?a===!1?t.has("EXT_sRGB")===!0&&Mt===On?(I.format=uc,I.minFilter=Tn,I.generateMipmaps=!1):T=To.sRGBToLinear(T):(Mt!==On||ot!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}this.allocateTextureUnit=P,this.resetTextureUnits=$,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=V,this.setTextureCube=W,this.rebindTextures=Wt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=dt}function uv(n,t,e){let i=e.isWebGL2;function s(r,o=An){let a,c=Se.getTransfer(o);if(r===Mi)return n.UNSIGNED_BYTE;if(r===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ku)return n.UNSIGNED_SHORT_5_5_5_1;if(r===sm)return n.BYTE;if(r===rm)return n.SHORT;if(r===Qc)return n.UNSIGNED_SHORT;if(r===Hu)return n.INT;if(r===xi)return n.UNSIGNED_INT;if(r===_i)return n.FLOAT;if(r===cr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===om)return n.ALPHA;if(r===On)return n.RGBA;if(r===am)return n.LUMINANCE;if(r===cm)return n.LUMINANCE_ALPHA;if(r===Wi)return n.DEPTH_COMPONENT;if(r===Ps)return n.DEPTH_STENCIL;if(r===uc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===lm)return n.RED;if(r===Gu)return n.RED_INTEGER;if(r===hm)return n.RG;if(r===Vu)return n.RG_INTEGER;if(r===Wu)return n.RGBA_INTEGER;if(r===ba||r===wa||r===Ta||r===Aa)if(c===Ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ch||r===lh||r===hh||r===uh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ch)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===uh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fh||r===dh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fh)return c===Ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===dh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ph||r===mh||r===gh||r===xh||r===_h||r===vh||r===yh||r===Mh||r===Eh||r===Sh||r===bh||r===wh||r===Th||r===Ah)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ph)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_h)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Eh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wh)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Th)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ah)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ra||r===Rh||r===Ch)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ra)return c===Ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ch)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===um||r===Ph||r===Ih||r===Lh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ph)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var bc=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qe=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wc=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=e.getContextAttributes(),p=null,m=null,M=[],_=[],w=new Rt,C=null,R=new sn;R.layers.enable(1),R.viewport=new Ie;let E=new sn;E.layers.enable(2),E.viewport=new Ie;let A=[R,E],v=new bc;v.layers.enable(1),v.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=M[j];return ct===void 0&&(ct=new rr,M[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=M[j];return ct===void 0&&(ct=new rr,M[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=M[j];return ct===void 0&&(ct=new rr,M[j]=ct),ct.getHandSpace()};function X(j){let ct=_.indexOf(j.inputSource);if(ct===-1)return;let Pt=M[ct];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,l||o),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",P);for(let j=0;j<M.length;j++){let ct=_[j];ct!==null&&(_[j]=null,M[j].disconnect(ct))}S=null,D=null,t.setRenderTarget(p),u=null,d=null,f=null,s=null,m=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new ri(u.framebufferWidth,u.framebufferHeight,{format:On,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ct=null,Pt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Ps:Wi,Pt=x.stencil?Vi:xi);let Ct={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new ri(d.textureWidth,d.textureHeight,{format:On,type:Mi,depthTexture:new zo(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Lt=t.properties.get(m);Lt.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(j){for(let ct=0;ct<j.removed.length;ct++){let Pt=j.removed[ct],vt=_.indexOf(Pt);vt>=0&&(_[vt]=null,M[vt].disconnect(Pt))}for(let ct=0;ct<j.added.length;ct++){let Pt=j.added[ct],vt=_.indexOf(Pt);if(vt===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=_.length){_.push(Pt),vt=Lt;break}else if(_[Lt]===null){_[Lt]=Pt,vt=Lt;break}if(vt===-1)break}let Ct=M[vt];Ct&&Ct.connect(Pt)}}let U=new F,H=new F;function Y(j,ct,Pt){U.setFromMatrixPosition(ct.matrixWorld),H.setFromMatrixPosition(Pt.matrixWorld);let vt=U.distanceTo(H),Ct=ct.projectionMatrix.elements,Lt=Pt.projectionMatrix.elements,qt=Ct[14]/(Ct[10]-1),Et=Ct[14]/(Ct[10]+1),Wt=(Ct[9]+1)/Ct[5],k=(Ct[9]-1)/Ct[5],pt=(Ct[8]-1)/Ct[0],at=(Lt[8]+1)/Lt[0],St=qt*pt,dt=qt*at,Xt=vt/(-pt+at),Ut=Xt*-pt;ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ut),j.translateZ(Xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let I=qt+Xt,T=Et+Xt,nt=St-Ut,Mt=dt+(vt-Ut),ot=Wt*Et/T*I,yt=k*Et/T*I;j.projectionMatrix.makePerspective(nt,Mt,ot,yt,I,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function V(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;v.near=E.near=R.near=j.near,v.far=E.far=R.far=j.far,(S!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,D=v.far);let ct=j.parent,Pt=v.cameras;V(v,ct);for(let vt=0;vt<Pt.length;vt++)V(Pt[vt],ct);Pt.length===2?Y(v,R,E):v.projectionMatrix.copy(R.projectionMatrix),W(j,v,ct)};function W(j,ct,Pt){Pt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)};let J=null;function K(j,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){let Pt=h.views;u!==null&&(t.setRenderTargetFramebuffer(m,u.framebuffer),t.setRenderTarget(m));let vt=!1;Pt.length!==v.cameras.length&&(v.cameras.length=0,vt=!0);for(let Ct=0;Ct<Pt.length;Ct++){let Lt=Pt[Ct],qt=null;if(u!==null)qt=u.getViewport(Lt);else{let Wt=f.getViewSubImage(d,Lt);qt=Wt.viewport,Ct===0&&(t.setRenderTargetTextures(m,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(m))}let Et=A[Ct];Et===void 0&&(Et=new sn,Et.layers.enable(Ct),Et.viewport=new Ie,A[Ct]=Et),Et.matrix.fromArray(Lt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Lt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(qt.x,qt.y,qt.width,qt.height),Ct===0&&(v.matrix.copy(Et.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),vt===!0&&v.cameras.push(Et)}}for(let Pt=0;Pt<M.length;Pt++){let vt=_[Pt],Ct=M[Pt];vt!==null&&Ct!==void 0&&Ct.update(vt,ct,l||o)}J&&J(j,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),g=null}let _t=new Qu;_t.setAnimationLoop(K),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}};function dv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ku(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pv(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,_){let w=_.program;i.uniformBlockBinding(M,w)}function l(M,_){let w=s[M.id];w===void 0&&(g(M),w=h(M),s[M.id]=w,M.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(M,C);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let _=f();M.__bindingPointIndex=_;let w=n.createBuffer(),C=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,w),w}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],w=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,E=w.length;R<E;R++){let A=Array.isArray(w[R])?w[R]:[w[R]];for(let v=0,S=A.length;v<S;v++){let D=A[v];if(u(D,R,v,C)===!0){let X=D.__offset,$=Array.isArray(D.value)?D.value:[D.value],P=0;for(let U=0;U<$.length;U++){let H=$[U],Y=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,X+P,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,_,w,C){let R=M.value,E=_+"_"+w;if(C[E]===void 0)return typeof R=="number"||typeof R=="boolean"?C[E]=R:C[E]=R.clone(),!0;{let A=C[E];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return C[E]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function g(M){let _=M.uniforms,w=0,C=16;for(let E=0,A=_.length;E<A;E++){let v=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,D=v.length;S<D;S++){let X=v[S],$=Array.isArray(X.value)?X.value:[X.value];for(let P=0,U=$.length;P<U;P++){let H=$[P],Y=x(H),V=w%C;V!==0&&C-V<Y.boundary&&(w+=C-V),X.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=Y.storage}}}let R=w%C;return R>0&&(w+=C-R),M.__size=w,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var fr=class{constructor(t={}){let{canvas:e=Sm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this._useLegacyLights=!1,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,w=!1,C=0,R=0,E=null,A=-1,v=null,S=new Ie,D=new Ie,X=null,$=new Ft(0),P=0,U=e.width,H=e.height,Y=1,V=null,W=null,J=new Ie(0,0,U,H),K=new Ie(0,0,U,H),_t=!1,j=new ur,ct=!1,Pt=!1,vt=null,Ct=new le,Lt=new Rt,qt=new F,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return E===null?Y:1}let k=i;function pt(y,N){for(let G=0;G<y.length;G++){let O=y[G],q=e.getContext(O,N);if(q!==null)return q}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){let N=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&N.shift(),k=pt(N,y),k===null)throw pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let at,St,dt,Xt,Ut,I,T,nt,Mt,ot,yt,Gt,Nt,Bt,Yt,ie,bt,xe,oe,ee,Zt,kt,b,B;function Q(){at=new Dx(k),St=new Ax(k,at,t),at.init(St),kt=new uv(k,at,St),dt=new lv(k,at,St),Xt=new zx(k),Ut=new K_,I=new hv(k,at,dt,Ut,St,kt,Xt),T=new Cx(_),nt=new Lx(_),Mt=new Wm(k,St),b=new wx(k,at,Mt,St),ot=new Ux(k,Mt,Xt,b),yt=new Bx(k,ot,Mt,Xt),oe=new Hx(k,St,I),ie=new Rx(Ut),Gt=new $_(_,T,nt,at,St,b,ie),Nt=new dv(_,Ut),Bt=new j_,Yt=new rv(at,St),xe=new bx(_,T,nt,dt,yt,d,c),bt=new cv(_,yt,St),B=new pv(k,Xt,St,dt),ee=new Tx(k,at,Xt,St),Zt=new Nx(k,at,Xt,St),Xt.programs=Gt.programs,_.capabilities=St,_.extensions=at,_.properties=Ut,_.renderLists=Bt,_.shadowMap=bt,_.state=dt,_.info=Xt}Q();let tt=new wc(_,k);this.xr=tt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let y=at.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=at.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(y){y!==void 0&&(Y=y,this.setSize(U,H,!1))},this.getSize=function(y){return y.set(U,H)},this.setSize=function(y,N,G=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=y,H=N,e.width=Math.floor(y*Y),e.height=Math.floor(N*Y),G===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(U*Y,H*Y).floor()},this.setDrawingBufferSize=function(y,N,G){U=y,H=N,Y=G,e.width=Math.floor(y*G),e.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(S)},this.getViewport=function(y){return y.copy(J)},this.setViewport=function(y,N,G,O){y.isVector4?J.set(y.x,y.y,y.z,y.w):J.set(y,N,G,O),dt.viewport(S.copy(J).multiplyScalar(Y).floor())},this.getScissor=function(y){return y.copy(K)},this.setScissor=function(y,N,G,O){y.isVector4?K.set(y.x,y.y,y.z,y.w):K.set(y,N,G,O),dt.scissor(D.copy(K).multiplyScalar(Y).floor())},this.getScissorTest=function(){return _t},this.setScissorTest=function(y){dt.setScissorTest(_t=y)},this.setOpaqueSort=function(y){V=y},this.setTransparentSort=function(y){W=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(y=!0,N=!0,G=!0){let O=0;if(y){let q=!1;if(E!==null){let ft=E.texture.format;q=ft===Wu||ft===Vu||ft===Gu}if(q){let ft=E.texture.type,xt=ft===Mi||ft===xi||ft===Qc||ft===Vi||ft===Bu||ft===ku,ut=xe.getClearColor(),Tt=xe.getClearAlpha(),Vt=ut.r,At=ut.g,Dt=ut.b;xt?(u[0]=Vt,u[1]=At,u[2]=Dt,u[3]=Tt,k.clearBufferuiv(k.COLOR,0,u)):(g[0]=Vt,g[1]=At,g[2]=Dt,g[3]=Tt,k.clearBufferiv(k.COLOR,0,g))}else O|=k.COLOR_BUFFER_BIT}N&&(O|=k.DEPTH_BUFFER_BIT),G&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Bt.dispose(),Yt.dispose(),Ut.dispose(),T.dispose(),nt.dispose(),yt.dispose(),b.dispose(),B.dispose(),Gt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",re),tt.removeEventListener("sessionend",Qt),vt&&(vt.dispose(),vt=null),ye.stop()};function et(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let y=Xt.autoReset,N=bt.enabled,G=bt.autoUpdate,O=bt.needsUpdate,q=bt.type;Q(),Xt.autoReset=y,bt.enabled=N,bt.autoUpdate=G,bt.needsUpdate=O,bt.type=q}function lt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ht(y){let N=y.target;N.removeEventListener("dispose",ht),gt(N)}function gt(y){wt(y),Ut.remove(y)}function wt(y){let N=Ut.get(y).programs;N!==void 0&&(N.forEach(function(G){Gt.releaseProgram(G)}),y.isShaderMaterial&&Gt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,O,q,ft){N===null&&(N=Et);let xt=q.isMesh&&q.matrixWorld.determinant()<0,ut=Z(y,N,G,O,q);dt.setMaterial(O,xt);let Tt=G.index,Vt=1;if(O.wireframe===!0){if(Tt=ot.getWireframeAttribute(G),Tt===void 0)return;Vt=2}let At=G.drawRange,Dt=G.attributes.position,ne=At.start*Vt,fe=(At.start+At.count)*Vt;ft!==null&&(ne=Math.max(ne,ft.start*Vt),fe=Math.min(fe,(ft.start+ft.count)*Vt)),Tt!==null?(ne=Math.max(ne,0),fe=Math.min(fe,Tt.count)):Dt!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,Dt.count));let se=fe-ne;if(se<0||se===1/0)return;b.setup(q,O,ut,G,Tt);let ae,ce=ee;if(Tt!==null&&(ae=Mt.get(Tt),ce=Zt,ce.setIndex(ae)),q.isMesh)O.wireframe===!0?(dt.setLineWidth(O.wireframeLinewidth*Wt()),ce.setMode(k.LINES)):ce.setMode(k.TRIANGLES);else if(q.isLine){let te=O.linewidth;te===void 0&&(te=1),dt.setLineWidth(te*Wt()),q.isLineSegments?ce.setMode(k.LINES):q.isLineLoop?ce.setMode(k.LINE_LOOP):ce.setMode(k.LINE_STRIP)}else q.isPoints?ce.setMode(k.POINTS):q.isSprite&&ce.setMode(k.TRIANGLES);if(q.isBatchedMesh)ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ce.renderInstances(ne,se,q.count);else if(G.isInstancedBufferGeometry){let te=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,pn=Math.min(G.instanceCount,te);ce.renderInstances(ne,se,pn)}else ce.render(ne,se)};function zt(y,N,G){y.transparent===!0&&y.side===Me&&y.forceSinglePass===!1?(y.side=Ke,y.needsUpdate=!0,pe(y,N,G),y.side=Si,y.needsUpdate=!0,pe(y,N,G),y.side=Me):pe(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),p=Yt.get(G),p.init(),M.push(p),G.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),y!==G&&y.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights(_._useLegacyLights);let O=new Set;return y.traverse(function(q){let ft=q.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){let ut=ft[xt];zt(ut,G,q),O.add(ut)}else zt(ft,G,q),O.add(ft)}),M.pop(),p=null,O},this.compileAsync=function(y,N,G=null){let O=this.compile(y,N,G);return new Promise(q=>{function ft(){if(O.forEach(function(xt){Ut.get(xt).currentProgram.isReady()&&O.delete(xt)}),O.size===0){q(y);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ht=null;function Jt(y){Ht&&Ht(y)}function re(){ye.stop()}function Qt(){ye.start()}let ye=new Qu;ye.setAnimationLoop(Jt),typeof self!="undefined"&&ye.setContext(self),this.setAnimationLoop=function(y){Ht=y,tt.setAnimationLoop(y),y===null?ye.stop():ye.start()},tt.addEventListener("sessionstart",re),tt.addEventListener("sessionend",Qt),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(N),N=tt.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,N,E),p=Yt.get(y,M.length),p.init(),M.push(p),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(Ct),Pt=this.localClippingEnabled,ct=ie.init(this.clippingPlanes,Pt),x=Bt.get(y,m.length),x.init(),m.push(x),Ee(y,N,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(V,W),this.info.render.frame++,ct===!0&&ie.beginShadows();let G=p.state.shadowsArray;if(bt.render(G,y,N),ct===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),xe.render(x,y),p.setupLights(_._useLegacyLights),N.isArrayCamera){let O=N.cameras;for(let q=0,ft=O.length;q<ft;q++){let xt=O[q];_e(x,y,xt,xt.viewport)}}else _e(x,y,N);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),y.isScene===!0&&y.onAfterRender(_,y,N),b.resetDefaultState(),A=-1,v=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ee(y,N,G,O){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||j.intersectsSprite(y)){O&&qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ct);let xt=yt.update(y),ut=y.material;ut.visible&&x.push(y,xt,ut,G,qt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||j.intersectsObject(y))){let xt=yt.update(y),ut=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qt.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),qt.copy(xt.boundingSphere.center)),qt.applyMatrix4(y.matrixWorld).applyMatrix4(Ct)),Array.isArray(ut)){let Tt=xt.groups;for(let Vt=0,At=Tt.length;Vt<At;Vt++){let Dt=Tt[Vt],ne=ut[Dt.materialIndex];ne&&ne.visible&&x.push(y,xt,ne,G,qt.z,Dt)}}else ut.visible&&x.push(y,xt,ut,G,qt.z,null)}}let ft=y.children;for(let xt=0,ut=ft.length;xt<ut;xt++)Ee(ft[xt],N,G,O)}function _e(y,N,G,O){let q=y.opaque,ft=y.transmissive,xt=y.transparent;p.setupLightsView(G),ct===!0&&ie.setGlobalState(_.clippingPlanes,G),ft.length>0&&Xe(q,ft,N,G),O&&dt.viewport(S.copy(O)),q.length>0&&Fe(q,N,G),ft.length>0&&Fe(ft,N,G),xt.length>0&&Fe(xt,N,G),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Xe(y,N,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ft=St.isWebGL2;vt===null&&(vt=new ri(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")?cr:Mi,minFilter:qi,samples:ft?4:0})),_.getDrawingBufferSize(Lt),ft?vt.setSize(Lt.x,Lt.y):vt.setSize(dc(Lt.x),dc(Lt.y));let xt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor($),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let ut=_.toneMapping;_.toneMapping=yi,Fe(y,G,O),I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt);let Tt=!1;for(let Vt=0,At=N.length;Vt<At;Vt++){let Dt=N[Vt],ne=Dt.object,fe=Dt.geometry,se=Dt.material,ae=Dt.group;if(se.side===Me&&ne.layers.test(O.layers)){let ce=se.side;se.side=Ke,se.needsUpdate=!0,ze(ne,G,O,fe,se,ae),se.side=ce,se.needsUpdate=!0,Tt=!0}}Tt===!0&&(I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt)),_.setRenderTarget(xt),_.setClearColor($,P),_.toneMapping=ut}function Fe(y,N,G){let O=N.isScene===!0?N.overrideMaterial:null;for(let q=0,ft=y.length;q<ft;q++){let xt=y[q],ut=xt.object,Tt=xt.geometry,Vt=O===null?xt.material:O,At=xt.group;ut.layers.test(G.layers)&&ze(ut,N,G,Tt,Vt,At)}}function ze(y,N,G,O,q,ft){y.onBeforeRender(_,N,G,O,q,ft),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(_,N,G,O,y,ft),q.transparent===!0&&q.side===Me&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,_.renderBufferDirect(G,N,O,q,y,ft),q.side=Si,q.needsUpdate=!0,_.renderBufferDirect(G,N,O,q,y,ft),q.side=Me):_.renderBufferDirect(G,N,O,q,y,ft),y.onAfterRender(_,N,G,O,q,ft)}function pe(y,N,G){N.isScene!==!0&&(N=Et);let O=Ut.get(y),q=p.state.lights,ft=p.state.shadowsArray,xt=q.state.version,ut=Gt.getParameters(y,q.state,ft,N,G),Tt=Gt.getProgramCacheKey(ut),Vt=O.programs;O.environment=y.isMeshStandardMaterial?N.environment:null,O.fog=N.fog,O.envMap=(y.isMeshStandardMaterial?nt:T).get(y.envMap||O.environment),Vt===void 0&&(y.addEventListener("dispose",ht),Vt=new Map,O.programs=Vt);let At=Vt.get(Tt);if(At!==void 0){if(O.currentProgram===At&&O.lightsStateVersion===xt)return L(y,ut),At}else ut.uniforms=Gt.getUniforms(y),y.onBuild(G,ut,_),y.onBeforeCompile(ut,_),At=Gt.acquireProgram(ut,Tt),Vt.set(Tt,At),O.uniforms=ut.uniforms;let Dt=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=ie.uniform),L(y,ut),O.needsLights=st(y),O.lightsStateVersion=xt,O.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.directionalShadowMap.value=q.state.directionalShadowMap,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotShadowMap.value=q.state.spotShadowMap,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMap.value=q.state.pointShadowMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),O.currentProgram=At,O.uniformsList=null,At}function He(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=As.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function L(y,N){let G=Ut.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Z(y,N,G,O,q){N.isScene!==!0&&(N=Et),I.resetTextureUnits();let ft=N.fog,xt=O.isMeshStandardMaterial?N.environment:null,ut=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:si,Tt=(O.isMeshStandardMaterial?nt:T).get(O.envMap||xt),Vt=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,At=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Dt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,fe=!!G.morphAttributes.color,se=yi;O.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(se=_.toneMapping);let ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=ae!==void 0?ae.length:0,te=Ut.get(O),pn=p.state.lights;if(ct===!0&&(Pt===!0||y!==v)){let bn=y===v&&O.id===A;ie.setState(O,y,bn)}let Te=!1;O.version===te.__version?(te.needsLights&&te.lightsStateVersion!==pn.state.version||te.outputColorSpace!==ut||q.isBatchedMesh&&te.batching===!1||!q.isBatchedMesh&&te.batching===!0||q.isInstancedMesh&&te.instancing===!1||!q.isInstancedMesh&&te.instancing===!0||q.isSkinnedMesh&&te.skinning===!1||!q.isSkinnedMesh&&te.skinning===!0||q.isInstancedMesh&&te.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&te.instancingColor===!1&&q.instanceColor!==null||te.envMap!==Tt||O.fog===!0&&te.fog!==ft||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ie.numPlanes||te.numIntersection!==ie.numIntersection)||te.vertexAlphas!==Vt||te.vertexTangents!==At||te.morphTargets!==Dt||te.morphNormals!==ne||te.morphColors!==fe||te.toneMapping!==se||St.isWebGL2===!0&&te.morphTargetsCount!==ce)&&(Te=!0):(Te=!0,te.__version=O.version);let Wn=te.currentProgram;Te===!0&&(Wn=pe(O,N,q));let Di=!1,Xn=!1,Ui=!1,Ge=Wn.getUniforms(),Ni=te.uniforms;if(dt.useProgram(Wn.program)&&(Di=!0,Xn=!0,Ui=!0),O.id!==A&&(A=O.id,Xn=!0),Di||v!==y){Ge.setValue(k,"projectionMatrix",y.projectionMatrix),Ge.setValue(k,"viewMatrix",y.matrixWorldInverse);let bn=Ge.map.cameraPosition;bn!==void 0&&bn.setValue(k,qt.setFromMatrixPosition(y.matrixWorld)),St.logarithmicDepthBuffer&&Ge.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ge.setValue(k,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Xn=!0,Ui=!0)}if(q.isSkinnedMesh){Ge.setOptional(k,q,"bindMatrix"),Ge.setOptional(k,q,"bindMatrixInverse");let bn=q.skeleton;bn&&(St.floatVertexTextures?(bn.boneTexture===null&&bn.computeBoneTexture(),Ge.setValue(k,"boneTexture",bn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ge.setOptional(k,q,"batchingTexture"),Ge.setValue(k,"batchingTexture",q._matricesTexture,I));let Ma=G.morphAttributes;if((Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0&&St.isWebGL2===!0)&&oe.update(q,G,Wn),(Xn||te.receiveShadow!==q.receiveShadow)&&(te.receiveShadow=q.receiveShadow,Ge.setValue(k,"receiveShadow",q.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Ni.envMap.value=Tt,Ni.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Xn&&(Ge.setValue(k,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&rt(Ni,Ui),ft&&O.fog===!0&&Nt.refreshFogUniforms(Ni,ft),Nt.refreshMaterialUniforms(Ni,O,Y,H,vt),As.upload(k,He(te),Ni,I)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(As.upload(k,He(te),Ni,I),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ge.setValue(k,"center",q.center),Ge.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ge.setValue(k,"normalMatrix",q.normalMatrix),Ge.setValue(k,"modelMatrix",q.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let bn=O.uniformsGroups;for(let Ea=0,bp=bn.length;Ea<bp;Ea++)if(St.isWebGL2){let eh=bn[Ea];B.update(eh,Wn),B.bind(eh,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn}function rt(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function st(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(y,N,G){Ut.get(y.texture).__webglTexture=N,Ut.get(y.depthTexture).__webglTexture=G;let O=Ut.get(y);O.__hasExternalTextures=!0,O.__hasExternalTextures&&(O.__autoAllocateDepthBuffer=G===void 0,O.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,N){let G=Ut.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,G=0){E=y,C=N,R=G;let O=!0,q=null,ft=!1,xt=!1;if(y){let Tt=Ut.get(y);Tt.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(k.FRAMEBUFFER,null),O=!1):Tt.__webglFramebuffer===void 0?I.setupRenderTarget(y):Tt.__hasExternalTextures&&I.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);let Vt=y.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);let At=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(At[N])?q=At[N][G]:q=At[N],ft=!0):St.isWebGL2&&y.samples>0&&I.useMultisampledRTT(y)===!1?q=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(At)?q=At[G]:q=At,S.copy(y.viewport),D.copy(y.scissor),X=y.scissorTest}else S.copy(J).multiplyScalar(Y).floor(),D.copy(K).multiplyScalar(Y).floor(),X=_t;if(dt.bindFramebuffer(k.FRAMEBUFFER,q)&&St.drawBuffers&&O&&dt.drawBuffers(y,q),dt.viewport(S),dt.scissor(D),dt.setScissorTest(X),ft){let Tt=Ut.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,G)}else if(xt){let Tt=Ut.get(y.texture),Vt=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,G||0,Vt)}A=-1},this.readRenderTargetPixels=function(y,N,G,O,q,ft,xt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(ut=ut[xt]),ut){dt.bindFramebuffer(k.FRAMEBUFFER,ut);try{let Tt=y.texture,Vt=Tt.format,At=Tt.type;if(Vt!==On&&kt.convert(Vt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=At===cr&&(at.has("EXT_color_buffer_half_float")||St.isWebGL2&&at.has("EXT_color_buffer_float"));if(At!==Mi&&kt.convert(At)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(At===_i&&(St.isWebGL2||at.has("OES_texture_float")||at.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-O&&G>=0&&G<=y.height-q&&k.readPixels(N,G,O,q,kt.convert(Vt),kt.convert(At),ft)}finally{let Tt=E!==null?Ut.get(E).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.copyFramebufferToTexture=function(y,N,G=0){let O=Math.pow(2,-G),q=Math.floor(N.image.width*O),ft=Math.floor(N.image.height*O);I.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,y.x,y.y,q,ft),dt.unbindTexture()},this.copyTextureToTexture=function(y,N,G,O=0){let q=N.image.width,ft=N.image.height,xt=kt.convert(G.format),ut=kt.convert(G.type);I.setTexture2D(G,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment),N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,y.x,y.y,q,ft,xt,ut,N.image.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,y.x,y.y,N.mipmaps[0].width,N.mipmaps[0].height,xt,N.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,O,y.x,y.y,xt,ut,N.image),O===0&&G.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G,O,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=y.max.x-y.min.x+1,xt=y.max.y-y.min.y+1,ut=y.max.z-y.min.z+1,Tt=kt.convert(O.format),Vt=kt.convert(O.type),At;if(O.isData3DTexture)I.setTexture3D(O,0),At=k.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)I.setTexture2DArray(O,0),At=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Dt=k.getParameter(k.UNPACK_ROW_LENGTH),ne=k.getParameter(k.UNPACK_IMAGE_HEIGHT),fe=k.getParameter(k.UNPACK_SKIP_PIXELS),se=k.getParameter(k.UNPACK_SKIP_ROWS),ae=k.getParameter(k.UNPACK_SKIP_IMAGES),ce=G.isCompressedTexture?G.mipmaps[q]:G.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,ce.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,y.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,y.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,y.min.z),G.isDataTexture||G.isData3DTexture?k.texSubImage3D(At,q,N.x,N.y,N.z,ft,xt,ut,Tt,Vt,ce.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(At,q,N.x,N.y,N.z,ft,xt,ut,Tt,ce.data)):k.texSubImage3D(At,q,N.x,N.y,N.z,ft,xt,ut,Tt,Vt,ce),k.pixelStorei(k.UNPACK_ROW_LENGTH,Dt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ne),k.pixelStorei(k.UNPACK_SKIP_PIXELS,fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,se),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ae),q===0&&O.generateMipmaps&&k.generateMipmap(At),dt.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?I.setTextureCube(y,0):y.isData3DTexture?I.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?I.setTexture2DArray(y,0):I.setTexture2D(y,0),dt.unbindTexture()},this.resetState=function(){C=0,R=0,E=null,dt.reset(),b.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===tl?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===$o?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ue?Xi:qu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Xi?ue:si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Tc=class extends fr{};Tc.prototype.isWebGL1Renderer=!0;var Oo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Fo=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new le,Su=new le,ho=[],bu=new oi,mv=new le,er=new It,nr=new wi,ve=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),bu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),nr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Su.multiplyMatrices(i,ys),er.matrixWorld=Su,er.raycast(t,ho);for(let o=0,a=ho.length;o<a;o++){let c=ho[o];c.instanceId=r,c.object=this,e.push(c)}ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yi=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wu=new F,Tu=new F,Au=new le,tc=new Co,uo=new wi,dr=class extends rn{constructor(t=new be,e=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wu.fromBufferAttribute(e,s-1),Tu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wu.distanceTo(Tu);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Au.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new F,h=new F,f=new F,d=new F,u=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let _=m,w=M-1;_<w;_+=u){let C=g.getX(_),R=g.getX(_+1);if(l.fromBufferAttribute(p,C),h.fromBufferAttribute(p,R),tc.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let _=m,w=M-1;_<w;_+=u){if(l.fromBufferAttribute(p,_),h.fromBufferAttribute(p,_+1),tc.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ru=new F,Cu=new F,Ho=class extends dr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ru.fromBufferAttribute(e,s),Cu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ru.distanceTo(Cu);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ae=class extends Rn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,c=new le;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos($e(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new Rt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ac=class extends pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var fo=new F,ec=new nl,nc=new nl,ic=new nl,Rc=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),l=fo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ec.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),nc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),ic.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),nc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),ic.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(ec.calc(c),nc.calc(c),ic.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function gv(n,t){let e=1-n;return e*e*t}function xv(n,t){return 2*(1-n)*n*t}function _v(n,t){return n*n*t}function or(n,t,e,i){return gv(n,t)+xv(n,e)+_v(n,i)}function vv(n,t){let e=1-n;return e*e*e*t}function yv(n,t){let e=1-n;return 3*e*e*n*t}function Mv(n,t){return 3*(1-n)*n*n*t}function Ev(n,t){return n*n*n*t}function ar(n,t,e,i,s){return vv(n,t)+yv(n,e)+Mv(n,i)+Ev(n,s)}var Bo=class extends Cn{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends Cn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Cn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Cn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Cn{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends Cn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Pu(a,c.x,l.x,h.x,f.x),Pu(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Rc,CubicBezierCurve:Bo,CubicBezierCurve3:Cc,EllipseCurve:pr,LineCurve:ko,LineCurve3:Pc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Ic,SplineCurve:Vo}),Dc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Lc[s.type]().fromJSON(s))}return this}},Zn=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ko(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Go(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new pr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class n extends be{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new F,d=new Rt,u=new F,g=new F,x=new F,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-p,u.z=m*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let M=0;M<=e;M++){let _=i+M*h*s,w=Math.sin(_),C=Math.cos(_);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*w,f.y=t[R].y,f.z=t[R].x*C,o.push(f.x,f.y,f.z),d.x=M/e,d.y=R/(t.length-1),a.push(d.x,d.y);let E=c[3*R+0]*w,A=c[3*R+1],v=c[3*R+0]*C;l.push(E,A,v)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let w=_+M*t.length,C=w,R=w+t.length,E=w+t.length+1,A=w+1;r.push(C,R,A),r.push(E,A,R)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Zi=class n extends Ti{constructor(t=1,e=1,i=4,s=8){let r=new Zn;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},mr=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Re=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,x=[],p=i/2,m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function M(){let w=new F,C=new F,R=0,E=(e-t)/i;for(let A=0;A<=r;A++){let v=[],S=A/r,D=S*(e-t)+t;for(let X=0;X<=s;X++){let $=X/s,P=$*c+a,U=Math.sin(P),H=Math.cos(P);C.x=D*U,C.y=-S*i+p,C.z=D*H,f.push(C.x,C.y,C.z),w.set(U,E,H).normalize(),d.push(w.x,w.y,w.z),u.push($,1-S),v.push(g++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let S=x[v][A],D=x[v+1][A],X=x[v+1][A+1],$=x[v][A+1];h.push(S,D,$),h.push(D,X,$),R+=6}l.addGroup(m,R,0),m+=R}function _(w){let C=g,R=new Rt,E=new F,A=0,v=w===!0?t:e,S=w===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),g++;let D=g;for(let X=0;X<=s;X++){let P=X/s*c+a,U=Math.cos(P),H=Math.sin(P);E.x=v*H,E.y=p*S,E.z=v*U,f.push(E.x,E.y,E.z),d.push(0,S,0),R.x=U*.5+.5,R.y=H*.5*S+.5,u.push(R.x,R.y),g++}for(let X=0;X<s;X++){let $=C+X,P=D+X;w===!0?h.push(P,P+1,$):h.push(P+1,P,$),A+=3}l.addGroup(m,A,w===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class n extends Re{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var we=class extends Zn{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Zn().fromJSON(s))}return this}},Sv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(i&&(r=Rv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)f=n[g],d=n[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return gr(r,o,e,a,c,u,0),o}};function rf(n,t,e,i,s){let r,o;if(s===Hv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Iu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Iu(r,n[r],n[r+1],o);return o&&Qo(o,o.next)&&(_r(o),o=o.next),o}function Ji(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qo(e,e.next)||De(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function gr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Dv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?wv(n,i,s,r):bv(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),_r(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Tv(Ji(n),t,e),gr(n,t,e,i,s,r,2)):o===2&&Av(n,t,e,i,s,r):gr(Ji(n),t,e,i,s,r,1);break}}}function bv(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&bs(s,a,r,c,o,l,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(De(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<f?h<d?h:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,m=Uc(u,g,t,e,i),M=Uc(x,p,t,e,i),_=n.prevZ,w=n.nextZ;for(;_&&_.z>=m&&w&&w.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&bs(a,h,c,f,l,d,_.x,_.y)&&De(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=u&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&bs(a,h,c,f,l,d,w.x,w.y)&&De(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&bs(a,h,c,f,l,d,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=M;){if(w.x>=u&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&bs(a,h,c,f,l,d,w.x,w.y)&&De(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Tv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Qo(s,r)&&of(s,i,i.next,r)&&xr(s,r)&&xr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),_r(i),_r(i.next),i=n=r),i=i.next}while(i!==n);return Ji(i)}function Av(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zv(o,a)){let c=af(o,a);o=Ji(o,o.next),c=Ji(c,c.next),gr(o,t,e,i,s,r,0),gr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Rv(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=rf(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Nv(l));for(s.sort(Cv),r=0;r<s.length;r++)e=Pv(s[r],e);return e}function Cv(n,t){return n.x-t.x}function Pv(n,t){let e=Iv(n,t);if(!e)return t;let i=af(e,n);return Ji(i,i.next),Ji(e,e.next)}function Iv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&bs(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),xr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Lv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Lv(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function Dv(n,t,e,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Uv(s)}function Uv(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Uc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Nv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function zv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ov(n,t)&&(xr(n,t)&&xr(t,n)&&Fv(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||Qo(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qo(n,t){return n.x===t.x&&n.y===t.y}function of(n,t,e,i){let s=mo(De(n,t,e)),r=mo(De(n,t,i)),o=mo(De(e,i,n)),a=mo(De(e,i,t));return!!(s!==r&&o!==a||s===0&&po(n,e,t)||r===0&&po(n,i,t)||o===0&&po(e,n,i)||a===0&&po(e,t,i))}function po(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function mo(n){return n>0?1:n<0?-1:0}function Ov(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xr(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function Fv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function af(n,t){let e=new Nc(n.i,n.x,n.y),i=new Nc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Iu(n,t,e,i){let s=new Nc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ei=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Lu(t),Du(i,t);let o=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Du(i,e[c]);let a=Sv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Du(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fn=class n extends be{constructor(t=new we([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Bv,_,w=!1,C,R,E,A;m&&(_=m.getSpacedPoints(h),w=!0,d=!1,C=m.computeFrenetFrames(h,!1),R=new F,E=new F,A=new F),d||(p=0,u=0,g=0,x=0);let v=a.extractPoints(l),S=v.shape,D=v.holes;if(!Ei.isClockWise(S)){S=S.reverse();for(let k=0,pt=D.length;k<pt;k++){let at=D[k];Ei.isClockWise(at)&&(D[k]=at.reverse())}}let $=Ei.triangulateShape(S,D),P=S;for(let k=0,pt=D.length;k<pt;k++){let at=D[k];S=S.concat(at)}function U(k,pt,at){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(pt,at)}let H=S.length,Y=$.length;function V(k,pt,at){let St,dt,Xt,Ut=k.x-pt.x,I=k.y-pt.y,T=at.x-k.x,nt=at.y-k.y,Mt=Ut*Ut+I*I,ot=Ut*nt-I*T;if(Math.abs(ot)>Number.EPSILON){let yt=Math.sqrt(Mt),Gt=Math.sqrt(T*T+nt*nt),Nt=pt.x-I/yt,Bt=pt.y+Ut/yt,Yt=at.x-nt/Gt,ie=at.y+T/Gt,bt=((Yt-Nt)*nt-(ie-Bt)*T)/(Ut*nt-I*T);St=Nt+Ut*bt-k.x,dt=Bt+I*bt-k.y;let xe=St*St+dt*dt;if(xe<=2)return new Rt(St,dt);Xt=Math.sqrt(xe/2)}else{let yt=!1;Ut>Number.EPSILON?T>Number.EPSILON&&(yt=!0):Ut<-Number.EPSILON?T<-Number.EPSILON&&(yt=!0):Math.sign(I)===Math.sign(nt)&&(yt=!0),yt?(St=-I,dt=Ut,Xt=Math.sqrt(Mt)):(St=Ut,dt=I,Xt=Math.sqrt(Mt/2))}return new Rt(St/Xt,dt/Xt)}let W=[];for(let k=0,pt=P.length,at=pt-1,St=k+1;k<pt;k++,at++,St++)at===pt&&(at=0),St===pt&&(St=0),W[k]=V(P[k],P[at],P[St]);let J=[],K,_t=W.concat();for(let k=0,pt=D.length;k<pt;k++){let at=D[k];K=[];for(let St=0,dt=at.length,Xt=dt-1,Ut=St+1;St<dt;St++,Xt++,Ut++)Xt===dt&&(Xt=0),Ut===dt&&(Ut=0),K[St]=V(at[St],at[Xt],at[Ut]);J.push(K),_t=_t.concat(K)}for(let k=0;k<p;k++){let pt=k/p,at=u*Math.cos(pt*Math.PI/2),St=g*Math.sin(pt*Math.PI/2)+x;for(let dt=0,Xt=P.length;dt<Xt;dt++){let Ut=U(P[dt],W[dt],St);Ct(Ut.x,Ut.y,-at)}for(let dt=0,Xt=D.length;dt<Xt;dt++){let Ut=D[dt];K=J[dt];for(let I=0,T=Ut.length;I<T;I++){let nt=U(Ut[I],K[I],St);Ct(nt.x,nt.y,-at)}}}let j=g+x;for(let k=0;k<H;k++){let pt=d?U(S[k],_t[k],j):S[k];w?(E.copy(C.normals[0]).multiplyScalar(pt.x),R.copy(C.binormals[0]).multiplyScalar(pt.y),A.copy(_[0]).add(E).add(R),Ct(A.x,A.y,A.z)):Ct(pt.x,pt.y,0)}for(let k=1;k<=h;k++)for(let pt=0;pt<H;pt++){let at=d?U(S[pt],_t[pt],j):S[pt];w?(E.copy(C.normals[k]).multiplyScalar(at.x),R.copy(C.binormals[k]).multiplyScalar(at.y),A.copy(_[k]).add(E).add(R),Ct(A.x,A.y,A.z)):Ct(at.x,at.y,f/h*k)}for(let k=p-1;k>=0;k--){let pt=k/p,at=u*Math.cos(pt*Math.PI/2),St=g*Math.sin(pt*Math.PI/2)+x;for(let dt=0,Xt=P.length;dt<Xt;dt++){let Ut=U(P[dt],W[dt],St);Ct(Ut.x,Ut.y,f+at)}for(let dt=0,Xt=D.length;dt<Xt;dt++){let Ut=D[dt];K=J[dt];for(let I=0,T=Ut.length;I<T;I++){let nt=U(Ut[I],K[I],St);w?Ct(nt.x,nt.y+_[h-1].y,_[h-1].x+at):Ct(nt.x,nt.y,f+at)}}}ct(),Pt();function ct(){let k=s.length/3;if(d){let pt=0,at=H*pt;for(let St=0;St<Y;St++){let dt=$[St];Lt(dt[2]+at,dt[1]+at,dt[0]+at)}pt=h+p*2,at=H*pt;for(let St=0;St<Y;St++){let dt=$[St];Lt(dt[0]+at,dt[1]+at,dt[2]+at)}}else{for(let pt=0;pt<Y;pt++){let at=$[pt];Lt(at[2],at[1],at[0])}for(let pt=0;pt<Y;pt++){let at=$[pt];Lt(at[0]+H*h,at[1]+H*h,at[2]+H*h)}}i.addGroup(k,s.length/3-k,0)}function Pt(){let k=s.length/3,pt=0;vt(P,pt),pt+=P.length;for(let at=0,St=D.length;at<St;at++){let dt=D[at];vt(dt,pt),pt+=dt.length}i.addGroup(k,s.length/3-k,1)}function vt(k,pt){let at=k.length;for(;--at>=0;){let St=at,dt=at-1;dt<0&&(dt=k.length-1);for(let Xt=0,Ut=h+p*2;Xt<Ut;Xt++){let I=H*Xt,T=H*(Xt+1),nt=pt+St+I,Mt=pt+dt+I,ot=pt+dt+T,yt=pt+St+T;qt(nt,Mt,ot,yt)}}}function Ct(k,pt,at){c.push(k),c.push(pt),c.push(at)}function Lt(k,pt,at){Et(k),Et(pt),Et(at);let St=s.length/3,dt=M.generateTopUV(i,s,St-3,St-2,St-1);Wt(dt[0]),Wt(dt[1]),Wt(dt[2])}function qt(k,pt,at,St){Et(k),Et(pt),Et(St),Et(pt),Et(at),Et(St);let dt=s.length/3,Xt=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Wt(Xt[0]),Wt(Xt[1]),Wt(Xt[3]),Wt(Xt[1]),Wt(Xt[2]),Wt(Xt[3])}function Et(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function Wt(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return kv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lc[s.type]().fromJSON(s)),new n(i,t.options)}},Bv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Rt(o,1-c),new Rt(l,1-f),new Rt(d,1-g),new Rt(x,1-m)]:[new Rt(a,1-c),new Rt(h,1-f),new Rt(u,1-g),new Rt(p,1-m)]}};function kv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pn=class n extends be{constructor(t=new we([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,g=d.holes;Ei.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];Ei.isClockWise(M)===!0&&(g[p]=M.reverse())}let x=Ei.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];u=u.concat(M)}for(let p=0,m=u.length;p<m;p++){let M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],_=M[0]+f,w=M[1]+f,C=M[2]+f;i.push(_,w,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Gv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var gn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,d=new F,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let M=[],_=m/i,w=0;m===0&&o===0?w=.5/e:m===i&&c===Math.PI&&(w=-.5/e);for(let C=0;C<=e;C++){let R=C/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(R+w,1-_),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let _=h[m][M+1],w=h[m][M],C=h[m+1][M],R=h[m+1][M+1];(m!==0||o>0)&&u.push(_,w,R),(m!==i-1||c<Math.PI)&&u.push(w,C,R)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mt=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends mt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $i=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-i;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,c=2*i-e;break;case Nh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-u)*p+(1.5+u)*x+.5*g,w=u*p-u*x;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+M*o[l+C]+_*o[c+C]+w*o[f+C];return r}},Oc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Fc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=yo;var Ki=class extends Hn{};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=vo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Hn{};Hc.prototype.ValueTypeName="color";var Bc=class extends Hn{};Bc.prototype.ValueTypeName="number";var kc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ue.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends Hn{InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.DefaultInterpolation=yo;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Hn{};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=vo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Hn{};Gc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Wv=new Vc,Wc=class{constructor(t){this.manager=t!==void 0?t:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},qo=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new le,Uu=new F,Nu=new F,Yo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zu=new le,ir=new F,rc=new F,Xc=class extends Yo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),i.position.copy(ir),rc.copy(i.position),rc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(rc),i.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),zu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu)}},ji=class extends yr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qc=class extends Yo{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il="\\[\\]\\.:\\/",Xv=new RegExp("["+il+"]","g"),sl="[^"+il+"]",qv="[^"+il.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",sl),Zv=/(WCOD+)?/.source.replace("WCOD",qv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Kv=new RegExp("^"+Yv+Zv+Jv+$v+"$"),Qv=["material","materials","bones","map"],Yc=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Yc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);var Ze={x:30,z:30,half:10,h:16},Er={x:30,z:46},ff={x:210,z:137},df={x0:-180,x1:60,z0:-180,z1:180},Sr={x0:60,x1:360,z0:-120,z1:540};function Os(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var rl=(n,t)=>Math.round(n*100)+","+Math.round(t*100),jv=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0};function ty(n){let t=n.slice().sort((r,o)=>r.x-o.x||r.z-o.z),e=(r,o,a)=>(o.x-r.x)*(a.z-r.z)-(o.z-r.z)*(a.x-r.x),i=[],s=[];for(let r of t){for(;i.length>=2&&e(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return i.pop(),s.pop(),i.concat(s)}function Mr(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=t*o.x+e*o.z-i,l=t*a.x+e*a.z-i;if(c<=0&&s.push(o),c<0&&l>0||c>0&&l<0){let h=c/(c-l);s.push({x:o.x+(a.x-o.x)*h,z:o.z+(a.z-o.z)*h})}}return s}function cf(n,t,e,i,s){let r=n;return r=Mr(r,1,0,e),r=Mr(r,-1,0,-t),r=Mr(r,0,1,s),r=Mr(r,0,-1,-i),r}function jo(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i.x*s.z-s.x*i.z}return t/2}function ol(n){let t=0,e=0;for(let i of n)t+=i.x,e+=i.z;return{x:t/n.length,z:e/n.length}}function pf(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s)||1;return(i*(e.z-n.z)-s*(e.x-n.x))/r}function ta(n,t,e=0){for(let i=0;i<n.length;i++)if(pf(n[i],n[(i+1)%n.length],t)<e)return!1;return!0}function ey(n,t,e){let i=-1e5,s=1e5;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=a.x-o.x,l=a.z-o.z,h=c*(t.z-o.z)-l*(t.x-o.x),f=c*e.z-l*e.x;if(Math.abs(f)<1e-12){if(h<0)return null;continue}let d=-h/f;f>0?i=Math.max(i,d):s=Math.min(s,d)}return s>i?[i,s]:null}function ny(n,t,e){for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=r.x-s.x,a=r.z-s.z,c=o*(t.z-s.z)-a*(t.x-s.x),l=o*e.z-a*e.x;if(Math.abs(c)<.01&&Math.abs(l)<1e-9)return!0}return!1}function lf(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e].x-n[e-1].x,n[e].z-n[e-1].z));return t}function hf(n,t,e){let i=n.length;e=Math.max(0,Math.min(t[i-1],e));let s=0,r=i-1;for(;r-s>1;){let u=s+r>>1;t[u]<=e?s=u:r=u}let o=n[s],a=n[Math.min(s+1,i-1)],c=t[Math.min(s+1,i-1)]-t[s]||1,l=(e-t[s])/c,h=a.x-o.x,f=a.z-o.z,d=Math.hypot(h,f)||1;return{x:o.x+h*l,z:o.z+f*l,tx:h/d,tz:f/d}}function uf(n,t,e){let i={x:n[0].x,z:n[0].z,s:0,d:1/0};for(let s=0;s+1<n.length;s++){let r=n[s],o=n[s+1],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c||1,h=Math.max(0,Math.min(1,((e.x-r.x)*a+(e.z-r.z)*c)/l)),f=r.x+a*h,d=r.z+c*h,u=Math.hypot(e.x-f,e.z-d);u<i.d&&(i={x:f,z:d,s:t[s]+Math.hypot(f-r.x,d-r.z),d:u})}return i}function iy(n,t){let e=i=>Math.hypot(Math.max(i.x0-n,0,n-i.x1),Math.max(i.z0-t,0,t-i.z1));return Math.min(e(df),e(Sr))}function he(n,t){let e=Math.max(0,Math.min(1,(iy(n,t)-20)/60)),i=e*e*(3-2*e);return i<=0?0:(1.6*Math.sin(n*.0062+.7)*Math.cos(t*.0049+1.9)+1.1*Math.sin((n+t)*.0093+2.3)+.7*Math.cos((n-1.3*t)*.0117+.4))*i}function mf(n=20260612){let t=Os(n),e=[];for(let E=0;E<40;E++){let A=E/40*Math.PI*2+(t()-.5)*.08,v=395+30*Math.sin(3*A+1.3)+18*Math.sin(5*A+.4)+8*Math.sin(9*A+2.1);e.push({x:Math.cos(A)*v,z:Math.sin(A)*v})}let i=[[-180,-180],[60,-180],[60,180],[-180,180],[60,-120],[360,-120],[360,540],[60,540]];for(let[E,A]of i){let v=Math.hypot(E,A)||1;e.push({x:E+E/v*34,z:A+A/v*34})}let s=ty(e),r=1e4,o=[];for(let[E,A]of[[df,"centre"],[Sr,"society"]])o.push({poly:cf(s,E.x0,E.x1,E.z0,E.z1),pinned:A});let a=[[-r,-180,-r,r],[-180,60,180,r],[-180,60,-r,-180],[60,360,540,r],[60,360,-r,-120],[360,r,-r,r]];for(let E of a){let A=cf(s,...E);if(A.length<3||Math.abs(jo(A))<2e3)continue;let v=Math.abs(jo(A)),S=Math.min(...A.map(H=>H.x)),D=Math.max(...A.map(H=>H.x)),X=Math.min(...A.map(H=>H.z)),$=Math.max(...A.map(H=>H.z)),P=Math.max(1,Math.round(v/4e4)),U=[];for(let H=0;H<2e3&&U.length<P;H++){let Y=S+t()*(D-S),V=X+t()*($-X);ta(A,{x:Y,z:V},12)&&(U.some(W=>Math.hypot(W.x-Y,W.z-V)<75)||U.push({x:Y,z:V}))}U.length===0&&U.push(ol(A));for(let H=0;H<U.length;H++){let Y=U[H],V=A;for(let W=0;W<U.length;W++){if(W===H)continue;let J=U[W];if(V=Mr(V,J.x-Y.x,J.z-Y.z,(J.x*J.x+J.z*J.z-Y.x*Y.x-Y.z*Y.z)/2),V.length<3)break}V.length>=3&&Math.abs(jo(V))>=4e3&&o.push({poly:V,pinned:null})}}o.forEach((E,A)=>{E.id=A});for(let E of o){let A=ol(E.poly);if(E.area=Math.abs(jo(E.poly)),E.pinned)E.frame={ox:0,oz:0,a:0,s:60};else{let S=(t()-.5)*.7,D=50+t()*24,X=D/2;E.frame={ox:A.x-X*(Math.cos(S)-Math.sin(S)),oz:A.z-X*(Math.sin(S)+Math.cos(S)),a:S,s:D}}let v=Math.hypot(A.x,A.z);E.pinned==="centre"?E.district="old":E.pinned==="society"?E.district="society":v<230?E.district=t()<.4?"market":"core":v<330?E.district=t()<.5?"residential":"market":E.district=t()<.5?"industrial":"residential"}let c=E=>{let A=ol(E.poly);return Math.hypot(A.x,A.z)},l=o.filter(E=>!E.pinned).sort((E,A)=>c(E)-c(A));for(let E of l.slice(0,2))E.district="core";let h=[],f=new Set;for(let E of o)for(let A of E.poly){let v=rl(A.x,A.z);f.has(v)||(f.add(v),h.push(A))}let d=new Map,u=(E,A)=>{let v=rl(E.x,E.z),S=rl(A.x,A.z);return v<S?v+"|"+S:S+"|"+v};for(let E of o){E.arts=[];for(let A=0;A<E.poly.length;A++){let v=E.poly[A],S=E.poly[(A+1)%E.poly.length],D=Math.hypot(S.x-v.x,S.z-v.z),X=[];for(let P of h){let U=((P.x-v.x)*(S.x-v.x)+(P.z-v.z)*(S.z-v.z))/(D*D);if(U<=1e-6||U>=1-1e-6)continue;let H=v.x+(S.x-v.x)*U,Y=v.z+(S.z-v.z)*U;Math.hypot(P.x-H,P.z-Y)<.05&&X.push({t:U,p:P})}X.sort((P,U)=>P.t-U.t);let $=[v,...X.map(P=>P.p),S];for(let P=0;P+1<$.length;P++){let U=$[P],H=$[P+1],Y=u(U,H);if(!d.has(Y)){let V=Math.hypot(H.x-U.x,H.z-U.z),W=Os(jv(Y)),J=Math.max(1,Math.floor(V/30)),K=-(H.z-U.z)/V,_t=(H.x-U.x)/V,j=E.pinned?0:Math.min(2,V*.03),ct=[U];for(let Pt=1;Pt<J;Pt++){let vt=Pt/J,Ct=(W()-.5)*2*j;ct.push({x:U.x+(H.x-U.x)*vt+K*Ct,z:U.z+(H.z-U.z)*vt+_t*Ct})}ct.push(H),d.set(Y,{a:U,b:H,pts:ct,cum:lf(ct),nodes:[]})}E.arts.push(d.get(Y))}}}let g=[],x=new Map,p=(E,A)=>{let v=Math.floor(E/2),S=Math.floor(A/2);for(let $=-1;$<=1;$++)for(let P=-1;P<=1;P++){let U=x.get(v+$+","+(S+P));if(U){for(let H of U)if(Math.hypot(g[H].x-E,g[H].z-A)<1.2)return H}}let D=g.length;g.push({x:E,z:A,out:[]});let X=v+","+S;return x.has(X)||x.set(X,[]),x.get(X).push(D),D};for(let E of d.values())E.nodes.push({s:0,id:p(E.a.x,E.a.z)}),E.nodes.push({s:E.cum[E.cum.length-1],id:p(E.b.x,E.b.z)});let m=(E,A)=>{let v=hf(E.pts,E.cum,A),S=p(v.x,v.z);return E.nodes.some(D=>D.id===S)||E.nodes.push({s:A,id:S}),S},M=[];for(let E of o){if(E.pinned==="society")continue;let{ox:A,oz:v,a:S,s:D}=E.frame,X={x:Math.cos(S),z:Math.sin(S)},$={x:-Math.sin(S),z:Math.cos(S)},P={x:A,z:v},U=Math.max(...E.poly.map(V=>Math.hypot(V.x-A,V.z-v)))+D,H=Math.ceil(U/D)+1,Y=[];for(let V=-H;V<=H;V++)for(let W of["u","v"]){let J=W==="u"?{x:P.x+V*D*X.x,z:P.z+V*D*X.z}:{x:P.x+V*D*$.x,z:P.z+V*D*$.z},K=W==="u"?$:X;if(ny(E.poly,J,K))continue;let _t=ey(E.poly,J,K);!_t||_t[1]-_t[0]<30||Y.push({fam:W,k:V,P0:J,D:K,t0:_t[0],t1:_t[1],params:[]})}for(let V of Y)for(let W of[V.t0,V.t1]){let J={x:V.P0.x+V.D.x*W,z:V.P0.z+V.D.z*W},K=null;for(let _t of E.arts){let j=uf(_t.pts,_t.cum,J);(!K||j.d<K.nr.d)&&(K={art:_t,nr:j})}V.params.push({id:m(K.art,K.nr.s),t:0})}for(let V of Y)for(let W of Y){if(V.fam!=="u"||W.fam!=="v")continue;let J=P.x+V.k*D*X.x+W.k*D*$.x,K=P.z+V.k*D*X.z+W.k*D*$.z,_t=W.k*D,j=V.k*D;if(_t<V.t0||_t>V.t1||j<W.t0||j>W.t1||!ta(E.poly,{x:J,z:K},.5))continue;let ct=p(J,K);V.params.push({id:ct,t:0}),W.params.push({id:ct,t:0})}for(let V of Y){for(let J of V.params){let K=g[J.id];J.t=(K.x-V.P0.x)*V.D.x+(K.z-V.P0.z)*V.D.z}V.params.sort((J,K)=>J.t-K.t);let W=[];for(let J of V.params)(!W.length||W[W.length-1].id!==J.id)&&W.push(J);for(let J=0;J+1<W.length;J++)M.push({a:W[J].id,b:W[J+1].id,cls:"street",pts:[g[W[J].id],g[W[J+1].id]]})}}for(let E of d.values()){E.nodes.sort((v,S)=>v.s-S.s);let A=[];for(let v of E.nodes)(!A.length||A[A.length-1].id!==v.id)&&A.push(v);for(let v=0;v+1<A.length;v++){let S=A[v].s,D=A[v+1].s,X=[g[A[v].id]];for(let $=0;$<E.pts.length;$++)E.cum[$]>S+.01&&E.cum[$]<D-.01&&X.push(E.pts[$]);X.push(g[A[v+1].id]),M.push({a:A[v].id,b:A[v+1].id,cls:"avenue",pts:X})}}let _=[];for(let E of M){if(E.a===E.b)continue;let A=E.pts.map(D=>({x:D.x,z:D.z})),v=lf(A),S=v[v.length-1];S<1||_.push({id:_.length,a:E.a,b:E.b,cls:E.cls,pts:A,cum:v,len:S,w:E.cls==="avenue"?7*2:6*2})}for(let E of g)E.out=[];for(let E of _)g[E.a].out.push(E.id),g[E.b].out.push(E.id);let w=[];for(let E of o){if(E.pinned==="society")continue;let{ox:A,oz:v,a:S,s:D}=E.frame,X=Math.cos(S),$=Math.sin(S),P=(V,W)=>({x:A+V*X-W*$,z:v+V*$+W*X}),U=(E.pinned?10:12)-.05,H=Math.max(...E.poly.map(V=>Math.hypot(V.x-A,V.z-v)))+D,Y=Math.ceil(H/D)+1;for(let V=-Y;V<Y;V++)for(let W=-Y;W<Y;W++){let J=V*D+10,K=(V+1)*D-10,_t=W*D+10,j=(W+1)*D-10,ct=!1;for(let Et=0;Et<12;Et++){let k=[P(J,_t),P(K,_t),P(K,j),P(J,j)].map(pt=>!ta(E.poly,pt,U));if(!k.some(Boolean)){ct=!0;break}if(k[0]&&(J+=2,_t+=2),k[1]&&(K-=2,_t+=2),k[2]&&(K-=2,j-=2),k[3]&&(J+=2,j-=2),K-J<14||j-_t<14)break}if(!ct)continue;if(E.pinned==="centre"&&V===0&&W===0){w.push({id:w.length,cell:E.id,district:"old",kind:"hospital",park:!1,ox:0,oz:0,a:0,cu:Ze.x,cv:Ze.z,hu:Ze.half,hv:Ze.half});continue}let Pt=t(),vt=!E.pinned&&t()<(E.district==="outer"||E.district==="residential"?.2:.1),Ct=(J+K)/2,Lt=(_t+j)/2,qt=vt||Pt<.5?[[J,K,_t,j]]:Pt<.75?[[J,Ct-2,_t,j],[Ct+2,K,_t,j]]:[[J,K,_t,Lt-2],[J,K,Lt+2,j]];for(let[Et,Wt,k,pt]of qt)Wt-Et<10||pt-k<10||w.push({id:w.length,cell:E.id,district:E.district,kind:vt?"park":"lot",park:vt,ox:A,oz:v,a:S,cu:(Et+Wt)/2,cv:(k+pt)/2,hu:(Wt-Et)/2,hv:(pt-k)/2})}}let C=0;for(let E of w){if(C>=2)break;E.district==="outer"&&!E.park&&E.hu>12&&E.hv>12&&(E.kind="temple",E.hu=8,E.hv=8,C++)}let R={x0:Math.min(...s.map(E=>E.x)),x1:Math.max(...s.map(E=>E.x)),z0:Math.min(...s.map(E=>E.z)),z1:Math.max(...s.map(E=>E.z))};return{seed:n,outline:s,bounds:R,cells:o,nodes:g,pieces:_,lots:w,pointOn(E,A){let v=hf(E.pts,E.cum,A);return{x:v.x,z:v.z,tx:v.tx,tz:v.tz}},nearestRoad(E,A,v){let S=null;for(let D of _){if(v&&!v(D))continue;let X=uf(D.pts,D.cum,{x:E,z:A});(!S||X.d<S.d)&&(S={piece:D,s:X.s,d:X.d,x:X.x,z:X.z})}return S},next(E,A,v){let S=A>0?E.b:E.a,D=g[S].out.filter(U=>U!==E.id),X=D.length?D[Math.floor(v()*D.length)]:E.id,$=_[X],P=$.a===S?1:-1;return{piece:$,dir:P,s:P>0?0:$.len}},inside(E,A,v=0){return ta(s,{x:E,z:A},v)},clamp(E,A=3){for(let v=0;v<2;v++)for(let S=0;S<s.length;S++){let D=s[S],X=s[(S+1)%s.length],$=pf(D,X,E);if($<A){let P=X.x-D.x,U=X.z-D.z,H=Math.hypot(P,U)||1;E.x+=-U/H*(A-$),E.z+=P/H*(A-$)}}return E},groundY:he}}var sy=.16,gf=.35,Fs=9;function al(){return{p:[],uv:[],idx:[],n:0}}function xf(n,t,e){let i=n.n;for(let s=0;s<t.length;s++)n.p.push(t[s][0],t[s][1],t[s][2],e[s][0],e[s][1],e[s][2]),n.uv.push(t[s][3],t[s][4],e[s][3],e[s][4]);for(let s=0;s+1<t.length;s++){let r=i+2*s,o=r+1,a=r+2,c=r+3;n.idx.push(r,a,o,o,a,c)}n.n+=2*t.length}function ry(n,t,e,i,s,r=18){let o=n.n;n.p.push(t,e,i),n.uv.push(.5,.5);for(let a=0;a<=r;a++){let c=a/r*Math.PI*2;n.p.push(t+Math.cos(c)*s,e,i+Math.sin(c)*s),n.uv.push(.5+Math.cos(c)*.5,.5+Math.sin(c)*.5)}for(let a=0;a<r;a++)n.idx.push(o,o+2+a,o+1+a);n.n+=r+2}function cl(n){let t=new be;return t.setAttribute("position",new jt(n.p,3)),t.setAttribute("uv",new jt(n.uv,2)),t.setIndex(n.idx),t.computeVertexNormals(),t}function _f(n,t,e,i,s,r,o,a,c,l){n.push({x:t,y:e,z:i,nx:s,nz:r,tx:o,tz:a,sx:c,sy:l})}function vf(n,t,e){let i=al(),s=al(),r=al(),o=[],a=[],c=[],l=[],h=[],f=6.9,d=C=>t.nodes[C].out.length>=3;for(let C of t.pieces){let R=C.w/2,E=Math.max(2,Math.ceil(C.len/2)),A=[];for(let U=0;U<=E;U++){let H=U/E*C.len,Y=t.pointOn(C,H);A.push({x:Y.x,z:Y.z,tx:Y.tx,tz:Y.tz,s:H})}let v=[],S=[];for(let U of A){let H=-U.tz,Y=U.tx,V=he(U.x,U.z)+.03;v.push([U.x+H*R,V,U.z+Y*R,U.s/8,R/6]),S.push([U.x-H*R,V,U.z-Y*R,U.s/8,-R/6])}xf(i,v,S);let D=d(C.a),X=d(C.b),$=D?Fs:0,P=C.len-(X?Fs:0);if(P-$>2){let U=Math.max(2,Math.ceil((P-$)/2));for(let H of[1,-1]){let Y=[],V=[];for(let W=0;W<=U;W++){let J=$+W/U*(P-$),K=t.pointOn(C,J),_t=-K.tz*H,j=K.tx*H,ct=he(K.x,K.z)+sy;Y.push([K.x+_t*R,ct,K.z+j*R,0,0]),V.push([K.x+_t*(R+gf),ct,K.z+j*(R+gf),1,0])}xf(s,Y,V)}}if(C.cls==="avenue"&&C.len>24)for(let U=Fs+2;U<C.len-Fs-2;U+=8){let H=t.pointOn(C,U);_f(o,H.x,he(H.x,H.z)+.05,H.z,-H.tz,H.tx,H.tx,H.tz,.22,3)}if(C.len>40)for(let U=Fs+12;U<C.len-Fs-12;U+=26)for(let H of[1,-1]){let Y=t.pointOn(C,U),V=R+2.2;l.push([Y.x-Y.tz*V*H,Y.z+Y.tx*V*H])}if(C.len>30)for(let U of[1,-1]){let H=R+2.2;for(let Y=0;Y+10<=C.len;Y+=10){let V=t.pointOn(C,Y),W=t.pointOn(C,Y+10);h.push(V.x-V.tz*H*U,f+he(V.x,V.z),V.z+V.tx*H*U,W.x-W.tz*H*U,f+he(W.x,W.z),W.z+W.tx*H*U)}}}for(let C of t.nodes){if(!C.out.length)continue;let R=0;for(let E of C.out)R=Math.max(R,t.pieces[E].w/2);if(ry(r,C.x,he(C.x,C.z)+.035,C.z,R+.3),!(C.out.length<3)){for(let E of C.out){let A=t.pieces[E],S=A.a===C.id?10:A.len-10;if(A.len<24)continue;let D=t.pointOn(A,S),X=A.w/2,$=-D.tz,P=D.tx;for(let U=0;U<6;U++){let H=(U-2.5)*1.1,Y=D.x+D.tx*H,V=D.z+D.tz*H;_f(a,Y,he(Y,V)+.04,V,$,P,D.tx,D.tz,X*1.7,.55)}}for(let E of[-1,1])for(let A of[-1,1])c.push([C.x+E*7.6,C.z+A*7.6])}}let u=(C,R,E=!1)=>{let A=new It(C,R);return A.receiveShadow=!0,A.castShadow=E,n.add(A),A};u(cl(i),e.asphalt),u(cl(r),e.asphalt),u(cl(s),e.kerb,!0);let g=new ke(1,1),x=new Ue,p=new F,m=new F,M=new le,_=(C,R)=>{let E=new ve(g,C,R.length);return R.forEach((A,v)=>{M.makeBasis(new F(A.nx,0,A.nz),new F(A.tx,0,A.tz),new F(0,1,0)),x.setFromRotationMatrix(M),p.set(A.x,A.y,A.z),m.set(A.sx,A.sy,1),M.compose(p,x,m),E.setMatrixAt(v,M)}),E.receiveShadow=!0,n.add(E),E};_(e.paint,o),_(e.zebra,a);let w=new be;return w.setAttribute("position",new jt(h,3)),n.add(new Ho(w,new Yi({color:1907997}))),{lampSpots:c,treeSpots:l}}var ll=new $t(1,1,1),hl=new Re(1,1,1,20),yf=new Yn,Mf=new Ue,Ef=new le,oy=new F,ay=new F,cy=new Ft,Sf=.045;function ul(n,t,e){return{x:n.wx+t*Math.cos(n.a)-e*Math.sin(n.a),z:n.wz+t*Math.sin(n.a)+e*Math.cos(n.a)}}function Hs(n,t,e,i){if(!e.length)return;let s=new mt({color:16777215,roughness:.75}),r=new ve(t,s,e.length);e.forEach((o,a)=>{yf.set(o.tilt||0,o.turn||0,0,"YXZ"),Mf.setFromEuler(yf),Ef.compose(oy.set(o.p[0],o.p[1],o.p[2]),Mf,ay.set(o.s[0],o.s[1],o.s[2])),r.setMatrixAt(a,Ef),r.setColorAt(a,cy.set(o.c))}),r.name=i,r.castShadow=!0,r.receiveShadow=!0,n.add(r)}function bf(n,t){let e=Os(7717),i=[],s=[],r=[],o=a=>a[Math.floor(e()*a.length)];for(let{lot:a,y:c}of t){let{hu:l,hv:h}=a,f=-a.a,d=u=>ul(a,(e()*2-1)*(l-u),(e()*2-1)*(h-u));if(l>4&&h>4&&e()<.4){let u=d(2.5);i.push({p:[u.x,c+3.5,u.z],s:[.16,7,.16],c:12568011}),i.push({p:[u.x,c+6,u.z],turn:f+.4,s:[2.4,.08,.08],c:9081496}),i.push({p:[u.x,c+4.8,u.z],turn:f+.4,s:[1.7,.08,.08],c:9081496})}if(e()<.4){let u=d(2.5);i.push({p:[u.x,c+.8,u.z],s:[.12,1.6,.12],c:10133670}),r.push({p:[u.x,c+1.9,u.z],turn:e()*Math.PI*2,tilt:-.9,s:[.8,.07,.8],c:15330543})}if(e()<.3){let u=d(3);i.push({p:[u.x,c+.4,u.z],turn:f,s:[2.4,.8,1.4],c:7304314}),i.push({p:[u.x,c+1.4,u.z],turn:f,tilt:.5,s:[2.6,.1,1.4],c:1845814})}if(e()<.35){let u=d(2.5);i.push({p:[u.x,c+.35,u.z],turn:f,s:[1.3,.7,1.3],c:5988712}),s.push({p:[u.x,c+1.35,u.z],s:[.7,1.3,.7],c:o([15987697,4159672,2830132])})}if(e()<.3){let u=e()<.5,g=Math.min(8,2*(u?h:l)-3);if(g>2){let x=e()<.5?-1:1,p=e()*2-1,m=u?x*(l-1.2):p*(l-g/2-.5),M=u?p*(h-g/2-.5):x*(h-1.2),_=ul(a,m,M);i.push({p:[_.x,c+.475,_.z],turn:f,s:u?[.05,.95,g]:[g,.95,.05],c:14672870})}}}Hs(n,ll,i,"roof-clutter"),Hs(n,hl,s,"roof-drums"),Hs(n,hl,r,"roof-dishes")}function wf(n,t,e){let i=Os(8128),s=[],r=[],o=[],a=[3046706,7173243,1989288],c=[15909424,2781104,15262938],l=[12172995,11120822,13222576];for(let h of t.pieces){if(h.len<30)continue;let f=h.w/2;for(let d=0;d<Math.floor(h.len/40);d++){let u=12+i()*(h.len-24),g=i()<.5?-1:1,x=t.pointOn(h,u),p=-x.tz*g,m=x.tx*g,M=i();if(M<.5){let _=x.x+p*(f+1.1),w=x.z+m*(f+1.1);s.push({p:[_,he(_,w)+.55,w],s:[.34,1.1,.34],c:a[Math.floor(i()*a.length)]})}else if(M<.72){let _=x.x+p*(f+3.4),w=x.z+m*(f+3.4);r.push({p:[_,he(_,w)+1.4,w],turn:Math.atan2(-x.tz,x.tx),s:[4.5,2.8,.12],c:c[Math.floor(i()*c.length)]})}}}for(let h of e){if(i()>.4)continue;let f=ul(h.lot,h.u,-h.lot.hv-.16);o.push({p:[f.x,h.base+1.1,f.z],turn:-h.lot.a,s:[h.w,2.2,.12],c:l[Math.floor(i()*l.length)]})}Hs(n,hl,s,"street-bins"),Hs(n,ll,r,"street-hoardings"),Hs(n,ll,o,"shop-shutters")}var fl=class{constructor(){this.p=[],this.c=[],this.i=[]}shape(t,e,i){let s=this.p.length/3;t.forEach((r,o)=>{this.p.push(r[0],r[1],r[2]),this.c.push(e[0],e[1],e[2],i[o])});for(let r=1;r+1<t.length;r++)this.i.push(s,s+r,s+r+1)}mesh(t){if(!this.i.length)return;let e=new be;e.setAttribute("position",new jt(this.p,3)),e.setAttribute("color",new jt(this.c,4)),e.setIndex(this.i);let i=new It(e,new Be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));i.renderOrder=2,t.add(i)}};function Ai(n,t,e,i,s){let r=n.pointOn(t,e),o=r.x-r.tz*i*s,a=r.z+r.tx*i*s;return[o,he(o,a)+Sf,a]}function Tf(n,t){let e=Os(9009),i=new fl,s=[8221282,13222836,6186608];for(let r of t.pieces){let o=r.w/2;for(let a of[1,-1]){let c=Math.max(2,Math.ceil(r.len/3));for(let l=0;l<c;l++){let h=r.len*l/c,f=r.len*(l+1)/c;i.shape([Ai(t,r,h,a,o-.45),Ai(t,r,h,a,o-.02),Ai(t,r,f,a,o-.02),Ai(t,r,f,a,o-.45)],[.1,.1,.12],[0,.35,.35,0])}for(let l=2;l<r.len-4.8;l+=2.4){if(e()<.35)continue;let h=s[Math.floor(e()*s.length)],f=.16+e()*.08;i.shape([Ai(t,r,l,a,o+.5),Ai(t,r,l,a,o+1.7),Ai(t,r,l+2.4,a,o+1.7),Ai(t,r,l+2.4,a,o+.5)],[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255],[f,f,f,f])}}for(let a=0;a<Math.floor(r.len/35);a++){let c=e()*r.len,l=(e()*2-1)*(o-2.2),h=1.2+e()*1.6,f=.9+e()*1.1,d=t.pointOn(r,c),u=[];for(let g=0;g<10;g++){let x=g/10*Math.PI*2,p=Math.cos(x)*h,m=Math.sin(x)*f+l,M=d.x+d.tx*p-d.tz*m,_=d.z+d.tz*p+d.tx*m;u.push([M,he(M,_)+Sf,_])}i.shape(u,[.12,.12,.13],u.map(()=>.22))}}i.mesh(n)}var ly=900,br=new hr(128,{generateMipmaps:!0,minFilter:qi}),Bn={glow:16747069,glowStrength:1.1,band:.9,horizon:16751194,horizonMix:.75,zenith:4865390,zenithMix:.55,cloud:16748362,cloudMix:.8,cloudShade:7035518,cloudShadeMix:.6},hy=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,uy=`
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
}`;function Af(n){let t={uZenith:{value:new Ft(2912194)},uHorizon:{value:new Ft(14673642)},uGround:{value:new Ft(8359794)},uSunCol:{value:new Ft(16773596)},uSunDir:{value:new F(0,1,0)},uCloudLit:{value:new Ft(16777215)},uCloudShade:{value:new Ft(11845839)},uDay:{value:1},uNight:{value:0},uWarm:{value:0},uSunVis:{value:1},uTime:{value:0},uCover:{value:.5},uGlow:{value:new Ft(Bn.glow)},uGlowStrength:{value:Bn.glowStrength},uBand:{value:Bn.band}},e=new Fn({uniforms:t,vertexShader:hy,fragmentShader:uy,side:Ke,depthWrite:!1,fog:!1,toneMapped:!0}),i=new It(new gn(ly,48,24),e);i.renderOrder=-1,i.frustumCulled=!1,i.name="sky",n.add(i),i.layers.set(1);let s=new lr(1,2e3,br);s.layers.set(1),n.add(s);let r=0,o=new Ft(2912194),a=new Ft(Bn.zenith),c=new Ft(725540),l=new Ft(8359794),h=new Ft(1777434),f=new Ft(Bn.horizon),d=new Ft(16777215),u=new Ft(Bn.cloud),g=new Ft(3885674),x=new Ft(11845839),p=new Ft(856608),m=new Ft(Bn.cloudShade);return{mesh:i,setLight({dir:M,sunColor:_,fogColor:w}){let C=t,R=M.y,E=D=>Math.min(1,Math.max(0,D)),A=E((R+.1)/.25),v=E(1-Math.abs(R)/.22),S=E(-R/.1);C.uSunDir.value.copy(M).normalize(),C.uDay.value=A,C.uNight.value=S,C.uWarm.value=v,C.uSunVis.value=E((R+.03)/.06),_&&C.uSunCol.value.copy(_),C.uZenith.value.copy(c).lerp(o,A).lerp(a,v*Bn.zenithMix),w&&C.uHorizon.value.copy(w).lerp(f,v*Bn.horizonMix),C.uGround.value.copy(h).lerp(l,A),C.uCloudLit.value.copy(g).lerp(d,A).lerp(u,v*Bn.cloudMix),C.uCloudShade.value.copy(p).lerp(x,A).lerp(m,v*Bn.cloudShadeMix)},tick(M){t.uTime.value+=M},updateEnv(M,_,w){r-=w,!(r>0)&&(r=.5,s.position.copy(_),s.update(M,n))}}}var Nf=3.4,Ne=3.2,Bs=4,Kt=128,on=Bs*Kt,zf=Bs*Nf,Of=Bs*Ne;function Ff(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fy(){let n=document.createElement("canvas"),t=document.createElement("canvas");return n.width=n.height=t.width=t.height=on,{ga:n.getContext("2d"),gh:t.getContext("2d")}}var Hf=n=>{let t=Math.round(255*n);return`rgb(${t},${t},${t})`};function ge(n,t,e,i,s,r,o){i<=0||s<=0||(n.ga.fillStyle=r,n.ga.fillRect(t,e,i,s),n.gh.fillStyle=Hf(o),n.gh.fillRect(t,e,i,s))}function wr(n,t,e,i,s){let r=n.ga.createLinearGradient(0,t,0,t+e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function gl(n,t,e,i,s,r){ge(n,t-4,e-4,i+8,s+8,r.frame,.45),ge(n,t,e,i,s,wr(n,e,s,r.glassTop,r.glassBottom),.2),r.mullion&&ge(n,t+i/2-1.5,e,3,s,r.frame,.4),r.transom&&ge(n,t,e+s*.6,i,2.5,r.frame,.4),ge(n,t-7,e+s+4,i+14,5,r.stone,.95),ge(n,t-6,e+s+9,i+12,3,"#6b6459",.6),ge(n,t-6,e-10,i+12,4,r.stone,.9),r.shutters&&(ge(n,t-14,e-2,8,s+4,r.shutters,.7),ge(n,t+i+6,e-2,8,s+4,r.shutters,.7)),r.ac&&(ge(n,t+3,e+s-16,24,14,"#b9c0c6",.85),ge(n,t+5,e+s-9,20,2,"#6d757c",.9))}function na(n,t,e,i,s){ge(n,t,e+Kt-7,Kt,7,i,.95),ge(n,t,e+Kt-7,Kt,2,s,1)}function dy(n,t,e,i){ge(n,t,e,Kt,Kt,wr(n,e,Kt,"#8fb6cc","#1b2d3b"),.2);let s=i();s<.35?ge(n,t,e,Kt,Kt,"rgba(255,255,255,0.12)",.2):s<.6&&ge(n,t,e,Kt,Kt,"rgba(0,0,0,0.18)",.2),i()<.2&&ge(n,t+5,e+12,Kt-10,30,"#d7d0bf",.22),i()<.06&&ge(n,t+20,e+34,44,28,"#f0c878",.2),ge(n,t,e+Kt-38,Kt,32,"#2a343c",.5),ge(n,t,e+Kt-38,Kt,2,"#8c979f",.6),ge(n,t,e,5,Kt,"#2b333a",.9),ge(n,t+Kt-5,e,5,Kt,"#2b333a",.9),ge(n,t,e+Kt-40,Kt,4,"#2b333a",.9),ge(n,t,e+Kt-6,Kt,6,"#6e7880",.92)}function Rf(n,t,e,i,s=!1){let r=["#e8e1d0","#ddd4c0","#efe9db","#d6cdb9","#e4d8c2"][Math.floor(i()*5)];ge(n,t,e,Kt,Kt,r,.75);for(let o=0;o<2;o++)if(i()<.45){let a=t+i()*(Kt-14),c=5+i()*9;ge(n,a,e,c,Kt-8,wr(n,e,Kt,"rgba(70,60,44,0.22)","rgba(70,60,44,0)"),.75)}if(!s&&i()>.12){let o=i()<.55,a=o?48:36,c=o?60:50;gl(n,t+(Kt-a)/2,e+24,a,c,{frame:i()<.5?"#f3efe6":"#3b4046",stone:"#ece6d8",glassTop:"#8fa9bc",glassBottom:"#2a3b4b",mullion:o&&i()<.6,shutters:!o&&i()<.25?"#4d6e5c":null,ac:i()<.15})}na(n,t,e,"#cfc6b3","#f4efe4")}function Cf(n,t,e,i,s=!1){ge(n,t,e,Kt,Kt,"#8e8478",.42);for(let r=0;r*8<Kt-8;r++){let o=r%2?8:0;for(let a=-o;a<Kt;a+=17){let c=i(),l=Math.max(0,a),h=Math.min(Kt,a+16),f=`rgb(${148+c*42|0},${68+c*22|0},${50+c*16|0})`;ge(n,t+l,e+r*8+1,h-l,6,f,.85)}}!s&&i()>.1&&gl(n,t+(Kt-46)/2,e+24,46,58,{frame:"#e6e1d6",stone:"#d9cfbd",glassTop:"#6f8797",glassBottom:"#263540",mullion:i()<.5,ac:i()<.1}),na(n,t,e,"#c7bba6","#ebe3d2")}function Pf(n,t,e,i,s=!1){ge(n,t,e,Kt,Kt,"#c4c9ce",.7);let r=t+9,o=e+8,a=Kt-18,c=Kt-36;if(!s){ge(n,r-3,o-3,a+6,c+6,"#4a5258",.45),ge(n,r,o,a,c,wr(n,o,c,"#a7c2d1","#2a3d4c"),.2);for(let l=1;l<3;l++)ge(n,r+a*l/3-1.5,o,3,c,"#4a5258",.4);ge(n,r,o+c*.55,a,2,"#4a5258",.4),ge(n,r,o+c+4,a,Kt-(o+c+4)-10,"#3e4850",.55)}na(n,t,e,"#9aa1a8","#e3e6e9")}function If(n,t,e,i,s=!1){let r=["#c8b898","#b9a886","#d4c4a3","#bfae92"][Math.floor(i()*4)];ge(n,t,e,Kt,Kt,r,.72),ge(n,t,e,Kt,26,wr(n,e,26,"rgba(55,46,34,0.32)","rgba(55,46,34,0)"),.7),i()<.35&&ge(n,t+i()*Kt*.6,e+Kt*.5+i()*Kt*.3,12+i()*18,10+i()*12,"rgba(80,95,80,0.28)",.6),i()<.3&&ge(n,t+i()*Kt*.7,e+i()*Kt*.5,10+i()*16,8+i()*14,"#9b8a70",.5),!s&&i()>.1&&gl(n,t+(Kt-40)/2,e+20,40,84,{frame:"#e8e0cd",stone:"#d9cdb5",glassTop:"#7b8f8e",glassBottom:"#243033",shutters:"#3e5d4a"}),na(n,t,e,"#9e907a","#d9cdb8")}function py(n){let t=n.getContext("2d").getImageData(0,0,on,on).data,e=document.createElement("canvas");e.width=e.height=on;let i=e.getContext("2d"),s=i.createImageData(on,on),r=s.data,o=(c,l)=>t[((l+on)%on*on+(c+on)%on)*4]/255,a=2.5;for(let c=0;c<on;c++)for(let l=0;l<on;l++){let h=-(o(l+1,c)-o(l-1,c))*a,f=(o(l,c+1)-o(l,c-1))*a,d=Math.sqrt(h*h+f*f+1),u=(c*on+l)*4;r[u]=(h/d*.5+.5)*255,r[u+1]=(f/d*.5+.5)*255,r[u+2]=(.5/d+.5)*255,r[u+3]=255}return i.putImageData(s,0,0),e}function Lf(n,t){let e=new Ae(n);return e.wrapS=e.wrapT=Mn,t&&(e.colorSpace=ue),e.anisotropy=4,e}function ci(n,t){let e=fy(),i=Ff(t);for(let s=0;s<Bs;s++)for(let r=0;r<Bs;r++)n(e,r*Kt,(Bs-1-s)*Kt,i);return e.ga.fillStyle="#77736c",e.ga.fillRect(0,0,12,12),e.gh.fillStyle=Hf(.5),e.gh.fillRect(0,0,12,12),{map:Lf(e.ga.canvas,!0),normal:Lf(py(e.gh.canvas),!1),roof:[6/on,1-6/on]}}function Bf(){return{plaster:ci(Rf,101),brick:ci(Cf,202),commercial:ci(Pf,303),colonial:ci(If,404),curtain:{...ci(dy,505),env:br.texture},bareColonial:ci((n,t,e,i)=>If(n,t,e,i,!0),333),bareCommercial:ci((n,t,e,i)=>Pf(n,t,e,i,!0),444),barePlaster:ci((n,t,e,i)=>Rf(n,t,e,i,!0),111),bareBrick:ci((n,t,e,i)=>Cf(n,t,e,i,!0),222)}}function Tr(n,t,e,i,s,r,o,a,c=16777215,l=.85,h=0){let f=e-t,d=s-i,u=o-r,g=new $t(f,u,d);g.translate(0,u/2,0);let x=g.attributes.position,p=g.attributes.normal,m=g.attributes.uv;for(let w=0;w<x.count;w++){let C,R;if(Math.abs(p.getX(w))>.5)C=x.getZ(w)+d/2,R=x.getY(w);else if(Math.abs(p.getY(w))>.5){m.setXY(w,a.roof[0],a.roof[1]);continue}else C=x.getX(w)+f/2,R=x.getY(w);m.setXY(w,C/zf,R/Of)}m.needsUpdate=!0;let M=new mt({map:a.map,normalMap:a.normal,normalScale:new Rt(1,1),color:c,roughness:l,metalness:h});a.env&&(M.envMap=a.env,M.envMapIntensity=1);let _=new It(g,M);return _.position.set((t+e)/2,r,(i+s)/2),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}var kf=.35,my=.9,gy=1.8,xy=1.5,Df=["#4d6e5c","#3b5f7a","#8c3b2e","#e9e3d4"],_y="#c4cbd1",vy="#e6e0d2",yy="#f3efe6",My="#3b4046",Ey={plaster:"barePlaster",brick:"bareBrick",colonial:"bareColonial",commercial:"bareCommercial"};function dl(n,t,e,i,s){let r=kf;if(n==="front"||n==="back"){let c=2*t/i,l=n==="front";return{s0:-t,s1:t,count:i,sp:c,c:h=>-t+(h+.5)*c,P:l?(h,f,d)=>[h,f,-e+d]:(h,f,d)=>[h,f,e-d],nrm:l?[0,0,-1]:[0,0,1],floorMin:l?1:0}}let o=2*e/s,a=n==="left";return{s0:-(e-r),s1:e-r,count:s,sp:o,c:c=>-e+(c+.5)*o,P:a?(c,l,h)=>[-t+h,l,c]:(c,l,h)=>[t-h,l,c],nrm:a?[-1,0,0]:[1,0,0],floorMin:0}}function Sy(n,t,e,i){let s=Math.min(xy,n.sp-1),r=[];if(s<.8)return r;for(let o=Math.max(n.floorMin,Math.ceil(t/Ne-1e-6));o*Ne+Ne<=e+1e-6;o++){let a=o*Ne,c=my*(.8+.3*i()),l=gy*(.85+.25*i()),h=a+c,f=Math.min(a+c+l,a+Ne-.5);for(let d=0;d<n.count;d++){if(i()>=.85)continue;let u=n.c(d),g=s*(.75+.25*i()),x=i()<.5,p=i()<.12,m=i()<.2?Df[Math.floor(i()*Df.length)]:null;r.push({a:u-g/2,b:u+g/2,c:h,d:f,dark:x,ac:p,shutters:m})}}return r}function by(n,t,e,i,s){let r=[e,i];for(let c of s)r.push(c.c,c.d);let o=[...new Set(r.filter(c=>c>=e&&c<=i))].sort((c,l)=>c-l),a=[];for(let c=0;c+1<o.length;c++){let l=o[c],h=o[c+1],f=(l+h)/2,d=s.filter(g=>g.c<=f&&g.d>=f).sort((g,x)=>g.a-x.a),u=n;for(let g of d)g.a>u+1e-6&&a.push([u,g.a,l,h]),u=Math.max(u,g.b);u<t-1e-6&&a.push([u,t,l,h])}return a}function ts(n,t,e,i,s,r,o){let a=[];for(let f of[t,e])for(let d of[i,s])for(let u of[r,o])a.push(n.P(f,d,u));let c=a.map(f=>f[0]),l=a.map(f=>f[1]),h=a.map(f=>f[2]);return{u0:Math.min(...c),u1:Math.max(...c),y0:Math.min(...l),y1:Math.max(...l),v0:Math.min(...h),v1:Math.max(...h)}}var Ci=new F,ea=new F,Ri=class{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.col=[],this.idx=[]}quad(t,e,i,s,r){ea.set(i[0],i[1],i[2]).transformDirection(t);let o=ea.x,a=ea.y,c=ea.z,l=this.pos.length/3;for(let C=0;C<4;C++)Ci.set(e[C][0],e[C][1],e[C][2]).applyMatrix4(t),this.pos.push(Ci.x,Ci.y,Ci.z),this.nrm.push(o,a,c),this.uv.push(s[C][0],s[C][1]),this.col.push(r[0],r[1],r[2]);let h=this.pos,f=l*3,d=h[f+3]-h[f],u=h[f+4]-h[f+1],g=h[f+5]-h[f+2],x=h[f+6]-h[f],p=h[f+7]-h[f+1],m=h[f+8]-h[f+2],M=u*m-g*p,_=g*x-d*m,w=d*p-u*x;M*o+_*a+w*c<0?this.idx.push(l,l+2,l+1,l,l+3,l+2):this.idx.push(l,l+1,l+2,l,l+2,l+3)}geometry(){let t=new be;return t.setAttribute("position",new jt(this.pos,3)),t.setAttribute("normal",new jt(this.nrm,3)),t.setAttribute("uv",new jt(this.uv,2)),t.setAttribute("color",new jt(this.col,3)),t.setIndex(this.idx),this.pos=this.nrm=this.uv=this.col=this.idx=[],t}};function es(n,t,e,i,s,r,o){let{u0:a,u1:c,v0:l,v1:h,y0:f,y1:d}=e,u=(x,p)=>o?[x/zf,p/Of]:[0,0],g=o?o.roof:[0,0];n.quad(t,[[c,f,l],[c,f,h],[c,d,h],[c,d,l]],[1,0,0],[u(l,f),u(h,f),u(h,d),u(l,d)],r),n.quad(t,[[a,f,h],[a,f,l],[a,d,l],[a,d,h]],[-1,0,0],[u(h,f),u(l,f),u(l,d),u(h,d)],r),n.quad(t,[[a,f,h],[c,f,h],[c,d,h],[a,d,h]],[0,0,1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),n.quad(t,[[a,f,l],[c,f,l],[c,d,l],[a,d,l]],[0,0,-1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),f>i+1e-6&&n.quad(t,[[a,f,l],[c,f,l],[c,f,h],[a,f,h]],[0,-1,0],[g,g,g,g],r),d<s-1e-6&&n.quad(t,[[a,d,l],[c,d,l],[c,d,h],[a,d,h]],[0,1,0],[g,g,g,g],r)}function Uf(n){let t=document.createElement("canvas");t.width=96,t.height=144;let e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,96,144);let i=e.createLinearGradient(0,8,0,136);i.addColorStop(0,"#8fa9bc"),i.addColorStop(1,"#263a4a"),e.fillStyle=i,e.fillRect(8,8,80,128),e.fillStyle=n,e.fillRect(46,8,4,128),e.fillRect(8,90,80,4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(14,14,14,62);let s=new Ae(t);return s.colorSpace=ue,s.anisotropy=4,s}function pl(n){return new le().makeTranslation(n.wx,n.base,n.wz).multiply(new le().makeRotationY(-n.a))}function Jn(n){let t=new Ft(n);return[t.r,t.g,t.b]}var ml=class{constructor(){this.pos=[],this.col=[],this.idx=[]}quad(t,e,i){let s=this.pos.length/3;for(let r=0;r<4;r++)Ci.set(e[r][0],e[r][1],e[r][2]).applyMatrix4(t),this.pos.push(Ci.x,Ci.y,Ci.z),this.col.push(0,0,0,i[r]);this.idx.push(s,s+1,s+2,s,s+2,s+3)}geometry(){let t=new be;return t.setAttribute("position",new jt(this.pos,3)),t.setAttribute("color",new jt(this.col,4)),t.setIndex(this.idx),t}};function Gf(n){let t={},e=v=>(t[v]||(t[v]={B:new Ri,style:n[Ey[v]]}),t[v]),i=new Ri,s=new Ri,r=new Ri,o=new Ri,a=new Ri,c=(v,S,D,X)=>{let $=Math.sin((v.wx+S)*12.9898+(v.wz+X)*78.233+D*37.719)*43758.5453;return $-Math.floor($)<.2},l=new ml,h=.03,f=(v,S,D,X,$,P,U,H)=>{let Y=dl(S,v.hu,v.hv,1,1),V=pl(v);l.quad(V,[Y.P(D,$,-h),Y.P(X,$,-h),Y.P(X,P,-h),Y.P(D,P,-h)],[U,U,H,H])},d=Ff(6006),u=["front","back","left","right"],g=Jn(vy),x=Jn(_y),p=Jn("#ffffff"),m=(v,S,D,X,$,P,U,H,Y)=>{H=H||d;let V=Y&&Y.nU||Math.max(1,Math.floor(2*S/3.6)),W=Y&&Y.nV||Math.max(1,Math.floor(2*D/3.6)),J=pl(v),K=kf,_t=Jn(U),j=e(P),ct=u.map(vt=>dl(vt,S,D,V,W)),Pt=ct.map(vt=>Sy(vt,X,$,H));ct.forEach((vt,Ct)=>{for(let[Lt,qt,Et,Wt]of by(vt.s0,vt.s1,X,$,Pt[Ct]))es(j.B,J,ts(vt,Lt,qt,Et,Wt,0,K),X,$,_t,j.style);for(let Lt of Pt[Ct]){let qt=vt.P((Lt.a+Lt.b)/2,(Lt.c+Lt.d)/2,K);if((c(v,qt[0],qt[1],qt[2])?o:Lt.dark?r:s).quad(J,[vt.P(Lt.a,Lt.c,K),vt.P(Lt.b,Lt.c,K),vt.P(Lt.b,Lt.d,K),vt.P(Lt.a,Lt.d,K)],vt.nrm,[[0,0],[1,0],[1,1],[0,1]],p),es(i,J,ts(vt,Lt.a-.12,Lt.b+.12,Lt.c-.12,Lt.c,-.14,.02),-1/0,1/0,g,null),Lt.ac&&es(i,J,ts(vt,Lt.b-.95,Lt.b-.05,Lt.c-.78,Lt.c-.3,-.5,.02),-1/0,1/0,x,null),Lt.shutters){let Wt=Jn(Lt.shutters);for(let k of[Lt.a-.42,Lt.b+.04])es(i,J,ts(vt,k,k+.38,Lt.c,Lt.d,-.06,.02),-1/0,1/0,Wt,null)}}}),j.B.quad(J,[[-S,$,-D],[S,$,-D],[S,$,D],[-S,$,D]],[0,1,0],[j.style.roof,j.style.roof,j.style.roof,j.style.roof],_t)},M=Uf(yy),_=Uf(My),w=new mt({map:_,roughness:.3,metalness:.05,emissive:16758886,emissiveIntensity:0,side:Me}),C=v=>new mt({map:v,roughness:.2,metalness:.1,envMap:br.texture,envMapIntensity:.9,side:Me}),R=v=>{let S=(D,X,$)=>{let P=new It(D,X);P.castShadow=$,P.receiveShadow=!0,v.add(P)};for(let D of Object.keys(t)){let X=t[D];X.B.idx.length&&S(X.B.geometry(),new mt({map:X.style.map,normalMap:X.style.normal,normalScale:new Rt(1,1),vertexColors:!0,roughness:.85,side:Me}),!0)}if(i.idx.length&&S(i.geometry(),new mt({vertexColors:!0,roughness:.7,side:Me}),!0),s.idx.length&&S(s.geometry(),C(M),!1),r.idx.length&&S(r.geometry(),C(_),!1),o.idx.length&&S(o.geometry(),w,!1),a.idx.length&&S(a.geometry(),new mt({vertexColors:!0,roughness:.15,metalness:.35,envMap:br.texture,envMapIntensity:1,side:Me}),!1),l.idx.length){let D=new It(l.geometry(),new Be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));D.receiveShadow=!1,D.castShadow=!1,v.add(D)}},E=[Jn("#6f98ad"),Jn("#8fb6cc"),Jn("#4f7488")];return{body:m,frame:(v,S,D,X,$)=>{let P=pl(v),U=Jn("#2b333a"),H=Jn("#6e7880");for(let Y of u){let V=dl(Y,S,D,1,1),W=Y==="left"||Y==="right"?D:S;V.s0=-W,V.s1=W;let J=[];for(let K=-W;K<=W+1e-6;K+=Nf)J.push(K);J[J.length-1]<W-.5&&J.push(W);for(let K of J)es(i,P,ts(V,K-.06,K+.06,X,$,-.14,.02),-1/0,1/0,U,null);for(let K=X+Ne;K<=$+1e-6;K+=Ne)es(i,P,ts(V,-W,W,K-.12,K+.12,-.22,.02),-1/0,1/0,H,null);for(let K=0;K+1<J.length;K++){let _t=J[K]+.07,j=J[K+1]-.07;if(!(j<=_t))for(let ct=X;ct+Ne<=$+1e-6;ct+=Ne){let Pt=Math.abs(Math.sin(J[K]*12.9898+ct*78.233+S*3.1))*3,vt=E[Math.min(2,Math.floor(Pt))];es(a,P,ts(V,_t,j,ct+1,ct+Ne-.12,-.08,-.04),-1/0,1/0,vt,null)}}}},shadeFace:f,build:R,litMat:w}}function xl(n,t,e,i,s,r,o,a,c,l,h){if(!n.walls)return Tr(t,e,i,s,r,0,o,l,c,h);n.walls.body(Wf(t),(i-e)/2,(r-s)/2,0,o,a,c)}function Wf(n){return{wx:n.position.x,base:n.position.y,wz:n.position.z,a:-n.rotation.y}}var wy=new $t(1,1,1);function sa(n,t=1,e=1){let i=new Ae(n);return i.wrapS=i.wrapT=Mn,i.repeat.set(t,e),i.colorSpace=ue,i.anisotropy=4,i}function Ty(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function _l(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function an(n,t,e,i,s,r,o,a,c=!0){let l=new It(wy,a);return l.scale.set(e-t,o-r,s-i),l.position.set((t+e)/2,(r+o)/2,(i+s)/2),l.castShadow=c,l.receiveShadow=!0,n.add(l),l}function vl(n,t,e,i,s,r,o){let a=new It(new Re(r,r,s-i,8),o);return a.position.set(t,(i+s)/2,e),a.castShadow=!0,n.add(a),a}function Ay(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=_l(11);e.fillStyle="#b9b2a6",e.fillRect(0,0,256,256);for(let s=0;s*8<256;s++){let r=s%2?11:0;for(let o=-r;o<256;o+=23){let a=i();e.fillStyle=`rgb(${Math.round(150+a*40)},${Math.round(70+a*20)},${Math.round(52+a*14)})`,e.fillRect(o+1,s*8+1,21,6)}}for(let s=0;s<30;s++){let r=i()*256,o=4+i()*10,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(40,36,30,0.18)"),a.addColorStop(1,"rgba(40,36,30,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}return sa(t)}function Ry(){let e=document.createElement("canvas");e.width=128,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);return s.addColorStop(0,"#7aa0b8"),s.addColorStop(1,"#2b4256"),i.fillStyle=s,i.fillRect(0,0,128,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.moveTo(20,0),i.lineTo(60,0),i.lineTo(20,216),i.lineTo(-20,216),i.fill(),i.fillStyle="#c4cbd1",i.fillRect(0,0,6,256),i.fillRect(122,0,6,256),i.fillRect(0,222,128,34),sa(e)}function Cy(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),s=_l(23);for(let r=0;r<128;r+=16){let o=i.createLinearGradient(r,0,r+16,0);o.addColorStop(0,"#7d868e"),o.addColorStop(.5,"#d2d9df"),o.addColorStop(1,"#7d868e"),i.fillStyle=o,i.fillRect(r,0,16,128)}for(let r=0;r<14;r++)i.fillStyle=`rgba(150,80,40,${.12+s()*.14})`,i.fillRect(s()*128,128*.4+s()*128*.6,3+s()*5,128*.6);return sa(e)}function Py(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=_l(37);e.fillStyle="#c2b59b",e.fillRect(0,0,256,256);for(let s=0;s<26;s++){let r=i()*256,o=6+i()*16,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(70,60,45,0.2)"),a.addColorStop(1,"rgba(70,60,45,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}e.fillStyle="rgba(60,70,60,0.22)",e.fillRect(0,216,256,40);for(let s=0;s<6;s++)e.fillStyle="#9d5a44",e.fillRect(i()*256,i()*256,14+i()*26,10+i()*22);e.strokeStyle="rgba(50,40,30,0.5)",e.lineWidth=1.5;for(let s=0;s<6;s++){e.beginPath();let r=i()*256,o=i()*256;e.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*30,o+=8+i()*10,e.lineTo(r,o);e.stroke()}return sa(t)}function Xf(n){return{brick:new mt({map:Ay(),roughness:.9}),glass:new mt({map:Ry(),roughness:.25,metalness:.2}),corrugated:new mt({map:Cy(),roughness:.55,metalness:.35}),oldPlaster:new mt({map:Py(),roughness:.95}),facade:n,steel:new mt({color:7041657,roughness:.5,metalness:.5}),roofSheet:new mt({color:12173510,roughness:.7,metalness:0}),dark:new mt({color:2042419,roughness:.3,metalness:.2}),door:new mt({color:3877408,roughness:.6}),trim:new mt({color:15854560,roughness:.7}),parapet:new mt({color:13222580,roughness:.8}),stairHead:new mt({color:14275267,roughness:.8}),roofTile:new mt({color:8149576,roughness:.8}),sign:new mt({color:16765562,emissive:16758858,emissiveIntensity:.9})}}function Ar(n){if(!n.front)return null;let[t,e]=n.front,i=n.x1-n.x0,s=n.z1-n.z0,r=(n.x0+n.x1)/2+t*i/2,o=(n.z0+n.z1)/2+e*s/2;return{cx:r,cz:o,dx:t,dz:e,w:i,d:s,slab:(l,h,f,d,u,g,x,p)=>{let m=Math.min(u,g),M=Math.max(u,g),_=Math.min(l,h),w=Math.max(l,h),C=t!==0?[r+t*m,r+t*M]:[r+_,r+w],R=t!==0?[o+_,o+w]:[o+e*m,o+e*M];return an(p,Math.min(...C),Math.max(...C),Math.min(...R),Math.max(...R),f,d,x)},at:(l,h)=>t!==0?[r+t*h,o+l]:[r+l,o+e*h]}}function ia(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=.45,h=.9;if(an(n,s,r,o,o+l,c,c+h,t.parapet),an(n,s,r,a-l,a,c,c+h,t.parapet),an(n,s,s+l,o,a,c,c+h,t.parapet),an(n,r-l,r,o,a,c,c+h,t.parapet),r-s>8&&a-o>8){let f=s+(r-s)*(.5+i()*.25),d=o+1.6;an(n,f,f+2.4,d,d+2.8,c,c+2.6,t.stairHead),an(n,f+.8,f+1.6,d+2.8,d+2.86,c,c+2.1,t.door,!1),an(n,s+2,s+3.6,a-3.2,a-1.8,c,c+1.1,t.steel),an(n,r-4.5,r-2.9,a-3.2,a-1.8,c,c+1.1,t.steel)}}function yl(n,t,e){if(e){e.slab(-.9,.9,0,.25,0,.12,t.trim,n),e.slab(-1,-.8,0,2.7,0,.14,t.trim,n),e.slab(.8,1,0,2.7,0,.14,t.trim,n),e.slab(-1,1,2.7,2.95,0,.14,t.trim,n),e.slab(-.8,.8,.25,2.7,-.25,.02,t.door,n),e.slab(-1.5,1.5,3.05,3.25,0,1.3,t.dark,n);for(let i of[-1.35,1.35]){let[s,r]=e.at(i,1.25);vl(n,s,r,0,3.05,.07,t.steel)}}}var Vf=[16777215,11064524,15127206,11782374,13686492];function Iy(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=Vf[Math.abs(Math.round(s*7+o*13))%Vf.length];Tr(n,s,r,o,a,0,c,t.styles.curtain,f,.2,.35),t.walls&&t.walls.frame(Wf(n),(r-s)/2,(a-o)/2,0,c);let d=c;c>=30?(an(n,s+3,r-3,o+3,a-3,c,c+5,t.steel),d=c+5,ia(n,t,{x0:s+3,x1:r-3,z0:o+3,z1:a-3,h:d},i)):ia(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i),an(n,s+l*.3,s+l*.3+4,o+h*.4,o+h*.4+3,d,d+2.4,t.steel),yl(n,t,Ar(e))}function Ly(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;xl(t,n,s,r,o,a,c,"plaster",15854560,t.styles.plaster,.85),ia(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let f=Ar(e);if(f){f.slab(-l/2+2,l/2-2,c-2.6,c+1.8,0,.35,t.sign,n),f.slab(-l/2+1,l/2-1,4.5,4.8,0,2.4,t.trim,n);for(let d of[-5,-2,2,5]){let[u,g]=f.at(d,2.2);vl(n,u,g,0,4.5,.22,t.trim)}yl(n,t,f)}}function Dy(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=new mt({map:Ty(t.corrugated.map,Math.max(1,l/1.6),1),color:[16777215,12109004,14272931][Math.floor(i()*3)],roughness:.55,metalness:.35});an(n,s,r,o,a,0,c,f);let d=new we;d.moveTo(-l/2-.6,0),d.lineTo(l/2+.6,0),d.lineTo(0,2.4),d.closePath();let u=new It(new fn(d,{depth:h,bevelEnabled:!1}),t.roofSheet);u.position.set((s+r)/2,c,o),u.castShadow=!0,u.receiveShadow=!0,n.add(u);let g=Ar(e);if(g)for(let x of[-l/4,l/4])g.slab(x-1.8,x+1.8,0,3.8,-.1,.05,t.dark,n);vl(n,s+l*.3,o+h*.4,c,c+3.5,.25,t.steel)}function Uy(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s;xl(t,n,s,r,o,a,c,"commercial",16777215,t.styles.commercial,.7),ia(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let h=Ar(e);if(!h)return;let f=new mt({color:[13840175,2001125,4431943,16485376][Math.floor(i()*4)],roughness:.6});h.slab(-l/2+1,l/2-1,.4,6,0,.15,t.dark,n),h.slab(-l/2+.5,l/2-.5,6.4,7.6,0,1.4,t.trim,n),h.slab(-l/2+1,l/2-1,8,9.6,0,.25,f,n);for(let d=-l/2+1;d<l/2-1;d+=6)h.slab(d,d+.6,0,9,0,.5,t.trim,n)}function Ny(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;xl(t,n,s,r,o,a,c,"colonial",16777215,t.styles.colonial,.95),an(n,s,r,o,o+.4,c,c+.8,t.parapet),i()<.6&&an(n,s+l*.5,r,a-.4,a,c,c+.8,t.parapet);for(let f=3.2;f<c-.5;f+=3.2)an(n,r,r+1.1,o+2,o+6,f,f+.12,t.steel),an(n,r+1.05,r+1.1,o+2,o+6,f,f+1,t.steel,!1);yl(n,t,Ar(e))}function qf(n,t,e,i,s){e==="office"?Iy(n,t,i,s):e==="hotel"?Ly(n,t,i,s):e==="shopping"?Uy(n,t,i,s):e==="industrial"?Dy(n,t,i,s):e==="old"&&Ny(n,t,i,s)}var wl=[];for(let n=1;n<=5;n++)for(let t=0;t<=10;t++)wl.push([n,t]);var ks={x:210,z:137},zy={x0:69,x1:351,z0:-111.5,z1:531,t:.6,h:1.6},Ml=[{side:"W",at:-30,name:"CARNESIA"},{side:"S",at:90,name:"ZINNIA"},{side:"S",at:270,name:"PAEONIA"}],Yf=-2;function ra(n,t,e){let i=[],s=n;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))r>s&&i.push([s,r]),s=Math.max(s,o);return s<t&&i.push([s,t]),i}function El(n,t,e){let i=new we;return i.moveTo(-n+e,-t),i.lineTo(n-e,-t),i.quadraticCurveTo(n,-t,n,-t+e),i.lineTo(n,t-e),i.quadraticCurveTo(n,t,n-e,t),i.lineTo(-n+e,t),i.quadraticCurveTo(-n,t,-n,t-e),i.lineTo(-n,-t+e),i.quadraticCurveTo(-n,-t,-n+e,-t),i}function Rr(n,t,e,i=0){for(let s=0;s<e;s++){let r=i+s/e*Math.PI*2;s===0?n.moveTo(Math.cos(r)*t,Math.sin(r)*t):n.lineTo(Math.cos(r)*t,Math.sin(r)*t)}return n.closePath(),n}function Sl(n,t,e,i){for(let s=0;s<i*2;s++){let r=Math.PI/2+s/(i*2)*Math.PI*2,o=s%2===0?t:e;s===0?n.moveTo(Math.cos(r)*o,Math.sin(r)*o):n.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function bl(n,t){let e=14+t,i=4+t,s=18+t;return n.moveTo(-e,-i),n.lineTo(e,-i),n.bezierCurveTo(e+2.5,-i,s,-i*.55,s,0),n.bezierCurveTo(s,i*.55,e+2.5,i,e,i),n.lineTo(-e,i),n.bezierCurveTo(-e-2.5,i,-s,i*.55,-s,0),n.bezierCurveTo(-s,-i*.55,-e-2.5,-i,-e,-i),n}function Zf(n,t,e,i){let s=(h,f,d,u)=>{let g=[];for(let x=0;x<=6;x++){let p=d+(u-d)*x/6;g.push([h+e*Math.cos(p),f+e*Math.sin(p)])}return g},r=s(n-e,-t+e,-Math.PI/2,0),o=s(n-e,t-e,0,Math.PI/2),a=s(-n+e,t-e,Math.PI/2,Math.PI),c=s(-n+e,-t+e,Math.PI,1.5*Math.PI),l=i>0?[[i,t],[-i,t]]:[];return[...r,...o,...l,...a,...c]}function Oy(n,t,e,i,s,r){let o=Zf(n,t,e,s),a=Zf(n-i,t-i,Math.max(.4,e-i),s),c=o.length,l=a.length,h=o.findIndex(p=>p[0]===s&&p[1]===t),f=(h+1)%c,d=a.findIndex(p=>p[0]===s&&p[1]===t-i),u=(d+1)%l,g=[];for(let p=f;g.push(o[p]),p!==h;p=(p+1)%c);for(let p=d;g.push(a[p]),p!==u;p=(p-1+l)%l);let x=r>0?-1:1;return new we(g.map(([p,m])=>new Rt(p,x*m)))}function Jf(n,t){let{STEP:e,INSET:i,solids:s,trees:r,TREE:o,addBox:a,tiled:c,facade:l,grassMat:h,glassDark:f,lampMat:d}=t,u=new mt({color:15722194,roughness:.75}),g=new mt({color:14732196,roughness:.8,side:Me}),x=new mt({color:9076595,roughness:.8}),p=new mt({color:10508346,roughness:.7}),m=new mt({color:15328474,roughness:.35}),M=new mt({color:15854296,roughness:.6}),_=new mt({color:15854296,roughness:.6,side:Me}),w=new mt({color:14275005,roughness:.9}),C=new mt({color:3909577,roughness:.08,metalness:.1}),R=new mt({color:4157344,roughness:.7}),E=new mt({color:16053492,roughness:.6}),A=new mt({color:14864282,roughness:1}),v=new mt({color:9080726,roughness:.5,metalness:.6}),S=new mt({color:14242639,roughness:.6}),D=new mt({color:15777856,roughness:.6}),X=new mt({color:14275267,roughness:.85}),$=new mt({color:13220250,roughness:.85}),P=new $t(2.2,.22,1.1),U=new Re(.42,.46,5.5,8),H=new le,Y=new Ue,V=new F(0,1,0),W=new F(1,1,1),J=new we;J.moveTo(-.6,0),J.lineTo(.6,0),J.lineTo(.6,1.6),J.absarc(0,1.6,.6,0,Math.PI,!1),J.lineTo(-.6,0);let K=new Pn(J),_t=new mt({color:5063222,roughness:.95,side:Me}),j=()=>{let b=document.createElement("canvas");b.width=b.height=64;let B=b.getContext("2d");B.fillStyle="#1f8fbf",B.fillRect(0,0,64,64),B.strokeStyle="#9ad9ee",B.lineWidth=2;for(let tt=0;tt<=64;tt+=8)B.beginPath(),B.moveTo(tt,0),B.lineTo(tt,64),B.moveTo(0,tt),B.lineTo(64,tt),B.stroke();let Q=new Ae(b);return Q.colorSpace=ue,Q.wrapS=Q.wrapT=Mn,new mt({map:Q,roughness:.12,metalness:.05})},ct=(b,B,Q,tt,et,z)=>{let lt=new It(new ke(B-b,tt-Q),et);return lt.rotation.x=-Math.PI/2,lt.position.set((b+B)/2,z,(Q+tt)/2),lt.receiveShadow=!0,n.add(lt),lt},Pt=(b,B,Q,tt,et,z)=>{let lt=new It(new Pn(b),et);return lt.rotation.x=z?-Math.PI/2:Math.PI/2,lt.position.set(B,Q,tt),lt.receiveShadow=!0,n.add(lt),lt},vt=(b,B,Q,tt,et,z,lt)=>{let ht=new It(new $t(B-b,tt-Q,z-et),lt);return ht.position.set((b+B)/2,(Q+tt)/2,(et+z)/2),ht.castShadow=!0,ht.receiveShadow=!0,n.add(ht),ht},Ct=(b,B,Q,tt,et)=>{s.push({x0:b,x1:B,z0:Q,z1:tt,h:et})},Lt=(b,B,Q,tt)=>ct(b,B,Q,tt,h,.05),qt=(b,B,Q,tt)=>ct(b,B,Q,tt,w,.06),Et=(b,B)=>{o.neem.push([b,B]),r.push({x:b,z:B,r:.5})},Wt=(b,B,Q,tt,et,z)=>{a(b,B,Q,tt,et,z),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et})},k=[],pt=(b,B)=>{k.push([b,B])},at=(b,B)=>({x0:e*b+i,x1:e*(b+1)-i,z0:e*(B+Yf)+i,z1:e*(B+Yf+1)-i}),St=(b,B,Q,tt,et,z,lt,ht)=>{let gt=Math.max(.1,Math.min(lt,(B-b)/2-.1,(tt-Q)/2-.1)),wt=new we;wt.moveTo(b+gt,Q),wt.lineTo(B-gt,Q),wt.lineTo(B,Q+gt),wt.lineTo(B,tt-gt),wt.lineTo(B-gt,tt),wt.lineTo(b+gt,tt),wt.lineTo(b,tt-gt),wt.lineTo(b,Q+gt);let zt=new It(new fn(wt,{depth:z-et,bevelEnabled:!1}),ht);return zt.rotation.x=Math.PI/2,zt.position.y=z,zt.castShadow=!0,zt.receiveShadow=!0,n.add(zt),zt},dt=(b,B,Q,tt,et,z,lt)=>{St(b,B,Q,tt,0,et,1.2,z),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et}),lt&&St(b-.3,B+.3,Q-.3,tt+.3,et-1,et,1.5,f)},Xt=[14205853,15128764,13809034,13483942],Ut=2,I=(b,B,Q,tt,et,z={})=>{let lt=Xt[Math.floor(Math.abs(b*7.3+Q*3.1))%Xt.length],ht=new mt({map:c(l,1/3.5,1/3.2),color:lt,roughness:.85});St(b,B,Q,tt,0,et,Ut,ht),s.push({x0:b,x1:B,z0:Q,z1:tt,h:et});let gt=Math.max(.1,Math.min(Ut,(B-b)/2-.1,(tt-Q)/2-.1)),wt=b+gt,zt=B-gt,Ht=Q+gt,Jt=tt-gt,re=[],Qt=Math.max(1,Math.floor((zt-wt)/3.4)),ye=Math.max(1,Math.floor((Jt-Ht)/3.4));for(let Z=0;Z<Qt;Z++){let rt=wt+(Z+.5)*(zt-wt)/Qt;re.push([rt,Q-.05,Math.PI],[rt,tt+.05,0])}for(let Z=0;Z<ye;Z++){let rt=Ht+(Z+.5)*(Jt-Ht)/ye;re.push([b-.05,rt,-Math.PI/2],[B+.05,rt,Math.PI/2])}let Ee=new ve(K,_t,re.length);re.forEach(([Z,rt,st],y)=>{Y.setFromAxisAngle(V,st),H.compose(new F(Z,.4,rt),Y,W),Ee.setMatrixAt(y,H)}),Ee.receiveShadow=!0,n.add(Ee),St(b-.5,B+.5,Q-.5,tt+.5,et,et+.55,Ut+.5,u),St(b-.3,B+.3,Q-.3,tt+.3,et-1,et,Ut+.3,f);let _e=[],Xe=z.floors||33,Fe=et/Xe,ze=Math.max(1,Math.floor((zt-wt)/3.5)),pe=Math.max(1,Math.floor((Jt-Ht)/3.5));for(let Z=1;Z<Xe;Z++){let rt=Z*Fe+.2;for(let st=0;st<ze;st++){let y=wt+(st+.5)*(zt-wt)/ze;_e.push([y,rt,Q-.55,0],[y,rt,tt+.55,0])}for(let st=0;st<pe;st++){let y=Ht+(st+.5)*(Jt-Ht)/pe;_e.push([b-.55,rt,y,Math.PI/2],[B+.55,rt,y,Math.PI/2])}}if(z.balconies!==!1){let Z=new ve(P,u,_e.length);_e.forEach(([rt,st,y,N],G)=>{Y.setFromAxisAngle(V,N),H.compose(new F(rt,st,y),Y,W),Z.setMatrixAt(G,H)}),Z.castShadow=!0,n.add(Z)}St(b+.4,B-.4,Q+.4,tt-.4,et,et+1.6,Ut-.4,x);let He=(B-b)*.25,L=(tt-Q)*.25;St(b+He,B-He,Q+L,tt-L,et+1.6,et+5.1,1.2,p)},T=(b,B,Q,tt,et,z,lt,ht,gt,wt,zt)=>{let Ht=new It(new fn(Oy(Q,tt,et,z,lt,gt),{depth:ht,bevelEnabled:!1,curveSegments:1}),zt);Ht.rotation.x=-Math.PI/2,Ht.position.set(b,0,B),Ht.castShadow=!0,Ht.receiveShadow=!0,n.add(Ht),Pt(El(Q,tt,et),b,ht,B,x,!0);let Jt=Math.max(.4,et-z);Pt(El(Q-z,tt-z,Jt),b,.08,B,m,!0),Pt(El(Q-z,tt-z,Jt),b,wt,B,_,!1);let re=B-gt*(tt-z-1);vt(b-1.3,b+1.3,0,.9,re-.35,re+.35,u),Ct(b-1.3,b+1.3,re-.35,re+.35,.9),Ct(b-Q,b-Q+z,B-tt+et,B+tt-et,ht),Ct(b+Q-z,b+Q,B-tt+et,B+tt-et,ht);let[Qt,ye,Ee,_e]=gt>0?[B+tt-z,B+tt,B-tt,B-tt+z]:[B-tt,B-tt+z,B+tt-z,B+tt];Ct(b-Q+et,b-lt,Qt,ye,ht),Ct(b+lt,b+Q-et,Qt,ye,ht),Ct(b-Q+et,b+Q-et,Ee,_e,ht);for(let Xe of[-1,1])for(let Fe of[-1,1])r.push({x:b+Xe*(Q-et),z:B+Fe*(tt-et),r:et})},nt=(b,B,Q,tt)=>{ct(b,B,Q,tt,R,.06);let et=(lt,ht,gt,wt)=>ct(lt,ht,gt,wt,E,.075),z=.12;et(b,B,Q,Q+z),et(b,B,tt-z,tt),et(b,b+z,Q,tt),et(B-z,B,Q,tt),et((b+B)/2-z/2,(b+B)/2+z/2,Q,tt)},Mt=(b,B)=>{vt(b-1.6,b+1.6,2.2,2.4,B-.06,B+.06,v);for(let tt of[-1.5,1.5])vt(tt-.06,tt+.06,0,2.4,B-.06,B+.06,v);for(let tt of[-.6,.6])vt(b+tt-.05,b+tt+.05,1,2.2,B-.02,B+.02,D);vt(b+4,b+4.6,0,1.5,B-.5,B+.5,S);let Q=new It(new $t(.9,.1,3.2),D);Q.position.set(b+3,.9,B),Q.rotation.z=-.5,Q.castShadow=!0,n.add(Q)};for(let[b,B]of wl){let Q=at(b,B);ct(Q.x0,Q.x1,Q.z0,Q.z1,h,.03)}let ot=zy,yt=[-60,0,60,120,180,240,300,360,420,480],Gt=[120,180,240,300],Nt=yt.map(b=>[b-6,b+6]),Bt=Gt.map(b=>[b-6,b+6]),Yt=Ml.filter(b=>b.side==="W").map(b=>[b.at-7,b.at+7]),ie=Ml.filter(b=>b.side==="S").map(b=>[b.at-7,b.at+7]);for(let[b,B]of ra(ot.z0,ot.z1,[...Nt,...Yt]))Wt(ot.x0,ot.x0+ot.t,b,B,ot.h,u);for(let[b,B]of ra(ot.z0,ot.z1,Nt))Wt(ot.x1-ot.t,ot.x1,b,B,ot.h,u);for(let[b,B]of ra(ot.x0,ot.x1,Bt))Wt(b,B,ot.z0,ot.z0+ot.t,ot.h,u);for(let[b,B]of ra(ot.x0,ot.x1,[...Bt,...ie]))Wt(b,B,ot.z1-ot.t,ot.z1,ot.h,u);let bt=b=>{let B=b.at,Q=document.createElement("canvas");Q.width=1024,Q.height=256;let tt=Q.getContext("2d");tt.fillStyle="#efe2c4",tt.fillRect(0,0,1024,256),tt.fillStyle="#7a5630",tt.textAlign="center",tt.textBaseline="middle",tt.font="bold 70px serif",tt.fillText("PRATEEK GRAND",512,72),tt.font="italic bold 120px serif",tt.fillText(b.name,512,186);let et=new Ae(Q);et.colorSpace=ue;let z=new mt({map:et,roughness:.6,side:Me});if(b.side==="W"){let zt=ot.x0+ot.t,Ht=zt+4;vt(zt,Ht,0,5.5,B-7,B-2,g),Ct(zt,Ht,B-7,B-2,5.5),vt(zt,Ht,0,5.5,B+2,B+7,g),Ct(zt,Ht,B+2,B+7,5.5),vt(zt,Ht,5.5,7.2,B-5,B+5,g),vt(zt-.2,Ht+.3,7.2,7.5,B-5.4,B+5.4,p);for(let re of[B-5.6,B-2.4,B+2.4,B+5.6]){let Qt=new It(U,M);Qt.position.set(zt-.5,2.75,re),Qt.castShadow=!0,n.add(Qt),r.push({x:zt-.5,z:re,r:.42})}let Jt=new It(new ke(8,2),z);Jt.position.set(zt-.05,6.35,B),Jt.rotation.y=-Math.PI/2,n.add(Jt);return}let lt=b.side==="N",ht=lt?ot.z0+ot.t:ot.z1-ot.t-4,gt=ht+4;vt(B-7,B-2,0,5.5,ht,gt,g),Ct(B-7,B-2,ht,gt,5.5),vt(B+2,B+7,0,5.5,ht,gt,g),Ct(B+2,B+7,ht,gt,5.5),vt(B-5,B+5,5.5,7.2,ht+.4,gt,g),vt(B-5.4,B+5.4,7.2,7.5,ht+.2,gt+.3,p);for(let zt of[B-5.6,B-2.4,B+2.4,B+5.6]){let Ht=new It(U,M),Jt=lt?ht-.5:gt+.5;Ht.position.set(zt,2.75,Jt),Ht.castShadow=!0,n.add(Ht),r.push({x:zt,z:Jt,r:.42})}let wt=new It(new ke(8,2),z);wt.position.set(B,6.35,lt?ht-.05:gt+.05),wt.rotation.y=lt?Math.PI:0,n.add(wt)};for(let b of Ml)bt(b);{let b=at(1,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,X,!0),pt(b.x0+1,b.z1-1)}{let b=at(2,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,X,!0),pt(b.x0+1,b.z1-1)}{let b=at(2,10);for(let B=0;B<3;B++)vt(b.x0+6,b.x1-6,0,.3*(B+1),b.z0+2+B*2,b.z0+4+B*2,u);Et(b.x0+6,b.z0+14),Et(b.x1-6,b.z0+14),pt(b.x0+2,b.z0+14)}{let b=at(2,4),B=document.createElement("canvas");B.width=B.height=256;let Q=B.getContext("2d"),tt=["#d94a3d","#2f7fc1","#f0c040","#3f9c5a"];for(let wt=0;wt<8;wt++)for(let zt=0;zt<8;zt++)Q.fillStyle=tt[(wt+zt)%4],Q.fillRect(wt*32,zt*32,32,32);let et=new Ae(B);et.colorSpace=ue,ct(b.x0+4,b.x0+18,b.z0+6,b.z0+18,new mt({map:et,roughness:.9}),.07);let z=new mt({color:3112897,roughness:.6}),lt=b.x0+11,ht=b.z0+12;vt(lt-2,lt+2,0,1.5,ht-2,ht+2,S),vt(lt-2.4,lt+2.4,1.5,1.7,ht-2.4,ht+2.4,z),vt(lt-.8,lt+.8,0,1.7,ht-2.5,ht-2.3,D);let gt=new It(new $t(3.4,.08,.8),D);gt.position.set(lt+3.6,.85,ht),gt.rotation.z=-.42,gt.castShadow=!0,n.add(gt),Mt(b.x1-9,b.z0+12),Et(b.x0+4,b.z1-4),Et(b.x1-4,b.z1-4),pt(b.x1-2,b.z1-2)}{let b=at(3,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,18,X,!0),pt(b.x0+1,b.z1-1)}{let b=at(3,4),B=Rr(new we,5.2,8,Math.PI/8);B.holes.push(Rr(new Zn,4.2,8,Math.PI/8)),Pt(B,ks.x,.07,ks.z,w,!0),Et(b.x0+6,b.z0+6),Et(b.x1-6,b.z0+6),Et(b.x0+6,b.z1-6),Et(b.x1-6,b.z1-6),pt(ks.x-7,ks.z),pt(ks.x+7,ks.z-4)}{let b=at(3,2),B=b.x0+20;T(B,b.z0+6.5,19.5,5.5,1.2,.5,1,9,1,4,u);{let ut=b.z0+6.5,Tt=new Be({color:16769712});for(let At of[-12,-4,4,12])for(let Dt of[-2.2,2.2]){let ne=new It(new mr(.2,10),Tt);ne.rotation.x=Math.PI/2,ne.position.set(B+At,3.97,ut+Dt),n.add(ne)}let Vt=new ji(16767398,22,18,2);Vt.position.set(B,3.2,ut),n.add(Vt)}let Q=(ut,Tt,Vt)=>{let At=new ve(ut,Tt,Vt.length);Vt.forEach(([Dt,ne,fe,se=0],ae)=>{Y.setFromAxisAngle(V,se),H.compose(new F(Dt,ne,fe),Y,W),At.setMatrixAt(ae,H)}),At.castShadow=!0,At.receiveShadow=!0,n.add(At)},tt=new mt({color:10701359,roughness:.75,side:Me});((ut,Tt,Vt,At,Dt,ne)=>{let fe=At-Vt,se=(ut+Tt)/2,ae=(Vt+At)/2,ce=Math.max(0,(Tt-ut)/2-fe/2),te=[ut,Dt,Vt],pn=[Tt,Dt,Vt],Te=[Tt,Dt,At],Wn=[ut,Dt,At],Di=[se-ce,ne,ae],Xn=[se+ce,ne,ae],Ui=new be;Ui.setAttribute("position",new jt([te,pn,Xn,te,Xn,Di,Te,Wn,Di,Te,Di,Xn,Wn,te,Di,pn,Te,Xn].flat(),3)),Ui.computeVertexNormals();let Ge=new It(Ui,tt);Ge.castShadow=!0,Ge.receiveShadow=!0,n.add(Ge)})(214,230,b.z0+.5,b.z0+12.5,9,12.6);let z=new we;z.moveTo(-1,0),z.lineTo(1,0),z.lineTo(1,4),z.absarc(0,4,1,0,Math.PI,!1),z.lineTo(-1,0),Q(new Pn(z),f,[[B+7,1,b.z0+12.04],[B+13,1,b.z0+12.04]]);let lt=b.z0+14,ht=1.2,gt=4.2,wt=b.x0+.6,zt=b.x1-.6,Ht=[];for(let ut=-4;ut<=4;ut++)Ht.push(B+4*ut);let Jt=new we;Jt.moveTo(wt,0),Jt.lineTo(zt,0),Jt.lineTo(zt,gt),Jt.lineTo(wt,gt),Jt.lineTo(wt,0);for(let ut of Ht){let Tt=new Zn,Vt=1.1,At=2.6;Tt.moveTo(ut-Vt,.15),Tt.lineTo(ut-Vt,At),Tt.absarc(ut,At,Vt,Math.PI,0,!0),Tt.lineTo(ut+Vt,.15),Tt.closePath(),Jt.holes.push(Tt)}let re=new It(new fn(Jt,{depth:ht,bevelEnabled:!1,curveSegments:12}),u);re.position.z=lt,re.castShadow=!0,re.receiveShadow=!0,n.add(re);let Qt=[[wt,Ht[0]-1.1]];for(let ut=0;ut+1<Ht.length;ut++)Qt.push([Ht[ut]+1.1,Ht[ut+1]-1.1]);Qt.push([Ht[Ht.length-1]+1.1,zt]);for(let[ut,Tt]of Qt)Ct(ut,Tt,lt,lt+ht,gt);vt(wt,zt,gt,gt+.12,lt-.05,lt+ht+.1,u);let ye=[];for(let ut=wt+.2;ut<=zt-.2;ut+=.4)ye.push([ut,gt+.57,lt+ht/2]);Q(new $t(.14,.9,.14),u,ye),vt(wt,zt,gt+.95,gt+1.07,lt-.02,lt+ht+.02,u),Q(new Pn(Sl(new we,.55,.36,4)),x,Ht.slice(0,-1).map(ut=>[ut+2,3.2,lt+ht+.02]));let Ee=document.createElement("canvas");Ee.width=1024,Ee.height=56;let _e=Ee.getContext("2d");_e.fillStyle="#efe6d2",_e.fillRect(0,0,1024,56),_e.fillStyle="#4b3b2c",_e.font="bold 34px serif",_e.textAlign="center",_e.textBaseline="middle",_e.fillText("THE CLUB - Cabanas & Pergolas",512,29);let Xe=new Ae(Ee);Xe.colorSpace=ue;let Fe=new It(new ke(7.2,.4),new mt({map:Xe,roughness:.6}));Fe.position.set(B,3.95,lt+ht+.03),n.add(Fe),qt(b.x0+4,b.x1-4,b.z0+12,b.z1-4);let ze=b.x0+6,pe=b.x0+34,He=b.z0+17,L=b.z0+25,Z={x:(ze+pe)/2,z:(He+L)/2},rt=new It(new Pn(bl(new we,0)),j());rt.rotation.x=-Math.PI/2,rt.position.set(Z.x,.09,Z.z),rt.receiveShadow=!0,n.add(rt);let st=bl(new we,.4);st.holes.push(bl(new Zn,0));let y=new It(new fn(st,{depth:.12,bevelEnabled:!1,curveSegments:12}),u);y.rotation.x=-Math.PI/2,y.position.set(Z.x,0,Z.z),y.castShadow=!0,y.receiveShadow=!0,n.add(y);let N=L+.6;vt(ze,pe,.95,1,N-.02,N+.02,v);let G=[];for(let ut=ze;ut<=pe;ut+=2)G.push([ut,.475,N]);Q(new $t(.05,.95,.05),v,G);let O=new mt({color:14104363,roughness:.6}),q=[196.5,199.5,202.5,217.5,220.5,223.5].map(ut=>[ut,0,L+2.2]);Q(new $t(.6,.38,1),O,q.map(([ut,,Tt])=>[ut,.19,Tt])),Q(new $t(.6,.08,1.2),O,q.map(([ut,,Tt])=>[ut,.42,Tt])),Q(new $t(.6,.6,.08),O,q.map(([ut,,Tt])=>[ut,.76,Tt-.56]));let ft=new mt({color:4160826,roughness:.9}),xt=[198,204,216,222];Q(new Re(.5,.45,.6,8),u,xt.map(ut=>[ut,.3,45.5])),Q(new Re(.05,.05,1.3,6),x,xt.map(ut=>[ut,1.25,45.5])),Q(new Wo(.55,2,7),ft,xt.map(ut=>[ut,2,45.5])),Lt(b.x0+6,b.x1-6,b.z1-4,b.z1-2),Et(b.x0+3,b.z1-3),Et(b.x1-3,b.z1-3),pt(b.x0+4,b.z1-4),pt(b.x1-4,b.z1-4)}{let b=at(3,2),B=(O,q,ft)=>{let xt=new ve(O,q,ft.length);ft.forEach(([ut,Tt,Vt,At=0,Dt=0],ne)=>{Y.setFromEuler(new Yn(At,Dt,0,"YXZ")),H.compose(new F(ut,Tt,Vt),Y,W),xt.setMatrixAt(ne,H)}),xt.castShadow=!0,xt.receiveShadow=!0,n.add(xt)},Q=new mt({color:2961976,roughness:.5,metalness:.5}),tt=new mt({color:1382170,roughness:.9}),et=document.createElement("canvas");et.width=256,et.height=256;let z=et.getContext("2d");for(let O=0;O<8;O++)z.fillStyle=["#b87f4c","#a8703f","#c08c57"][O%3],z.fillRect(0,O*32,256,32);z.fillStyle="rgba(60,35,15,0.35)";for(let O=0;O<8;O++)z.fillRect(0,O*32,256,2),z.fillRect(O*97%256,O*32,2,32);let lt=new Ae(et);lt.colorSpace=ue;let ht=new It(new ke(13.5,9),new mt({map:lt,roughness:.6}));ht.rotation.x=-Math.PI/2,ht.position.set(198.25,.1,16.5),ht.receiveShadow=!0,n.add(ht);let gt=new It(new ke(12.5,2.4),new mt({color:15923193,metalness:.5,roughness:.06,envMapIntensity:2}));gt.position.set(198.25,1.9,11.56),n.add(gt);let wt=new mt({color:5988712,roughness:.5,metalness:.6});B(new $t(12.5,.08,.5),wt,[[198.25,.5,12.2],[198.25,1,12.2]]);let zt=[];for(let O=192.4;O<=204.2;O+=.42)zt.push([O,.63,12.2]),zt.push([O,1.13,12.2]);B(new $t(.36,.18,.18),tt,zt);let Ht=14.5,Jt=[193.2,195.7,198.2,200.7];B(new $t(.9,.22,2),Q,Jt.map(O=>[O,.2,Ht])),B(new $t(.78,.04,1.7),tt,Jt.map(O=>[O,.33,Ht+.05])),B(new $t(.1,1.2,.1),Q,Jt.flatMap(O=>[[O-.36,.8,Ht-1.1],[O+.36,.8,Ht-1.1]])),B(new $t(.7,.4,.1),tt,Jt.map(O=>[O,1.35,Ht-1.1])),Jt.forEach(O=>Ct(O-.5,O+.5,Ht-1,Ht+1,1.4));let re=[193.5,197,200.5];B(new $t(.4,.35,1),Q,re.map(O=>[O,.18,18.6])),B(new $t(.5,.12,1.2),tt,re.map(O=>[O,.5,18.6])),re.forEach(O=>Ct(O-.3,O+.3,18,19.2,.6)),B(new $t(.1,2.4,.1),Q,[[202.9,1.2,19.4],[204.1,1.2,19.4]]),B(new $t(.42,1.2,.24),tt,[[203.5,.6,19.4]]),Ct(202.6,204.4,19,19.8,2.4);let Qt=new Be({color:16769712});B(new $t(12.5,.1,.45),Qt,[[198.25,3.9,13],[198.25,3.9,20]]);let ye=[];for(let O of[193,198,203])for(let q of[13.5,16.5,19.5])ye.push([O,3.985,q,Math.PI/2,0]);B(new mr(.16,8),Qt,ye);let Ee=new ji(16767398,30,16,2);Ee.position.set(198.25,3.4,16.5),n.add(Ee);let _e=new It(new ke(14.5,3.4),new mt({color:3361114,roughness:.1,metalness:.3}));_e.position.set(198.5,2.5,22.04),n.add(_e),B(new $t(.1,3.4,.06),u,[191.8,194.8,197.8,200.8,203.8].map(O=>[O,2.5,22.07]));let Xe=new mt({color:9426672,roughness:.2});B(new Pn(Sl(new we,1,.5,8)),Xe,[[203,.096,31,-Math.PI/2,0],[217,.096,31,-Math.PI/2,0]]),B(new $t(27.6,.01,.1),new mt({color:15267064,roughness:.4}),[29,31,33].map(O=>[210,.095,O]));let Fe=new It(new $t(28,.85,.02),new mt({color:13625845,transparent:!0,opacity:.22,roughness:.05,metalness:.2}));Fe.position.set(210,.52,35.6),n.add(Fe);let ze=document.createElement("canvas");ze.width=ze.height=512;let pe=ze.getContext("2d");pe.fillStyle="#d8c7a4",pe.fillRect(0,0,512,512);let He=(O,q,ft)=>{pe.beginPath();for(let xt=0;xt<16;xt++){let ut=Math.PI/2+xt/16*Math.PI*2,Tt=xt%2===0?O:q,Vt=256+Math.cos(ut)*Tt,At=256+Math.sin(ut)*Tt;xt===0?pe.moveTo(Vt,At):pe.lineTo(Vt,At)}pe.closePath(),ft?pe.fill():pe.stroke()};pe.fillStyle="#c9ad84",He(250,150,!0),pe.strokeStyle="#7a5a3a",pe.lineWidth=8,He(250,150,!1),He(190,114,!1),pe.fillStyle="#b08a5e",He(120,72,!0);let L=new Ae(ze);L.colorSpace=ue,L.repeat.set(1/7.2,1/7.2),L.offset.set(.5,.5);let Z=new It(new Pn(Sl(new we,3.6,2.16,8)),new mt({map:L,roughness:.7}));Z.rotation.x=-Math.PI/2,Z.position.set(210,.075,41),Z.receiveShadow=!0,n.add(Z);let rt=[[192.3,39.5],[228.3,39.5],[195.5,43.5],[224.5,43.5]];B(new Re(.18,.28,6,8),new mt({color:9071178,roughness:.9}),rt.map(([O,q])=>[O,3,q]));let st=[];for(let[O,q]of rt)for(let ft=0;ft<7;ft++){let xt=ft/7*Math.PI*2,ut=.5,Tt=Math.cos(ut)*Math.sin(xt),Vt=-Math.sin(ut),At=Math.cos(ut)*Math.cos(xt);st.push([O+Tt*1.6,6.2+Vt*1.6,q+At*1.6,ut,xt])}let y=new we;y.moveTo(0,-1.6),y.bezierCurveTo(.45,-.7,.45,.7,0,1.6),y.bezierCurveTo(-.45,.7,-.45,-.7,0,-1.6);let N=new Pn(y);N.rotateX(-Math.PI/2),B(N,new mt({color:4160826,roughness:.8,side:Me}),st);let G=new mt({color:3107636,roughness:.9});B(new $t(.8,.9,8.5),G,[[190.8,.45,31]]),B(new $t(32,.9,.8),G,[[210,.45,47.6]])}let xe=[[5,6,26],[5,7,28],[3,9,26],[4,6,28],[1,9,28],[1,7,26],[2,8,26],[3,8,28],[4,8,26]],oe=[[3,1],[2,1],[1,2],[1,3],[1,4],[4,5],[5,5],[4,4],[4,3],[4,2],[3,3],[2,3]],ee=(b,B)=>xe.find(([Q,tt])=>Q===b&&tt===B),Zt=(b,B)=>oe.some(([Q,tt])=>Q===b&&tt===B);{let b=at(4,0);qt(270-1.2,270+1.2,ot.z0+ot.t+4,b.z1),Lt(b.x0,b.x1,b.z0,b.z1);let B=new It(new Pn(Rr(new we,3.5,8,Math.PI/8)),C);B.rotation.x=-Math.PI/2,B.position.set(270,.09,b.z0+24),B.receiveShadow=!0,n.add(B);let Q=Rr(new we,3.9,8,Math.PI/8);Q.holes.push(Rr(new Zn,3.5,8,Math.PI/8));let tt=new It(new fn(Q,{depth:.3,bevelEnabled:!1}),u);tt.rotation.x=-Math.PI/2,tt.position.set(270,0,b.z0+24),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt),Et(b.x0+5,b.z0+9),Et(b.x1-5,b.z0+9),Et(b.x0+5,b.z1-5),Et(b.x1-5,b.z1-5),pt(265,b.z0+6),pt(275,b.z0+6)}{let b=at(1,10);Lt(b.x0,b.x1,b.z0,b.z1),qt(90-1.2,90+1.2,b.z0,ot.z1-ot.t-4),Et(b.x0+5,b.z0+5),Et(b.x1-5,b.z0+5),Et(b.x0+5,b.z1-5),Et(b.x1-5,b.z1-5),pt(b.x1-2,b.z1-2)}{let b=at(4,7);qt(b.x0+4,b.x1-4,b.z0+4,b.z1-4),Et(b.x0+3,b.z1-3),Et(b.x1-3,b.z1-3),pt(b.x0+2,b.z0+2)}{let b=at(2,9);nt(b.x0+12,b.x0+28,b.z0+10,b.z0+22),Et(b.x0+4,b.z0+4),Et(b.x1-4,b.z1-4),Et(b.x1-4,b.z0+4),pt(b.x0+2,b.z1-2),pt(b.x1-2,b.z0+2)}{let b=at(5,0);dt(b.x0+2,b.x1-2,b.z0+2,b.z1-2,12,u,!0),pt(b.x0+1,b.z1-1)}{let b=at(5,9);dt(b.x0+2,b.x1-2,b.z0+2,b.z0+26,9,$,!1),Lt(b.x0,b.x1,b.z0+27,b.z1),Et(b.x0+4,b.z1-4),Et(b.x1-4,b.z1-4),pt(b.x0+2,b.z1-2)}{let b=at(5,8);dt(b.x0+6,b.x1-6,b.z0+6,b.z1-6,8,u,!1),pt(b.x1-2,b.z1-2)}for(let[b,B]of[[[1,5],[2,5]],[[1,6],[2,6]],[[3,5],[3,6]]]){let Q=at(...b),tt=at(...B),et=Math.min(Q.x0,tt.x0)+8,z=Math.max(Q.x1,tt.x1)-8,lt=Math.min(Q.z0,tt.z0)+8,ht=Math.max(Q.z1,tt.z1)-8,gt=[26,27,28][(b[0]+b[1])%3];I(et,z,lt,ht,gt*3.1,{floors:gt}),Et(Q.x0+4,Q.z0+4),pt(Q.x0+2,Q.z1-2)}let kt=new Set(["1,0","2,0","3,0","2,10","2,4","3,2","3,4","4,0","1,10","4,7","2,9","4,9","5,0","5,9","5,8","1,5","2,5","1,6","2,6","3,5","3,6"]);for(let[b,B]of wl){if(kt.has(`${b},${B}`))continue;let Q=at(b,B),tt=ee(b,B);if(tt||Zt(b,B)){let et=tt?tt[2]:[26,27,28][(b+B)%3];I(Q.x0+8,Q.x1-8,Q.z0+8,Q.z1-8,et*3.1,{floors:et}),Et(Q.x0+4,Q.z0+4),Et(Q.x1-4,Q.z1-4),pt(Q.x0+2,Q.z1-2)}else Et(Q.x0+5,Q.z0+5),Et(Q.x1-5,Q.z1-5),pt(Q.x0+2,Q.z1-2)}{let b=at(4,9),B=(b.x0+b.x1)/2,Q=b.z0+9.94,tt=Q+20.12;ct(B-1.52,B+1.52,Q,tt,new mt({color:14073996,roughness:1}),.07);for(let et of[Q+1.22,tt-1.22])ct(B-1.6,B+1.6,et-.04,et+.04,E,.08);Et(b.x0+5,b.z0+5),Et(b.x1-5,b.z1-5),pt(b.x0+2,b.z1-2)}{let b={"C-1":[[3,1]],"C-2":[[2,1]],"C-3":[[1,2]],"C-4":[[1,3]],"C-5":[[1,4]],"C-6":[[1,5],[2,5]],"C-7":[[1,6],[2,6]],"C-8":[[3,5],[3,6]],"C-9":[[4,5]],"C-10":[[5,5]],"C-11":[[4,4]],"C-12":[[4,3]],"C-13":[[4,2]],"C-14":[[3,3]],"C-15":[[2,3]],"P-1":[[4,8]],"P-2":[[3,8]],"P-3":[[2,8]],"P-4":[[1,7]],"P-5":[[1,9]],"P-6":[[3,9]],"P-7":[[4,6]],"P-8":[[5,6]],"P-9":[[5,7]]},B=new mt({color:4086382,roughness:.15,metalness:.3}),Q=new mt({color:11570490,roughness:.4,metalness:.6});for(let[tt,et]of Object.entries(b)){let z=et.map(([pe,He])=>at(pe,He)),lt=Math.min(...z.map(pe=>pe.x0))+8,ht=Math.max(...z.map(pe=>pe.x1))-8,gt=Math.max(...z.map(pe=>pe.z1))-8,wt=(lt+ht)/2,zt=gt+2.5,Ht=new It(new $t(14,6.4,5),B);Ht.position.set(wt,3.2,zt),Ht.castShadow=!0,Ht.receiveShadow=!0,n.add(Ht),Ct(wt-7,wt+7,gt,gt+5,6.4);for(let pe of[-6.4,6.4]){let He=new It(new Re(.4,.4,6.8,10),u);He.position.set(wt+pe,3.4,zt+2.2),He.castShadow=!0,n.add(He)}let Jt=new It(new $t(15,.5,6),u);Jt.position.set(wt,7.05,zt+.5),Jt.castShadow=!0,Jt.receiveShadow=!0,n.add(Jt);let re=wt+9.2,Qt=new It(new Re(.07,.07,3.5,6),v);Qt.position.set(re,1.75,zt),Qt.castShadow=!0,n.add(Qt);let ye=new It(new $t(2.6,.06,.06),v);ye.position.set(re+1.3,3.47,zt),n.add(ye);let Ee=document.createElement("canvas");Ee.width=512,Ee.height=192;let _e=Ee.getContext("2d");_e.fillStyle="#1b1f25",_e.fillRect(0,0,512,192),_e.strokeStyle="#e9c46a",_e.lineWidth=10,_e.strokeRect(5,5,502,182),_e.fillStyle="#d9d2bf",_e.textAlign="center",_e.textBaseline="middle",_e.font="bold 34px sans-serif",_e.fillText(tt[0]==="C"?"CARNESIA":"PAEONIA",256,56),_e.fillStyle="#ffffff",_e.font="bold 84px sans-serif",_e.fillText(tt,256,130);let Xe=new Ae(Ee);Xe.colorSpace=ue;let Fe=new mt({map:Xe,roughness:.5}),ze=new It(new $t(2.4,.9,.08),[Q,Q,Q,Q,Fe,Fe]);ze.position.set(re+1.2,2.95,zt),ze.castShadow=!0,n.add(ze)}}if(k.length){let b=k.length,B=new ve(new Re(.07,.09,4.2,6),v,b),Q=new ve(new $t(.8,.18,.35),d,b);k.forEach(([tt,et],z)=>{H.makeTranslation(tt,2.1,et),B.setMatrixAt(z,H),H.makeTranslation(tt,4.3,et),Q.setMatrixAt(z,H)}),B.castShadow=!0,Q.castShadow=!0,n.add(B,Q)}}var Hy=60,oa=440;var jf=13228259,Gs={lampMat:null,shopGlowMat:null},Le={L:null};function En(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var In=[],kn=[],$f=[15919832,13220250,10135218,11885130,14275267,14926723,9417640,10978682,7307153],Kf=[16777215,15984860,15127485],Qf={old:[["old",.35],["shopping",.2],["house",.2],["apartment",.25]],core:[["office",.45],["hotel",.15],["shopping",.15],["apartment",.25]],market:[["shopping",.3],["old",.15],["apartment",.35],["house",.2]],residential:[["house",.4],["apartment",.5],["shopping",.1]],industrial:[["industrial",.6],["old",.2],["shopping",.2]]};function Cr(n,t,e=1,i=1){let s=document.createElement("canvas");s.width=s.height=n,t(s.getContext("2d"),n);let r=new Ae(s);return r.wrapS=r.wrapT=Mn,r.repeat.set(e,i),r.colorSpace=ue,r.anisotropy=4,r}function Tl(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function Al(n,t,e,i,s,r){for(let o=0;o<r;o++){let a=Math.round(i+(e()-.5)*s);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(e()*t,e()*t,2,2)}}function By(n,t,e){let r=new ke(1200,1200,150,150);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=[];for(let l=0;l<o.count;l++){let h=o.getX(l),f=o.getZ(l);o.setY(l,he(h,f));let u=t.inside(h,f,-4)?[1,1,1]:[.55,.7,.42];a.push(u[0],u[1],u[2])}r.setAttribute("color",new jt(a,3)),r.computeVertexNormals();let c=new It(r,e);c.receiveShadow=!0,n.add(c)}function td(n){let t=mf();Le.L=t;let e=En(20260612),i=En(99),s=new $t(1,1,1),r=new le,o=new le,a=new F(0,1,0),c=(L,Z,rt)=>{let st=Math.cos(L.a),y=Math.sin(L.a);return{x:L.wx+Z*st-rt*y,z:L.wz+Z*y+rt*st}},l=(L,Z,rt,st,y,N,G,O=!0)=>{let q=new It(s,G);return q.scale.set(rt-Z,N,y-st),q.position.set((Z+rt)/2,N/2,(st+y)/2),q.castShadow=O,q.receiveShadow=!0,L.add(q),q},h=(L,Z,rt,st,y,N)=>{let G=(Z+rt)/2,O=(st+y)/2,q=c(L,G,O),ft=[c(L,Z,st),c(L,rt,st),c(L,rt,y),c(L,Z,y)],xt=ft.map(Tt=>Tt.x),ut=ft.map(Tt=>Tt.z);In.push({cx:q.x,cz:q.z,hu:(rt-Z)/2,hv:(y-st)/2,a:L.a,h:N,x0:Math.min(...xt),x1:Math.max(...xt),z0:Math.min(...ut),z1:Math.max(...ut)})},f=Cr(128,(L,Z)=>{L.fillStyle="#4a4e55",L.fillRect(0,0,Z,Z),Al(L,Z,i,80,70,1400)},1,1),d=Cr(128,(L,Z)=>{L.fillStyle="#bfc4c9",L.fillRect(0,0,Z,Z),Al(L,Z,i,185,40,500),L.strokeStyle="#9ba2a9",L.lineWidth=3;for(let rt=0;rt<=Z;rt+=Z/2)L.beginPath(),L.moveTo(rt,0),L.lineTo(rt,Z),L.stroke(),L.beginPath(),L.moveTo(0,rt),L.lineTo(Z,rt),L.stroke()},1,1),u=Cr(128,(L,Z)=>{L.fillStyle="#4f8f4a",L.fillRect(0,0,Z,Z),Al(L,Z,i,110,90,1600)},1,1),g=Cr(128,(L,Z)=>{L.fillStyle="#ffffff",L.fillRect(0,0,Z,Z),L.fillStyle="#c9c9c9",L.fillRect(0,Z-6,Z,6);let rt=26,st=22,y=76,N=62,G=L.createLinearGradient(0,st,0,st+N);G.addColorStop(0,"#3e5a72"),G.addColorStop(1,"#16222e"),L.fillStyle="#e8e8e8",L.fillRect(rt-4,st-4,y+8,N+8),L.fillStyle=G,L.fillRect(rt,st,y,N),L.fillStyle="rgba(255,255,255,0.18)",L.fillRect(rt+6,st+4,18,N-8),L.fillStyle="#d9d9d9",L.fillRect(rt-6,st+N+4,y+12,4)},1,1),x=new mt({map:Tl(u,60,60),roughness:1}),p=new mt({map:Tl(d,70,70),vertexColors:!0,roughness:.95}),m=new mt({map:f,roughness:.9}),M=new Be({color:15913546}),_=new mt({color:7031339,roughness:1}),w=[3112250,4033087,2780724].map(L=>new mt({color:L,roughness:.9,flatShading:!0})),C=new mt({color:16053492,roughness:.7}),R=new mt({color:13840175,roughness:.6}),E=new mt({color:2902622,roughness:.2,metalness:.3}),A=new mt({color:15527148,roughness:.9}),v=new mt({color:13883355,roughness:.8}),S=new mt({color:15722194,roughness:.75}),D=new mt({color:9076595,roughness:.8}),X=new mt({color:15328474,roughness:.35}),$=new mt({color:15854296,roughness:.6}),P=document.createElement("canvas");P.width=256,P.height=128;let U=P.getContext("2d");U.fillStyle="#ffffff",U.fillRect(0,6,256,14),U.fillRect(0,106,256,14);for(let L=4;L<256;L+=16)U.fillRect(L,20,5,86);let H=new Ae(P);H.colorSpace=ue;let Y=new mt({map:H,alphaTest:.5,side:Me,roughness:.6}),V=new mt({color:10508346,roughness:.7});By(n,t,p);let W=vf(n,t,{asphalt:m,kerb:v,paint:M,zebra:A});Tf(n,t);let J=W.lampSpots.filter(([L,Z])=>t.inside(L,Z,0));J.forEach(([L,Z])=>kn.push({x:L,z:Z,r:.25}));let K=new ve(new Re(.1,.14,7.5,16),new mt({color:3817286,roughness:.5,metalness:.6}),Math.max(1,J.length)),_t=new mt({color:16774358,emissive:16771504,emissiveIntensity:.4});Gs.lampMat=_t;let j=new ve(new $t(.8,.18,.35),_t,Math.max(1,J.length));J.forEach(([L,Z],rt)=>{let st=he(L,Z);r.makeTranslation(L,st+3.75,Z),K.setMatrixAt(rt,r),r.makeTranslation(L,st+7.3,Z),j.setMatrixAt(rt,r)}),K.castShadow=!0,j.castShadow=!0,n.add(K,j);let ct=document.createElement("canvas");ct.width=ct.height=128;let Pt=ct.getContext("2d"),vt=Pt.createRadialGradient(64,64,0,64,64,64);vt.addColorStop(0,"rgba(255,214,150,1)"),vt.addColorStop(.5,"rgba(255,200,120,0.35)"),vt.addColorStop(1,"rgba(255,200,120,0)"),Pt.fillStyle=vt,Pt.fillRect(0,0,128,128);let Ct=new Ae(ct);Ct.colorSpace=ue;let Lt=new Be({map:Ct,transparent:!0,depthWrite:!1,blending:xo,opacity:0});Gs.poolMat=Lt;let qt=new ke(1,1);qt.rotateX(-Math.PI/2);let Et=new ve(qt,Lt,Math.max(1,J.length));J.forEach(([L,Z],rt)=>{r.compose(new F(L,he(L,Z)+.07,Z),new Ue,new F(14,1,14)),Et.setMatrixAt(rt,r)}),n.add(Et);let Wt={neem:[],cone:[],umbrella:[]};Jf(n,{STEP:Hy,INSET:10,solids:In,trees:kn,TREE:Wt,addBox:(L,Z,rt,st,y,N,G=!0)=>{let O=new It(s,N);return O.scale.set(Z-L,y,st-rt),O.position.set((L+Z)/2,y/2,(rt+st)/2),O.castShadow=G,O.receiveShadow=!0,n.add(O),O},tiled:Tl,facade:g,grassMat:x,glassDark:E,lampMat:_t});for(let[L,Z]of W.treeSpots){if(!t.inside(L,Z,4))continue;let rt=e();Wt[rt<.5?"neem":rt<.8?"cone":"umbrella"].push([L,Z]),kn.push({x:L,z:Z,r:.5})}let k=new mt({color:16742938,roughness:.8,side:Me}),pt={tanks:[],acs:[],signs:[],stalls:[]},at=[],St=[],dt=[],Xt=[],Ut=[],I=[],T=(L,Z,rt,st,y)=>{for(let N of[-L.hv,L.hv]){let G=c(L,0,N+Math.sign(N)*(st/2-.02));y.push([G.x,Z,G.z,-L.a,2*L.hu,rt,st])}for(let N of[-L.hu,L.hu]){let G=c(L,N+Math.sign(N)*(st/2-.02),0);y.push([G.x,Z,G.z,Math.PI/2-L.a,2*L.hv,rt,st])}},nt=[],Mt=[],ot=(L,Z,rt,st,y,N,G,O,q)=>{let ft=c(L,Z,rt);nt.push([ft.x,st,ft.z,y,N,G,O,q])},yt={front:(L,Z,rt)=>c(L,Z,-L.hv-rt),back:(L,Z,rt)=>c(L,Z,L.hv+rt),left:(L,Z,rt)=>c(L,-L.hu-rt,Z),right:(L,Z,rt)=>c(L,L.hu+rt,Z)},Gt=(L,Z,rt,st,y,N,G,O,q)=>{let ft=yt[Z](L,rt,st),xt=Z==="front"||Z==="back";Ut.push([ft.x,y,ft.z,xt?-L.a:Math.PI/2-L.a,N,G,O,q])},Nt=[11840926,10854289,12893613],Bt=[3883592,3093819,3883592],Yt=(L,Z,rt,st,y,N,G)=>{let O=Nt[Math.floor(G()*Nt.length)],q=Bt[Math.floor(G()*Bt.length)];Gt(L,Z,rt,N/2,st,y,.2,N,O),Gt(L,Z,rt-y/2+.05,N/2,st+.55,.1,.9,N,O),Gt(L,Z,rt+y/2-.05,N/2,st+.55,.1,.9,N,O),Gt(L,Z,rt-y*.3,N*.35,st-.21,.22,.22,N*.7,O),Gt(L,Z,rt+y*.3,N*.35,st-.21,.22,.22,N*.7,O),B.shadeFace(L,Z,rt-y/2,rt+y/2,st-L.base+.1,st-L.base+.9,.4,0);let ft=yt[Z](L,rt,N-.04),xt=Z==="front"||Z==="back";I.push([ft.x,st+.55,ft.z,xt?-L.a:Math.PI/2-L.a,y,.9,q])},ie=(L,Z,rt,st)=>{for(let y of[-1,1])for(let N of[-1,1]){let G=c(L,y*L.hu,N*L.hv);Ut.push([G.x,(Z+rt)/2,G.z,-L.a,.8,rt-Z,.8,st])}},bt=(L,Z,rt,st,y,N=!1)=>{let{hu:G,hv:O}=Z,q=Z.base+st;if(rt==="apartment"&&y()<.3){let Tt=(y()*2-1)*(G-3.2);N||Tr(L,Tt-2,Tt+2,-O-1.2,-O,0,st-.5,b.styles.barePlaster,16777215,.85)}if(y()<(rt==="old"?.4:.35)){Mt.push([Z.wx,q,Z.wz,-Z.a-Math.PI/2,2*O,Math.min(4,O*.5),2*G]);return}let ft=.35,xt=.9,ut=13222580;if(rt==="apartment"&&(ot(Z,0,O-ft/2,q+xt/2,-Z.a,2*G,xt,ft,ut),ot(Z,0,-O+ft/2,q+xt/2,-Z.a,2*G,xt,ft,ut),ot(Z,G-ft/2,0,q+xt/2,Math.PI/2-Z.a,2*O,xt,ft,ut),ot(Z,-G+ft/2,0,q+xt/2,Math.PI/2-Z.a,2*O,xt,ft,ut)),y()<.5){let Tt=(y()*2-1)*(G-3),Vt=(y()*2-1)*(O-3);ot(Z,Tt,Vt,q+1.3,-Z.a,2.6,2.6,2.6,14275267)}rt==="apartment"&&st>=24&&y()<.5&&ot(Z,0,0,q+2.5,-Z.a,Math.max(2,2*G-7),5,Math.max(2,2*O-7),13617078)},xe=[12597547,3050327,15105570,2912176,15921906],oe=[["SHARMA MEDICAL","#c62828","#ffffff"],["GUPTA SWEETS","#ef6c00","#4e1d00"],["NEW STAR TAILORS","#2e7d32","#ffffff"],["MOBILE & REPAIR","#1565c0","#ffffff"],["KRISHNA DHABA","#f9a825","#3e2000"],["SHIV CHAI","#5d4037","#ffd54f"],["PHOTOSTAT","#f5f5f5","#111111"],["HAIR CUT SALON","#6a1b9a","#ffffff"],["COMPUTER CLASSES","#00838f","#ffffff"],["DR. AGARWAL CLINIC","#ffffff","#1565c0"]],ee=(L,Z,rt)=>{let st=document.createElement("canvas");st.width=512,st.height=180;let y=st.getContext("2d");y.fillStyle=Z,y.fillRect(0,0,512,180),y.fillStyle=rt,y.textAlign="center",y.textBaseline="middle";let N=96;for(y.font=`bold ${N}px sans-serif`;y.measureText(L).width>480&&N>24;)N-=4,y.font=`bold ${N}px sans-serif`;y.fillText(L,256,92);let G=new Ae(st);return G.colorSpace=ue,G},Zt=L=>{let Z=kt(L);l(Z,-7.5,7.5,-7.5,7.5,.8,X),l(Z,-3.5,3.5,6,8.5,.4,X),l(Z,-5,5,-5,5,5,S),h(L,-5,5,-5,5,L.base+5);for(let N=0;N<8;N++){let G=N*Math.PI/4,O=Math.cos(G)*6.4,q=Math.sin(G)*6.4,ft=new It(new Re(.4,.45,5.5,10),$);ft.position.set(O,2.75,q),ft.castShadow=!0,Z.add(ft);let xt=c(L,O,q);kn.push({x:xt.x,z:xt.z,r:.5})}let rt=new It(new gn(4.2,28,14,0,Math.PI*2,0,Math.PI/2),S);rt.position.set(0,5,0),rt.castShadow=!0,Z.add(rt);let st=new It(new Re(.05,.05,3,6),D);st.position.set(0,10.7,0),Z.add(st);let y=new It(new ke(1.4,.9),k);y.position.set(.75,11.6,0),Z.add(y)},kt=L=>{let Z=new Qe;return Z.position.set(L.wx,L.base,L.wz),Z.rotation.y=-L.a,n.add(Z),Z},b=Xf(g);b.styles=Bf();let B=Gf(b.styles);b.walls=B;let Q=En(5150),tt=En(7331),et=En(4417);for(let L of t.lots){let Z=Math.cos(L.a),rt=Math.sin(L.a);L.wx=L.ox+L.cu*Z-L.cv*rt,L.wz=L.oz+L.cu*rt+L.cv*Z;let st=[[-L.hu,-L.hv],[L.hu,-L.hv],[L.hu,L.hv],[-L.hu,L.hv]].map(([y,N])=>c(L,y,N));L.base=Math.min(he(L.wx,L.wz),...st.map(y=>he(y.x,y.z)))}for(let L of t.lots){if(L.kind==="hospital"){let At=kt(L),Dt=Ze.half;l(At,-Dt,Dt,-Dt,Dt,Ze.h,C),l(At,-2,2,-Dt-.25,-Dt+.05,3,R,!1),l(At,-.8,.8,-Dt-.3,-Dt+.1,6,R,!1),h(L,-Dt,Dt,-Dt,Dt,L.base+Ze.h);continue}if(L.kind==="temple"){Zt(L);continue}if(L.park){let At=kt(L),Dt=new It(new ke(L.hu*2,L.hv*2),x);Dt.rotation.x=-Math.PI/2,Dt.position.set(0,.04,0),Dt.receiveShadow=!0,At.add(Dt);for(let ne=0;ne<7;ne++){let fe=(e()*2-1)*(L.hu-3),se=(e()*2-1)*(L.hv-3),ae=c(L,fe,se);Wt.neem.push([ae.x,ae.z]),kn.push({x:ae.x,z:ae.z,r:.5})}continue}let Z=Qf[L.district]||Qf.residential,rt=e(),st=Z[Z.length-1][0],y=0;for(let[At,Dt]of Z)if(y+=Dt,rt<y){st=At;break}let N=L.hu,G=L.hv,O=st==="house"?6+Math.floor(e()*3)*1.5:st==="office"?36+Math.floor(e()*5)*6:st==="hotel"?24+Math.floor(e()*3)*3:st==="shopping"?10+Math.floor(e()*2)*2:st==="industrial"?7+Math.floor(e()*2)*1.5:st==="old"?13+Math.floor(e()*2)*3:8+Math.floor(e()*9)*4,q=kt(L),ft=[0,-1],xt=st==="apartment"&&O>=24&&N>5&&G>5&&et()<.5,ut=xt?Ne*Math.floor((O-2*Ne)/Ne):O,Tt=xt?{...L,hu:N-2.2,hv:G-2.2}:L;if(st!=="house"&&st!=="apartment"){if(qf(q,b,st,{x0:-N,x1:N,z0:-G,z1:G,h:O,front:ft},Q),st==="hotel"||st==="old")for(let At=1;At*Ne<O-1;At++)T(L,L.base+At*Ne,.22,.3,dt);st==="hotel"&&T(L,L.base+O-.45,.9,.36,Xt)}else{let At=$f[Math.floor(e()*$f.length)],Dt=tt()<.4,ne=Dt?Kf[Math.floor(tt()*Kf.length)]:At,fe={nU:Math.max(1,Math.floor(2*N/4)),nV:Math.max(1,Math.floor(2*G/4))};if(B.body(L,N,G,0,ut,Dt?"brick":"plaster",ne,et,fe),xt&&B.body(L,Tt.hu,Tt.hv,ut,O,Dt?"brick":"plaster",ne,et,fe),st==="apartment"){T(Tt,L.base+O-.45,.9,.36,Xt);for(let se=1;se*Ne<O-1;se++)T(se*Ne>ut?Tt:L,L.base+se*Ne,.22,.3,dt)}if(st==="house"){let se=2*N,ae=new we;ae.moveTo(-se/2-.6,0),ae.lineTo(se/2+.6,0),ae.lineTo(0,3.2),ae.closePath();let ce=new It(new fn(ae,{depth:2*G,bevelEnabled:!1}),V);ce.position.set(0,O,-G),ce.castShadow=!0,ce.receiveShadow=!0,q.add(ce)}}if(h(L,-N,N,-G,G,L.base+O),st==="apartment"){let At=[14998731,14275784,15788760][Math.floor(et()*3)];if(ie(L,L.base,L.base+(xt?ut:O),At),xt&&ie(Tt,L.base+ut,L.base+O,At),et()<.4){let fe=xt?ut:O,se=et()<.5?-1:1;Gt(L,"front",se*(N-1),.12,L.base+fe/2,.14,fe,.14,10133668)}let Dt=Math.max(1,Math.floor(2*N/4)),ne=Math.max(1,Math.floor(2*G/4));for(let fe=1;fe*Ne<O-1;fe++){let se=L.base+fe*Ne,ae=xt&&fe*Ne>ut?Tt:L;for(let ce=0;ce<Dt;ce++)if(e()<.3){let te=-ae.hu+(ce+.5)*2*ae.hu/Dt,pn=Math.min(3.2,2*ae.hu/Dt-.8);pn>=1.6&&(Yt(ae,"front",te,se,pn,1.3,et),Yt(ae,"back",te,se,pn,1.3,et))}for(let ce=0;ce<ne;ce++)if(e()<.3){let te=-ae.hv+(ce+.5)*2*ae.hv/ne,pn=Math.min(3.2,2*ae.hv/ne-.8);pn>=1.6&&(Yt(ae,"left",te,se,pn,1.3,et),Yt(ae,"right",te,se,pn,1.3,et))}}e()<.6&&St.push({lot:L,u:0,w:Math.min(12,2*N-2),c:Math.floor(e()*xe.length),base:L.base})}if((st==="apartment"||st==="old")&&bt(q,Tt,st,O,tt,xt),st!=="house"&&at.push({lot:xt?Tt:L,y:L.base+O}),e()<.6){let At=c(L,-N+2+e()*(2*N-4),-G+2+e()*(2*G-4));pt.tanks.push([At.x,L.base+O,At.z,e()<.5?0:1])}for(let At=1;At*3.2<O-2;At++)if(e()<.3){let Dt=Math.floor(e()*4),ne=L.base+At*3.2+1.6,fe,se,ae;Dt===0?(fe=-N+1+e()*(2*N-2),se=-G-.25,ae=0):Dt===1?(fe=-N+1+e()*(2*N-2),se=G+.25,ae=0):Dt===2?(fe=-N-.25,se=-G+1+e()*(2*G-2),ae=Math.PI/2):(fe=N+.25,se=-G+1+e()*(2*G-2),ae=Math.PI/2);let ce=c(L,fe,se);pt.acs.push([ce.x,ne,ce.z,ae-L.a])}if((st==="apartment"||st==="shopping"||st==="old"||st==="house")&&e()<.55){let At=c(L,(e()*2-1)*(N-1.5),-G-.1);pt.signs.push([At.x,At.z,Math.min(12,2*N-2),Math.floor(e()*oe.length),L.base+3.5,Math.PI-L.a])}if(e()<.2){let At=c(L,(e()*2-1)*(N-3),-G-2.2);pt.stalls.push([At.x,At.z,-L.a])}}let z=new mt({color:2902622,roughness:.2,metalness:.3,emissive:16758886,emissiveIntensity:0});Gs.shopGlowMat=z;let lt=new ve(s,z,Math.max(1,St.length)),ht=new ve(s,new mt({color:16777215,roughness:.8}),Math.max(1,St.length)),gt=new Ue;if(St.forEach((L,Z)=>{let rt=c(L.lot,L.u,-L.lot.hv-.12),st=c(L.lot,L.u,-L.lot.hv-.7);gt.setFromAxisAngle(a,-L.lot.a),r.compose(new F(rt.x,L.base+1.1,rt.z),gt,new F(L.w,2.2,.1)),lt.setMatrixAt(Z,r),r.compose(new F(st.x,L.base+2.4,st.z),gt,new F(L.w+.4,.12,1.2)),ht.setMatrixAt(Z,r),ht.setColorAt(Z,new Ft(xe[L.c]))}),lt.castShadow=!0,ht.castShadow=!0,n.add(lt,ht),B.build(n),Gs.windowMat=B.litMat,wf(n,t,St),bf(n,at),Ut.length){let L=new ve(s,new mt({color:16777215,roughness:.8}),Ut.length);Ut.forEach(([Z,rt,st,y,N,G,O,q],ft)=>{gt.setFromAxisAngle(a,y),r.compose(new F(Z,rt,st),gt,new F(N,G,O)),L.setMatrixAt(ft,r),L.setColorAt(ft,new Ft(q))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(I.length){let L=new ve(new ke(1,1),Y,I.length);I.forEach(([Z,rt,st,y,N,G,O],q)=>{gt.setFromAxisAngle(a,y),r.compose(new F(Z,rt,st),gt,new F(N,G,1)),L.setMatrixAt(q,r),L.setColorAt(q,new Ft(O))}),L.receiveShadow=!0,n.add(L)}let wt=(L,Z)=>{if(!L.length)return;let rt=new ve(s,Z,L.length);L.forEach(([st,y,N,G,O,q,ft],xt)=>{gt.setFromAxisAngle(a,G),r.compose(new F(st,y,N),gt,new F(O,q,ft)),rt.setMatrixAt(xt,r)}),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt)};if(wt(dt,new mt({color:15130573,roughness:.85})),wt(Xt,new mt({color:13879990,roughness:.8})),nt.length){let L=new ve(s,new mt({color:16777215,roughness:.85}),nt.length);nt.forEach(([Z,rt,st,y,N,G,O,q],ft)=>{gt.setFromAxisAngle(a,y),r.compose(new F(Z,rt,st),gt,new F(N,G,O)),L.setMatrixAt(ft,r),L.setColorAt(ft,new Ft(q))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(Mt.length){let L=new we;L.moveTo(-.5,0),L.lineTo(.5,0),L.lineTo(0,1),L.closePath();let Z=new fn(L,{depth:1,bevelEnabled:!1});Z.translate(0,0,-.5);let rt=new ve(Z,V,Mt.length);Mt.forEach(([st,y,N,G,O,q,ft],xt)=>{gt.setFromAxisAngle(a,G),r.compose(new F(st,y,N),gt,new F(O,q,ft)),rt.setMatrixAt(xt,r)}),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt)}let zt={neem:{trunk:3.6,crown:7.4,r:[4.2,3.3,4.2],blobs:26,w:3.6,h:3.6,palette:["#2f7d3a","#3d8a3f","#2a6e34","#4a9a3e","#5aa84a"]},cone:{trunk:1.8,crown:5.8,r:[1.6,4,1.6],blobs:18,w:2,h:3.4,palette:["#245c2e","#1f5227","#2b6a36","#1a4a24"]},umbrella:{trunk:3,crown:6.6,r:[5,1.6,5],blobs:28,w:3.4,h:3.4,palette:["#2f7d3a","#3d8a3f","#4a9a3e"],flowers:["#d9542b","#e8762d","#c0392b","#f0a040"]}},Ht=(L,Z)=>{let rt=En(Z);return Cr(256,(st,y)=>{for(let N=0;N<120;N++){let G=rt()*y,O=rt()*y,q=rt()*Math.PI*2,ft=18+rt()*16;st.save(),st.translate(G,O),st.rotate(q),st.fillStyle=L.palette[Math.floor(rt()*L.palette.length)],st.beginPath(),st.moveTo(0,0),st.quadraticCurveTo(ft*.5,-ft*.42,ft,0),st.quadraticCurveTo(ft*.5,ft*.42,0,0),st.fill(),st.restore()}if(L.flowers)for(let N=0;N<50;N++)st.fillStyle=L.flowers[Math.floor(rt()*L.flowers.length)],st.beginPath(),st.arc(rt()*y,rt()*y,3+rt()*3,0,Math.PI*2),st.fill()})},Jt=En(5577),re=[[1,1,1],[.9,1.08,.82],[.78,.95,.8],[1.06,1,.8],[.95,.86,.72],[.84,1,.9]],Qt=new Ue,ye=new Yn,Ee=new F(1,1,1),_e={neem:11,cone:22,umbrella:33};for(let L of["neem","cone","umbrella"]){let Z=zt[L],rt=Wt[L];if(!rt.length)continue;let st=new ve(new Re(.22,.32,1,7),_,rt.length),y=new ve(new ke(Z.w,Z.h),new mt({map:Ht(Z,_e[L]),alphaTest:.4,side:Me,roughness:.8}),rt.length*Z.blobs),N=0;rt.forEach(([G,O],q)=>{let ft=he(G,O),xt=.78+Jt()*.5,ut=re[Math.floor(Jt()*re.length)],Tt=new F(xt,xt,xt),Vt=new Ft(ut[0],ut[1],ut[2]);o.compose(new F(G,ft+Z.trunk*xt/2,O),new Ue,new F(1,Z.trunk*xt,1)),st.setMatrixAt(q,o);for(let At=0;At<Z.blobs;At++){let Dt=Math.acos(2*e()-1),ne=2*Math.PI*e(),fe=.45+.5*e();ye.set(e()*.4-.2,e()*Math.PI*2,e()*.4-.2),o.compose(new F(G+Z.r[0]*fe*xt*Math.sin(Dt)*Math.cos(ne),ft+Z.crown*xt+Z.r[1]*fe*xt*Math.cos(Dt),O+Z.r[2]*fe*xt*Math.sin(Dt)*Math.sin(ne)),Qt.setFromEuler(ye),Tt),y.setMatrixAt(N,o),y.setColorAt(N,Vt),N++}}),st.castShadow=!0,n.add(st),y.receiveShadow=!0,n.add(y)}let Xe=new ve(new Re(1.3,1.3,2.2,10),new mt({color:16777215,roughness:.55,metalness:.05}),Math.max(1,pt.tanks.length));pt.tanks.forEach(([L,Z,rt,st],y)=>{r.makeTranslation(L,Z+1.1,rt),Xe.setMatrixAt(y,r),Xe.setColorAt(y,new Ft(st?2829099:3043248))}),Xe.castShadow=!0,n.add(Xe);let Fe=new ve(new $t(.9,.6,.5),new mt({color:15001578,roughness:.6}),Math.max(1,pt.acs.length));pt.acs.forEach(([L,Z,rt,st],y)=>{gt.setFromAxisAngle(a,st),r.compose(new F(L,Z,rt),gt,new F(1,1,1)),Fe.setMatrixAt(y,r)}),Fe.castShadow=!0,n.add(Fe),oe.forEach(([L,Z,rt],st)=>{let y=pt.signs.filter(G=>G[3]===st);if(!y.length)return;let N=new ve(new ke(1,1),new mt({map:ee(L,Z,rt),roughness:.7}),y.length);y.forEach(([G,O,q,,ft,xt],ut)=>{gt.setFromAxisAngle(a,xt),r.compose(new F(G,ft+0,O),gt,new F(q,1.8,1)),N.setMatrixAt(ut,r)}),n.add(N)});let ze=new ve(new $t(1.6,1.3,2.2),new mt({color:10133670,roughness:.5,metalness:.3}),Math.max(1,pt.stalls.length)),pe=new ve(new $t(2,.1,2.6),new mt({color:16777215,roughness:.8}),Math.max(1,pt.stalls.length)),He=[12597547,3050327,15921906];return pt.stalls.forEach(([L,Z,rt],st)=>{let y=he(L,Z);gt.setFromAxisAngle(a,rt),r.compose(new F(L,y+.65,Z),gt,new F(1,1,1)),ze.setMatrixAt(st,r),r.compose(new F(L,y+2.25,Z),gt,new F(1,1,1)),pe.setMatrixAt(st,r),pe.setColorAt(st,new Ft(He[st%He.length])),kn.push({x:L,z:Z,r:.9})}),ze.castShadow=!0,pe.castShadow=!0,n.add(ze,pe),{hospital:Ze,spawn:Er,start:ff,signs:pt.signs.map(L=>[L[0],L[1]])}}function Pi(n,t,e){let i=!1;for(let s of In)if(!(e>=s.h))if(s.a===void 0){let r=Math.max(s.x0,Math.min(n.x,s.x1)),o=Math.max(s.z0,Math.min(n.z,s.z1)),a=n.x-r,c=n.z-o,l=a*a+c*c;if(l>=t*t)continue;if(i=!0,l>1e-9){let h=Math.sqrt(l),f=(t-h)/h;n.x+=a*f,n.z+=c*f}else{let h=n.x-s.x0,f=s.x1-n.x,d=n.z-s.z0,u=s.z1-n.z,g=Math.min(h,f,d,u);g===h?n.x=s.x0-t:g===f?n.x=s.x1+t:g===d?n.z=s.z0-t:n.z=s.z1+t}}else{let r=Math.cos(s.a),o=Math.sin(s.a),a=n.x-s.cx,c=n.z-s.cz,l=a*r+c*o,h=-a*o+c*r,f=Math.max(-s.hu,Math.min(l,s.hu)),d=Math.max(-s.hv,Math.min(h,s.hv)),u=l-f,g=h-d,x=u*u+g*g;if(x>=t*t)continue;i=!0;let p,m;if(x>1e-9){let M=Math.sqrt(x),_=(t-M)/M;p=l+u*_,m=h+g*_}else{let M=l+s.hu,_=s.hu-l,w=h+s.hv,C=s.hv-h,R=Math.min(M,_,w,C);p=l,m=h,R===M?p=-s.hu-t:R===_?p=s.hu+t:R===w?m=-s.hv-t:m=s.hv+t}n.x=s.cx+p*r-m*o,n.z=s.cz+p*o+m*r}for(let s of kn){let r=n.x-s.x,o=n.z-s.z,a=s.r+t,c=r*r+o*o;if(c>=a*a||c<1e-9)continue;let l=Math.sqrt(c),h=(a-l)/l;n.x+=r*h,n.z+=o*h,i=!0}return Le.L?Le.L.clamp(n,3):(n.x=Math.max(-oa,Math.min(oa,n.x)),n.z=Math.max(-oa,Math.min(oa,n.z))),i}var ed=1024,aa=45,Rl=120,ky=24,Gy=9,ca={day:16773596,dusk:16757370,night:9414358},Vs={day:13624309,night:2373458,ground:7170655,groundNight:2040358},Cl={day:14673642,night:1712690,dusk:15116426},nd=n=>Math.min(1,Math.max(0,n)),Ws=new Ft;function id(n){let t=Math.PI*(n-6)/12;return new F(Math.cos(t),Math.sin(t),.45).normalize()}function sd(n,t,e,i){let s=new qo(Vs.day,Vs.ground,.8);n.add(s);let r=new Zo(ca.day,2.2);r.castShadow=!0,r.shadow.mapSize.set(ed,ed),Object.assign(r.shadow.camera,{left:-aa,right:aa,top:aa,bottom:-aa,near:1,far:320}),r.shadow.bias=-5e-4,r.shadow.normalBias=.03,n.add(r,r.target);let o=Gy,a=id(o),c=()=>{a=id(o);let l=a.y,h=nd((l+.05)/.2),f=nd(1-Math.max(l,0)/.4);r.color.set(ca.day).lerp(Ws.set(ca.dusk),f).lerp(Ws.set(ca.night),1-h),r.intensity=2.2*h,s.intensity=.22+(.8-.22)*h,s.color.set(Vs.night).lerp(Ws.set(Vs.day),h),s.groundColor.set(Vs.groundNight).lerp(Ws.set(Vs.ground),h),n.fog&&n.fog.color.set(Cl.night).lerp(Ws.set(Cl.day),h).lerp(Ws.set(Cl.dusk),f*h*.5),e.setLight({dir:a,day:h,warm:f,sunColor:r.color,fogColor:n.fog?n.fog.color:null}),i.lampMat&&(i.lampMat.emissiveIntensity=.4+(1-h)*2.6),i.shopGlowMat&&(i.shopGlowMat.emissiveIntensity=(1-h)*.9),i.windowMat&&(i.windowMat.emissiveIntensity=(1-h)*1.3),i.poolMat&&(i.poolMat.opacity=(1-h)*.6),t.toneMappingExposure=1.05+(1-h)*.12};return c(),{tick(l){o=(o+l*24/(ky*60))%24,c(),e.tick(l)},follow(l,h){r.target.position.set(l,0,h),r.position.set(l+a.x*Rl,a.y*Rl,h+a.z*Rl)},setHour(l){o=(l%24+24)%24,c()},getHour(){return o},sun:r}}function rd(n){let t=new Set;n.traverse(e=>{if(e.material)for(let i of Array.isArray(e.material)?e.material:[e.material])!i.isMeshStandardMaterial||t.has(i)||(t.add(i),i.metalness>=.4?i.envMapIntensity=1.1:i.roughness<=.35?i.envMapIntensity=.9:i.envMapIntensity=.3)})}var od=.6,Vy=.06,Ii=.04,la=2,ad=1.6,Wy=3;function Xy(n,t){let e=Math.floor(n/8)*8,i=Math.floor(t/8)*8,s=(n-e)/8,r=(t-i)/8,o=he(e,i),a=he(e+8,i),c=he(e,i+8),l=he(e+8,i+8);return(o+(a-o)*s)*(1-r)+(c+(l-c)*s)*r}function qy(n){if(n.a!==void 0){let t=Math.cos(n.a),e=Math.sin(n.a),i=(s,r)=>[n.cx+s*t-r*e,n.cz+s*e+r*t];return{c:[n.cx,n.cz],p:[i(-n.hu,-n.hv),i(n.hu,-n.hv),i(n.hu,n.hv),i(-n.hu,n.hv)]}}return{c:[(n.x0+n.x1)/2,(n.z0+n.z1)/2],p:[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]]}}function cd(n,t){let e=[],i=[],s=[],r=c=>{let l=e.length/3;for(let[h,f,d,u]of c)e.push(h,Xy(h,f)+Vy+u,f),i.push(0,0,0,d);s.push(l,l+1,l+2,l,l+2,l+3)};for(let c of t){if(c.h<1.2)continue;let{c:l,p:h}=qy(c);for(let f=0;f<4;f++){let d=h[f],u=h[(f+1)%4],g=(d[0]+u[0])/2-l[0],x=(d[1]+u[1])/2-l[1],p=Math.hypot(g,x)||1,m=g/p,M=x/p,_=u[0]-d[0],w=u[1]-d[1],C=Math.hypot(_,w)||1e-6,R=_/C,E=w/C,A=Math.max(1,Math.ceil(C/Wy));for(let X=0;X<A;X++){let $=[d[0]+_*(X/A),d[1]+w*(X/A)],P=[d[0]+_*((X+1)/A),d[1]+w*((X+1)/A)];r([[$[0],$[1],od,0],[P[0],P[1],od,0],[P[0]+m*la,P[1]+M*la,0,0],[$[0]+m*la,$[1]+M*la,0,0]]);let U=[$[0]+m*Ii,$[1]+M*Ii],H=[P[0]+m*Ii,P[1]+M*Ii];r([[U[0],U[1],.5,0],[H[0],H[1],.5,0],[H[0],H[1],0,ad],[U[0],U[1],0,ad]])}let v=Math.min(.7,C),S=[d[0]+m*Ii,d[1]+M*Ii],D=[d[0]+R*v+m*Ii,d[1]+E*v+M*Ii];r([[S[0],S[1],.35,0],[D[0],D[1],.35,0],[D[0],D[1],0,3.2],[S[0],S[1],0,3.2]])}}if(!s.length)return;let o=new be;o.setAttribute("position",new jt(e,3)),o.setAttribute("color",new jt(i,4)),o.setIndex(s);let a=new It(o,new Be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.name="contact-shade",a.renderOrder=1,n.add(a)}var Pl={};function ha(n,t,e,i,s){if(Pl[n])return Pl[n];let r=document.createElement("canvas");r.width=r.height=t,e(r.getContext("2d"),t);let o=new Ae(r);return o.wrapS=o.wrapT=Mn,o.repeat.set(i,s),o.colorSpace=ue,o.anisotropy=4,Pl[n]=o,o}function Il(){return ha("fabric",128,(n,t)=>{n.fillStyle="#f2f2f2",n.fillRect(0,0,t,t);let e=t/16;for(let i=0;i<16;i++){let s=i%2===0?.5:.22;n.fillStyle=`rgba(190,190,190,${s})`,n.fillRect(i*e,0,e*.5,t),n.fillStyle=`rgba(176,176,176,${s*.5})`,n.fillRect(0,i*e+e*.5,t,e*.5)}},6,6)}function ld(){return ha("paint",256,(n,t)=>{n.fillStyle="#f4f4f4",n.fillRect(0,0,t,t);let e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<2600;s++){let r=226+Math.floor(i()*30);n.fillStyle=`rgba(${r},${r},${r},0.5)`,n.beginPath(),n.arc(i()*t,i()*t,.6+i()*1.6,0,Math.PI*2),n.fill()}},3,3)}function hd(){return ha("glass",256,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#ffffff"),e.addColorStop(1,"#7d8e97"),n.fillStyle=e,n.fillRect(0,0,t,t),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.moveTo(t*.14,0),n.lineTo(t*.3,0),n.lineTo(t*.06,t),n.lineTo(-t*.1,t),n.closePath(),n.fill(),n.beginPath(),n.moveTo(t*.5,0),n.lineTo(t*.56,0),n.lineTo(t*.42,t),n.lineTo(t*.36,t),n.closePath(),n.fill()},1,1)}function ud(){return ha("rim",256,(n,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,t,t),n.fillStyle="#7f858c";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()},1,1)}var Ll=26,fd=8,Dl=1.8,Yy=2.8,fa=[12597547,2388387,15844367,1999945,8207512,14673641,2899536,15105570],Zy=n=>new Xo({color:n,map:ld(),roughness:.34,metalness:.15,clearcoat:1,clearcoatRoughness:.1}),Jy=new mt({color:3822950,map:hd(),roughness:.08,metalness:.6}),$y=new mt({color:1381653,roughness:.9}),Ky=new mt({color:12107462,map:ud(),roughness:.3,metalness:.8}),Qy=new mt({color:16774064,emissive:16773280,emissiveIntensity:1.6}),jy=new mt({color:7998476,emissive:16719904,emissiveIntensity:1.1}),dd=new mt({color:2105376,roughness:.7}),ua=null;function pd(n,t,e){let i=t-2*e,s=new fn(n,{depth:i,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:8,curveSegments:24});return s.translate(0,0,-i/2),s.rotateY(-Math.PI/2),s}function _d(){if(ua)return ua;let n=new we;n.moveTo(-2.1,.36),n.lineTo(-2.1,.72),n.quadraticCurveTo(-2.1,.98,-1.8,1),n.lineTo(1.55,1),n.quadraticCurveTo(2.1,.94,2.1,.62),n.lineTo(2.1,.36),n.quadraticCurveTo(2.1,.22,1.96,.22),n.lineTo(-1.96,.22),n.quadraticCurveTo(-2.1,.22,-2.1,.36);let t=new we;return t.moveTo(-1.25,.94),t.quadraticCurveTo(-.95,1.5,-.5,1.52),t.lineTo(.45,1.52),t.quadraticCurveTo(.95,1.48,1.22,.94),t.lineTo(-1.25,.94),ua={body:pd(n,1.9,.08),cabin:pd(t,1.6,.08),tyre:(()=>{let e=new Re(.4,.4,.3,48);return e.rotateZ(Math.PI/2),e})(),rim:(()=>{let e=new Re(.22,.22,.32,36);return e.rotateZ(Math.PI/2),e})(),bumper:(()=>{let e=new Zi(.11,1.5,8,24);return e.rotateZ(Math.PI/2),e})(),bar:(()=>{let e=new Zi(.1,.9,8,24);return e.rotateZ(Math.PI/2),e})(),dome:new gn(.15,28,20)},ua}var vd=64,md=[[-.95,.4,-1.3],[.95,.4,-1.3],[-.95,.4,1.3],[.95,.4,1.3]],tM=[{geo:"tyre",mat:$y,at:md,scale:[1,1,1]},{geo:"rim",mat:Ky,at:md,scale:[1,1,1]},{geo:"bumper",mat:dd,at:[[0,.36,2.12],[0,.36,-2.12]],scale:[1,1,1]},{geo:"dome",mat:dd,at:[[-.98,1.02,.5],[.98,1.02,.5]],scale:[.6,.8,1.3]},{geo:"dome",mat:Qy,at:[[-.62,.7,2.1],[.62,.7,2.1]],scale:[2,.6,.45]},{geo:"dome",mat:jy,at:[[-.62,.74,-2.1],[.62,.74,-2.1]],scale:[2,.6,.45]}],Pr=null;function eM(n){if(Pr)return;let t=_d();Pr=tM.map(e=>{let i=new ve(t[e.geo],e.mat,vd*e.at.length);i.instanceMatrix.setUsage(Zu),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,n.add(i);let s=e.at.map(([r,o,a])=>new le().compose(new F(r,o,a),new Ue,new F(...e.scale)));return{mesh:i,local:s}})}var gd=new le,xd=new le;function yd(n){if(!Pr)return;let t=Math.min(n.length,vd);for(let e=0;e<t;e++){let i=n[e];i.g.updateMatrix(),gd.copy(i.g.matrix);for(let s of Pr){let r=s.local.length;for(let o=0;o<r;o++)xd.multiplyMatrices(gd,s.local[o]),s.mesh.setMatrixAt(e*r+o,xd)}}for(let e of Pr)e.mesh.count=t*e.local.length,e.mesh.instanceMatrix.needsUpdate=!0}function nM(n,t){let e=_d(),i=new Qe,s=(o,a,c,l,h,f=1,d=1,u=1)=>{let g=new It(o,a);return g.position.set(c,l,h),g.scale.set(f,d,u),g.castShadow=!0,g.receiveShadow=!0,i.add(g),g},r=Zy(n);if(s(e.body,r,0,0,0),s(e.cabin,[Jy,r],0,0,0),t){s(e.bar,new mt({color:16777215,roughness:.4}),0,1.6,-.1);let o=s(e.dome,new Be({color:16722731}),-.35,1.68,-.1,1.2,.8,1.2),a=s(e.dome,new Be({color:2845695}),.35,1.68,-.1,1.2,.8,1.2);i.userData.lights=[o,a]}return i}function Ul(n,t,e,i,s,r){let o=t==="police";eM(n);let a=nM(o?1845299:r,o);n.add(a);let c={g:a,kind:t,x:e,z:i,h:s,v:0,hp:100,colour:r,fireCd:0,stuck:0,unstick:0,lane:0,flicker:0,p:null,s:0,dir:1,cruise:9,off:!1};return ns(c),c}function ns(n){n.g.position.set(n.x,he(n.x,n.z),n.z),n.g.rotation.y=n.h}function Md(n,t,e,i,s){e>0?n.v+=e*12*(1-Math.max(n.v,0)/Ll)*t:e<0?n.v>.5?n.v-=16*-e*t:n.v=Math.max(-fd,n.v-6*-e*t):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),3*t),s&&(n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),14*t)),n.v=Math.max(-fd,Math.min(Ll,n.v));let r=Math.min(1,Math.abs(n.v)/7)*(1-.4*Math.min(1,Math.abs(n.v)/Ll)),o=n.v<0?-1:1;n.h-=i*2.4*r*o*(s?1.5:1)*t,n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let a={x:n.x,z:n.z};Pi(a,Dl,0)&&(n.x=a.x,n.z=a.z,n.v*=.25)}function Ed(n,t){for(let e of t){if(e===n)continue;let i=n.x-e.x,s=n.z-e.z,r=Math.hypot(i,s),o=Dl*2-.4;if(r<o&&r>1e-6){let a=(o-r)/r;n.x+=i*a*.5,n.z+=s*a*.5,e.x-=i*a*.5,e.z-=s*a*.5,n.v*=.6}}}function Nl(n,t,e){if(e.a===void 0)return n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1;let i=Math.cos(e.a),s=Math.sin(e.a),r=n-e.cx,o=t-e.cz;return Math.abs(r*i+o*s)<e.hu&&Math.abs(-r*s+o*i)<e.hv}function zl(n,t,e,i){for(let r=1;r<24;r++){let o=r/24,a=n+(e-n)*o,c=t+(i-t)*o;for(let l of In)if(l.h>1.5&&Nl(a,c,l))return!0}return!1}function Ol(n){let t=Le.L.pointOn(n.p,n.s),e=Yy*n.dir,i=-t.tz*e,s=t.tx*e;n.x=t.x+i,n.z=t.z+s,n.h=Math.atan2(t.tx*n.dir,t.tz*n.dir)}function Sd(n,t,e,i){let s=Le.L;n.s+=n.dir*t;for(let r=0;r<4&&(n.s>n.p.len||n.s<0);r++){let o=n.s>n.p.len?1:-1,a=o>0?n.s-n.p.len:-n.s,c=o>0?n.p.b:n.p.a,l=s.nodes[c].out.filter(u=>u!==n.p.id);if(!l.length){n.dir=-n.dir,n.s=o>0?n.p.len-a:a;continue}let h=l[Math.floor(e()*l.length)];if(i){let u=1/0;for(let g of l){let x=s.pieces[g],p=x.a===c?s.nodes[x.b]:s.nodes[x.a],m=Math.hypot(p.x-i.x,p.z-i.z);m<u&&(u=m,h=g)}}let f=s.pieces[h],d=f.a===c?1:-1;n.p=f,n.dir=d,n.s=d>0?a:f.len-a}n.s=Math.max(0,Math.min(n.p.len,n.s)),Ol(n)}function bd(n,t,e,i){let s=!1;for(let o of e){if(o===n||o.p!==n.p||o.dir!==n.dir)continue;let a=(o.s-n.s)*n.dir;if(a>0&&a<9){s=!0;break}}let r=s?0:n.cruise;n.v+=Math.max(-10*t,Math.min(10*t,r-n.v)),Sd(n,n.v*t,i,null)}var iM=n=>Math.atan2(Math.sin(n),Math.cos(n));function wd(n,t,e,i,s){let r=e-n.x,o=i-n.z,a=Math.hypot(r,o);if(a<34&&!zl(n.x,n.z,e,i)){n.off=!0;let l=Math.atan2(r,o),h=iM(l-n.h);n.h+=Math.max(-2.5*t,Math.min(2.5*t,h));let f=a>10?14:0;n.v=f,n.x+=Math.sin(n.h)*f*t,n.z+=Math.cos(n.h)*f*t;let d={x:n.x,z:n.z};return Pi(d,Dl,0)&&(n.x=d.x,n.z=d.z),{shoot:a<34,d:a}}if(n.off||!n.p){let l=Le.L.nearestRoad(n.x,n.z);n.p=l.piece,n.s=l.s,n.off=!1;let h=Le.L.pointOn(n.p,n.s);n.dir=h.tx*Math.sin(n.h)+h.tz*Math.cos(n.h)>=0?1:-1}return n.cruise=15,n.v+=Math.max(-12*t,Math.min(12*t,n.cruise-n.v)),Sd(n,n.v*t,s,{x:e,z:i}),{shoot:!1,d:a}}function Td(n,t,e,i,s,r){let o=Le.L;for(let a=0;a<t;a++){let c=o.pieces[Math.floor(r()*o.pieces.length)],l=r()*c.len,h=o.pointOn(c,l);if(Math.hypot(h.x-i,h.z-s)<60)continue;let f=Ul(n,"traffic",h.x,h.z,0,fa[Math.floor(r()*fa.length)]);f.p=c,f.s=l,f.dir=r()<.5?1:-1,f.cruise=7+r()*5,Ol(f),ns(f),e.push(f)}}function Ad(n,t,e,i,s,r){let o=Le.L,a=0;for(let c=s.filter(l=>l.kind==="police").length;c<i&&a<400;a++){let l=o.pieces[Math.floor(r()*o.pieces.length)],h=r()*l.len,f=o.pointOn(l,h),d=Math.hypot(f.x-t,f.z-e);if(d<60||d>80)continue;let u=Ul(n,"police",f.x,f.z,0,0);u.p=l,u.s=h;let g=(t-f.x)*f.tx+(e-f.z)*f.tz;u.dir=g>=0?1:-1,u.cruise=15,Ol(u),ns(u),s.push(u),c++}}function Rd(n,t,e,i){let s=Le.L;for(let r=0,o=0;r<t&&o<2e3;o++){let a=s.pieces[Math.floor(i()*s.pieces.length)];if(a.len<30)continue;let c=12+i()*(a.len-24),l=s.pointOn(a,c),f=(i()<.5?1:-1)*(a.w/2-1.8),d=l.x-l.tz*f,u=l.z+l.tx*f,g=Ul(n,"parked",d,u,Math.atan2(l.tx,l.tz)+(i()<.5?0:Math.PI),fa[Math.floor(i()*fa.length)]);e.push(g),r++}}var sM=2,rM=20,Cd=1.9,oM=6.2,Pd=60,aM=100,cM=[12597547,2719929,2600544,15844367,9323693,15528177,3426654,15105570],lM=[2899536,8359053,1976110,6111287,3754411],hM=[15843965,14724201,13010498,9262372,16767916],uM={w:.1,hgt:.125,d:.1,jaw:.2,chin:.02,nose:.02,brow:.01,face:{ve:.53,vc:.9,vch:.17,ucx:.5},hl:.05},fM={shoulder:.15,chest:.155,waist:.13,hip:.15,thigh:.072,arm:.046,depth:.7},dM=.3,pM={1:{shirt:9215142,pants:2831426,skin:7029552,hair:1314316,hairStyle:"curly",sleeve:"short",head:{w:.098,hgt:.127,d:.1,jaw:.16,chin:.02,nose:.02,brow:.012,face:{ve:.52,vc:.93,vch:.12,ucx:.43},hl:.05},build:{shoulder:.15,chest:.145,waist:.12,hip:.14,thigh:.066,arm:.042,depth:.62}},2:{shirt:9313068,pants:9313068,skin:14262394,hair:1314832,hairStyle:"long",dress:"gown",sleeve:"short",head:{w:.092,hgt:.131,d:.096,jaw:.3,chin:.04,nose:.02,brow:.008,face:{ve:.46,vc:.9,vch:.13,ucx:.5},hl:.07},build:{shoulder:.14,chest:.14,waist:.105,hip:.145,thigh:.062,arm:.038,depth:.6}},3:{shirt:5909538,pants:5909538,skin:10250831,hair:854538,hairStyle:"longCurly",dress:"mini",sleeve:"short",head:{w:.108,hgt:.126,d:.104,jaw:.14,chin:.02,nose:.03,brow:.015,face:{ve:.52,vc:.86,vch:.2,ucx:.44},hl:.05},build:{shoulder:.17,chest:.18,waist:.16,hip:.2,thigh:.082,arm:.05,depth:.8}},4:{shirt:15790058,pants:3104670,skin:13209451,hair:1315860,hairStyle:"short",jacket:12565684,sleeve:"long",head:{w:.1,hgt:.13,d:.1,jaw:.3,chin:.04,nose:.03,brow:.018,face:{ve:.77,vc:.94,vch:.3,ucx:.3},hl:.075},build:{shoulder:.165,chest:.155,waist:.125,hip:.15,thigh:.072,arm:.046,depth:.66}}},mM=[1776411,3877404,8018486,2763306,12092939];function Ld(n,t,e,i=0){let s=(r,o,a,c,l,h)=>Math.exp(-(((r-a)/l)**2+((o-c)/h)**2));for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=Math.max(0,-a),h=1-t.jaw*l*l,f=o*t.w*e*h,d=a*t.hgt*e,u=c*t.d*e*(1-.4*t.jaw*l*l);if(c>0&&(u+=c*(t.chin*s(o,a,0,-.85,.35,.22)+t.nose*s(o,a,0,-.15,.12,.3)+t.brow*s(o,a,0,.3,.5,.12))),i&&u>.02){let g=i*(1+.5*o*o),p=.9+.1*Math.min(1,Math.max(0,(d-(g-.03))/.05));f*=p,d*=p,u*=p}n.setXYZ(r,f,d,u)}n.needsUpdate=!0}function gM(n,t){return n>=.05?t.ve+(t.vc-t.ve)*(n-.05)/.95:t.ve+(t.ve-t.vch)*(n-.05)/1.05}function xM(n){let t=new gn(1,84,56),e=t.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s);e.getZ(s)>-.02?(i[2*s]=n.face.ucx+dM*r,i[2*s+1]=gM(o,n.face)):(i[2*s]=r<0?.02:.98,i[2*s+1]=.5)}return Ld(e,n,1),t.setAttribute("uv",new un(i,2)),t.computeVertexNormals(),t}function _M(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=new Ae(i);r.colorSpace=ue;let o="#"+t.toString(16).padStart(6,"0");if((()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let c=h=>h*e,l=h=>(1-h)*e;s.fillStyle="#1b1b1b";for(let h of[.38,.62])s.beginPath(),s.ellipse(c(h),l(.53),e*.04,e*.025,0,0,Math.PI*2),s.fill();s.strokeStyle="#7a2e2e",s.lineWidth=e*.03,s.lineCap="round",s.beginPath(),s.arc(c(.5),l(.36),e*.1,.25,Math.PI-.25),s.stroke(),r.needsUpdate=!0})(),n){let c=new Image;c.onload=()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let l=document.createElement("canvas");l.width=l.height=e;let h=l.getContext("2d");h.drawImage(c,0,0,e,e),h.globalCompositeOperation="destination-in";let f=h.createRadialGradient(e/2,e/2,e*.27,e/2,e/2,e*.45);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(.6,"rgba(0,0,0,0.85)"),f.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=f,h.fillRect(0,0,e,e),s.drawImage(l,0,0),r.needsUpdate=!0},c.onerror=()=>{},c.src=n}return r}function Id(n){let t=n.shoulder,e=n.chest,i=n.waist,s=n.hip;return[[0,.93],[s,.93],[s*1.03,.99],[i,1.07],[i*.98,1.13],[e,1.24],[e*1.02,1.33],[t,1.42],[t*.6,1.49],[0,1.5]].map(([r,o])=>new Rt(r,o))}function Fl(n,t=null){let e={...uM,...n.head},i={...fM,...n.build},s=n.hairStyle||(n.long?n.curly?"longCurly":"long":n.curly?"curly":"short"),r=new Qe,o=(P,U=.8)=>new mt({color:P,roughness:U}),a=P=>new mt({color:P,map:Il(),roughness:.85}),c=(P,U,H,Y,V,W)=>{let J=new It(P,U);return J.position.set(Y,V,W),J.castShadow=!0,(H||r).add(J),J},l=(P,U,H,Y,V,W,J,K,_t)=>{let j=c(new gn(P,28,20),U,_t,H,Y,V);return j.scale.set(W,J,K),j},h=(P,U,H,Y,V,W,J)=>c(new Zi(P,U,8,24),H,J,Y,V,W),f=o(n.skin),d=a(n.shirt),u=a(n.pants),g=o(n.hair,.55),x=o(1907997,.5),p=n.jacket!==void 0?a(n.jacket):d,m=i.hip*.6,M=new Qe,_=new Qe;if(M.position.set(-m,.92,0),_.position.set(m,.92,0),r.add(M,_),n.dress!=="gown"){let P=n.dress==="mini"?f:u;h(i.thigh,.6,P,0,-.42,0,M),h(i.thigh,.6,P,0,-.42,0,_)}if(l(.075,x,0,-.87,.04,.9,.6,1.7,M),l(.075,x,0,-.87,.04,.9,.6,1.7,_),n.dress||l(i.hip*1.02,u,0,.9,0,1,.75,i.depth*.9),c(new Ti(Id(i),40),d,null,0,0,0).scale.z=i.depth,n.jacket!==void 0){let P=Id(i).slice(1,-2).map(U=>new Rt(U.x*1.07+.01,U.y));c(new Ti(P,40),p,null,0,0,0).scale.z=i.depth*1.06}c(new Re(.05,.055,.12,24),f,null,0,1.56,0);let w=i.hip/.15,C=new mt({color:n.shirt,map:Il(),roughness:.75,side:Me});if(n.dress==="mini"){let P=[[.15,.98],[.19,.9],[.23,.74],[.26,.6]].map(([U,H])=>new Rt(U*w,H));c(new Ti(P,40),C,null,0,0,0).scale.z=i.depth*1.02}else if(n.dress==="gown"){let P=[[.15,.98],[.19,.9],[.2,.8],[.25,.55],[.31,.3],[.36,.1],[.37,.05]].map(([U,H])=>new Rt(U*w,H));c(new Ti(P,40),C,null,0,0,0).scale.z=i.depth*1.02}let R=new Qe;R.position.set(0,1.68,0),r.add(R);let E=new mt({map:_M(t,n.skin,t?512:256),roughness:.85,envMapIntensity:.3}),A=new It(xM(e),E);A.castShadow=!0,R.add(A),l(.026,f,-e.w-.002,0,0,.5,1,.8,R),l(.026,f,e.w+.002,0,0,.5,1,.8,R);let v=new gn(1,72,48,0,Math.PI*2,0,Math.PI*.62);Ld(v.attributes.position,e,1.07,e.hl),v.computeVertexNormals();let S=new It(v,g);if(S.castShadow=!0,R.add(S),s==="curly"||s==="longCurly"){let U=Math.PI*(3-Math.sqrt(5));for(let H=0;H<34;H++){let Y=.3+H/34*1.85,V=H*U,W=Math.sin(Y)*Math.cos(V),J=Math.cos(Y),K=Math.sin(Y)*Math.sin(V);K>.15&&J<.7||c(new gn(.028+.005*(H%3),20,14),g,R,W*e.w*1.1,J*e.hgt*1.08,K*e.d*1.1)}}if(s==="long"&&h(.072,.5,g,0,-.3,-.1,R),s==="longCurly")for(let P=0;P<9;P++)for(let U of[-1,1])c(new gn(.046,20,14),g,R,U*.07,-.08-P*.042,-.1-P%2*.02);let D=i.shoulder+.035,X=new Qe,$=new Qe;X.position.set(-D,1.42,0),$.position.set(D,1.42,0),r.add(X,$);for(let P of[X,$])l(i.arm+.012,p,0,0,0,1,1,1,P),n.sleeve==="short"?(h(i.arm+.012,.12,p,0,-.1,0,P),h(i.arm,.3,f,0,-.31,0,P)):h(i.arm+.008,.42,p,0,-.27,0,P),l(i.arm+.004,f,0,-.52,.01,.85,1.1,.7,P);return r.userData={legL:M,legR:_,armL:X,armR:$,head:R},r}function Dd(n,t,e){let i=En(777),s=u=>u[Math.floor(i()*u.length)],r=[];function o(u,g,x,p){let m=Le.L.pointOn(u,g),M=x*(u.w/2+sM);return{x:m.x-m.tz*M,z:m.z+m.tx*M,pc:u,s:g,side:x,dir:p}}function a(u,g,x){let p=Le.L;for(let m=0;m<40;m++){let M=p.pieces[Math.floor(i()*p.pieces.length)],_=i()*M.len,w=p.pointOn(M,_);if(Math.hypot(w.x-u,w.z-g)>=x)return o(M,_,i()<.5?-1:1,i()<.5?-1:1)}return o(p.pieces[0],0,1,1)}function c(u,g){if(u.s+=u.dir*g,u.s<0||u.s>u.pc.len){let p=u.s>u.pc.len?1:-1,m=p>0?u.s-u.pc.len:-u.s,M=Le.L.next(u.pc,p,i);u.pc=M.piece,u.dir=M.dir,u.s=M.dir>0?m:M.piece.len-m}u.s=Math.max(0,Math.min(u.pc.len,u.s));let x=o(u.pc,u.s,u.side,u.dir);u.x=x.x,u.z=x.z}function l(u,g){u.x=g.x,u.z=g.z,u.pc=g.pc,u.s=g.s,u.side=g.side,u.dir=g.dir,u.hp=u.friend?aM:Pd,u.alive=!0,u.state="walk",u.timer=8+i()*12,u.fall=0,u.root.visible=!0,u.root.rotation.x=0,u.root.position.set(u.x,he(u.x,u.z),u.z)}function h(u,g,x,p){let m=Le.L;for(let M=0;M<60;M++){let _=i()*Math.PI*2,w=x+i()*(p-x),C=m.nearestRoad(u+Math.cos(_)*w,g+Math.sin(_)*w);if(!C)continue;let R=o(C.piece,C.s,i()<.5?-1:1,i()<.5?-1:1);if(!m.inside(R.x,R.z,3))continue;let E=Math.hypot(R.x-u,R.z-g);if(E>=x&&E<=p&&!zl(R.x,R.z,u,g))return R}return a(u,g,x)}function f(u,g){let x=s(hM),p=g?t[u]:null,m=i(),M=g?pM[u]:{shirt:s(cM),pants:s(lM),skin:x,hair:s(mM),hairStyle:m<.3?"long":m<.55?"curly":"short",sleeve:i()<.5?"short":"long",build:{shoulder:.13+i()*.04,chest:.135+i()*.04,waist:.1+i()*.04,hip:.13+i()*.04,thigh:.06+i()*.02,arm:.04+i()*.01,depth:.6+i()*.15}},_=Fl(M,p);g||_.scale.setScalar(.9+i()*.12),n.add(_);let w={root:_,friend:g,idx:u,name:g?e[u]:null,speed:g?Cd+.2:Cd+i()*.4,phase:i()*6};return l(w,a(0,0,0)),r.push(w),w}for(let u=1;u<5;u++)f(u,!0);for(let u=0;u<rM;u++)f(-1,!1);function d(u,g,x){l(u,a(g,x,70))}return{list:r,update(u,g,x){for(let p of r){if(!p.alive){p.fall=Math.min(1,p.fall+u*2.5),p.root.rotation.x=-Math.PI/2*p.fall,p.root.position.y=he(p.x,p.z)+.2*p.fall,p.timer-=u,p.timer<=0&&d(p,g,x);continue}if(p.moving=!0,p.state==="follow"){let w=g-p.x,C=x-p.z,R=Math.hypot(w,C);if(p.fT=(p.fT||0)+u,p.fT>3){if(p.fBestD!==void 0&&R>p.fBestD-1&&R>2.5||R>30){let A=h(g,x,12,22);p.x=A.x,p.z=A.z,p.pc=A.pc,p.s=A.s,p.side=A.side,p.dir=A.dir,w=g-p.x,C=x-p.z,R=Math.hypot(w,C)}p.fBestD=R,p.fT=0}if(p.moving=R>2.5,p.moving){let E=Math.min((R>8?6:3.4)*u,R);p.x+=w/R*E,p.z+=C/R*E}p.root.rotation.y=Math.atan2(w,C)}else if(p.state==="flee"){let w=p.x-g,C=p.z-x,R=Math.hypot(w,C)||1,E=oM*u;p.x+=w/R*E,p.z+=C/R*E,p.root.rotation.y=Math.atan2(w,C),p.timer-=u,p.timer<=0&&d(p,g,x)}else{p.timer-=u,p.timer<=0&&(p.dir=-p.dir,p.timer=8+i()*12),c(p,p.speed*u);let w=Le.L.pointOn(p.pc,p.s);p.root.rotation.y=Math.atan2(w.tx*p.dir,w.tz*p.dir)}Pi(p,.35,0)&&p.state==="walk"&&(p.dir=-p.dir),p.root.position.set(p.x,he(p.x,p.z),p.z),p.phase+=u*p.speed*6;let M=p.root.userData,_=Math.sin(p.phase)*.6*(p.moving?1:0);M.legL.rotation.x=_,M.legR.rotation.x=-_,M.armL.rotation.x=-_*.7,M.armR.rotation.x=_*.7}},witnesses(u,g,x){let p=0;for(let m of r)!m.alive||m.state==="flee"||m.state==="follow"||Math.hypot(m.x-u,m.z-g)<=x&&(m.state="flee",m.timer=12,p++);return p},runOver(u,g,x,p=!1){let m=0;for(let M of r)M.alive&&(M.state==="follow"&&p||Math.hypot(M.x-u,M.z-g)<x+.4&&(M.alive=!1,M.hp=0,M.fall=0,M.timer=14,m++));return m},shoot(u,g,x,p,m,M,_){let w=null;for(let C of r){if(!C.alive)continue;let R=he(C.x,C.z),E=R+1,A=C.x-u,v=E-g,S=C.z-x,D=A*p+v*m+S*M;if(D<0||D>_)continue;let X=u+p*D-C.x,$=g+m*D-E,P=x+M*D-C.z;if(Math.hypot(X,$,P)>.5)continue;let H=g+m*D>R+1.4;(!w||D<w.dist)&&(w={person:C,dist:D,head:H})}return w},hurt(u,g,x){return u.alive?(u.hp-=x?Pd*3:g,u.hp<=0?(u.alive=!1,u.hp=0,u.fall=0,u.timer=14,!0):(u.state="flee",u.timer=12,!1)):!1},callFriend(u,g,x){let p=r.find(m=>m.friend&&m.idx===u);if(!p||!p.alive)return!1;if(p.state!=="follow"){let m=h(g,x,30,50);p.x=m.x,p.z=m.z,p.pc=m.pc,p.s=m.s,p.side=m.side,p.dir=m.dir,p.state="follow",p.fBestD=void 0,p.fT=0}return!0},dismissAll(){for(let u of r)u.friend&&u.state==="follow"&&(u.state="walk",u.timer=10)}}}var Ud=260,Nd=[12038307,10985876,12894131,10395809,11837316,9279649,13814459,8358033,11055800];function zd(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d");i.fillStyle=n,i.fillRect(0,0,64,64),i.fillStyle=t;for(let r=4;r<64;r+=8)for(let o=3;o<64;o+=8)i.fillRect(o,r,4,4);let s=new Ae(e);return s.colorSpace=ue,s}function Od(n){let t=En(90817),e=new $t(1,1,1),i=[];for(let u=0;u<Ud;u++){let g=u/Ud*Math.PI*2+(t()-.5)*.03,x=465+t()*70+12*Math.sin(g*3),p=Math.cos(g)*x,m=Math.sin(g)*x,M=16+t()*30,_=14+t()*26,w=12+t()*t()*60;t()<.12&&(w=60+t()*50),t()<.03&&(w=120+t()*60);let C=-g+(t()-.5)*.4,R=Nd[Math.floor(t()*Nd.length)],E=w>40&&t()<.35,A=w>25&&t()<.45,v=w>60&&t()<.5,S=3+t()*5,D=8+t()*14;i.push({x:p,z:m,w:M,d:_,h:w,turn:C,colour:R,glassy:E,crown:A,spire:v,ch:S,sh:D,base:he(p,m)-1})}let s=new $i({map:zd("#ffffff","rgba(40,56,72,0.55)"),fog:!0}),r=new $i({map:zd("#6f96ad","rgba(205,225,235,0.55)"),fog:!0}),o=new $i({color:14275525,fog:!0}),a=new $i({color:5857386,fog:!0}),c=new Ue,l=new le,h=new F(0,1,0),f=(u,g,x,p,m)=>{if(!u.length)return null;let M=new ve(e,g,u.length);return M.name=m,M.castShadow=!1,M.receiveShadow=!1,u.forEach((_,w)=>{let[C,R]=x(_);c.setFromAxisAngle(h,_.turn),l.compose(C,c,R),M.setMatrixAt(w,l),p&&M.setColorAt(w,new Ft(p(_)))}),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),M},d=F;return f(i.filter(u=>!u.glassy),s,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],u=>u.colour,"skyline"),f(i.filter(u=>u.glassy),r,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],null,"skyline-glass"),f(i.filter(u=>u.crown),o,u=>[new d(u.x,u.base+u.h+u.ch/2,u.z),new d(u.w*.6,u.ch,u.d*.6)],null,"skyline-crown"),f(i.filter(u=>u.spire),a,u=>[new d(u.x,u.base+u.h+(u.crown?u.ch:0)+u.sh/2,u.z),new d(.5,u.sh,.5)],null,"skyline-spire"),n.getObjectByName("skyline")}var da=new Set,li=new Set,dn={sx:0,sy:0,fire:!1,jump:!1,run:!1},Hl=0,Bl=0;window.addEventListener("keydown",n=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),da.add(n.code),!n.repeat&&(n.code==="KeyE"&&li.add("act"),n.code==="KeyR"&&li.add("reload"),n.code==="KeyQ"&&li.add("phone"),n.code==="Space"&&li.add("jump"))});window.addEventListener("keyup",n=>da.delete(n.code));window.addEventListener("blur",()=>da.clear());function Fd(){let n=i=>da.has(i),t=Math.max(-1,Math.min(1,(n("KeyD")?1:0)-(n("KeyA")?1:0)+dn.sx)),e=Math.max(-1,Math.min(1,(n("KeyW")?1:0)-(n("KeyS")?1:0)+dn.sy));return{sx:t,sy:e,turn:(n("ArrowRight")?1:0)-(n("ArrowLeft")?1:0),tilt:(n("ArrowDown")?1:0)-(n("ArrowUp")?1:0),fire:n("KeyF")||dn.fire,brake:n("Space")||dn.jump,run:n("ShiftLeft")||n("ShiftRight")||dn.run}}function Xs(n){return li.has(n)?(li.delete(n),!0):!1}function kl(){let n={dx:Hl,dy:Bl};return Hl=0,Bl=0,n}var Ir=(n,t,e)=>{n.addEventListener("pointerdown",s=>{s.preventDefault(),t();try{n.setPointerCapture(s.pointerId)}catch(r){}});let i=s=>{s.preventDefault(),e()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)};function Hd(){let n=t=>document.getElementById(t);Ir(n("btn-fire"),()=>{dn.fire=!0},()=>{dn.fire=!1}),Ir(n("btn-jump"),()=>{dn.jump=!0,li.add("jump")},()=>{dn.jump=!1}),Ir(n("btn-run"),()=>{dn.run=!0},()=>{dn.run=!1}),Ir(n("btn-act"),()=>{li.add("act")},()=>{}),Ir(n("btn-reload"),()=>{li.add("reload")},()=>{})}function Bd(n,t){let i=null,s=0,r=0,o=c=>{if(c.pointerId!==i)return;let l=c.clientX-s,h=c.clientY-r,f=Math.hypot(l,h),d=f>55?55/f:1;l*=d,h*=d,t.style.transform=`translate(${l}px, ${h}px)`,dn.sx=l/55,dn.sy=-h/55};n.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId;let l=n.getBoundingClientRect();s=l.left+l.width/2,r=l.top+l.height/2,o(c);try{n.setPointerCapture(i)}catch(h){}}),n.addEventListener("pointermove",o);let a=c=>{c.pointerId===i&&(i=null,dn.sx=0,dn.sy=0,t.style.transform="translate(0px, 0px)")};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}function kd(n,t){let e=null;n.addEventListener("pointerdown",i=>{let s=performance.now();e&&s-e.t<350&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<30?(e=null,t()):e={t:s,x:i.clientX,y:i.clientY}})}function Gd(n){let t=null,e=0,i=0;n.addEventListener("pointerdown",r=>{r.preventDefault(),t=r.pointerId,e=r.clientX,i=r.clientY;try{n.setPointerCapture(t)}catch(o){}}),n.addEventListener("pointermove",r=>{r.pointerId===t&&(Hl+=r.clientX-e,Bl+=r.clientY-i,e=r.clientX,i=r.clientY)});let s=r=>{r.pointerId===t&&(t=null)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var pa=70;function Vd(n){let t=n.getContext("2d"),e=n.width,i=e/2,s=i/pa;return function(o,a,c){t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,i-1,0,Math.PI*2),t.clip(),t.fillStyle="#20252b",t.fillRect(0,0,e,e);let l=[Math.sin(o.camYaw),Math.cos(o.camYaw)],h=[-Math.cos(o.camYaw),Math.sin(o.camYaw)];t.setTransform(s*h[0],-s*l[0],s*h[1],-s*l[1],i,i),t.translate(-o.x,-o.z);let f=pa+12,d=Le.L;t.lineCap="butt",t.lineJoin="round";for(let u of["road","centre"])for(let g of d.pieces){let x=g.pts[0];if(!(Math.abs(x.x-o.x)>f+g.len&&Math.abs(x.z-o.z)>f+g.len)){if(u==="road")t.strokeStyle="#3b3f45",t.lineWidth=g.w;else{if(g.cls!=="avenue")continue;t.strokeStyle="#f2d24a",t.lineWidth=.35}t.beginPath(),t.moveTo(g.pts[0].x,g.pts[0].z);for(let p=1;p<g.pts.length;p++)t.lineTo(g.pts[p].x,g.pts[p].z);t.stroke()}}for(let u of In)if(u.a===void 0){if(Math.abs(u.x0-o.x)>f+30||Math.abs(u.z0-o.z)>f+30)continue;t.fillStyle=u.h===Ze.h?"#f4f4f4":"#7b838c",t.fillRect(u.x0,u.z0,u.x1-u.x0,u.z1-u.z0)}else{if(Math.abs(u.cx-o.x)>f+30||Math.abs(u.cz-o.z)>f+30)continue;t.save(),t.translate(u.cx,u.cz),t.rotate(u.a),t.fillStyle=u.h===Ze.h?"#f4f4f4":"#7b838c",t.fillRect(-u.hu,-u.hv,u.hu*2,u.hv*2),t.restore()}for(let u of a)Math.hypot(u.x-o.x,u.z-o.z)>pa+10||(t.save(),t.translate(u.x,u.z),t.rotate(-u.h),t.fillStyle=u.kind==="player"?"#52e07a":u.kind==="police"?"#ff4d4d":"#b0b8c0",t.fillRect(-1,-2.2,2,4.4),t.restore());for(let u of c)u.alive&&(Math.hypot(u.x-o.x,u.z-o.z)>pa+10||(t.fillStyle=u.friend?"#5aa0ff":"#e2e7ec",t.beginPath(),t.arc(u.x,u.z,1.1,0,Math.PI*2),t.fill()));t.restore(),t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(45,212,255,0.8)",t.lineWidth=2,t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(i,i-9),t.lineTo(i+6,i+6),t.lineTo(i-6,i+6),t.closePath(),t.fill()}}var vM=2,Wd=3.5,Xd=1.1,Ln={off:"#171c21",ground:"#20252b",edge:"#4a5560",society:"#26372c",road:"#3b3f45",avenue:"#f2d24a",tree:"#2f5a3a",low:"#6b737b",mid:"#7f8891",tall:"#98a2ab",hospital:"#f4f4f4"};function qd(n,t){n.beginPath(),t.forEach((e,i)=>i?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.stroke()}function yM(){let n=Le.L.bounds,t=12,e=n.x0-t,i=n.z0-t,s=n.x1-n.x0+2*t,r=n.z1-n.z0+2*t,o=Math.min(vM,2048/Math.max(s,r)),a=document.createElement("canvas");a.width=Math.ceil(s*o),a.height=Math.ceil(r*o);let c=a.getContext("2d");c.setTransform(o,0,0,o,-e*o,-i*o),c.lineJoin="round",c.fillStyle=Ln.off,c.fillRect(e,i,s,r),c.beginPath(),Le.L.outline.forEach((f,d)=>d?c.lineTo(f.x,f.z):c.moveTo(f.x,f.z)),c.closePath(),c.fillStyle=Ln.ground,c.fill(),c.lineWidth=2,c.strokeStyle=Ln.edge,c.stroke();let l=Sr;c.fillStyle=Ln.society,c.fillRect(l.x0,l.z0,l.x1-l.x0,l.z1-l.z0),c.lineCap="butt";let h=Le.L.pieces;c.strokeStyle=Ln.road;for(let f of h)c.lineWidth=f.w,qd(c,f.pts);c.strokeStyle=Ln.avenue,c.lineWidth=.4;for(let f of h)f.cls==="avenue"&&qd(c,f.pts);c.fillStyle=Ln.tree;for(let f of kn)c.beginPath(),c.arc(f.x,f.z,Math.max(1.8,f.r*2.4),0,Math.PI*2),c.fill();for(let f of In)c.fillStyle=f.h===Ze.h?Ln.hospital:f.h>=40?Ln.tall:f.h>=12?Ln.mid:Ln.low,f.a===void 0?c.fillRect(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0):(c.save(),c.translate(f.cx,f.cz),c.rotate(f.a),c.fillRect(-f.hu,-f.hv,f.hu*2,f.hv*2),c.restore());return{canvas:a,X0:e,Z0:i,Wm:s,Hm:r}}function Yd(n,t){let e=t.getContext("2d"),i={cx:0,cz:0,z:Xd},s=new Map,r=null,o=!1,a=1,c=1,l=1,h=.2,f=null,d=0;function u(){l=Math.min(window.devicePixelRatio||1,2),a=window.innerWidth,c=window.innerHeight,t.width=Math.round(a*l),t.height=Math.round(c*l),r&&(h=Math.min(a/r.Wm,c/r.Hm)*.95)}function g(){let A=Le.L.bounds;i.cx=Math.min(A.x1,Math.max(A.x0,i.cx)),i.cz=Math.min(A.z1,Math.max(A.z0,i.cz))}function x(A,v,S){let D=Math.min(Wd,Math.max(h,A)),X=i.cx+(v-a/2)/i.z,$=i.cz+(S-c/2)/i.z;i.z=D,i.cx=X-(v-a/2)/D,i.cz=$-(S-c/2)/D,g()}let p=A=>{let v=t.getBoundingClientRect();return{x:A.clientX-v.left,y:A.clientY-v.top}};function m(){let[A,v]=[...s.values()];return{d:Math.hypot(A.x-v.x,A.y-v.y),x:(A.x+v.x)/2,y:(A.y+v.y)/2}}t.addEventListener("pointerdown",A=>{try{t.setPointerCapture(A.pointerId)}catch(v){}s.set(A.pointerId,p(A)),s.size===2&&(d=m().d)}),t.addEventListener("pointermove",A=>{let v=s.get(A.pointerId);if(!v)return;let S=p(A);if(s.set(A.pointerId,S),s.size===1)i.cx-=(S.x-v.x)/i.z,i.cz-=(S.y-v.y)/i.z,g();else if(s.size===2){let D=m();d>0&&D.d>0&&x(i.z*D.d/d,D.x,D.y),d=D.d}});let M=A=>{s.delete(A.pointerId),d=s.size===2?m().d:0};t.addEventListener("pointerup",M),t.addEventListener("pointercancel",M),t.addEventListener("wheel",A=>{A.preventDefault();let v=p(A);x(i.z*(A.deltaY<0?1.15:1/1.15),v.x,v.y)},{passive:!1});function _(A){r||(r=yM()),f=A,u(),i.z=Math.min(Wd,Math.max(h,Xd)),i.cx=A.x,i.cz=A.z,g(),o=!0,n.classList.remove("hidden")}function w(){o=!1,s.clear(),n.classList.add("hidden")}n.querySelector("#fm-close").addEventListener("click",w),n.querySelector("#fm-in").addEventListener("click",()=>x(i.z*1.5,a/2,c/2)),n.querySelector("#fm-out").addEventListener("click",()=>x(i.z/1.5,a/2,c/2)),n.querySelector("#fm-me").addEventListener("click",()=>{f&&(i.cx=f.x,i.cz=f.z,g())}),window.addEventListener("keydown",A=>{o&&A.code==="Escape"&&w()}),window.addEventListener("resize",()=>{o&&(u(),g())});function C(A,v,S,D,X){A.lineWidth=3,A.strokeStyle="rgba(5,8,11,0.9)",A.strokeText(v,S,D),A.fillStyle=X,A.fillText(v,S,D)}function R(A,v,S,D,X){A.beginPath(),A.arc(v,S,D,0,Math.PI*2),A.fillStyle=X,A.fill(),A.lineWidth=1.5,A.strokeStyle="#05080b",A.stroke()}function E(A,v,S){if(!o||!r)return;let D=i.z,X=W=>a/2+(W-i.cx)*D,$=W=>c/2+(W-i.cz)*D;e.setTransform(l,0,0,l,0,0),e.fillStyle=Ln.off,e.fillRect(0,0,a,c),e.setTransform(l*D,0,0,l*D,l*(a/2-i.cx*D),l*(c/2-i.cz*D)),e.imageSmoothingEnabled=!0,e.drawImage(r.canvas,r.X0,r.Z0,r.Wm,r.Hm),e.setTransform(l,0,0,l,0,0),e.font="bold 12px monospace",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";let P=Sr;C(e,"SOCIETY",X((P.x0+P.x1)/2),$((P.z0+P.z1)/2),"#7ff0a6"),C(e,"HOSPITAL",X(Ze.x),$(Ze.z)-18,"#ffffff");for(let W of v)W.kind==="police"&&R(e,X(W.x),$(W.z),4.5,"#ff4d4d");for(let W of S)W.alive&&W.friend&&R(e,X(W.x),$(W.z),4,"#5aa0ff");let U=X(A.x),H=$(A.z),Y=Math.sin(A.camYaw),V=Math.cos(A.camYaw);e.beginPath(),e.arc(U,H,16,0,Math.PI*2),e.fillStyle="rgba(45,212,255,0.25)",e.fill(),e.save(),e.translate(U,H),e.rotate(Math.atan2(V,Y)),e.beginPath(),e.moveTo(12,0),e.lineTo(-7,7),e.lineTo(-4,0),e.lineTo(-7,-7),e.closePath(),e.fillStyle="#ffffff",e.strokeStyle="#05080b",e.lineWidth=2,e.fill(),e.stroke(),e.restore()}return{open:_,close:w,isOpen:()=>o,draw:E,state:()=>({open:o,cx:i.cx,cz:i.cz,z:i.z,zMin:h})}}var ma=class extends Ds{constructor(t=null){super();let e=new $t;e.deleteAttribute("uv");let i=new mt({side:Ke}),s=new mt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new ji(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new It(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new It(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new It(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new It(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let f=new It(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new It(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let u=new It(e,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let g=new It(e,qs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new It(e,qs(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new It(e,qs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new It(e,qs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let M=new It(e,qs(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,.1),this.add(M);let _=new It(e,qs(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function qs(n){let t=new Be;return t.color.setScalar(n),t}function Zd({contacts:n,faces:t,onCall:e,onDone:i}){let s=M=>document.getElementById(M),r=s("phone"),o=s("ph-list"),a=s("ph-call"),c=s("ph-who"),l=s("ph-status"),h=null,f=0,d=null,u=!1;for(let M of n){let _=document.createElement("div");_.className="ph-row";let w=document.createElement("div");w.className="ph-av",t[M.idx]?w.style.backgroundImage=`url("${t[M.idx]}")`:w.textContent=M.name[0];let C=document.createElement("div");C.className="ph-name",C.textContent=M.name;let R=document.createElement("button");R.className="ph-call-btn",R.textContent="CALL",R.addEventListener("click",()=>p(M)),_.append(w,C,R),o.appendChild(_)}function g(){h=null,d=null,a.classList.add("hidden"),o.classList.remove("hidden")}function x(M,_){o.classList.add("hidden"),a.classList.remove("hidden"),c.textContent=M.name,l.textContent=_}function p(M){h||(d=M,h="ringing",f=0,x(M,"Calling..."))}function m(M){if(h){if(f+=M,h==="ringing"&&f>2.2)u=!!e(d.idx),h="talk",f=0,l.textContent=u?'"'+d.line+'"':d.name+" is not picking up";else if(h==="talk"&&f>2.6){let _=d.name;g(),r.classList.add("hidden"),i(_,u)}}}return{update:m,open(){r.classList.remove("hidden")},close(){r.classList.add("hidden")},toggle(){r.classList.toggle("hidden")},hangUp(){h&&g()},isCalling(){return!!h},bind(){s("ph-close").addEventListener("click",()=>r.classList.add("hidden")),s("ph-end").addEventListener("click",()=>g())}}}var _n=null,hi=null,Gl=null,Jd=!1,Ys=!1,Lr=null,Dr=null,$d=.7;function Ur(){if(_n)return _n;if(Jd)return null;Jd=!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{_n=new n}catch(e){return null}hi=_n.createGain(),hi.gain.value=Ys?0:$d,hi.connect(_n.destination),Gl=_n.createBuffer(1,Math.floor(_n.sampleRate*.6),_n.sampleRate);let t=Gl.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return _n}document.addEventListener("visibilitychange",()=>{_n&&(document.hidden?_n.suspend().catch(()=>{}):_n.resume().catch(()=>{}))});function Kd(){let n=Ur();n&&n.state==="suspended"&&n.resume().catch(()=>{})}function Nr(n,t,e,i,s){let r=Ur();if(!r)return;let o=r.currentTime,a=r.createOscillator(),c=r.createGain();a.type=n,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+i),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+i),a.connect(c),c.connect(hi),a.start(o),a.stop(o+i+.02)}function Vl(n,t,e){let i=Ur();if(!i)return;let s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter(),a=i.createGain();r.buffer=Gl,o.type="lowpass",o.frequency.value=n,a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(hi),r.start(s,Math.random()*.2),r.stop(s+t+.02)}function Wl(n=1){Vl(2200,.12,.5*n),Nr("sine",160,45,.18,.7*n)}function Qd(){Nr("sine",140,40,.3,.8),Vl(500,.15,.25)}function jd(){Nr("triangle",700,1300,.14,.18)}function tp(){Vl(700,.45,.6),Nr("sine",90,30,.35,.6)}function Xl(n){Nr("square",n?520:780,n?780:520,.06,.1)}function ql(n){let t=Ur();if(t){if(n&&!Lr){let e=t.createOscillator(),i=t.createOscillator(),s=t.createGain(),r=t.createGain();e.type="triangle",e.frequency.value=820,i.frequency.value=.9,s.gain.value=240,i.connect(s),s.connect(e.frequency),r.gain.value=.06,e.connect(r),r.connect(hi),e.start(),i.start(),Lr={o:e,lfo:i,g:r}}else if(!n&&Lr){let{o:e,lfo:i,g:s}=Lr;Lr=null,s.gain.setTargetAtTime(0,t.currentTime,.05),e.stop(t.currentTime+.3),i.stop(t.currentTime+.3)}}}function Yl(n,t){let e=Ur();if(!e)return;if(t&&!Dr){let s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",r.type="lowpass",r.frequency.value=500,o.gain.value=0,s.connect(r),r.connect(o),o.connect(hi),s.start(),Dr={o:s,g:o}}if(!Dr)return;let i=e.currentTime;Dr.o.frequency.setTargetAtTime(38+Math.min(40,n)*2.2,i,.1),Dr.g.gain.setTargetAtTime(t?.035+Math.min(.03,n*.002):0,i,.1)}function ep(){return Ys}function np(){return Ys=!Ys,_n&&hi&&hi.gain.setTargetAtTime(Ys?0:$d,_n.currentTime,.05),Ys}var Oe=n=>document.getElementById(n),EM=4.2,SM=7.6,ip=1.8,Or=15,Zl=1.4,bM=.13,Jl=130,wM=.8,TM=9,AM=window.FACE_NAMES||["YOU","B2","PARI","SITARA","RUDRANSH"],RM=[{idx:1,name:"B2",line:"yo, where you at?"},{idx:2,name:"PARI",line:"come get me, I'm bored"},{idx:3,name:"SITARA",line:"I'm close, on my way"},{idx:4,name:"RUDRANSH",line:"bro, wait up, coming"}],Kl=window.FACE_PHOTOS||[];var Vn=new fr({canvas:Oe("gl"),antialias:!0});Vn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));Vn.shadowMap.enabled=!0;Vn.shadowMap.type=Jc;Vn.toneMapping=Kc;Vn.toneMappingExposure=1.05;var cn=new Ds;cn.fog=new Oo(jf,190,680);cn.environment=new Ls(Vn).fromScene(new ma,.04).texture;var Li=new sn(60,1,.1,1e3);Li.layers.enable(1);function up(){Vn.setSize(window.innerWidth,window.innerHeight,!1),Li.aspect=window.innerWidth/window.innerHeight,Li.updateProjectionMatrix()}window.addEventListener("resize",up);up();var Br=td(cn),Ql=Af(cn),CM=Ql.mesh;Od(cn);var _a=sd(cn,Vn,Ql,Gs);rd(cn);cd(cn,In);var Sn=Dd(cn,Kl,AM),PM=14724201,Zs=Fl({shirt:2976991,pants:2899536,skin:PM,hair:1776411,curly:!1,long:!1,sleeve:"long"},Kl[0]||null);Zs.scale.setScalar(1.7/1.81);cn.add(Zs);var We=[],Fr=En(4242);Rd(cn,16,We,Fr);Td(cn,8,We,Br.start.x,Br.start.z,Fr);var it={x:Br.start.x,z:Br.start.z,h:0,y:0,vy:0,hp:100,ammo:Or,reload:0,fireCd:0,inCar:null,dead:0,lastHurt:-99,kills:0,camYaw:0},tn={yaw:0,pitch:.35},Js=!1,Gn=0,je=0,va=-99,sp=-99,ga=0,Hr=0,rp=0,IM=Vd(Oe("minimap")),ui=Yd(Oe("fullmap"),Oe("fm-canvas"));kd(Oe("minimap"),()=>{Js&&!ui.isOpen()&&ui.open(it)});var fp=new be,ya=new dr(fp,new Yi({color:16773536}));ya.visible=!1;cn.add(ya);var jl=n=>[Math.sin(n),Math.cos(n)],dp=n=>[-Math.cos(n),Math.sin(n)],op=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*Math.min(1,e);function is(n,t=2.5){let e=Oe("banner");e.textContent=n,e.style.opacity="1",Hr=t;let i=Oe("feed"),s=document.createElement("div");for(s.className="fe",s.textContent=n,i.appendChild(s);i.children.length>4;)i.removeChild(i.firstChild);ga=4}function pp(n){je=Math.min(5,je+n),va=Gn}function $l(){for(let n of We)n.kind==="police"&&(n.expire=6)}function LM(n,t,e,i,s){let r=Math.hypot(e,i)||1,o=e/r,a=i/r;for(let c=.5;c<s;c+=.5){let l=n+o*c,h=t+a*c;for(let f of In)if(f.h>1&&Nl(l,h,f))return c}return s}function DM(n,t,e,i,s,r,o){fp.setFromPoints([new F(n,t,e),new F(n+i*o,t+s*o,e+r*o)]),ya.visible=!0,xa=.06}var xa=0;function mp(){it.ammo--,it.fireCd=bM,Wl();let n=Math.cos(tn.pitch),t=Math.sin(tn.pitch),[e,i]=jl(tn.yaw),s=e*n,r=-t,o=i*n,a=he(it.x,it.z)+(it.inCar?1.2:1.45),c=it.x,l=it.z,h=LM(c,l,s,o,Jl),f=Sn.shoot(c,a,l,s,r,o,Math.min(Jl,h));DM(c,a,l,s,r,o,f?f.dist:Math.min(Jl,h)),Sn.witnesses(it.x,it.z,25)>0&&Gn-sp>2&&(sp=Gn,pp(1),is("WITNESSED!",1.5)),f&&Sn.hurt(f.person,60,f.head)&&(it.kills++,jd(),is(f.person.friend?f.person.name+" DOWN":"DOWN",1.2))}function gp(){it.hp=0,it.dead=3.5,ql(!1),Yl(0,!1),it.inCar&&(it.inCar.kind="parked",it.inCar.v=0,it.inCar=null),je=0,$l(),Sn.dismissAll(),kr.hangUp(),Oe("banner").style.opacity="1",Oe("banner").textContent="WASTED",Hr=3.5}function xp(n){it.dead>0||(Qd(),it.hp-=n,it.lastHurt=Gn,it.hp<=0&&gp())}function th(n){let t=null,e=n;for(let i of We){if(i.kind==="police"||i.kind==="player")continue;let s=Math.hypot(i.x-it.x,i.z-it.z);s<e&&(t=i,e=s)}return t}function _p(n){n.kind="player",it.inCar=n,it.y=0,it.vy=0,Xl(!0),is("IN CAR",1.2)}function UM(){let n=it.inCar,[t,e]=dp(n.h);n.kind="parked",n.v=0,it.inCar=null,Xl(!1),it.x=n.x+t*2.4,it.z=n.z+e*2.4,Pi(it,.4,he(it.x,it.z))}function vp(n){_a.tick(n),Gn+=n,Xs("phone")&&kr.toggle();let t=Fd(),e=kl();if(tn.yaw-=t.turn*2.4*n+e.dx*.006,tn.pitch=Math.max(.05,Math.min(1.1,tn.pitch+t.tilt*1.2*n+e.dy*.004)),it.dead>0)it.dead-=n,it.dead<=0&&(it.x=Er.x,it.z=Er.z,it.y=0,it.hp=100,it.ammo=Or,it.dead=0,Oe("banner").style.opacity="0",is("Taken to the hospital",2));else if(it.inCar){let i=it.inCar;Math.abs(t.turn)<.01&&Math.abs(e.dx)<.01&&(tn.yaw=op(tn.yaw,i.h,1.5*n)),Md(i,n,t.sy,t.sx,t.brake),Ed(i,We),ns(i),it.x=i.x,it.z=i.z,it.h=i.h,Xs("act")&&UM()}else{let[i,s]=jl(tn.yaw),[r,o]=dp(tn.yaw),a=r*t.sx+i*t.sy,c=o*t.sx+s*t.sy,l=Math.min(1,Math.hypot(t.sx,t.sy)),h=Math.hypot(a,c);if(l>.05&&h>0){let f=(t.run?SM:EM)*l*n;it.x+=a/h*f,it.z+=c/h*f,it.h=op(it.h,Math.atan2(a,c),12*n)}if(l>.05&&(it.phase=(it.phase||0)+n*(t.run?14:9)),Xs("jump")&&it.y<=0&&(it.vy=7),it.vy-=20*n,it.y=Math.max(0,it.y+it.vy*n),it.y===0&&(it.vy=0),Pi(it,.4,he(it.x,it.z)+it.y),Xs("act")){let f=th(4.5);f&&_p(f)}}it.inCar&&(it.x=it.inCar.x,it.z=it.inCar.z),it.reload>0&&(it.reload-=n,it.reload<=0&&(it.ammo=Or)),Xs("reload")&&it.ammo<Or&&it.reload<=0&&it.dead<=0&&(it.reload=Zl),it.fireCd-=n,t.fire&&it.dead<=0&&it.reload<=0&&it.fireCd<=0&&(it.ammo>0?mp():it.reload=Zl),it.ammo===0&&it.reload<=0&&it.dead<=0&&(it.reload=Zl);for(let i of We)if(i.kind==="traffic"&&(bd(i,n,We,Fr),ns(i)),i.kind==="player"&&Math.abs(i.v)>4){let s=Sn.runOver(i.x,i.z,ip,!1);s&&(it.kills+=s,pp(1),tp(),is("HIT AND RUN",1.5))}else i.kind!=="player"&&Math.abs(i.v)>4&&Sn.runOver(i.x,i.z,ip,!0);for(let i=We.length-1;i>=0;i--){let s=We[i];if(s.kind!=="police")continue;let r=wd(s,n,it.x,it.z,Fr);ns(s),s.fireCd-=n,r.shoot&&s.fireCd<=0&&it.dead<=0&&(s.fireCd=wM,Wl(.4),Math.random()<.3+.06*je&&xp(TM)),s.expire!==void 0?(s.expire-=n,s.expire<=0&&ap(i)):r.d>170&&ap(i)}if(je===0&&$l(),ql(je>0&&it.dead<=0),je>0&&Gn-rp>1&&it.dead<=0){let i=Math.min(4,je);We.filter(s=>s.kind==="police").length<i&&Ad(cn,it.x,it.z,i,We,Fr),rp=Gn}if(je>0&&Gn-va>20&&(je--,va=Gn-10,je===0&&$l()),it.dead<=0&&it.hp<100){let i=Math.hypot(it.x-Ze.x,it.z-Ze.z)<16;(i||Gn-it.lastHurt>8)&&(it.hp=Math.min(100,it.hp+(i?20:6)*n))}Yl(it.inCar?Math.abs(it.inCar.v):0,!!it.inCar&&it.dead<=0),Sn.update(n,it.x,it.z),kr.update(n),zM(n)}function ap(n){let t=We[n];cn.remove(t.g),We.splice(n,1)}function NM(){let n=it.inCar,t=it.x,e=it.z,i=he(t,e)+(n?1.2:it.y+1.6),s=n?9:5.2,r=Math.cos(tn.pitch),o=Math.sin(tn.pitch),[a,c]=jl(tn.yaw);Li.position.set(t-a*s*r,i+s*o+.8,e-c*s*r),Li.lookAt(t,i+.4,e),_a.follow(it.x,it.z),CM.position.copy(Li.position),it.camYaw=tn.yaw}var cp=-1,lp=-1;function zr(n,t,e){let i=Oe(n);i[e]!==t&&(i[e]=t,i.textContent=t)}function zM(n){Hr>0&&(Hr-=n,Hr<=0&&(Oe("banner").style.opacity="0")),ga>0&&(ga-=n,ga<=0&&(Oe("feed").innerHTML="")),xa>0&&(xa-=n,xa<=0&&(ya.visible=!1)),je!==cp&&(cp=je,zr("stars","\u2605".repeat(je)+"\u2606".repeat(5-je),"_t"));let t=Math.round(it.hp);t!==lp&&(lp=t,Oe("hpfill").style.width=t+"%");let e=it.reload>0?"RELOADING":it.ammo+" / "+Or;zr("ammo",e,"_t");let i=it.inCar?Math.round(Math.abs(it.inCar.v)*3.6)+" km/h":"";zr("speed",i,"_t");let s="";it.dead>0?s="":it.inCar?s="E  GET OUT":th(4.5)&&(s="E  GET IN"),zr("prompt",s,"_t"),zr("kills","KO "+it.kills,"_t")}function yp(n){requestAnimationFrame(yp);let t=Math.min(.05,(n-hp)/1e3);hp=n,Js&&!ui.isOpen()?vp(t):kl(),NM(),yd(We),ui.isOpen()?ui.draw(it,We,Sn.list):(Ql.updateEnv(Vn,Li.position,t),Vn.render(cn,Li),Js&&IM(it,We,Sn.list)),Zs.visible=!it.inCar&&it.dead<=0,Zs.position.set(it.x,he(it.x,it.z)+it.y,it.z),Zs.rotation.y=it.h;let e=Zs.userData,i=it.phase&&it.y===0?Math.sin(it.phase)*.6:0;e.legL.rotation.x=i,e.legR.rotation.x=-i,e.armL.rotation.x=-i*.7,e.armR.rotation.x=i*.7}var hp=performance.now();requestAnimationFrame(yp);function Mp(){Kd(),Js=!0,Oe("menu").classList.add("hidden"),Oe("hud").classList.remove("hidden"),is("Welcome to Prateek Finest",2)}Oe("btn-play").addEventListener("click",Mp);Hd();Bd(Oe("stick"),Oe("knob"));Gd(Oe("look"));var kr=Zd({contacts:RM,faces:Kl,onCall:n=>Sn.callFriend(n,it.x,it.z),onDone:(n,t)=>is(t?n+" is on the way":n+" is not around",2.5)});kr.bind();Oe("btn-phone").addEventListener("pointerdown",n=>{n.preventDefault(),kr.open()});var Ep=Oe("btn-mute"),Sp=()=>{Ep.textContent=ep()?"SOUND OFF":"SOUND ON"};Ep.addEventListener("pointerdown",n=>{n.preventDefault(),np(),Sp()});Sp();window.city={start:Mp,advance(n){let t=Math.round(n*60);for(let e=0;e<t;e++)vp(1/60)},state(){let n=We.filter(t=>t.kind==="police").length;return{running:Js,inCar:!!it.inCar,carKind:it.inCar?it.inCar.kind:null,hp:Math.round(it.hp),dead:it.dead>0,stars:je,ammo:it.ammo,reloading:it.reload>0,kills:it.kills,x:it.x,z:it.z,h:it.h,yaw:tn.yaw,pitch:tn.pitch,carV:it.inCar?it.inCar.v:0,police:n,alive:Sn.list.filter(t=>t.alive).length,people:Sn.list.length,cars:We.length}},debug:{P:it,cam:tn,cars:We,people:Sn,trees:kn,renderer:Vn,lighting:_a,setHour(n){_a.setHour(n)},signs:Br.signs,setStars(n){je=n,va=Gn},openMap(){Js&&ui.open(it)},closeMap(){ui.close()},mapOpen:()=>ui.isOpen(),mapState:()=>ui.state(),clearPolice(){for(let n of We)n.kind==="police"&&(n.expire=.01)},teleport(n,t,e){it.inCar?(it.inCar.x=n,it.inCar.z=t,e!==void 0&&(it.inCar.h=e)):(it.x=n,it.z=t,e!==void 0&&(it.h=e))},nearestCar:n=>th(n),getIn(n){_p(n)},hurtPlayer:xp,killHp(){it.hp=0,gp()},fire:mp}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

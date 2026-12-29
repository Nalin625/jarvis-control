(()=>{var fh="160";var U0=0,qu=1,z0=2;var Bd=1,dh=2,vi=3,oi=0,Xe=1,ye=2;var ri=0,ir=1,xs=2,Ku=3,Ju=4,F0=5,As=100,H0=101,N0=102,ju=103,Zu=104,O0=200,k0=201,G0=202,V0=203,_l=204,Sl=205,Q0=206,W0=207,Y0=208,X0=209,q0=210,K0=211,J0=212,j0=213,Z0=214,$0=0,tg=1,eg=2,da=3,ng=4,ig=5,sg=6,rg=7,Ld=0,og=1,ag=2,ki=0,Ah=1,ph=2,mh=3,ro=4,cg=5,gh=6;var Dd=300,or=301,ar=302,Yr=303,Tl=304,Va=306,vn=1e3,Un=1001,Cl=1002,Ye=1003,$u=1004;var Gc=1005;var on=1006,lg=1007;var Mi=1008;var Gi=1009,hg=1010,ug=1011,vh=1012,Id=1013,Ni=1014,Oi=1015,Tn=1016,Ud=1017,zd=1018,ms=1020,fg=1021,zn=1023,dg=1024,Ag=1025,gs=1026,cr=1027,pg=1028,Fd=1029,mg=1030,Hd=1031,Nd=1033,Vc=33776,Qc=33777,Wc=33778,Yc=33779,tf=35840,ef=35841,nf=35842,sf=35843,Od=36196,rf=37492,of=37496,af=37808,cf=37809,lf=37810,hf=37811,uf=37812,ff=37813,df=37814,Af=37815,pf=37816,mf=37817,gf=37818,vf=37819,xf=37820,Mf=37821,Xc=36492,wf=36494,Ef=36495,gg=36283,yf=36284,bf=36285,_f=36286;var Aa=2300,pa=2301,qc=2302,Sf=2400,Tf=2401,Cf=2402;var kd=3e3,vs=3001,vg=3200,xg=3201,Gd=0,Mg=1,Sn="",re="srgb",wi="srgb-linear",xh="display-p3",Qa="display-p3-linear",ma="linear",Re="srgb",ga="rec709",va="p3";var zs=7680;var Pf=519,wg=512,Eg=513,yg=514,Vd=515,bg=516,_g=517,Sg=518,Tg=519,Rf=35044,Wa=35048;var Bf="300 es",Pl=1035,xi=2e3,xa=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,Rl=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function an(n,t,e){return Math.max(t,Math.min(e,n))}function Cg(n,t){return(n%t+t)%t}function Jc(n,t,e){return(1-e)*n+e*t}function Lf(n){return(n&n-1)===0&&n!==0}function Bl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ir(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],g=s[0],A=s[3],m=s[6],x=s[1],v=s[4],_=s[7],T=s[2],P=s[5],M=s[8];return r[0]=o*g+a*x+c*T,r[3]=o*A+a*v+c*P,r[6]=o*m+a*_+c*M,r[1]=l*g+h*x+f*T,r[4]=l*A+h*v+f*P,r[7]=l*m+h*_+f*M,r[2]=d*g+u*x+p*T,r[5]=d*A+u*v+p*P,r[8]=d*m+u*_+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jc.makeScale(t,e)),this}rotate(t){return this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new ge;function Qd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pg(){let n=Ma("canvas");return n.style.display="block",n}var Df={};function Gr(n){n in Df||(Df[n]=!0,console.warn(n))}var If=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uf=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),No={[wi]:{transfer:ma,primaries:ga,toReference:n=>n,fromReference:n=>n},[re]:{transfer:Re,primaries:ga,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qa]:{transfer:ma,primaries:va,toReference:n=>n.applyMatrix3(Uf),fromReference:n=>n.applyMatrix3(If)},[xh]:{transfer:Re,primaries:va,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Uf),fromReference:n=>n.applyMatrix3(If).convertLinearToSRGB()}},Rg=new Set([wi,Qa]),Se={enabled:!0,_workingColorSpace:wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Rg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=No[t].toReference,s=No[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return No[n].primaries},getTransfer:function(n){return n===Sn?ma:No[n].transfer}};function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Ma("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sr(e[i]/255)*255):e[i]=sr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,Ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ar(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lg=0,Fn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Un,s=Un,r=on,o=Mi,a=zn,c=Gi,l=n.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ar(),this.name="",this.source=new Ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===vs?re:Sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===re?vs:kd}set encoding(t){Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vs?re:Sn}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Dd;Fn.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],g=c[2],A=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+A)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(u+1)/2,T=(m+1)/2,P=(h+d)/4,M=(f+g)/4,R=(p+A)/4;return v>_&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=P/i,r=M/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=P/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=M/r,s=R/r),this.set(i,s,r,e),this}let x=Math.sqrt((A-p)*(A-p)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(A-p)/x,this.y=(f-g)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vs?re:Sn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dl=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=g;return}if(f!==g||c!==d||l!==u||h!==p){let A=1-a,m=c*d+l*u+h*p+f*g,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),P=Math.atan2(T,m*x);A=Math.sin(A*P)/T,a=Math.sin(a*P)/T}let _=a*x;if(c=c*A+d*_,l=l*A+u*_,h=h*A+p*_,f=f*A+g*_,A===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-a*u,t[e+2]=l*p+h*u+a*d-c*f,t[e+3]=h*p-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new D,zf=new _e,Ei=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),ko.subVectors(this.max,Ur),Hs.subVectors(t.a,Ur),Ns.subVectors(t.b,Ur),Os.subVectors(t.c,Ur),Ii.subVectors(Ns,Hs),Ui.subVectors(Os,Ns),ls.subVectors(Hs,Os);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-ls.z,ls.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,ls.z,0,-ls.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-ls.y,ls.x,0];return!el(e,Hs,Ns,Os,ko)||(e=[1,0,0,0,1,0,0,0,1],!el(e,Hs,Ns,Os,ko))?!1:(Go.crossVectors(Ii,Ui),e=[Go.x,Go.y,Go.z],el(e,Hs,Ns,Os,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,Oo=new Ei,Hs=new D,Ns=new D,Os=new D,Ii=new D,Ui=new D,ls=new D,Ur=new D,ko=new D,Go=new D,hs=new D;function el(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hs.fromArray(n,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Dg=new Ei,zr=new D,nl=new D,Wi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(nl)),this.expandByPoint(zr.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new D,il=new D,Vo=new D,zi=new D,sl=new D,Qo=new D,rl=new D,ba=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){il.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(il);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=zi.dot(this.direction),c=-zi.dot(Vo),l=zi.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*c-a,d=o*a-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let g=1/h;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(il).addScaledVector(Vo,d),u}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){sl.subVectors(e,t),Qo.subVectors(i,t),rl.crossVectors(sl,Qo);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(Qo.crossVectors(zi,Qo));if(c<0)return null;let l=a*this.direction.dot(sl.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(rl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,p,g,A){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,p,g,A)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,p,g,A){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,g=l*f;e[0]=d+g*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,g=l*f;e[0]=d-g*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,g=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+g,e[1]=c*f,e[5]=g*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,p=a*c,g=a*l;e[0]=c*h,e[4]=g-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*c,u=o*l,p=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+g,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ig,t,Ug)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(i,Dn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(i,Dn)),Fi.normalize(),Wo.crossVectors(Dn,Fi),s[0]=Fi.x,s[4]=Wo.x,s[8]=Dn.x,s[1]=Fi.y,s[5]=Wo.y,s[9]=Dn.y,s[2]=Fi.z,s[6]=Wo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],g=i[6],A=i[10],m=i[14],x=i[3],v=i[7],_=i[11],T=i[15],P=s[0],M=s[4],R=s[8],w=s[12],b=s[1],I=s[5],W=s[9],$=s[13],U=s[2],F=s[6],C=s[10],V=s[14],G=s[3],Q=s[7],K=s[11],j=s[15];return r[0]=o*P+a*b+c*U+l*G,r[4]=o*M+a*I+c*F+l*Q,r[8]=o*R+a*W+c*C+l*K,r[12]=o*w+a*$+c*V+l*j,r[1]=h*P+f*b+d*U+u*G,r[5]=h*M+f*I+d*F+u*Q,r[9]=h*R+f*W+d*C+u*K,r[13]=h*w+f*$+d*V+u*j,r[2]=p*P+g*b+A*U+m*G,r[6]=p*M+g*I+A*F+m*Q,r[10]=p*R+g*W+A*C+m*K,r[14]=p*w+g*$+A*V+m*j,r[3]=x*P+v*b+_*U+T*G,r[7]=x*M+v*I+_*F+T*Q,r[11]=x*R+v*W+_*C+T*K,r[15]=x*w+v*$+_*V+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],g=t[7],A=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+g*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+A*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],g=t[13],A=t[14],m=t[15],x=f*A*l-g*d*l+g*c*u-a*A*u-f*c*m+a*d*m,v=p*d*l-h*A*l-p*c*u+o*A*u+h*c*m-o*d*m,_=h*g*l-p*f*l+p*a*u-o*g*u-h*a*m+o*f*m,T=p*f*c-h*g*c-p*a*d+o*g*d+h*a*A-o*f*A,P=e*x+i*v+s*_+r*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/P;return t[0]=x*M,t[1]=(g*d*r-f*A*r-g*s*u+i*A*u+f*s*m-i*d*m)*M,t[2]=(a*A*r-g*c*r+g*s*l-i*A*l-a*s*m+i*c*m)*M,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*M,t[4]=v*M,t[5]=(h*A*r-p*d*r+p*s*u-e*A*u-h*s*m+e*d*m)*M,t[6]=(p*c*r-o*A*r-p*s*l+e*A*l+o*s*m-e*c*m)*M,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*M,t[8]=_*M,t[9]=(p*f*r-h*g*r-p*i*u+e*g*u+h*i*m-e*f*m)*M,t[10]=(o*g*r-p*a*r+p*i*l-e*g*l-o*i*m+e*a*m)*M,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*M,t[12]=T*M,t[13]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*A+e*f*A)*M,t[14]=(p*a*s-o*g*s-p*i*c+e*g*c+o*i*A-e*a*A)*M,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,p=r*f,g=o*h,A=o*f,m=a*f,x=c*l,v=c*h,_=c*f,T=i.x,P=i.y,M=i.z;return s[0]=(1-(g+m))*T,s[1]=(u+_)*T,s[2]=(p-v)*T,s[3]=0,s[4]=(u-_)*P,s[5]=(1-(d+m))*P,s[6]=(A+x)*P,s[7]=0,s[8]=(p+v)*M,s[9]=(A-x)*M,s[10]=(1-(d+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,h=1/o,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=xi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),u,p;if(a===xi)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===xa)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=xi){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),d=(e+t)*l,u=(i+s)*h,p,g;if(a===xi)p=(o+r)*f,g=-2*f;else if(a===xa)p=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new D,Zn=new ee,Ig=new D(0,0,0),Ug=new D(1,1,1),Fi=new D,Wo=new D,Dn=new D,Ff=new ee,Hf=new _e,ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zg=0,Nf=new D,Gs=new _e,pi=new ee,Yo=new D,Fr=new D,Fg=new D,Hg=new _e,Of=new D(1,0,0),kf=new D(0,1,0),Gf=new D(0,0,1),Ng={type:"added"},Og={type:"removed"},hn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ai,i=new _e,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ge}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Fr,Yo,this.up):pi.lookAt(Yo,Fr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(pi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ng)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Og)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new D(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new D,mi=new D,ol=new D,gi=new D,Vs=new D,Qs=new D,Vf=new D,al=new D,cl=new D,ll=new D,Xo=!1,$s=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),mi.subVectors(i,e),ol.subVectors(t,e);let o=$n.dot($n),a=$n.dot(mi),c=$n.dot(ol),l=mi.dot(mi),h=mi.dot(ol),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(t,e,i,s,r,o,a,c){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),mi.subVectors(t,e),$n.cross(mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),$n.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,i),Qs.subVectors(r,i),al.subVectors(t,i);let c=Vs.dot(al),l=Qs.dot(al);if(c<=0&&l<=0)return e.copy(i);cl.subVectors(t,s);let h=Vs.dot(cl),f=Qs.dot(cl);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Vs,o);ll.subVectors(t,r);let u=Vs.dot(ll),p=Qs.dot(ll);if(p>=0&&u<=p)return e.copy(r);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Qs,a);let A=h*p-u*f;if(A<=0&&f-h>=0&&u-p>=0)return Vf.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Vf,a);let m=1/(A+g+d);return o=g*m,a=d*m,e.copy(i).addScaledVector(Vs,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},qo={h:0,s:0,l:0};function hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Cg(t,1),e=an(e,0,1),i=an(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=re){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let i=Wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Zc(t.r),this.g=Zc(t.g),this.b=Zc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return Se.fromWorkingColorSpace(gn.copy(this),t),Math.round(an(gn.r*255,0,255))*65536+Math.round(an(gn.g*255,0,255))*256+Math.round(an(gn.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=re){Se.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(qo);let i=Jc(Hi.h,qo.h,e),s=Jc(Hi.s,qo.s,e),r=Jc(Hi.l,qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new It;It.NAMES=Wd;var kg=0,Yi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=ir,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=Sl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new D,Ko=new _t,Le=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ir(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}};var Sa=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ta=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Gg=0,Qn=new ee,ul=new hn,Ws=new D,In=new Ei,Hr=new Ei,rn=new D,pe=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?Ta:Sa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(In.min,Hr.min),In.expandByPoint(rn),rn.addVectors(In.max,Hr.max),In.expandByPoint(rn)):(In.expandByPoint(Hr.min),In.expandByPoint(Hr.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),rn.add(Ws)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new D,h[b]=new D;let f=new D,d=new D,u=new D,p=new _t,g=new _t,A=new _t,m=new D,x=new D;function v(b,I,W){f.fromArray(s,b*3),d.fromArray(s,I*3),u.fromArray(s,W*3),p.fromArray(o,b*2),g.fromArray(o,I*2),A.fromArray(o,W*2),d.sub(f),u.sub(f),g.sub(p),A.sub(p);let $=1/(g.x*A.y-A.x*g.y);isFinite($)&&(m.copy(d).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar($),x.copy(u).multiplyScalar(g.x).addScaledVector(d,-A.x).multiplyScalar($),l[b].add(m),l[I].add(m),l[W].add(m),h[b].add(x),h[I].add(x),h[W].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let b=0,I=_.length;b<I;++b){let W=_[b],$=W.start,U=W.count;for(let F=$,C=$+U;F<C;F+=3)v(i[F+0],i[F+1],i[F+2])}let T=new D,P=new D,M=new D,R=new D;function w(b){M.fromArray(r,b*3),R.copy(M);let I=l[b];T.copy(I),T.sub(M.multiplyScalar(M.dot(I))).normalize(),P.crossVectors(R,I);let $=P.dot(h[b])<0?-1:1;c[b*4]=T.x,c[b*4+1]=T.y,c[b*4+2]=T.z,c[b*4+3]=$}for(let b=0,I=_.length;b<I;++b){let W=_[b],$=W.start,U=W.count;for(let F=$,C=$+U;F<C;F+=3)w(i[F+0]),w(i[F+1]),w(i[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),g=t.getX(d+1),A=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,A),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,A),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(A,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let g=0,A=c.length;g<A;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new Le(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new ee,us=new ba,Jo=new Wi,Wf=new D,Ys=new D,Xs=new D,qs=new D,fl=new D,jo=new D,Zo=new _t,$o=new _t,ta=new _t,Yf=new D,Xf=new D,qf=new D,ea=new D,na=new D,Lt=class extends hn{constructor(t=new pe,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(fl.fromBufferAttribute(f,t),o?jo.addScaledVector(fl,h):jo.addScaledVector(fl.sub(e),h))}e.add(jo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Jo.containsPoint(us.origin)===!1&&(us.intersectSphere(Jo,Wf)===null||us.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),us.copy(t.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let A=d[p],m=o[A.materialIndex],x=Math.max(A.start,u.start),v=Math.min(a.count,Math.min(A.start+A.count,u.start+u.count));for(let _=x,T=v;_<T;_+=3){let P=a.getX(_),M=a.getX(_+1),R=a.getX(_+2);s=ia(this,m,t,i,l,h,f,P,M,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let A=p,m=g;A<m;A+=3){let x=a.getX(A),v=a.getX(A+1),_=a.getX(A+2);s=ia(this,o,t,i,l,h,f,x,v,_),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let A=d[p],m=o[A.materialIndex],x=Math.max(A.start,u.start),v=Math.min(c.count,Math.min(A.start+A.count,u.start+u.count));for(let _=x,T=v;_<T;_+=3){let P=_,M=_+1,R=_+2;s=ia(this,m,t,i,l,h,f,P,M,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let A=p,m=g;A<m;A+=3){let x=A,v=A+1,_=A+2;s=ia(this,o,t,i,l,h,f,x,v,_),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}}};function Vg(n,t,e,i,s,r,o,a){let c;if(t.side===Xe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;na.copy(a),na.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:n}}function ia(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ys),n.getVertexPosition(c,Xs),n.getVertexPosition(l,qs);let h=Vg(n,t,e,i,Ys,Xs,qs,ea);if(h){s&&(Zo.fromBufferAttribute(s,a),$o.fromBufferAttribute(s,c),ta.fromBufferAttribute(s,l),h.uv=$s.getInterpolation(ea,Ys,Xs,qs,Zo,$o,ta,new _t)),r&&(Zo.fromBufferAttribute(r,a),$o.fromBufferAttribute(r,c),ta.fromBufferAttribute(r,l),h.uv1=$s.getInterpolation(ea,Ys,Xs,qs,Zo,$o,ta,new _t),h.uv2=h.uv1),o&&(Yf.fromBufferAttribute(o,a),Xf.fromBufferAttribute(o,c),qf.fromBufferAttribute(o,l),h.normal=$s.getInterpolation(ea,Ys,Xs,qs,Yf,Xf,qf,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};$s.getNormal(Ys,Xs,qs,f.normal),h.face=f}return h}var ne=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function p(g,A,m,x,v,_,T,P,M,R,w){let b=_/M,I=T/R,W=_/2,$=T/2,U=P/2,F=M+1,C=R+1,V=0,G=0,Q=new D;for(let K=0;K<C;K++){let j=K*I-$;for(let lt=0;lt<F;lt++){let Z=lt*b-W;Q[g]=Z*x,Q[A]=j*v,Q[m]=U,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[A]=0,Q[m]=P>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(lt/M),f.push(1-K/R),V+=1}}for(let K=0;K<R;K++)for(let j=0;j<M;j++){let lt=d+j+F*K,Z=d+j+F*(K+1),ct=d+(j+1)+F*(K+1),xt=d+(j+1)+F*K;c.push(lt,Z,xt),c.push(Z,ct,xt),G+=6}a.addGroup(u,G,w),u+=G,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Qg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yd(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var yi={clone:lr,merge:En},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ca=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Js=1,Xr=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ks,Js,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ks,Js,t,e);r.layers=this.layers,this.add(r);let o=new cn(Ks,Js,t,e);o.layers=this.layers,this.add(o);let a=new cn(Ks,Js,t,e);a.layers=this.layers,this.add(a);let c=new cn(Ks,Js,t,e);c.layers=this.layers,this.add(c);let l=new cn(Ks,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Pa=class extends Fn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===vs?re:Sn),this.texture=new Pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ri});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=on),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dl=new D,Xg=new D,qg=new ge,ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dl.subVectors(i,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qg.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Wi,sa=new D,Kr=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],p=s[9],g=s[10],A=s[11],m=s[12],x=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,A-u,_-m).normalize(),i[1].setComponents(c+r,d+l,A+u,_+m).normalize(),i[2].setComponents(c+o,d+h,A+p,_+x).normalize(),i[3].setComponents(c-o,d-h,A-p,_-x).normalize(),i[4].setComponents(c-a,d-f,A-g,_-v).normalize(),e===xi)i[5].setComponents(c+a,d+f,A+g,_+v).normalize();else if(e===xa)i[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kg(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,f){let d=h.array,u=h._updateRange,p=h.updateRanges;if(n.bindBuffer(f,l),u.count===-1&&p.length===0&&n.bufferSubData(f,0,d),p.length!==0){for(let g=0,A=p.length;g<A;g++){let m=p[g];e?n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var He=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],p=[],g=[],A=[];for(let m=0;m<h;m++){let x=m*d-o;for(let v=0;v<l;v++){let _=v*f-r;p.push(_,-x,0),g.push(0,0,1),A.push(v/a),A.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let v=x+l*m,_=x+l*(m+1),T=x+1+l*(m+1),P=x+1+l*m;u.push(v,_,P),u.push(_,T,P)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`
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
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qv=`PhysicalMaterial material;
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
#endif`,Kv=`struct PhysicalMaterial {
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
}`,Jv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,AM=`#define MATCAP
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
}`,pM=`#define NORMAL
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
}`,mM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,vM=`#define PHONG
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
}`,xM=`#define STANDARD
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
}`,MM=`#define STANDARD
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
}`,wM=`#define TOON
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
}`,EM=`#define TOON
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
}`,yM=`uniform float size;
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
}`,bM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,SM=`uniform vec3 color;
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
}`,TM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Jg,alphahash_pars_fragment:jg,alphamap_fragment:Zg,alphamap_pars_fragment:$g,alphatest_fragment:tv,alphatest_pars_fragment:ev,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:cv,iridescence_fragment:lv,bumpmap_pars_fragment:hv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:Av,color_fragment:pv,color_pars_fragment:mv,color_pars_vertex:gv,color_vertex:vv,common:xv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Ev,displacementmap_vertex:yv,emissivemap_fragment:bv,emissivemap_pars_fragment:_v,colorspace_fragment:Sv,colorspace_pars_fragment:Tv,envmap_fragment:Cv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Rv,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:Vv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Iv,fog_fragment:Uv,fog_pars_fragment:zv,gradientmap_pars_fragment:Fv,lightmap_fragment:Hv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:kv,lights_pars_begin:Gv,lights_toon_fragment:Qv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Yv,lights_phong_pars_fragment:Xv,lights_physical_fragment:qv,lights_physical_pars_fragment:Kv,lights_fragment_begin:Jv,lights_fragment_maps:jv,lights_fragment_end:Zv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:Ax,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:yx,packing:bx,premultiplied_alpha_fragment:_x,project_vertex:Sx,dithering_fragment:Tx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ix,skinbase_vertex:Ux,skinning_pars_vertex:zx,skinning_vertex:Fx,skinnormal_vertex:Hx,specularmap_fragment:Nx,specularmap_pars_fragment:Ox,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Qx,uv_pars_fragment:Wx,uv_pars_vertex:Yx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:Kx,background_frag:Jx,backgroundCube_vert:jx,backgroundCube_frag:Zx,cube_vert:$x,cube_frag:tM,depth_vert:eM,depth_frag:nM,distanceRGBA_vert:iM,distanceRGBA_frag:sM,equirect_vert:rM,equirect_frag:oM,linedashed_vert:aM,linedashed_frag:cM,meshbasic_vert:lM,meshbasic_frag:hM,meshlambert_vert:uM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:AM,meshnormal_vert:pM,meshnormal_frag:mM,meshphong_vert:gM,meshphong_frag:vM,meshphysical_vert:xM,meshphysical_frag:MM,meshtoon_vert:wM,meshtoon_frag:EM,points_vert:yM,points_frag:bM,shadow_vert:_M,shadow_frag:SM,sprite_vert:TM,sprite_frag:CM},Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},si={basic:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:En([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:En([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:En([Nt.points,Nt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:En([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:En([Nt.common,Nt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:En([Nt.sprite,Nt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:En([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:En([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};si.physical={uniforms:En([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var ra={r:0,b:0,g:0};function PM(n,t,e,i,s,r,o){let a=new It(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function p(A,m){let x=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?g(a,c):v&&v.isColor&&(g(v,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Va)?(h===void 0&&(h=new Lt(new ne(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:lr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Se.getTransfer(v.colorSpace)!==Re,(f!==v||d!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Lt(new He(2,2),new Ze({name:"BackgroundMaterial",uniforms:lr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Se.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function g(A,m){A.getRGB(ra,Yd(n)),i.buffers.color.setClear(ra.r,ra.g,ra.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(A,m=1){a.set(A),c=m,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:p}}function RM(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=A(null),l=c,h=!1;function f(U,F,C,V,G){let Q=!1;if(o){let K=g(V,C,F);l!==K&&(l=K,u(l.object)),Q=m(U,V,C,G),Q&&x(U,V,C,G)}else{let K=F.wireframe===!0;(l.geometry!==V.id||l.program!==C.id||l.wireframe!==K)&&(l.geometry=V.id,l.program=C.id,l.wireframe=K,Q=!0)}G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,R(U,F,C,V),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function p(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,F,C){let V=C.wireframe===!0,G=a[U.id];G===void 0&&(G={},a[U.id]=G);let Q=G[F.id];Q===void 0&&(Q={},G[F.id]=Q);let K=Q[V];return K===void 0&&(K=A(d()),Q[V]=K),K}function A(U){let F=[],C=[],V=[];for(let G=0;G<s;G++)F[G]=0,C[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:V,object:U,attributes:{},index:null}}function m(U,F,C,V){let G=l.attributes,Q=F.attributes,K=0,j=C.getAttributes();for(let lt in j)if(j[lt].location>=0){let ct=G[lt],xt=Q[lt];if(xt===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;K++}return l.attributesNum!==K||l.index!==V}function x(U,F,C,V){let G={},Q=F.attributes,K=0,j=C.getAttributes();for(let lt in j)if(j[lt].location>=0){let ct=Q[lt];ct===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(ct=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(ct=U.instanceColor));let xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),G[lt]=xt,K++}l.attributes=G,l.attributesNum=K,l.index=V}function v(){let U=l.newAttributes;for(let F=0,C=U.length;F<C;F++)U[F]=0}function _(U){T(U,0)}function T(U,F){let C=l.newAttributes,V=l.enabledAttributes,G=l.attributeDivisors;C[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),G[U]!==F&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),G[U]=F)}function P(){let U=l.newAttributes,F=l.enabledAttributes;for(let C=0,V=F.length;C<V;C++)F[C]!==U[C]&&(n.disableVertexAttribArray(C),F[C]=0)}function M(U,F,C,V,G,Q,K){K===!0?n.vertexAttribIPointer(U,F,C,G,Q):n.vertexAttribPointer(U,F,C,V,G,Q)}function R(U,F,C,V){if(i.isWebGL2===!1&&(U.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let G=V.attributes,Q=C.getAttributes(),K=F.defaultAttributeValues;for(let j in Q){let lt=Q[j];if(lt.location>=0){let Z=G[j];if(Z===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let ct=Z.normalized,xt=Z.itemSize,Et=e.get(Z);if(Et===void 0)continue;let Mt=Et.buffer,Tt=Et.type,zt=Et.bytesPerElement,Ut=i.isWebGL2===!0&&(Tt===n.INT||Tt===n.UNSIGNED_INT||Z.gpuType===Id);if(Z.isInterleavedBufferAttribute){let qt=Z.data,O=qt.stride,gt=Z.offset;if(qt.isInstancedInterleavedBuffer){for(let At=0;At<lt.locationSize;At++)T(lt.location+At,qt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let At=0;At<lt.locationSize;At++)_(lt.location+At);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let At=0;At<lt.locationSize;At++)M(lt.location+At,xt/lt.locationSize,Tt,ct,O*zt,(gt+xt/lt.locationSize*At)*zt,Ut)}else{if(Z.isInstancedBufferAttribute){for(let qt=0;qt<lt.locationSize;qt++)T(lt.location+qt,Z.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let qt=0;qt<lt.locationSize;qt++)_(lt.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let qt=0;qt<lt.locationSize;qt++)M(lt.location+qt,xt/lt.locationSize,Tt,ct,xt*zt,xt/lt.locationSize*qt*zt,Ut)}}else if(K!==void 0){let ct=K[j];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(lt.location,ct);break;case 3:n.vertexAttrib3fv(lt.location,ct);break;case 4:n.vertexAttrib4fv(lt.location,ct);break;default:n.vertexAttrib1fv(lt.location,ct)}}}}P()}function w(){W();for(let U in a){let F=a[U];for(let C in F){let V=F[C];for(let G in V)p(V[G].object),delete V[G];delete F[C]}delete a[U]}}function b(U){if(a[U.id]===void 0)return;let F=a[U.id];for(let C in F){let V=F[C];for(let G in V)p(V[G].object),delete V[G];delete F[C]}delete a[U.id]}function I(U){for(let F in a){let C=a[F];if(C[U.id]===void 0)continue;let V=C[U.id];for(let G in V)p(V[G].object),delete V[G];delete C[U.id]}}function W(){$(),h=!0,l!==c&&(l=c,u(l.object))}function $(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:W,resetDefaultState:$,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:_,disableUnusedAttributes:P}}function BM(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let u,p;if(s)u=n,p="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[p](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<d;p++)this.render(h[p],f[p]);else{u.multiDrawArraysWEBGL(r,h,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function LM(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,_=o||t.has("OES_texture_float"),T=v&&_,P=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:A,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:T,maxSamples:P}}function DM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ti,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,g=f.clipIntersection,A=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!A)r?h(null):l();else{let x=r?0:i,v=x*4,_=m.clippingState||null;c.value=_,_=h(p,d,v,u);for(let T=0;T!==v;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let g=f!==null?f.length:0,A=null;if(g!==0){if(A=c.value,p!==!0||A===null){let m=u+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(A===null||A.length<m)&&(A=new Float32Array(m));for(let v=0,_=u;v!==g;++v,_+=4)o.copy(f[v]).applyMatrix4(x,a),o.normal.toArray(A,_),A[_+3]=o.constant}c.value=A,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}function IM(n){let t=new WeakMap;function e(o,a){return a===Yr?o.mapping=or:a===Tl&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yr||a===Tl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new qr(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hr=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tr=4,Kf=[.125,.215,.35,.446,.526,.582],ps=20,Al=new hr,Jf=new It,pl=null,ml=0,gl=0,ds=(1+Math.sqrt(5))/2,js=1/ds,jf=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ds,js),new D(0,ds,-js),new D(js,0,ds),new D(-js,0,ds),new D(ds,js,0),new D(-ds,js,0)],Xi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Tn,format:zn,colorSpace:wi,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UM(r)),this._blurMaterial=zM(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Al)}_sceneToCubeUV(t,e,i,s){let a=new cn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Jf),h.toneMapping=ki,h.autoClear=!1;let u=new Te({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new Lt(new ne,u),g=!1,A=t.background;A?A.isColor&&(u.color.copy(A),t.background=null,g=!0):(u.color.copy(Jf),g=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;oa(s,x*v,m>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;oa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Al)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jf[(s-1)%jf.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Lt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ps-1),g=r/p,A=isFinite(r)?1+Math.floor(h*g):ps;A>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${A} samples when the maximum is set to ${ps}`);let m=[],x=0;for(let M=0;M<ps;++M){let R=M/g,w=Math.exp(-R*R/2);m.push(w),M===0?x+=w:M<A&&(x+=2*w)}for(let M=0;M<m.length;M++)m[M]=m[M]/x;d.envMap.value=t.texture,d.samples.value=A,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let _=this._sizeLods[s],T=3*_*(s>v-tr?s-v+tr:0),P=4*(this._cubeSize-_);oa(e,T,P,3*_,2*_),c.setRenderTarget(e),c.render(f,Al)}};function UM(n){let t=[],e=[],i=[],s=n,r=n-tr+1+Kf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-tr?c=Kf[o-n+tr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,g=3,A=2,m=1,x=new Float32Array(g*p*u),v=new Float32Array(A*p*u),_=new Float32Array(m*p*u);for(let P=0;P<u;P++){let M=P%3*2/3-1,R=P>2?0:-1,w=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];x.set(w,g*p*P),v.set(d,A*p*P);let b=[P,P,P,P,P,P];_.set(b,m*p*P)}let T=new pe;T.setAttribute("position",new Le(x,g)),T.setAttribute("uv",new Le(v,A)),T.setAttribute("faceIndex",new Le(_,m)),t.push(T),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zf(n,t,e){let i=new ln(n,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function zM(n,t,e){let i=new Float32Array(ps),s=new D(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function $f(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function td(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function FM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Yr||c===Tl,h=c===or||c===ar;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Xi(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Xi(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function HM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function NM(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let g=d.morphAttributes[p];for(let A=0,m=g.length;A<m;A++)t.remove(g[A])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let g=u[p];for(let A=0,m=g.length;A<m;A++)t.update(g[A],n.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,p=f.attributes.position,g=0;if(u!==null){let x=u.array;g=u.version;for(let v=0,_=x.length;v<_;v+=3){let T=x[v+0],P=x[v+1],M=x[v+2];d.push(T,P,P,M,M,T)}}else if(p!==void 0){let x=p.array;g=p.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let T=v+0,P=v+1,M=v+2;d.push(T,P,P,M,M,T)}}else return;let A=new(Qd(d)?Ta:Sa)(d,1);A.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,A)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function OM(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,p){n.drawElements(r,p,a,u*c),e.update(p,r,1)}function f(u,p,g){if(g===0)return;let A,m;if(s)A=n,m="drawElementsInstanced";else if(A=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",A===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}A[m](r,p,a,u*c,g),e.update(p,r,g)}function d(u,p,g){if(g===0)return;let A=t.get("WEBGL_multi_draw");if(A===null)for(let m=0;m<g;m++)this.render(u[m]/c,p[m]);else{A.multiDrawElementsWEBGL(r,p,0,a,u,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function kM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function GM(n,t){return n[0]-t[0]}function VM(n,t){return Math.abs(t[1])-Math.abs(n[1])}function QM(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Be,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=u!==void 0?u.length:0,g=r.get(h);if(g===void 0||g.count!==p){let U=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let x=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],M=h.morphAttributes.color||[],R=0;x===!0&&(R=1),v===!0&&(R=2),_===!0&&(R=3);let w=h.attributes.position.count*R,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let I=new Float32Array(w*b*4*p),W=new ya(I,w,b,p);W.type=Oi,W.needsUpdate=!0;let $=R*4;for(let F=0;F<p;F++){let C=T[F],V=P[F],G=M[F],Q=w*b*4*F;for(let K=0;K<C.count;K++){let j=K*$;x===!0&&(o.fromBufferAttribute(C,K),I[Q+j+0]=o.x,I[Q+j+1]=o.y,I[Q+j+2]=o.z,I[Q+j+3]=0),v===!0&&(o.fromBufferAttribute(V,K),I[Q+j+4]=o.x,I[Q+j+5]=o.y,I[Q+j+6]=o.z,I[Q+j+7]=0),_===!0&&(o.fromBufferAttribute(G,K),I[Q+j+8]=o.x,I[Q+j+9]=o.y,I[Q+j+10]=o.z,I[Q+j+11]=G.itemSize===4?o.w:1)}}g={count:p,texture:W,size:new _t(w,b)},r.set(h,g),h.addEventListener("dispose",U)}let A=0;for(let x=0;x<d.length;x++)A+=d[x];let m=h.morphTargetsRelative?1:1-A;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let u=d===void 0?0:d.length,p=i[h.id];if(p===void 0||p.length!==u){p=[];for(let v=0;v<u;v++)p[v]=[v,0];i[h.id]=p}for(let v=0;v<u;v++){let _=p[v];_[0]=v,_[1]=d[v]}p.sort(VM);for(let v=0;v<8;v++)v<u&&p[v][1]?(a[v][0]=p[v][0],a[v][1]=p[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(GM);let g=h.morphAttributes.position,A=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let _=a[v],T=_[0],P=_[1];T!==Number.MAX_SAFE_INTEGER&&P?(g&&h.getAttribute("morphTarget"+v)!==g[T]&&h.setAttribute("morphTarget"+v,g[T]),A&&h.getAttribute("morphNormal"+v)!==A[T]&&h.setAttribute("morphNormal"+v,A[T]),s[v]=P,m+=P):(g&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),A&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let x=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",x),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function WM(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ra=class extends Fn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:gs,h!==gs&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===gs&&(i=Ni),i===void 0&&h===cr&&(i=ms),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qd=new Fn,Kd=new Ra(1,1);Kd.compareFunction=Vd;var Jd=new ya,jd=new Dl,Zd=new Pa,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ya(n,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function YM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function KM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function JM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),tn(e,i)}}function jM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;sd.set(i),n.uniformMatrix3fv(this.addr,!1,sd),tn(e,i)}}function ZM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),tn(e,i)}}function $M(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function ew(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function nw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function iw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function rw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function ow(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function aw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Kd:qd;e.setTexture2D(t||r,s)}function cw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jd,s)}function lw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zd,s)}function hw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jd,s)}function uw(n){switch(n){case 5126:return YM;case 35664:return XM;case 35665:return qM;case 35666:return KM;case 35674:return JM;case 35675:return jM;case 35676:return ZM;case 5124:case 35670:return $M;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return lw;case 36289:case 36303:case 36311:case 36292:return hw}}function fw(n,t){n.uniform1fv(this.addr,t)}function dw(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Aw(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function pw(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function mw(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gw(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vw(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xw(n,t){n.uniform1iv(this.addr,t)}function Mw(n,t){n.uniform2iv(this.addr,t)}function ww(n,t){n.uniform3iv(this.addr,t)}function Ew(n,t){n.uniform4iv(this.addr,t)}function yw(n,t){n.uniform1uiv(this.addr,t)}function bw(n,t){n.uniform2uiv(this.addr,t)}function _w(n,t){n.uniform3uiv(this.addr,t)}function Sw(n,t){n.uniform4uiv(this.addr,t)}function Tw(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function Cw(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jd,r[o])}function Pw(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zd,r[o])}function Rw(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function Bw(n){switch(n){case 5126:return fw;case 35664:return dw;case 35665:return Aw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return vw;case 5124:case 35670:return xw;case 35667:case 35671:return Mw;case 35668:case 35672:return ww;case 35669:case 35673:return Ew;case 5125:return yw;case 36294:return bw;case 36295:return _w;case 36296:return Sw;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Rw}}var Il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uw(e.type)}},Ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bw(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function od(n,t){n.seq.push(t),n.map[t.id]=t}function Lw(n,t,e){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),o=vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){od(e,l===void 0?new Il(a,n,t):new Ul(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zl(a),od(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lw(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ad(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Dw=37297,Iw=0;function Uw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function zw(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===va&&e===ga?i="LinearDisplayP3ToLinearSRGB":t===ga&&e===va&&(i="LinearSRGBToLinearDisplayP3"),n){case wi:case Qa:return[i,"LinearTransferOETF"];case re:case xh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function cd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Uw(n.getShaderSource(t),o)}else return s}function Fw(n,t){let e=zw(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Hw(n,t){let e;switch(t){case Ah:e="Linear";break;case ph:e="Reinhard";break;case mh:e="OptimizedCineon";break;case ro:e="ACESFilmic";break;case gh:e="AgX";break;case cg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Nw(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(er).join(`
`)}function Ow(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(er).join(`
`)}function kw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function er(n){return n!==""}function ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(Vw,Ww)}var Qw=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ww(n,t){let e=Ae[t];if(e===void 0){let i=Qw.get(t);if(i!==void 0)e=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}var Yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(Yw,Xw)}function Xw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Kw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function jw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ld:t="ENVMAP_BLENDING_MULTIPLY";break;case og:t="ENVMAP_BLENDING_MIX";break;case ag:t="ENVMAP_BLENDING_ADD";break}return t}function Zw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function $w(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=qw(e),l=Kw(e),h=Jw(e),f=jw(e),d=Zw(e),u=e.isWebGL2?"":Nw(e),p=Ow(e),g=kw(r),A=s.createProgram(),m,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),x=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),x.length>0&&(x+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),x=[u,fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ki?Hw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Fw("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Fl(o),o=ld(o,e),o=hd(o,e),a=Fl(a),a=ld(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=v+m+o,T=v+x+a,P=ad(s,s.VERTEX_SHADER,_),M=ad(s,s.FRAGMENT_SHADER,T);s.attachShader(A,P),s.attachShader(A,M),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function R(W){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(A).trim(),U=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(M).trim(),C=!0,V=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,P,M);else{let G=cd(s,P,"vertex"),Q=cd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+G+`
`+Q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(U===""||F==="")&&(V=!1);V&&(W.diagnostics={runnable:C,programLog:$,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:x}})}s.deleteShader(P),s.deleteShader(M),w=new rr(s,A),b=Gw(s,A)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(A,Dw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iw++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=M,this}var tE=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nl(t),e.set(t,i)),i}},Nl=class{constructor(t){this.id=tE++,this.code=t,this.usedTimes=0}};function eE(n,t,e,i,s,r,o){let a=new _a,c=new Hl,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return w===0?"uv":`uv${w}`}function A(w,b,I,W,$){let U=W.fog,F=$.geometry,C=w.isMeshStandardMaterial?W.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||C),G=V&&V.mapping===Va?V.image.height:null,Q=p[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=K!==void 0?K.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Z,ct,xt,Et;if(Q){let me=si[Q];Z=me.vertexShader,ct=me.fragmentShader}else Z=w.vertexShader,ct=w.fragmentShader,c.update(w),xt=c.getVertexShaderID(w),Et=c.getFragmentShaderID(w);let Mt=n.getRenderTarget(),Tt=$.isInstancedMesh===!0,zt=$.isBatchedMesh===!0,Ut=!!w.map,qt=!!w.matcap,O=!!V,gt=!!w.aoMap,At=!!w.lightMap,Pt=!!w.bumpMap,pt=!!w.normalMap,Wt=!!w.displacementMap,Ot=!!w.emissiveMap,B=!!w.metalnessMap,S=!!w.roughnessMap,et=w.anisotropy>0,ot=w.clearcoat>0,St=w.iridescence>0,wt=w.sheen>0,Qt=w.transmission>0,Ht=et&&!!w.anisotropyMap,Vt=ot&&!!w.clearcoatMap,$t=ot&&!!w.clearcoatNormalMap,ae=ot&&!!w.clearcoatRoughnessMap,Ct=St&&!!w.iridescenceMap,be=St&&!!w.iridescenceThicknessMap,he=wt&&!!w.sheenColorMap,se=wt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,E=!!w.specularColorMap,N=!!w.specularIntensityMap,J=Qt&&!!w.transmissionMap,it=Qt&&!!w.thicknessMap,mt=!!w.gradientMap,nt=!!w.alphaMap,z=w.alphaTest>0,at=!!w.alphaHash,ft=!!w.extensions,Bt=!!F.attributes.uv1,yt=!!F.attributes.uv2,kt=!!F.attributes.uv3,Yt=ki;return w.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Yt=n.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:ct,defines:w.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:zt,instancing:Tt,instancingColor:Tt&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:wi,map:Ut,matcap:qt,envMap:O,envMapMode:O&&V.mapping,envMapCubeUVHeight:G,aoMap:gt,lightMap:At,bumpMap:Pt,normalMap:pt,displacementMap:d&&Wt,emissiveMap:Ot,normalMapObjectSpace:pt&&w.normalMapType===Mg,normalMapTangentSpace:pt&&w.normalMapType===Gd,metalnessMap:B,roughnessMap:S,anisotropy:et,anisotropyMap:Ht,clearcoat:ot,clearcoatMap:Vt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ae,iridescence:St,iridescenceMap:Ct,iridescenceThicknessMap:be,sheen:wt,sheenColorMap:he,sheenRoughnessMap:se,specularMap:Kt,specularColorMap:E,specularIntensityMap:N,transmission:Qt,transmissionMap:J,thicknessMap:it,gradientMap:mt,opaque:w.transparent===!1&&w.blending===ir,alphaMap:nt,alphaTest:z,alphaHash:at,combine:w.combine,mapUv:Ut&&g(w.map.channel),aoMapUv:gt&&g(w.aoMap.channel),lightMapUv:At&&g(w.lightMap.channel),bumpMapUv:Pt&&g(w.bumpMap.channel),normalMapUv:pt&&g(w.normalMap.channel),displacementMapUv:Wt&&g(w.displacementMap.channel),emissiveMapUv:Ot&&g(w.emissiveMap.channel),metalnessMapUv:B&&g(w.metalnessMap.channel),roughnessMapUv:S&&g(w.roughnessMap.channel),anisotropyMapUv:Ht&&g(w.anisotropyMap.channel),clearcoatMapUv:Vt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(w.sheenRoughnessMap.channel),specularMapUv:Kt&&g(w.specularMap.channel),specularColorMapUv:E&&g(w.specularColorMap.channel),specularIntensityMapUv:N&&g(w.specularIntensityMap.channel),transmissionMapUv:J&&g(w.transmissionMap.channel),thicknessMapUv:it&&g(w.thicknessMap.channel),alphaMapUv:nt&&g(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||et),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:yt,vertexUv3s:kt,pointsUvs:$.isPoints===!0&&!!F.attributes.uv&&(Ut||nt),fog:!!U,useFog:w.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:$.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ut&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ye,flipSided:w.side===Xe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:ft&&w.extensions.derivatives===!0,extensionFragDepth:ft&&w.extensions.fragDepth===!0,extensionDrawBuffers:ft&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(x(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function x(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function _(w){let b=p[w.type],I;if(b){let W=si[b];I=yi.clone(W.uniforms)}else I=w.uniforms;return I}function T(w,b){let I;for(let W=0,$=l.length;W<$;W++){let U=l[W];if(U.cacheKey===b){I=U,++I.usedTimes;break}}return I===void 0&&(I=new $w(n,b,w,r),l.push(I)),I}function P(w){if(--w.usedTimes===0){let b=l.indexOf(w);l[b]=l[l.length-1],l.pop(),w.destroy()}}function M(w){c.remove(w)}function R(){c.dispose()}return{getParameters:A,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:P,releaseShaderCache:M,programs:l,dispose:R}}function nE(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function iE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ad(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,p,g,A){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:g,group:A},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=A),t++,m}function a(f,d,u,p,g,A){let m=o(f,d,u,p,g,A);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,p,g,A){let m=o(f,d,u,p,g,A);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||iE),i.length>1&&i.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ad,n.set(i,[o])):s>=r.length?(o=new Ad,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function oE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var aE=0;function cE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lE(n,t){let e=new rE,i=oE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new ee,a=new ee;function c(h,f){let d=0,u=0,p=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let g=0,A=0,m=0,x=0,v=0,_=0,T=0,P=0,M=0,R=0,w=0;h.sort(cE);let b=f===!0?Math.PI:1;for(let W=0,$=h.length;W<$;W++){let U=h[W],F=U.color,C=U.intensity,V=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*C*b,u+=F.g*C*b,p+=F.b*C*b;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(U.sh.coefficients[Q],C);w++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*b),U.castShadow){let K=U.shadow,j=i.get(U);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,s.directionalShadow[g]=j,s.directionalShadowMap[g]=G,s.directionalShadowMatrix[g]=U.shadow.matrix,_++}s.directional[g]=Q,g++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(F).multiplyScalar(C*b),Q.distance=V,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,s.spot[m]=Q;let K=U.shadow;if(U.map&&(s.spotLightMap[M]=U.map,M++,K.updateMatrices(U),U.castShadow&&R++),s.spotLightMatrix[m]=K.matrix,U.castShadow){let j=i.get(U);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,s.spotShadow[m]=j,s.spotShadowMap[m]=G,P++}m++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(F).multiplyScalar(C),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),s.rectArea[x]=Q,x++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*b),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let K=U.shadow,j=i.get(U);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,s.pointShadow[A]=j,s.pointShadowMap[A]=G,s.pointShadowMatrix[A]=U.shadow.matrix,T++}s.point[A]=Q,A++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(C*b),Q.groundColor.copy(U.groundColor).multiplyScalar(C*b),s.hemi[v]=Q,v++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=p;let I=s.hash;(I.directionalLength!==g||I.pointLength!==A||I.spotLength!==m||I.rectAreaLength!==x||I.hemiLength!==v||I.numDirectionalShadows!==_||I.numPointShadows!==T||I.numSpotShadows!==P||I.numSpotMaps!==M||I.numLightProbes!==w)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=x,s.point.length=A,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=P+M-R,s.spotLightMap.length=M,s.numSpotLightShadowsWithMaps=R,s.numLightProbes=w,I.directionalLength=g,I.pointLength=A,I.spotLength=m,I.rectAreaLength=x,I.hemiLength=v,I.numDirectionalShadows=_,I.numPointShadows=T,I.numSpotShadows=P,I.numSpotMaps=M,I.numLightProbes=w,s.version=aE++)}function l(h,f){let d=0,u=0,p=0,g=0,A=0,m=f.matrixWorldInverse;for(let x=0,v=h.length;x<v;x++){let _=h[x];if(_.isDirectionalLight){let T=s.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=s.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=s.rectArea[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),o.copy(_.matrixWorld),o.premultiply(m),a.extractRotation(o),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let T=s.point[u];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let T=s.hemi[A];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),A++}}}return{setup:c,setupView:l,state:s}}function pd(n,t){let e=new lE(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hE(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new pd(n,t),e.set(r,[c])):o>=a.length?(c=new pd(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ol=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},uE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fE=`uniform sampler2D shadow_pass;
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
}`;function dE(n,t,e){let i=new Kr,s=new _t,r=new _t,o=new Be,a=new Ol({depthPacking:xg}),c=new kl,l={},h=e.maxTextureSize,f={[oi]:Xe,[Xe]:oi,[ye]:ye},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:uE,fragmentShader:fE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Lt(p,d),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let m=this.type;this.render=function(P,M,R){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||P.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ri),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let $=m!==vi&&this.type===vi,U=m===vi&&this.type!==vi;for(let F=0,C=P.length;F<C;F++){let V=P[F],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();if(s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||$===!0||U===!0){let j=this.type!==vi?{minFilter:Ye,magFilter:Ye}:{};G.map!==null&&G.map.dispose(),G.map=new ln(s.x,s.y,j),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let K=G.getViewportCount();for(let j=0;j<K;j++){let lt=G.getViewport(j);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),W.viewport(o),G.updateMatrices(V,j),i=G.getFrustum(),_(M,R,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===vi&&x(G,R),G.needsUpdate=!1}m=this.type,A.needsUpdate=!1,n.setRenderTarget(w,b,I)};function x(P,M){let R=t.update(g);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(M,null,R,d,g,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(M,null,R,u,g,null)}function v(P,M,R,w){let b=null,I=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let W=b.uuid,$=M.uuid,U=l[W];U===void 0&&(U={},l[W]=U);let F=U[$];F===void 0&&(F=b.clone(),U[$]=F,M.addEventListener("dispose",T)),b=F}if(b.visible=M.visible,b.wireframe=M.wireframe,w===vi?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:f[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=n.properties.get(b);W.light=R}return b}function _(P,M,R,w,b){if(P.visible===!1)return;if(P.layers.test(M.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===vi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let $=t.update(P),U=P.material;if(Array.isArray(U)){let F=$.groups;for(let C=0,V=F.length;C<V;C++){let G=F[C],Q=U[G.materialIndex];if(Q&&Q.visible){let K=v(P,Q,w,b);P.onBeforeShadow(n,P,M,R,$,K,G),n.renderBufferDirect(R,null,$,K,P,G),P.onAfterShadow(n,P,M,R,$,K,G)}}}else if(U.visible){let F=v(P,U,w,b);P.onBeforeShadow(n,P,M,R,$,F,null),n.renderBufferDirect(R,null,$,F,P,null),P.onAfterShadow(n,P,M,R,$,F,null)}}let W=P.children;for(let $=0,U=W.length;$<U;$++)_(W[$],M,R,w,b)}function T(P){P.target.removeEventListener("dispose",T);for(let R in l){let w=l[R],b=P.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function AE(n,t,e){let i=e.isWebGL2;function s(){let z=!1,at=new Be,ft=null,Bt=new Be(0,0,0,0);return{setMask:function(yt){ft!==yt&&!z&&(n.colorMask(yt,yt,yt,yt),ft=yt)},setLocked:function(yt){z=yt},setClear:function(yt,kt,Yt,le,me){me===!0&&(yt*=le,kt*=le,Yt*=le),at.set(yt,kt,Yt,le),Bt.equals(at)===!1&&(n.clearColor(yt,kt,Yt,le),Bt.copy(at))},reset:function(){z=!1,ft=null,Bt.set(-1,0,0,0)}}}function r(){let z=!1,at=null,ft=null,Bt=null;return{setTest:function(yt){yt?zt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(yt){at!==yt&&!z&&(n.depthMask(yt),at=yt)},setFunc:function(yt){if(ft!==yt){switch(yt){case $0:n.depthFunc(n.NEVER);break;case tg:n.depthFunc(n.ALWAYS);break;case eg:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case ng:n.depthFunc(n.EQUAL);break;case ig:n.depthFunc(n.GEQUAL);break;case sg:n.depthFunc(n.GREATER);break;case rg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=yt}},setLocked:function(yt){z=yt},setClear:function(yt){Bt!==yt&&(n.clearDepth(yt),Bt=yt)},reset:function(){z=!1,at=null,ft=null,Bt=null}}}function o(){let z=!1,at=null,ft=null,Bt=null,yt=null,kt=null,Yt=null,le=null,me=null;return{setTest:function(ce){z||(ce?zt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(ce){at!==ce&&!z&&(n.stencilMask(ce),at=ce)},setFunc:function(ce,we,ue){(ft!==ce||Bt!==we||yt!==ue)&&(n.stencilFunc(ce,we,ue),ft=ce,Bt=we,yt=ue)},setOp:function(ce,we,ue){(kt!==ce||Yt!==we||le!==ue)&&(n.stencilOp(ce,we,ue),kt=ce,Yt=we,le=ue)},setLocked:function(ce){z=ce},setClear:function(ce){me!==ce&&(n.clearStencil(ce),me=ce)},reset:function(){z=!1,at=null,ft=null,Bt=null,yt=null,kt=null,Yt=null,le=null,me=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},u={},p=new WeakMap,g=[],A=null,m=!1,x=null,v=null,_=null,T=null,P=null,M=null,R=null,w=new It(0,0,0),b=0,I=!1,W=null,$=null,U=null,F=null,C=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Q>=2);let j=null,lt={},Z=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),xt=new Be().fromArray(Z),Et=new Be().fromArray(ct);function Mt(z,at,ft,Bt){let yt=new Uint8Array(4),kt=n.createTexture();n.bindTexture(z,kt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<ft;Yt++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(at,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(at+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return kt}let Tt={};Tt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Tt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),zt(n.DEPTH_TEST),c.setFunc(da),Ot(!1),B(qu),zt(n.CULL_FACE),pt(ri);function zt(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function Ut(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function qt(z,at){return u[z]!==at?(n.bindFramebuffer(z,at),u[z]=at,i&&(z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at)),!0):!1}function O(z,at){let ft=g,Bt=!1;if(z)if(ft=p.get(at),ft===void 0&&(ft=[],p.set(at,ft)),z.isWebGLMultipleRenderTargets){let yt=z.texture;if(ft.length!==yt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,Yt=yt.length;kt<Yt;kt++)ft[kt]=n.COLOR_ATTACHMENT0+kt;ft.length=yt.length,Bt=!0}}else ft[0]!==n.COLOR_ATTACHMENT0&&(ft[0]=n.COLOR_ATTACHMENT0,Bt=!0);else ft[0]!==n.BACK&&(ft[0]=n.BACK,Bt=!0);Bt&&(e.isWebGL2?n.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function gt(z){return A!==z?(n.useProgram(z),A=z,!0):!1}let At={[As]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[N0]:n.FUNC_REVERSE_SUBTRACT};if(i)At[ju]=n.MIN,At[Zu]=n.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(At[ju]=z.MIN_EXT,At[Zu]=z.MAX_EXT)}let Pt={[O0]:n.ZERO,[k0]:n.ONE,[G0]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[q0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[Q0]:n.DST_ALPHA,[V0]:n.ONE_MINUS_SRC_COLOR,[Sl]:n.ONE_MINUS_SRC_ALPHA,[X0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[K0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(z,at,ft,Bt,yt,kt,Yt,le,me,ce){if(z===ri){m===!0&&(Ut(n.BLEND),m=!1);return}if(m===!1&&(zt(n.BLEND),m=!0),z!==F0){if(z!==x||ce!==I){if((v!==As||P!==As)&&(n.blendEquation(n.FUNC_ADD),v=As,P=As),ce)switch(z){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ju:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,T=null,M=null,R=null,w.set(0,0,0),b=0,x=z,I=ce}return}yt=yt||at,kt=kt||ft,Yt=Yt||Bt,(at!==v||yt!==P)&&(n.blendEquationSeparate(At[at],At[yt]),v=at,P=yt),(ft!==_||Bt!==T||kt!==M||Yt!==R)&&(n.blendFuncSeparate(Pt[ft],Pt[Bt],Pt[kt],Pt[Yt]),_=ft,T=Bt,M=kt,R=Yt),(le.equals(w)===!1||me!==b)&&(n.blendColor(le.r,le.g,le.b,me),w.copy(le),b=me),x=z,I=!1}function Wt(z,at){z.side===ye?Ut(n.CULL_FACE):zt(n.CULL_FACE);let ft=z.side===Xe;at&&(ft=!ft),Ot(ft),z.blending===ir&&z.transparent===!1?pt(ri):pt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let Bt=z.stencilWrite;l.setTest(Bt),Bt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),et(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?zt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(z){W!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),W=z)}function B(z){z!==U0?(zt(n.CULL_FACE),z!==$&&(z===qu?n.cullFace(n.BACK):z===z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),$=z}function S(z){z!==U&&(G&&n.lineWidth(z),U=z)}function et(z,at,ft){z?(zt(n.POLYGON_OFFSET_FILL),(F!==at||C!==ft)&&(n.polygonOffset(at,ft),F=at,C=ft)):Ut(n.POLYGON_OFFSET_FILL)}function ot(z){z?zt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function St(z){z===void 0&&(z=n.TEXTURE0+V-1),j!==z&&(n.activeTexture(z),j=z)}function wt(z,at,ft){ft===void 0&&(j===null?ft=n.TEXTURE0+V-1:ft=j);let Bt=lt[ft];Bt===void 0&&(Bt={type:void 0,texture:void 0},lt[ft]=Bt),(Bt.type!==z||Bt.texture!==at)&&(j!==ft&&(n.activeTexture(ft),j=ft),n.bindTexture(z,at||Tt[z]),Bt.type=z,Bt.texture=at)}function Qt(){let z=lt[j];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ht(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function E(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function N(z){xt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),xt.copy(z))}function J(z){Et.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Et.copy(z))}function it(z,at){let ft=f.get(at);ft===void 0&&(ft=new WeakMap,f.set(at,ft));let Bt=ft.get(z);Bt===void 0&&(Bt=n.getUniformBlockIndex(at,z.name),ft.set(z,Bt))}function mt(z,at){let Bt=f.get(at).get(z);h.get(at)!==Bt&&(n.uniformBlockBinding(at,Bt,z.__bindingPointIndex),h.set(at,Bt))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,lt={},u={},p=new WeakMap,g=[],A=null,m=!1,x=null,v=null,_=null,T=null,P=null,M=null,R=null,w=new It(0,0,0),b=0,I=!1,W=null,$=null,U=null,F=null,C=null,xt.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:zt,disable:Ut,bindFramebuffer:qt,drawBuffers:O,useProgram:gt,setBlending:pt,setMaterial:Wt,setFlipSided:Ot,setCullFace:B,setLineWidth:S,setPolygonOffset:et,setScissorTest:ot,activeTexture:St,bindTexture:wt,unbindTexture:Qt,compressedTexImage2D:Ht,compressedTexImage3D:Vt,texImage2D:Kt,texImage3D:E,updateUBOMapping:it,uniformBlockBinding:mt,texStorage2D:he,texStorage3D:se,texSubImage2D:$t,texSubImage3D:ae,compressedTexSubImage2D:Ct,compressedTexSubImage3D:be,scissor:N,viewport:J,reset:nt}}function pE(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(B){}function p(B,S){return u?new OffscreenCanvas(B,S):Ma("canvas")}function g(B,S,et,ot){let St=1;if((B.width>ot||B.height>ot)&&(St=ot/Math.max(B.width,B.height)),St<1||S===!0)if(typeof HTMLImageElement!="undefined"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&B instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&B instanceof ImageBitmap){let wt=S?Bl:Math.floor,Qt=wt(St*B.width),Ht=wt(St*B.height);f===void 0&&(f=p(Qt,Ht));let Vt=et?p(Qt,Ht):f;return Vt.width=Qt,Vt.height=Ht,Vt.getContext("2d").drawImage(B,0,0,Qt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Qt+"x"+Ht+")."),Vt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),B;return B}function A(B){return Lf(B.width)&&Lf(B.height)}function m(B){return a?!1:B.wrapS!==Un||B.wrapT!==Un||B.minFilter!==Ye&&B.minFilter!==on}function x(B,S){return B.generateMipmaps&&S&&B.minFilter!==Ye&&B.minFilter!==on}function v(B){n.generateMipmap(B)}function _(B,S,et,ot,St=!1){if(a===!1)return S;if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let wt=S;if(S===n.RED&&(et===n.FLOAT&&(wt=n.R32F),et===n.HALF_FLOAT&&(wt=n.R16F),et===n.UNSIGNED_BYTE&&(wt=n.R8)),S===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(wt=n.R8UI),et===n.UNSIGNED_SHORT&&(wt=n.R16UI),et===n.UNSIGNED_INT&&(wt=n.R32UI),et===n.BYTE&&(wt=n.R8I),et===n.SHORT&&(wt=n.R16I),et===n.INT&&(wt=n.R32I)),S===n.RG&&(et===n.FLOAT&&(wt=n.RG32F),et===n.HALF_FLOAT&&(wt=n.RG16F),et===n.UNSIGNED_BYTE&&(wt=n.RG8)),S===n.RGBA){let Qt=St?ma:Se.getTransfer(ot);et===n.FLOAT&&(wt=n.RGBA32F),et===n.HALF_FLOAT&&(wt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(wt=Qt===Re?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(wt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(wt=n.RGB5_A1)}return(wt===n.R16F||wt===n.R32F||wt===n.RG16F||wt===n.RG32F||wt===n.RGBA16F||wt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function T(B,S,et){return x(B,et)===!0||B.isFramebufferTexture&&B.minFilter!==Ye&&B.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function P(B){return B===Ye||B===$u||B===Gc?n.NEAREST:n.LINEAR}function M(B){let S=B.target;S.removeEventListener("dispose",M),w(S),S.isVideoTexture&&h.delete(S)}function R(B){let S=B.target;S.removeEventListener("dispose",R),I(S)}function w(B){let S=i.get(B);if(S.__webglInit===void 0)return;let et=B.source,ot=d.get(et);if(ot){let St=ot[S.__cacheKey];St.usedTimes--,St.usedTimes===0&&b(B),Object.keys(ot).length===0&&d.delete(et)}i.remove(B)}function b(B){let S=i.get(B);n.deleteTexture(S.__webglTexture);let et=B.source,ot=d.get(et);delete ot[S.__cacheKey],o.memory.textures--}function I(B){let S=B.texture,et=i.get(B),ot=i.get(S);if(ot.__webglTexture!==void 0&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(et.__webglFramebuffer[St]))for(let wt=0;wt<et.__webglFramebuffer[St].length;wt++)n.deleteFramebuffer(et.__webglFramebuffer[St][wt]);else n.deleteFramebuffer(et.__webglFramebuffer[St]);et.__webglDepthbuffer&&n.deleteRenderbuffer(et.__webglDepthbuffer[St])}else{if(Array.isArray(et.__webglFramebuffer))for(let St=0;St<et.__webglFramebuffer.length;St++)n.deleteFramebuffer(et.__webglFramebuffer[St]);else n.deleteFramebuffer(et.__webglFramebuffer);if(et.__webglDepthbuffer&&n.deleteRenderbuffer(et.__webglDepthbuffer),et.__webglMultisampledFramebuffer&&n.deleteFramebuffer(et.__webglMultisampledFramebuffer),et.__webglColorRenderbuffer)for(let St=0;St<et.__webglColorRenderbuffer.length;St++)et.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(et.__webglColorRenderbuffer[St]);et.__webglDepthRenderbuffer&&n.deleteRenderbuffer(et.__webglDepthRenderbuffer)}if(B.isWebGLMultipleRenderTargets)for(let St=0,wt=S.length;St<wt;St++){let Qt=i.get(S[St]);Qt.__webglTexture&&(n.deleteTexture(Qt.__webglTexture),o.memory.textures--),i.remove(S[St])}i.remove(S),i.remove(B)}let W=0;function $(){W=0}function U(){let B=W;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),W+=1,B}function F(B){let S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function C(B,S){let et=i.get(B);if(B.isVideoTexture&&Wt(B),B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){let ot=B.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(et,B,S);return}}e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+S)}function V(B,S){let et=i.get(B);if(B.version>0&&et.__version!==B.version){xt(et,B,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+S)}function G(B,S){let et=i.get(B);if(B.version>0&&et.__version!==B.version){xt(et,B,S);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+S)}function Q(B,S){let et=i.get(B);if(B.version>0&&et.__version!==B.version){Et(et,B,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+S)}let K={[vn]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},j={[Ye]:n.NEAREST,[$u]:n.NEAREST_MIPMAP_NEAREST,[Gc]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[lg]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},lt={[wg]:n.NEVER,[Tg]:n.ALWAYS,[Eg]:n.LESS,[Vd]:n.LEQUAL,[yg]:n.EQUAL,[Sg]:n.GEQUAL,[bg]:n.GREATER,[_g]:n.NOTEQUAL};function Z(B,S,et){if(et?(n.texParameteri(B,n.TEXTURE_WRAP_S,K[S.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,K[S.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,K[S.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,j[S.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,j[S.minFilter])):(n.texParameteri(B,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(B,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==Un||S.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(B,n.TEXTURE_MAG_FILTER,P(S.magFilter)),n.texParameteri(B,n.TEXTURE_MIN_FILTER,P(S.minFilter)),S.minFilter!==Ye&&S.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ot=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ye||S.minFilter!==Gc&&S.minFilter!==Mi||S.type===Oi&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===Tn&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function ct(B,S){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",M));let ot=S.source,St=d.get(ot);St===void 0&&(St={},d.set(ot,St));let wt=F(S);if(wt!==B.__cacheKey){St[wt]===void 0&&(St[wt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),St[wt].usedTimes++;let Qt=St[B.__cacheKey];Qt!==void 0&&(St[B.__cacheKey].usedTimes--,Qt.usedTimes===0&&b(S)),B.__cacheKey=wt,B.__webglTexture=St[wt].texture}return et}function xt(B,S,et){let ot=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=n.TEXTURE_3D);let St=ct(B,S),wt=S.source;e.bindTexture(ot,B.__webglTexture,n.TEXTURE0+et);let Qt=i.get(wt);if(wt.version!==Qt.__version||St===!0){e.activeTexture(n.TEXTURE0+et);let Ht=Se.getPrimaries(Se.workingColorSpace),Vt=S.colorSpace===Sn?null:Se.getPrimaries(S.colorSpace),$t=S.colorSpace===Sn||Ht===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ae=m(S)&&A(S.image)===!1,Ct=g(S.image,ae,!1,s.maxTextureSize);Ct=Ot(S,Ct);let be=A(Ct)||a,he=r.convert(S.format,S.colorSpace),se=r.convert(S.type),Kt=_(S.internalFormat,he,se,S.colorSpace,S.isVideoTexture);Z(ot,S,be);let E,N=S.mipmaps,J=a&&S.isVideoTexture!==!0&&Kt!==Od,it=Qt.__version===void 0||St===!0,mt=T(S,Ct,be);if(S.isDepthTexture)Kt=n.DEPTH_COMPONENT,a?S.type===Oi?Kt=n.DEPTH_COMPONENT32F:S.type===Ni?Kt=n.DEPTH_COMPONENT24:S.type===ms?Kt=n.DEPTH24_STENCIL8:Kt=n.DEPTH_COMPONENT16:S.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===gs&&Kt===n.DEPTH_COMPONENT&&S.type!==vh&&S.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ni,se=r.convert(S.type)),S.format===cr&&Kt===n.DEPTH_COMPONENT&&(Kt=n.DEPTH_STENCIL,S.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ms,se=r.convert(S.type))),it&&(J?e.texStorage2D(n.TEXTURE_2D,1,Kt,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,Kt,Ct.width,Ct.height,0,he,se,null));else if(S.isDataTexture)if(N.length>0&&be){J&&it&&e.texStorage2D(n.TEXTURE_2D,mt,Kt,N[0].width,N[0].height);for(let nt=0,z=N.length;nt<z;nt++)E=N[nt],J?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,E.width,E.height,he,se,E.data):e.texImage2D(n.TEXTURE_2D,nt,Kt,E.width,E.height,0,he,se,E.data);S.generateMipmaps=!1}else J?(it&&e.texStorage2D(n.TEXTURE_2D,mt,Kt,Ct.width,Ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct.width,Ct.height,he,se,Ct.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,Ct.width,Ct.height,0,he,se,Ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){J&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Kt,N[0].width,N[0].height,Ct.depth);for(let nt=0,z=N.length;nt<z;nt++)E=N[nt],S.format!==zn?he!==null?J?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,E.width,E.height,Ct.depth,he,E.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Kt,E.width,E.height,Ct.depth,0,E.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,E.width,E.height,Ct.depth,he,se,E.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Kt,E.width,E.height,Ct.depth,0,he,se,E.data)}else{J&&it&&e.texStorage2D(n.TEXTURE_2D,mt,Kt,N[0].width,N[0].height);for(let nt=0,z=N.length;nt<z;nt++)E=N[nt],S.format!==zn?he!==null?J?e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,E.width,E.height,he,E.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Kt,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,E.width,E.height,he,se,E.data):e.texImage2D(n.TEXTURE_2D,nt,Kt,E.width,E.height,0,he,se,E.data)}else if(S.isDataArrayTexture)J?(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Kt,Ct.width,Ct.height,Ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,he,se,Ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,Ct.width,Ct.height,Ct.depth,0,he,se,Ct.data);else if(S.isData3DTexture)J?(it&&e.texStorage3D(n.TEXTURE_3D,mt,Kt,Ct.width,Ct.height,Ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,he,se,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,Ct.width,Ct.height,Ct.depth,0,he,se,Ct.data);else if(S.isFramebufferTexture){if(it)if(J)e.texStorage2D(n.TEXTURE_2D,mt,Kt,Ct.width,Ct.height);else{let nt=Ct.width,z=Ct.height;for(let at=0;at<mt;at++)e.texImage2D(n.TEXTURE_2D,at,Kt,nt,z,0,he,se,null),nt>>=1,z>>=1}}else if(N.length>0&&be){J&&it&&e.texStorage2D(n.TEXTURE_2D,mt,Kt,N[0].width,N[0].height);for(let nt=0,z=N.length;nt<z;nt++)E=N[nt],J?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,he,se,E):e.texImage2D(n.TEXTURE_2D,nt,Kt,he,se,E);S.generateMipmaps=!1}else J?(it&&e.texStorage2D(n.TEXTURE_2D,mt,Kt,Ct.width,Ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,he,se,Ct)):e.texImage2D(n.TEXTURE_2D,0,Kt,he,se,Ct);x(S,be)&&v(ot),Qt.__version=wt.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Et(B,S,et){if(S.image.length!==6)return;let ot=ct(B,S),St=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+et);let wt=i.get(St);if(St.version!==wt.__version||ot===!0){e.activeTexture(n.TEXTURE0+et);let Qt=Se.getPrimaries(Se.workingColorSpace),Ht=S.colorSpace===Sn?null:Se.getPrimaries(S.colorSpace),Vt=S.colorSpace===Sn||Qt===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let $t=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let nt=0;nt<6;nt++)!$t&&!ae?Ct[nt]=g(S.image[nt],!1,!0,s.maxCubemapSize):Ct[nt]=ae?S.image[nt].image:S.image[nt],Ct[nt]=Ot(S,Ct[nt]);let be=Ct[0],he=A(be)||a,se=r.convert(S.format,S.colorSpace),Kt=r.convert(S.type),E=_(S.internalFormat,se,Kt,S.colorSpace),N=a&&S.isVideoTexture!==!0,J=wt.__version===void 0||ot===!0,it=T(S,be,he);Z(n.TEXTURE_CUBE_MAP,S,he);let mt;if($t){N&&J&&e.texStorage2D(n.TEXTURE_CUBE_MAP,it,E,be.width,be.height);for(let nt=0;nt<6;nt++){mt=Ct[nt].mipmaps;for(let z=0;z<mt.length;z++){let at=mt[z];S.format!==zn?se!==null?N?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z,0,0,at.width,at.height,se,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z,E,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z,0,0,at.width,at.height,se,Kt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z,E,at.width,at.height,0,se,Kt,at.data)}}}else{mt=S.mipmaps,N&&J&&(mt.length>0&&it++,e.texStorage2D(n.TEXTURE_CUBE_MAP,it,E,Ct[0].width,Ct[0].height));for(let nt=0;nt<6;nt++)if(ae){N?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct[nt].width,Ct[nt].height,se,Kt,Ct[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,E,Ct[nt].width,Ct[nt].height,0,se,Kt,Ct[nt].data);for(let z=0;z<mt.length;z++){let ft=mt[z].image[nt].image;N?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z+1,0,0,ft.width,ft.height,se,Kt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z+1,E,ft.width,ft.height,0,se,Kt,ft.data)}}else{N?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,se,Kt,Ct[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,E,se,Kt,Ct[nt]);for(let z=0;z<mt.length;z++){let at=mt[z];N?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z+1,0,0,se,Kt,at.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,z+1,E,se,Kt,at.image[nt])}}}x(S,he)&&v(n.TEXTURE_CUBE_MAP),wt.__version=St.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Mt(B,S,et,ot,St,wt){let Qt=r.convert(et.format,et.colorSpace),Ht=r.convert(et.type),Vt=_(et.internalFormat,Qt,Ht,et.colorSpace);if(!i.get(S).__hasExternalTextures){let ae=Math.max(1,S.width>>wt),Ct=Math.max(1,S.height>>wt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,wt,Vt,ae,Ct,S.depth,0,Qt,Ht,null):e.texImage2D(St,wt,Vt,ae,Ct,0,Qt,Ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),pt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,St,i.get(et).__webglTexture,0,Pt(S)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,St,i.get(et).__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(B,S,et){if(n.bindRenderbuffer(n.RENDERBUFFER,B),S.depthBuffer&&!S.stencilBuffer){let ot=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(et||pt(S)){let St=S.depthTexture;St&&St.isDepthTexture&&(St.type===Oi?ot=n.DEPTH_COMPONENT32F:St.type===Ni&&(ot=n.DEPTH_COMPONENT24));let wt=Pt(S);pt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,ot,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,ot,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,ot,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,B)}else if(S.depthBuffer&&S.stencilBuffer){let ot=Pt(S);et&&pt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,S.width,S.height):pt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,B)}else{let ot=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let St=0;St<ot.length;St++){let wt=ot[St],Qt=r.convert(wt.format,wt.colorSpace),Ht=r.convert(wt.type),Vt=_(wt.internalFormat,Qt,Ht,wt.colorSpace),$t=Pt(S);et&&pt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Vt,S.width,S.height):pt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,Vt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(B,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),C(S.depthTexture,0);let ot=i.get(S.depthTexture).__webglTexture,St=Pt(S);if(S.depthTexture.format===gs)pt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(S.depthTexture.format===cr)pt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ut(B){let S=i.get(B),et=B.isWebGLCubeRenderTarget===!0;if(B.depthTexture&&!S.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");zt(S.__webglFramebuffer,B)}else if(et){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]=n.createRenderbuffer(),Tt(S.__webglDepthbuffer[ot],B,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),Tt(S.__webglDepthbuffer,B,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(B,S,et){let ot=i.get(B);S!==void 0&&Mt(ot.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Ut(B)}function O(B){let S=B.texture,et=i.get(B),ot=i.get(S);B.addEventListener("dispose",R),B.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=S.version,o.memory.textures++);let St=B.isWebGLCubeRenderTarget===!0,wt=B.isWebGLMultipleRenderTargets===!0,Qt=A(B)||a;if(St){et.__webglFramebuffer=[];for(let Ht=0;Ht<6;Ht++)if(a&&S.mipmaps&&S.mipmaps.length>0){et.__webglFramebuffer[Ht]=[];for(let Vt=0;Vt<S.mipmaps.length;Vt++)et.__webglFramebuffer[Ht][Vt]=n.createFramebuffer()}else et.__webglFramebuffer[Ht]=n.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ht=0;Ht<S.mipmaps.length;Ht++)et.__webglFramebuffer[Ht]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(wt)if(s.drawBuffers){let Ht=B.texture;for(let Vt=0,$t=Ht.length;Vt<$t;Vt++){let ae=i.get(Ht[Vt]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&B.samples>0&&pt(B)===!1){let Ht=wt?S:[S];et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Vt=0;Vt<Ht.length;Vt++){let $t=Ht[Vt];et.__webglColorRenderbuffer[Vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Vt]);let ae=r.convert($t.format,$t.colorSpace),Ct=r.convert($t.type),be=_($t.internalFormat,ae,Ct,$t.colorSpace,B.isXRRenderTarget===!0),he=Pt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,be,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,et.__webglColorRenderbuffer[Vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Z(n.TEXTURE_CUBE_MAP,S,Qt);for(let Ht=0;Ht<6;Ht++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Vt=0;Vt<S.mipmaps.length;Vt++)Mt(et.__webglFramebuffer[Ht][Vt],B,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Vt);else Mt(et.__webglFramebuffer[Ht],B,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0);x(S,Qt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){let Ht=B.texture;for(let Vt=0,$t=Ht.length;Vt<$t;Vt++){let ae=Ht[Vt],Ct=i.get(ae);e.bindTexture(n.TEXTURE_2D,Ct.__webglTexture),Z(n.TEXTURE_2D,ae,Qt),Mt(et.__webglFramebuffer,B,ae,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,0),x(ae,Qt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let Ht=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(a?Ht=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ht,ot.__webglTexture),Z(Ht,S,Qt),a&&S.mipmaps&&S.mipmaps.length>0)for(let Vt=0;Vt<S.mipmaps.length;Vt++)Mt(et.__webglFramebuffer[Vt],B,S,n.COLOR_ATTACHMENT0,Ht,Vt);else Mt(et.__webglFramebuffer,B,S,n.COLOR_ATTACHMENT0,Ht,0);x(S,Qt)&&v(Ht),e.unbindTexture()}B.depthBuffer&&Ut(B)}function gt(B){let S=A(B)||a,et=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let ot=0,St=et.length;ot<St;ot++){let wt=et[ot];if(x(wt,S)){let Qt=B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ht=i.get(wt).__webglTexture;e.bindTexture(Qt,Ht),v(Qt),e.unbindTexture()}}}function At(B){if(a&&B.samples>0&&pt(B)===!1){let S=B.isWebGLMultipleRenderTargets?B.texture:[B.texture],et=B.width,ot=B.height,St=n.COLOR_BUFFER_BIT,wt=[],Qt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(B),Vt=B.isWebGLMultipleRenderTargets===!0;if(Vt)for(let $t=0;$t<S.length;$t++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let $t=0;$t<S.length;$t++){wt.push(n.COLOR_ATTACHMENT0+$t),B.depthBuffer&&wt.push(Qt);let ae=Ht.__ignoreDepthValues!==void 0?Ht.__ignoreDepthValues:!1;if(ae===!1&&(B.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Vt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[$t]),ae===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Qt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Qt])),Vt){let Ct=i.get(S[$t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,et,ot,0,0,et,ot,St,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Vt)for(let $t=0;$t<S.length;$t++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[$t]);let ae=i.get(S[$t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}}function Pt(B){return Math.min(s.maxSamples,B.samples)}function pt(B){let S=i.get(B);return a&&B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(B){let S=o.render.frame;h.get(B)!==S&&(h.set(B,S),B.update())}function Ot(B,S){let et=B.colorSpace,ot=B.format,St=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||B.format===Pl||et!==wi&&et!==Sn&&(Se.getTransfer(et)===Re?a===!1?t.has("EXT_sRGB")===!0&&ot===zn?(B.format=Pl,B.minFilter=on,B.generateMipmaps=!1):S=wa.sRGBToLinear(S):(ot!==zn||St!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),S}this.allocateTextureUnit=U,this.resetTextureUnits=$,this.setTexture2D=C,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=Q,this.rebindTextures=qt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pt}function mE(n,t,e){let i=e.isWebGL2;function s(r,o=Sn){let a,c=Se.getTransfer(o);if(r===Gi)return n.UNSIGNED_BYTE;if(r===Ud)return n.UNSIGNED_SHORT_4_4_4_4;if(r===zd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===hg)return n.BYTE;if(r===ug)return n.SHORT;if(r===vh)return n.UNSIGNED_SHORT;if(r===Id)return n.INT;if(r===Ni)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Tn)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fg)return n.ALPHA;if(r===zn)return n.RGBA;if(r===dg)return n.LUMINANCE;if(r===Ag)return n.LUMINANCE_ALPHA;if(r===gs)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===Pl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===pg)return n.RED;if(r===Fd)return n.RED_INTEGER;if(r===mg)return n.RG;if(r===Hd)return n.RG_INTEGER;if(r===Nd)return n.RGBA_INTEGER;if(r===Vc||r===Qc||r===Wc||r===Yc)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Vc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Vc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===tf||r===ef||r===nf||r===sf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===tf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ef)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Od)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rf||r===of)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===rf)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===of)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===af||r===cf||r===lf||r===hf||r===uf||r===ff||r===df||r===Af||r===pf||r===mf||r===gf||r===vf||r===xf||r===Mf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===af)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ff)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===df)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Af)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xc||r===wf||r===Ef)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Xc)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ef)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gg||r===yf||r===bf||r===_f)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Xc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===yf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_f)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ms?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Gl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gE={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let A=e.getJointPose(g,i),m=this._getHandJoint(l,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gE)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vl=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,g=e.getContextAttributes(),A=null,m=null,x=[],v=[],_=new _t,T=null,P=new cn;P.layers.enable(1),P.viewport=new Be;let M=new cn;M.layers.enable(2),M.viewport=new Be;let R=[P,M],w=new Gl;w.layers.enable(1),w.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=x[Z];return ct===void 0&&(ct=new Vr,x[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=x[Z];return ct===void 0&&(ct=new Vr,x[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=x[Z];return ct===void 0&&(ct=new Vr,x[Z]=ct),ct.getHandSpace()};function W(Z){let ct=v.indexOf(Z.inputSource);if(ct===-1)return;let xt=x[ct];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,l||o),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<x.length;Z++){let ct=v[Z];ct!==null&&(v[Z]=null,x[Z].disconnect(ct))}b=null,I=null,t.setRenderTarget(A),u=null,d=null,f=null,s=null,m=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new ln(u.framebufferWidth,u.framebufferHeight,{format:zn,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ct=null,xt=null,Et=null;g.depth&&(Et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?cr:gs,xt=g.stencil?ms:Ni);let Mt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new ln(d.textureWidth,d.textureHeight,{format:zn,type:Gi,depthTexture:new Ra(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Tt=t.properties.get(m);Tt.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Z){for(let ct=0;ct<Z.removed.length;ct++){let xt=Z.removed[ct],Et=v.indexOf(xt);Et>=0&&(v[Et]=null,x[Et].disconnect(xt))}for(let ct=0;ct<Z.added.length;ct++){let xt=Z.added[ct],Et=v.indexOf(xt);if(Et===-1){for(let Tt=0;Tt<x.length;Tt++)if(Tt>=v.length){v.push(xt),Et=Tt;break}else if(v[Tt]===null){v[Tt]=xt,Et=Tt;break}if(Et===-1)break}let Mt=x[Et];Mt&&Mt.connect(xt)}}let F=new D,C=new D;function V(Z,ct,xt){F.setFromMatrixPosition(ct.matrixWorld),C.setFromMatrixPosition(xt.matrixWorld);let Et=F.distanceTo(C),Mt=ct.projectionMatrix.elements,Tt=xt.projectionMatrix.elements,zt=Mt[14]/(Mt[10]-1),Ut=Mt[14]/(Mt[10]+1),qt=(Mt[9]+1)/Mt[5],O=(Mt[9]-1)/Mt[5],gt=(Mt[8]-1)/Mt[0],At=(Tt[8]+1)/Tt[0],Pt=zt*gt,pt=zt*At,Wt=Et/(-gt+At),Ot=Wt*-gt;ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ot),Z.translateZ(Wt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let B=zt+Wt,S=Ut+Wt,et=Pt-Ot,ot=pt+(Et-Ot),St=qt*Ut/S*B,wt=O*Ut/S*B;Z.projectionMatrix.makePerspective(et,ot,St,wt,B,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function G(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;w.near=M.near=P.near=Z.near,w.far=M.far=P.far=Z.far,(b!==w.near||I!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,I=w.far);let ct=Z.parent,xt=w.cameras;G(w,ct);for(let Et=0;Et<xt.length;Et++)G(xt[Et],ct);xt.length===2?V(w,P,M):w.projectionMatrix.copy(P.projectionMatrix),Q(Z,w,ct)};function Q(Z,ct,xt){xt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)};let K=null;function j(Z,ct){if(h=ct.getViewerPose(l||o),p=ct,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(m,u.framebuffer),t.setRenderTarget(m));let Et=!1;xt.length!==w.cameras.length&&(w.cameras.length=0,Et=!0);for(let Mt=0;Mt<xt.length;Mt++){let Tt=xt[Mt],zt=null;if(u!==null)zt=u.getViewport(Tt);else{let qt=f.getViewSubImage(d,Tt);zt=qt.viewport,Mt===0&&(t.setRenderTargetTextures(m,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(m))}let Ut=R[Mt];Ut===void 0&&(Ut=new cn,Ut.layers.enable(Mt),Ut.viewport=new Be,R[Mt]=Ut),Ut.matrix.fromArray(Tt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Tt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(zt.x,zt.y,zt.width,zt.height),Mt===0&&(w.matrix.copy(Ut.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Et===!0&&w.cameras.push(Ut)}}for(let xt=0;xt<x.length;xt++){let Et=v[xt],Mt=x[xt];Et!==null&&Mt!==void 0&&Mt.update(Et,ct,l||o)}K&&K(Z,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let lt=new Xd;lt.setAnimationLoop(j),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}};function vE(n,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function i(A,m){m.color.getRGB(A.fogColor.value,Yd(n)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function s(A,m,x,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(A,m):m.isMeshToonMaterial?(r(A,m),f(A,m)):m.isMeshPhongMaterial?(r(A,m),h(A,m)):m.isMeshStandardMaterial?(r(A,m),d(A,m),m.isMeshPhysicalMaterial&&u(A,m,_)):m.isMeshMatcapMaterial?(r(A,m),p(A,m)):m.isMeshDepthMaterial?r(A,m):m.isMeshDistanceMaterial?(r(A,m),g(A,m)):m.isMeshNormalMaterial?r(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?c(A,m,x,v):m.isSpriteMaterial?l(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===Xe&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===Xe&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(A.envMap.value=x,A.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap){A.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;A.lightMapIntensity.value=m.lightMapIntensity*v,e(m.lightMap,A.lightMapTransform)}m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function c(A,m,x,v){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*x,A.scale.value=v*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function l(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function f(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function d(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),t.get(m).envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function u(A,m,x){A.ior.value=m.ior,m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&A.clearcoatNormalScale.value.negate())),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=x.texture,A.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let x=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(x.matrixWorld),A.nearDistance.value=x.shadow.camera.near,A.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xE(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,v){let _=v.program;i.uniformBlockBinding(x,_)}function l(x,v){let _=s[x.id];_===void 0&&(p(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",A));let T=v.program;i.updateUBOMapping(x,T);let P=t.render.frame;r[x.id]!==P&&(d(x),r[x.id]=P)}function h(x){let v=f();x.__bindingPointIndex=v;let _=n.createBuffer(),T=x.__size,P=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],_=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let P=0,M=_.length;P<M;P++){let R=Array.isArray(_[P])?_[P]:[_[P]];for(let w=0,b=R.length;w<b;w++){let I=R[w];if(u(I,P,w,T)===!0){let W=I.__offset,$=Array.isArray(I.value)?I.value:[I.value],U=0;for(let F=0;F<$.length;F++){let C=$[F],V=g(C);typeof C=="number"||typeof C=="boolean"?(I.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,W+U,I.__data)):C.isMatrix3?(I.__data[0]=C.elements[0],I.__data[1]=C.elements[1],I.__data[2]=C.elements[2],I.__data[3]=0,I.__data[4]=C.elements[3],I.__data[5]=C.elements[4],I.__data[6]=C.elements[5],I.__data[7]=0,I.__data[8]=C.elements[6],I.__data[9]=C.elements[7],I.__data[10]=C.elements[8],I.__data[11]=0):(C.toArray(I.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,v,_,T){let P=x.value,M=v+"_"+_;if(T[M]===void 0)return typeof P=="number"||typeof P=="boolean"?T[M]=P:T[M]=P.clone(),!0;{let R=T[M];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return T[M]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function p(x){let v=x.uniforms,_=0,T=16;for(let M=0,R=v.length;M<R;M++){let w=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,I=w.length;b<I;b++){let W=w[b],$=Array.isArray(W.value)?W.value:[W.value];for(let U=0,F=$.length;U<F;U++){let C=$[U],V=g(C),G=_%T;G!==0&&T-G<V.boundary&&(_+=T-G),W.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=V.storage}}}let P=_%T;return P>0&&(_+=T-P),x.__size=_,x.__cache={},this}function g(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function A(x){let v=x.target;v.removeEventListener("dispose",A);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Jr=class{constructor(t={}){let{canvas:e=Pg(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),p=new Int32Array(4),g=null,A=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=re,this._useLegacyLights=!1,this.toneMapping=ki,this.toneMappingExposure=1;let v=this,_=!1,T=0,P=0,M=null,R=-1,w=null,b=new Be,I=new Be,W=null,$=new It(0),U=0,F=e.width,C=e.height,V=1,G=null,Q=null,K=new Be(0,0,F,C),j=new Be(0,0,F,C),lt=!1,Z=new Kr,ct=!1,xt=!1,Et=null,Mt=new ee,Tt=new _t,zt=new D,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qt(){return M===null?V:1}let O=i;function gt(y,k){for(let H=0;H<y.length;H++){let Y=y[H],q=e.getContext(Y,k);if(q!==null)return q}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",at,!1),O===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),O=gt(k,y),O===null)throw gt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let At,Pt,pt,Wt,Ot,B,S,et,ot,St,wt,Qt,Ht,Vt,$t,ae,Ct,be,he,se,Kt,E,N,J;function it(){At=new HM(O),Pt=new LM(O,At,t),At.init(Pt),E=new mE(O,At,Pt),pt=new AE(O,At,Pt),Wt=new kM(O),Ot=new nE,B=new pE(O,At,pt,Ot,Pt,E,Wt),S=new IM(v),et=new FM(v),ot=new Kg(O,Pt),N=new RM(O,At,ot,Pt),St=new NM(O,ot,Wt,N),wt=new WM(O,St,ot,Wt),he=new QM(O,Pt,B),ae=new DM(Ot),Qt=new eE(v,S,et,At,Pt,N,ae),Ht=new vE(v,Ot),Vt=new sE,$t=new hE(At,Pt),be=new PM(v,S,et,pt,wt,d,c),Ct=new dE(v,wt,Pt),J=new xE(O,Wt,Pt,pt),se=new BM(O,At,Wt,Pt),Kt=new OM(O,At,Wt,Pt),Wt.programs=Qt.programs,v.capabilities=Pt,v.extensions=At,v.properties=Ot,v.renderLists=Vt,v.shadowMap=Ct,v.state=pt,v.info=Wt}it();let mt=new Vl(v,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(F,C,!1))},this.getSize=function(y){return y.set(F,C)},this.setSize=function(y,k,H=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=y,C=k,e.width=Math.floor(y*V),e.height=Math.floor(k*V),H===!0&&(e.style.width=y+"px",e.style.height=k+"px"),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(F*V,C*V).floor()},this.setDrawingBufferSize=function(y,k,H){F=y,C=k,V=H,e.width=Math.floor(y*H),e.height=Math.floor(k*H),this.setViewport(0,0,y,k)},this.getCurrentViewport=function(y){return y.copy(b)},this.getViewport=function(y){return y.copy(K)},this.setViewport=function(y,k,H,Y){y.isVector4?K.set(y.x,y.y,y.z,y.w):K.set(y,k,H,Y),pt.viewport(b.copy(K).multiplyScalar(V).floor())},this.getScissor=function(y){return y.copy(j)},this.setScissor=function(y,k,H,Y){y.isVector4?j.set(y.x,y.y,y.z,y.w):j.set(y,k,H,Y),pt.scissor(I.copy(j).multiplyScalar(V).floor())},this.getScissorTest=function(){return lt},this.setScissorTest=function(y){pt.setScissorTest(lt=y)},this.setOpaqueSort=function(y){G=y},this.setTransparentSort=function(y){Q=y},this.getClearColor=function(y){return y.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(y=!0,k=!0,H=!0){let Y=0;if(y){let q=!1;if(M!==null){let st=M.texture.format;q=st===Nd||st===Hd||st===Fd}if(q){let st=M.texture.type,rt=st===Gi||st===Ni||st===vh||st===ms||st===Ud||st===zd,bt=be.getClearColor(),Ft=be.getClearAlpha(),Rt=bt.r,Dt=bt.g,Gt=bt.b;rt?(u[0]=Rt,u[1]=Dt,u[2]=Gt,u[3]=Ft,O.clearBufferuiv(O.COLOR,0,u)):(p[0]=Rt,p[1]=Dt,p[2]=Gt,p[3]=Ft,O.clearBufferiv(O.COLOR,0,p))}else Y|=O.COLOR_BUFFER_BIT}k&&(Y|=O.DEPTH_BUFFER_BIT),H&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Vt.dispose(),$t.dispose(),Ot.dispose(),S.dispose(),et.dispose(),wt.dispose(),N.dispose(),J.dispose(),Qt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",me),mt.removeEventListener("sessionend",ce),Et&&(Et.dispose(),Et=null),we.stop()};function nt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let y=Wt.autoReset,k=Ct.enabled,H=Ct.autoUpdate,Y=Ct.needsUpdate,q=Ct.type;it(),Wt.autoReset=y,Ct.enabled=k,Ct.autoUpdate=H,Ct.needsUpdate=Y,Ct.type=q}function at(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ft(y){let k=y.target;k.removeEventListener("dispose",ft),Bt(k)}function Bt(y){yt(y),Ot.remove(y)}function yt(y){let k=Ot.get(y).programs;k!==void 0&&(k.forEach(function(H){Qt.releaseProgram(H)}),y.isShaderMaterial&&Qt.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,H,Y,q,st){k===null&&(k=Ut);let rt=q.isMesh&&q.matrixWorld.determinant()<0,bt=dt(y,k,H,Y,q);pt.setMaterial(Y,rt);let Ft=H.index,Rt=1;if(Y.wireframe===!0){if(Ft=St.getWireframeAttribute(H),Ft===void 0)return;Rt=2}let Dt=H.drawRange,Gt=H.attributes.position,oe=Dt.start*Rt,te=(Dt.start+Dt.count)*Rt;st!==null&&(oe=Math.max(oe,st.start*Rt),te=Math.min(te,(st.start+st.count)*Rt)),Ft!==null?(oe=Math.max(oe,0),te=Math.min(te,Ft.count)):Gt!=null&&(oe=Math.max(oe,0),te=Math.min(te,Gt.count));let jt=te-oe;if(jt<0||jt===1/0)return;N.setup(q,Y,bt,H,Ft);let Ee,de=se;if(Ft!==null&&(Ee=ot.get(Ft),de=Kt,de.setIndex(Ee)),q.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*qt()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(q.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),pt.setLineWidth(Xt*qt()),q.isLineSegments?de.setMode(O.LINES):q.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else q.isPoints?de.setMode(O.POINTS):q.isSprite&&de.setMode(O.TRIANGLES);if(q.isBatchedMesh)de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)de.renderInstances(oe,jt,q.count);else if(H.isInstancedBufferGeometry){let Xt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,rs=Math.min(H.instanceCount,Xt);de.renderInstances(oe,jt,rs)}else de.render(oe,jt)};function kt(y,k,H){y.transparent===!0&&y.side===ye&&y.forceSinglePass===!1?(y.side=Xe,y.needsUpdate=!0,Oe(y,k,H),y.side=oi,y.needsUpdate=!0,Oe(y,k,H),y.side=ye):Oe(y,k,H)}this.compile=function(y,k,H=null){H===null&&(H=y),A=$t.get(H),A.init(),x.push(A),H.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),y!==H&&y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(v._useLegacyLights);let Y=new Set;return y.traverse(function(q){let st=q.material;if(st)if(Array.isArray(st))for(let rt=0;rt<st.length;rt++){let bt=st[rt];kt(bt,H,q),Y.add(bt)}else kt(st,H,q),Y.add(st)}),x.pop(),A=null,Y},this.compileAsync=function(y,k,H=null){let Y=this.compile(y,k,H);return new Promise(q=>{function st(){if(Y.forEach(function(rt){Ot.get(rt).currentProgram.isReady()&&Y.delete(rt)}),Y.size===0){q(y);return}setTimeout(st,10)}At.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Yt=null;function le(y){Yt&&Yt(y)}function me(){we.stop()}function ce(){we.start()}let we=new Xd;we.setAnimationLoop(le),typeof self!="undefined"&&we.setContext(self),this.setAnimationLoop=function(y){Yt=y,mt.setAnimationLoop(y),y===null?we.stop():we.start()},mt.addEventListener("sessionstart",me),mt.addEventListener("sessionend",ce),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,k,M),A=$t.get(y,x.length),A.init(),x.push(A),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Mt),xt=this.localClippingEnabled,ct=ae.init(this.clippingPlanes,xt),g=Vt.get(y,m.length),g.init(),m.push(g),ue(y,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,Q),this.info.render.frame++,ct===!0&&ae.beginShadows();let H=A.state.shadowsArray;if(Ct.render(H,y,k),ct===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(g,y),A.setupLights(v._useLegacyLights),k.isArrayCamera){let Y=k.cameras;for(let q=0,st=Y.length;q<st;q++){let rt=Y[q];Qe(g,y,rt,rt.viewport)}}else Qe(g,y,k);M!==null&&(B.updateMultisampleRenderTarget(M),B.updateRenderTargetMipmap(M)),y.isScene===!0&&y.onAfterRender(v,y,k),N.resetDefaultState(),R=-1,w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function ue(y,k,H,Y){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Z.intersectsSprite(y)){Y&&zt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Mt);let rt=wt.update(y),bt=y.material;bt.visible&&g.push(y,rt,bt,H,zt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Z.intersectsObject(y))){let rt=wt.update(y),bt=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),zt.copy(y.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),zt.copy(rt.boundingSphere.center)),zt.applyMatrix4(y.matrixWorld).applyMatrix4(Mt)),Array.isArray(bt)){let Ft=rt.groups;for(let Rt=0,Dt=Ft.length;Rt<Dt;Rt++){let Gt=Ft[Rt],oe=bt[Gt.materialIndex];oe&&oe.visible&&g.push(y,rt,oe,H,zt.z,Gt)}}else bt.visible&&g.push(y,rt,bt,H,zt.z,null)}}let st=y.children;for(let rt=0,bt=st.length;rt<bt;rt++)ue(st[rt],k,H,Y)}function Qe(y,k,H,Y){let q=y.opaque,st=y.transmissive,rt=y.transparent;A.setupLightsView(H),ct===!0&&ae.setGlobalState(v.clippingPlanes,H),st.length>0&&sn(q,st,k,H),Y&&pt.viewport(b.copy(Y)),q.length>0&&ze(q,k,H),st.length>0&&ze(st,k,H),rt.length>0&&ze(rt,k,H),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function sn(y,k,H,Y){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let st=Pt.isWebGL2;Et===null&&(Et=new ln(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?Tn:Gi,minFilter:Mi,samples:st?4:0})),v.getDrawingBufferSize(Tt),st?Et.setSize(Tt.x,Tt.y):Et.setSize(Bl(Tt.x),Bl(Tt.y));let rt=v.getRenderTarget();v.setRenderTarget(Et),v.getClearColor($),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let bt=v.toneMapping;v.toneMapping=ki,ze(y,H,Y),B.updateMultisampleRenderTarget(Et),B.updateRenderTargetMipmap(Et);let Ft=!1;for(let Rt=0,Dt=k.length;Rt<Dt;Rt++){let Gt=k[Rt],oe=Gt.object,te=Gt.geometry,jt=Gt.material,Ee=Gt.group;if(jt.side===ye&&oe.layers.test(Y.layers)){let de=jt.side;jt.side=Xe,jt.needsUpdate=!0,Me(oe,H,Y,te,jt,Ee),jt.side=de,jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(B.updateMultisampleRenderTarget(Et),B.updateRenderTargetMipmap(Et)),v.setRenderTarget(rt),v.setClearColor($,U),v.toneMapping=bt}function ze(y,k,H){let Y=k.isScene===!0?k.overrideMaterial:null;for(let q=0,st=y.length;q<st;q++){let rt=y[q],bt=rt.object,Ft=rt.geometry,Rt=Y===null?rt.material:Y,Dt=rt.group;bt.layers.test(H.layers)&&Me(bt,k,H,Ft,Rt,Dt)}}function Me(y,k,H,Y,q,st){y.onBeforeRender(v,k,H,Y,q,st),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(v,k,H,Y,y,st),q.transparent===!0&&q.side===ye&&q.forceSinglePass===!1?(q.side=Xe,q.needsUpdate=!0,v.renderBufferDirect(H,k,Y,q,y,st),q.side=oi,q.needsUpdate=!0,v.renderBufferDirect(H,k,Y,q,y,st),q.side=ye):v.renderBufferDirect(H,k,Y,q,y,st),y.onAfterRender(v,k,H,Y,q,st)}function Oe(y,k,H){k.isScene!==!0&&(k=Ut);let Y=Ot.get(y),q=A.state.lights,st=A.state.shadowsArray,rt=q.state.version,bt=Qt.getParameters(y,q.state,st,k,H),Ft=Qt.getProgramCacheKey(bt),Rt=Y.programs;Y.environment=y.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(y.isMeshStandardMaterial?et:S).get(y.envMap||Y.environment),Rt===void 0&&(y.addEventListener("dispose",ft),Rt=new Map,Y.programs=Rt);let Dt=Rt.get(Ft);if(Dt!==void 0){if(Y.currentProgram===Dt&&Y.lightsStateVersion===rt)return X(y,bt),Dt}else bt.uniforms=Qt.getUniforms(y),y.onBuild(H,bt,v),y.onBeforeCompile(bt,v),Dt=Qt.acquireProgram(bt,Ft),Rt.set(Ft,Dt),Y.uniforms=bt.uniforms;let Gt=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Gt.clippingPlanes=ae.uniform),X(y,bt),Y.needsLights=vt(y),Y.lightsStateVersion=rt,Y.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.currentProgram=Dt,Y.uniformsList=null,Dt}function L(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=rr.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function X(y,k){let H=Ot.get(y);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function dt(y,k,H,Y,q){k.isScene!==!0&&(k=Ut),B.resetTextureUnits();let st=k.fog,rt=Y.isMeshStandardMaterial?k.environment:null,bt=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:wi,Ft=(Y.isMeshStandardMaterial?et:S).get(Y.envMap||rt),Rt=Y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!H.morphAttributes.position,oe=!!H.morphAttributes.normal,te=!!H.morphAttributes.color,jt=ki;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(jt=v.toneMapping);let Ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=Ee!==void 0?Ee.length:0,Xt=Ot.get(Y),rs=A.state.lights;if(ct===!0&&(xt===!0||y!==w)){let Vn=y===w&&Y.id===R;ae.setState(Y,y,Vn)}let Ie=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==rs.state.version||Xt.outputColorSpace!==bt||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||Xt.envMap!==Ft||Y.fog===!0&&Xt.fog!==st||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ae.numPlanes||Xt.numIntersection!==ae.numIntersection)||Xt.vertexAlphas!==Rt||Xt.vertexTangents!==Dt||Xt.morphTargets!==Gt||Xt.morphNormals!==oe||Xt.morphColors!==te||Xt.toneMapping!==jt||Pt.isWebGL2===!0&&Xt.morphTargetsCount!==de)&&(Ie=!0):(Ie=!0,Xt.__version=Y.version);let Gn=Xt.currentProgram;Ie===!0&&(Gn=Oe(Y,k,q));let os=!1,fi=!1,as=!1,pn=Gn.getUniforms(),cs=Xt.uniforms;if(pt.useProgram(Gn.program)&&(os=!0,fi=!0,as=!0),Y.id!==R&&(R=Y.id,fi=!0),os||w!==y){pn.setValue(O,"projectionMatrix",y.projectionMatrix),pn.setValue(O,"viewMatrix",y.matrixWorldInverse);let Vn=pn.map.cameraPosition;Vn!==void 0&&Vn.setValue(O,zt.setFromMatrixPosition(y.matrixWorld)),Pt.logarithmicDepthBuffer&&pn.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pn.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),w!==y&&(w=y,fi=!0,as=!0)}if(q.isSkinnedMesh){pn.setOptional(O,q,"bindMatrix"),pn.setOptional(O,q,"bindMatrixInverse");let Vn=q.skeleton;Vn&&(Pt.floatVertexTextures?(Vn.boneTexture===null&&Vn.computeBoneTexture(),pn.setValue(O,"boneTexture",Vn.boneTexture,B)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(pn.setOptional(O,q,"batchingTexture"),pn.setValue(O,"batchingTexture",q._matricesTexture,B));let Oc=H.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&Pt.isWebGL2===!0)&&he.update(q,H,Gn),(fi||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,pn.setValue(O,"receiveShadow",q.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(cs.envMap.value=Ft,cs.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),fi&&(pn.setValue(O,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&ut(cs,as),st&&Y.fog===!0&&Ht.refreshFogUniforms(cs,st),Ht.refreshMaterialUniforms(cs,Y,V,C,Et),rr.upload(O,L(Xt),cs,B)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(rr.upload(O,L(Xt),cs,B),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pn.setValue(O,"center",q.center),pn.setValue(O,"modelViewMatrix",q.modelViewMatrix),pn.setValue(O,"normalMatrix",q.normalMatrix),pn.setValue(O,"modelMatrix",q.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Vn=Y.uniformsGroups;for(let kc=0,I0=Vn.length;kc<I0;kc++)if(Pt.isWebGL2){let Xu=Vn[kc];J.update(Xu,Gn),J.bind(Xu,Gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gn}function ut(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function vt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(y,k,H){Ot.get(y.texture).__webglTexture=k,Ot.get(y.depthTexture).__webglTexture=H;let Y=Ot.get(y);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=H===void 0,Y.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,k){let H=Ot.get(y);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,H=0){M=y,T=k,P=H;let Y=!0,q=null,st=!1,rt=!1;if(y){let Ft=Ot.get(y);Ft.__useDefaultFramebuffer!==void 0?(pt.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1):Ft.__webglFramebuffer===void 0?B.setupRenderTarget(y):Ft.__hasExternalTextures&&B.rebindTextures(y,Ot.get(y.texture).__webglTexture,Ot.get(y.depthTexture).__webglTexture);let Rt=y.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(rt=!0);let Dt=Ot.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Dt[k])?q=Dt[k][H]:q=Dt[k],st=!0):Pt.isWebGL2&&y.samples>0&&B.useMultisampledRTT(y)===!1?q=Ot.get(y).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[H]:q=Dt,b.copy(y.viewport),I.copy(y.scissor),W=y.scissorTest}else b.copy(K).multiplyScalar(V).floor(),I.copy(j).multiplyScalar(V).floor(),W=lt;if(pt.bindFramebuffer(O.FRAMEBUFFER,q)&&Pt.drawBuffers&&Y&&pt.drawBuffers(y,q),pt.viewport(b),pt.scissor(I),pt.setScissorTest(W),st){let Ft=Ot.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,H)}else if(rt){let Ft=Ot.get(y.texture),Rt=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,H||0,Rt)}R=-1},this.readRenderTargetPixels=function(y,k,H,Y,q,st,rt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&rt!==void 0&&(bt=bt[rt]),bt){pt.bindFramebuffer(O.FRAMEBUFFER,bt);try{let Ft=y.texture,Rt=Ft.format,Dt=Ft.type;if(Rt!==zn&&E.convert(Rt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Dt===Tn&&(At.has("EXT_color_buffer_half_float")||Pt.isWebGL2&&At.has("EXT_color_buffer_float"));if(Dt!==Gi&&E.convert(Dt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===Oi&&(Pt.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-Y&&H>=0&&H<=y.height-q&&O.readPixels(k,H,Y,q,E.convert(Rt),E.convert(Dt),st)}finally{let Ft=M!==null?Ot.get(M).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(y,k,H=0){let Y=Math.pow(2,-H),q=Math.floor(k.image.width*Y),st=Math.floor(k.image.height*Y);B.setTexture2D(k,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,y.x,y.y,q,st),pt.unbindTexture()},this.copyTextureToTexture=function(y,k,H,Y=0){let q=k.image.width,st=k.image.height,rt=E.convert(H.format),bt=E.convert(H.type);B.setTexture2D(H,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment),k.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Y,y.x,y.y,q,st,rt,bt,k.image.data):k.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Y,y.x,y.y,k.mipmaps[0].width,k.mipmaps[0].height,rt,k.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,Y,y.x,y.y,rt,bt,k.image),Y===0&&H.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),pt.unbindTexture()},this.copyTextureToTexture3D=function(y,k,H,Y,q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let st=y.max.x-y.min.x+1,rt=y.max.y-y.min.y+1,bt=y.max.z-y.min.z+1,Ft=E.convert(Y.format),Rt=E.convert(Y.type),Dt;if(Y.isData3DTexture)B.setTexture3D(Y,0),Dt=O.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)B.setTexture2DArray(Y,0),Dt=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Gt=O.getParameter(O.UNPACK_ROW_LENGTH),oe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),te=O.getParameter(O.UNPACK_SKIP_PIXELS),jt=O.getParameter(O.UNPACK_SKIP_ROWS),Ee=O.getParameter(O.UNPACK_SKIP_IMAGES),de=H.isCompressedTexture?H.mipmaps[q]:H.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,de.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,y.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,y.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,y.min.z),H.isDataTexture||H.isData3DTexture?O.texSubImage3D(Dt,q,k.x,k.y,k.z,st,rt,bt,Ft,Rt,de.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Dt,q,k.x,k.y,k.z,st,rt,bt,Ft,de.data)):O.texSubImage3D(Dt,q,k.x,k.y,k.z,st,rt,bt,Ft,Rt,de),O.pixelStorei(O.UNPACK_ROW_LENGTH,Gt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,te),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ee),q===0&&Y.generateMipmaps&&O.generateMipmap(Dt),pt.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?B.setTextureCube(y,0):y.isData3DTexture?B.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?B.setTexture2DArray(y,0):B.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){T=0,P=0,M=null,pt.reset(),N.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xh?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===Qa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===re?vs:kd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vs?re:wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ql=class extends Jr{};Ql.prototype.isWebGL1Renderer=!0;var Ba=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ms=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Ye,h=Ye,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends Le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new ee,md=new ee,aa=[],gd=new Ei,ME=new ee,Nr=new Lt,Or=new Wi,fe=class extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ME)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),gd.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Or.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),md.multiplyMatrices(i,Zs),Nr.matrixWorld=md,Nr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let c=aa[o];c.instanceId=r,c.object=this,e.push(c)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Es=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vd=new D,xd=new D,Md=new ee,xl=new ba,ca=new Wi,jr=class extends hn{constructor(t=new pe,e=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)vd.fromBufferAttribute(e,s-1),xd.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=vd.distanceTo(xd);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Md.copy(s).invert(),xl.copy(t.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new D,h=new D,f=new D,d=new D,u=this.isLineSegments?2:1,p=i.index,A=i.attributes.position;if(p!==null){let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let v=m,_=x-1;v<_;v+=u){let T=p.getX(v),P=p.getX(v+1);if(l.fromBufferAttribute(A,T),h.fromBufferAttribute(A,P),xl.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),x=Math.min(A.count,o.start+o.count);for(let v=m,_=x-1;v<_;v+=u){if(l.fromBufferAttribute(A,v),h.fromBufferAttribute(A,v+1),xl.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(d);P<t.near||P>t.far||e.push({distance:P,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},wd=new D,Ed=new D,La=class extends jr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)wd.fromBufferAttribute(e,s),Ed.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wd.distanceTo(Ed);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ve=class extends Fn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,c=new ee;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(an(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(an(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new _t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends Zr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var la=new D,Ml=new wh,wl=new wh,El=new wh,Yl=class extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),l=la);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),A=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),A<1e-4&&(A=g),Ml.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,g,A),wl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,g,A),El.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,g,A)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),wl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),El.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ml.calc(c),wl.calc(c),El.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function wE(n,t){let e=1-n;return e*e*t}function EE(n,t){return 2*(1-n)*n*t}function yE(n,t){return n*n*t}function Qr(n,t,e,i){return wE(n,t)+EE(n,e)+yE(n,i)}function bE(n,t){let e=1-n;return e*e*e*t}function _E(n,t){let e=1-n;return 3*e*e*n*t}function SE(n,t){return 3*(1-n)*n*n*t}function TE(n,t){return n*n*n*t}function Wr(n,t,e,i,s){return bE(n,t)+_E(n,e)+SE(n,i)+TE(n,s)}var Da=class extends Wn{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends Wn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Wn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Wn{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends Wn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y),Qr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(yd(a,c.x,l.x,h.x,f.x),yd(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Yl,CubicBezierCurve:Da,CubicBezierCurve3:Xl,EllipseCurve:Zr,LineCurve:Ia,LineCurve3:ql,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Kl,SplineCurve:za}),jl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Jl[s.type]().fromJSON(s))}return this}},ci=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ia(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ua(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Da(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new za(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Zr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class n extends pe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new D,d=new _t,u=new D,p=new D,g=new D,A=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:A=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-A,u.z=m*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:A=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-A,u.z=m*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(p)}for(let x=0;x<=e;x++){let v=i+x*h*s,_=Math.sin(v),T=Math.cos(v);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*_,f.y=t[P].y,f.z=t[P].x*T,o.push(f.x,f.y,f.z),d.x=x/e,d.y=P/(t.length-1),a.push(d.x,d.y);let M=c[3*P+0]*_,R=c[3*P+1],w=c[3*P+0]*T;l.push(M,R,w)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let _=v+x*t.length,T=_,P=_+t.length,M=_+t.length+1,R=_+1;r.push(T,P,R),r.push(M,R,P)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ys=class n extends qi{constructor(t=1,e=1,i=4,s=8){let r=new ci;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},$r=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,g=[],A=i/2,m=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function x(){let _=new D,T=new D,P=0,M=(e-t)/i;for(let R=0;R<=r;R++){let w=[],b=R/r,I=b*(e-t)+t;for(let W=0;W<=s;W++){let $=W/s,U=$*c+a,F=Math.sin(U),C=Math.cos(U);T.x=I*F,T.y=-b*i+A,T.z=I*C,f.push(T.x,T.y,T.z),_.set(F,M,C).normalize(),d.push(_.x,_.y,_.z),u.push($,1-b),w.push(p++)}g.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let b=g[w][R],I=g[w+1][R],W=g[w+1][R+1],$=g[w][R+1];h.push(b,I,$),h.push(I,W,$),P+=6}l.addGroup(m,P,0),m+=P}function v(_){let T=p,P=new _t,M=new D,R=0,w=_===!0?t:e,b=_===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,A*b,0),d.push(0,b,0),u.push(.5,.5),p++;let I=p;for(let W=0;W<=s;W++){let U=W/s*c+a,F=Math.cos(U),C=Math.sin(U);M.x=w*C,M.y=A*b,M.z=w*F,f.push(M.x,M.y,M.z),d.push(0,b,0),P.x=F*.5+.5,P.y=C*.5*b+.5,u.push(P.x,P.y),p++}for(let W=0;W<s;W++){let $=T+W,U=I+W;_===!0?h.push(U,U+1,$):h.push(U+1,U,$),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class n extends Ce{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pe=class extends ci{constructor(t){super(t),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ci().fromJSON(s))}return this}},CE={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=$d(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(i&&(r=DE(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let p=e;p<s;p+=e)f=n[p],d=n[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return to(r,o,e,a,c,u,0),o}};function $d(n,t,e,i,s){let r,o;if(s===QE(n,t,e,i)>0)for(r=t;r<e;r+=i)o=bd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=bd(r,n[r],n[r+1],o);return o&&Xa(o,o.next)&&(no(o),o=o.next),o}function bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xa(e,e.next)||ke(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function to(n,t,e,i,s,r,o){if(!n)return;!o&&r&&HE(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?RE(n,i,s,r):PE(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),no(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=BE(bs(n),t,e),to(n,t,e,i,s,r,2)):o===2&&LE(n,t,e,i,s,r):to(bs(n),t,e,i,s,r,1);break}}}function PE(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&nr(s,a,r,c,o,l,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function RE(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<d?h:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,A=h>f?h>d?h:d:f>d?f:d,m=Zl(u,p,t,e,i),x=Zl(g,A,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=x;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=A&&v!==s&&v!==o&&nr(a,h,c,f,l,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=g&&_.y>=p&&_.y<=A&&_!==s&&_!==o&&nr(a,h,c,f,l,d,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=A&&v!==s&&v!==o&&nr(a,h,c,f,l,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=u&&_.x<=g&&_.y>=p&&_.y<=A&&_!==s&&_!==o&&nr(a,h,c,f,l,d,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function BE(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Xa(s,r)&&tA(s,i,i.next,r)&&eo(s,r)&&eo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),no(i),no(i.next),i=n=r),i=i.next}while(i!==n);return bs(i)}function LE(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kE(o,a)){let c=eA(o,a);o=bs(o,o.next),c=bs(c,c.next),to(o,t,e,i,s,r,0),to(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function DE(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=$d(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(OE(l));for(s.sort(IE),r=0;r<s.length;r++)e=UE(s[r],e);return e}function IE(n,t){return n.x-t.x}function UE(n,t){let e=zE(n,t);if(!e)return t;let i=eA(e,n);return bs(i,i.next),bs(e,e.next)}function zE(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&nr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),eo(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&FE(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function FE(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function HE(n,t,e,i){let s=n;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,NE(s)}function NE(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Zl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function OE(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function kE(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!GE(n,t)&&(eo(n,t)&&eo(t,n)&&VE(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Xa(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xa(n,t){return n.x===t.x&&n.y===t.y}function tA(n,t,e,i){let s=ua(ke(n,t,e)),r=ua(ke(n,t,i)),o=ua(ke(e,i,n)),a=ua(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&ha(n,e,t)||r===0&&ha(n,i,t)||o===0&&ha(e,n,i)||a===0&&ha(e,t,i))}function ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ua(n){return n>0?1:n<0?-1:0}function GE(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&tA(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function eo(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function VE(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function eA(n,t){let e=new $l(n.i,n.x,n.y),i=new $l(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bd(n,t,e,i){let s=new $l(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $l(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function QE(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_d(t),Sd(i,t);let o=t.length;e.forEach(_d);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Sd(i,e[c]);let a=CE.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function _d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yn=class n extends pe{constructor(t=new Pe([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,A=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:WE,v,_=!1,T,P,M,R;m&&(v=m.getSpacedPoints(h),_=!0,d=!1,T=m.computeFrenetFrames(h,!1),P=new D,M=new D,R=new D),d||(A=0,u=0,p=0,g=0);let w=a.extractPoints(l),b=w.shape,I=w.holes;if(!Vi.isClockWise(b)){b=b.reverse();for(let O=0,gt=I.length;O<gt;O++){let At=I[O];Vi.isClockWise(At)&&(I[O]=At.reverse())}}let $=Vi.triangulateShape(b,I),U=b;for(let O=0,gt=I.length;O<gt;O++){let At=I[O];b=b.concat(At)}function F(O,gt,At){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(gt,At)}let C=b.length,V=$.length;function G(O,gt,At){let Pt,pt,Wt,Ot=O.x-gt.x,B=O.y-gt.y,S=At.x-O.x,et=At.y-O.y,ot=Ot*Ot+B*B,St=Ot*et-B*S;if(Math.abs(St)>Number.EPSILON){let wt=Math.sqrt(ot),Qt=Math.sqrt(S*S+et*et),Ht=gt.x-B/wt,Vt=gt.y+Ot/wt,$t=At.x-et/Qt,ae=At.y+S/Qt,Ct=(($t-Ht)*et-(ae-Vt)*S)/(Ot*et-B*S);Pt=Ht+Ot*Ct-O.x,pt=Vt+B*Ct-O.y;let be=Pt*Pt+pt*pt;if(be<=2)return new _t(Pt,pt);Wt=Math.sqrt(be/2)}else{let wt=!1;Ot>Number.EPSILON?S>Number.EPSILON&&(wt=!0):Ot<-Number.EPSILON?S<-Number.EPSILON&&(wt=!0):Math.sign(B)===Math.sign(et)&&(wt=!0),wt?(Pt=-B,pt=Ot,Wt=Math.sqrt(ot)):(Pt=Ot,pt=B,Wt=Math.sqrt(ot/2))}return new _t(Pt/Wt,pt/Wt)}let Q=[];for(let O=0,gt=U.length,At=gt-1,Pt=O+1;O<gt;O++,At++,Pt++)At===gt&&(At=0),Pt===gt&&(Pt=0),Q[O]=G(U[O],U[At],U[Pt]);let K=[],j,lt=Q.concat();for(let O=0,gt=I.length;O<gt;O++){let At=I[O];j=[];for(let Pt=0,pt=At.length,Wt=pt-1,Ot=Pt+1;Pt<pt;Pt++,Wt++,Ot++)Wt===pt&&(Wt=0),Ot===pt&&(Ot=0),j[Pt]=G(At[Pt],At[Wt],At[Ot]);K.push(j),lt=lt.concat(j)}for(let O=0;O<A;O++){let gt=O/A,At=u*Math.cos(gt*Math.PI/2),Pt=p*Math.sin(gt*Math.PI/2)+g;for(let pt=0,Wt=U.length;pt<Wt;pt++){let Ot=F(U[pt],Q[pt],Pt);Mt(Ot.x,Ot.y,-At)}for(let pt=0,Wt=I.length;pt<Wt;pt++){let Ot=I[pt];j=K[pt];for(let B=0,S=Ot.length;B<S;B++){let et=F(Ot[B],j[B],Pt);Mt(et.x,et.y,-At)}}}let Z=p+g;for(let O=0;O<C;O++){let gt=d?F(b[O],lt[O],Z):b[O];_?(M.copy(T.normals[0]).multiplyScalar(gt.x),P.copy(T.binormals[0]).multiplyScalar(gt.y),R.copy(v[0]).add(M).add(P),Mt(R.x,R.y,R.z)):Mt(gt.x,gt.y,0)}for(let O=1;O<=h;O++)for(let gt=0;gt<C;gt++){let At=d?F(b[gt],lt[gt],Z):b[gt];_?(M.copy(T.normals[O]).multiplyScalar(At.x),P.copy(T.binormals[O]).multiplyScalar(At.y),R.copy(v[O]).add(M).add(P),Mt(R.x,R.y,R.z)):Mt(At.x,At.y,f/h*O)}for(let O=A-1;O>=0;O--){let gt=O/A,At=u*Math.cos(gt*Math.PI/2),Pt=p*Math.sin(gt*Math.PI/2)+g;for(let pt=0,Wt=U.length;pt<Wt;pt++){let Ot=F(U[pt],Q[pt],Pt);Mt(Ot.x,Ot.y,f+At)}for(let pt=0,Wt=I.length;pt<Wt;pt++){let Ot=I[pt];j=K[pt];for(let B=0,S=Ot.length;B<S;B++){let et=F(Ot[B],j[B],Pt);_?Mt(et.x,et.y+v[h-1].y,v[h-1].x+At):Mt(et.x,et.y,f+At)}}}ct(),xt();function ct(){let O=s.length/3;if(d){let gt=0,At=C*gt;for(let Pt=0;Pt<V;Pt++){let pt=$[Pt];Tt(pt[2]+At,pt[1]+At,pt[0]+At)}gt=h+A*2,At=C*gt;for(let Pt=0;Pt<V;Pt++){let pt=$[Pt];Tt(pt[0]+At,pt[1]+At,pt[2]+At)}}else{for(let gt=0;gt<V;gt++){let At=$[gt];Tt(At[2],At[1],At[0])}for(let gt=0;gt<V;gt++){let At=$[gt];Tt(At[0]+C*h,At[1]+C*h,At[2]+C*h)}}i.addGroup(O,s.length/3-O,0)}function xt(){let O=s.length/3,gt=0;Et(U,gt),gt+=U.length;for(let At=0,Pt=I.length;At<Pt;At++){let pt=I[At];Et(pt,gt),gt+=pt.length}i.addGroup(O,s.length/3-O,1)}function Et(O,gt){let At=O.length;for(;--At>=0;){let Pt=At,pt=At-1;pt<0&&(pt=O.length-1);for(let Wt=0,Ot=h+A*2;Wt<Ot;Wt++){let B=C*Wt,S=C*(Wt+1),et=gt+Pt+B,ot=gt+pt+B,St=gt+pt+S,wt=gt+Pt+S;zt(et,ot,St,wt)}}}function Mt(O,gt,At){c.push(O),c.push(gt),c.push(At)}function Tt(O,gt,At){Ut(O),Ut(gt),Ut(At);let Pt=s.length/3,pt=x.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);qt(pt[0]),qt(pt[1]),qt(pt[2])}function zt(O,gt,At,Pt){Ut(O),Ut(gt),Ut(Pt),Ut(gt),Ut(At),Ut(Pt);let pt=s.length/3,Wt=x.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);qt(Wt[0]),qt(Wt[1]),qt(Wt[3]),qt(Wt[1]),qt(Wt[2]),qt(Wt[3])}function Ut(O){s.push(c[O*3+0]),s.push(c[O*3+1]),s.push(c[O*3+2])}function qt(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return YE(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jl[s.type]().fromJSON(s)),new n(i,t.options)}},WE={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],g=t[r*3],A=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _t(o,1-c),new _t(l,1-f),new _t(d,1-p),new _t(g,1-m)]:[new _t(a,1-c),new _t(h,1-f),new _t(u,1-p),new _t(A,1-m)]}};function YE(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hn=class n extends pe{constructor(t=new Pe([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function l(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Vi.isClockWise(u)===!1&&(u=u.reverse());for(let A=0,m=p.length;A<m;A++){let x=p[A];Vi.isClockWise(x)===!0&&(p[A]=x.reverse())}let g=Vi.triangulateShape(u,p);for(let A=0,m=p.length;A<m;A++){let x=p[A];u=u.concat(x)}for(let A=0,m=u.length;A<m;A++){let x=u[A];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let A=0,m=g.length;A<m;A++){let x=g[A],v=x[0]+f,_=x[1]+f,T=x[2]+f;i.push(v,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return XE(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function XE(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Cn=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new D,d=new D,u=[],p=[],g=[],A=[];for(let m=0;m<=i;m++){let x=[],v=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let P=T/e;f.x=-t*Math.cos(s+P*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+P*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),A.push(P+_,1-v),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let v=h[m][x+1],_=h[m][x],T=h[m+1][x],P=h[m+1][x+1];(m!==0||o>0)&&u.push(v,_,P),(m!==i-1||c<Math.PI)&&u.push(_,T,P)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ha=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fr=class extends ht{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function fa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,a=2*e-i;break;case Cf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tf:o=t,c=2*i-e;break;case Cf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),g=p*p,A=g*p,m=-d*A+2*d*g-d*p,x=(1+d)*A+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-u)*A+(1.5+u)*g+.5*p,_=u*A-u*g;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+x*o[l+T]+v*o[c+T]+_*o[f+T];return r}},eh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},nh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&qE(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[d+p]||g!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=pa;var _s=class extends ei{};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Aa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends ei{};ih.prototype.ValueTypeName="color";var sh=class extends ei{};sh.prototype.ValueTypeName="number";var rh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_e.slerpFlat(r,0,o,l-a,o,l,c);return r}},io=class extends ei{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.DefaultInterpolation=pa;io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ei{};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Aa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends ei{};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},KE=new ah,ch=class{constructor(t){this.manager=t!==void 0?t:KE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Na=class extends so{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yl=new ee,Td=new D,Cd=new D,Oa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pd=new ee,kr=new D,bl=new D,lh=class extends Oa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),kr.setFromMatrixPosition(t.matrixWorld),i.position.copy(kr),bl.copy(i.position),bl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(bl),i.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},Ts=class extends so{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hh=class extends Oa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ga=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Rd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Rd(){return(typeof performance=="undefined"?Date:performance).now()}var Eh="\\[\\]\\.:\\/",JE=new RegExp("["+Eh+"]","g"),yh="[^"+Eh+"]",jE="[^"+Eh.replace("\\.","")+"]",ZE=/((?:WC+[\/:])*)/.source.replace("WC",yh),$E=/(WCOD+)?/.source.replace("WCOD",jE),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),ny=new RegExp("^"+ZE+$E+ty+ey+"$"),iy=["material","materials","bones","map"],uh=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(JE,"")}static parseTrackName(t){let e=ny.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=uh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);var en={x:30,z:30,half:10,h:16},ao={x:30,z:46},oA={x:210,z:137},aA={x0:-180,x1:60,z0:-180,z1:180},co={x0:60,x1:360,z0:-120,z1:540};function Ki(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var bh=(n,t)=>Math.round(n*100)+","+Math.round(t*100),sy=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0};function ry(n){let t=n.slice().sort((r,o)=>r.x-o.x||r.z-o.z),e=(r,o,a)=>(o.x-r.x)*(a.z-r.z)-(o.z-r.z)*(a.x-r.x),i=[],s=[];for(let r of t){for(;i.length>=2&&e(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return i.pop(),s.pop(),i.concat(s)}function oo(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=t*o.x+e*o.z-i,l=t*a.x+e*a.z-i;if(c<=0&&s.push(o),c<0&&l>0||c>0&&l<0){let h=c/(c-l);s.push({x:o.x+(a.x-o.x)*h,z:o.z+(a.z-o.z)*h})}}return s}function nA(n,t,e,i,s){let r=n;return r=oo(r,1,0,e),r=oo(r,-1,0,-t),r=oo(r,0,1,s),r=oo(r,0,-1,-i),r}function qa(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i.x*s.z-s.x*i.z}return t/2}function _h(n){let t=0,e=0;for(let i of n)t+=i.x,e+=i.z;return{x:t/n.length,z:e/n.length}}function Th(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s)||1;return(i*(e.z-n.z)-s*(e.x-n.x))/r}function Ka(n,t,e=0){for(let i=0;i<n.length;i++)if(Th(n[i],n[(i+1)%n.length],t)<e)return!1;return!0}function oy(n,t,e){let i=-1e5,s=1e5;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=a.x-o.x,l=a.z-o.z,h=c*(t.z-o.z)-l*(t.x-o.x),f=c*e.z-l*e.x;if(Math.abs(f)<1e-12){if(h<0)return null;continue}let d=-h/f;f>0?i=Math.max(i,d):s=Math.min(s,d)}return s>i?[i,s]:null}function ay(n,t,e){for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=r.x-s.x,a=r.z-s.z,c=o*(t.z-s.z)-a*(t.x-s.x),l=o*e.z-a*e.x;if(Math.abs(c)<.01&&Math.abs(l)<1e-9)return!0}return!1}function iA(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e].x-n[e-1].x,n[e].z-n[e-1].z));return t}function sA(n,t,e){let i=n.length;e=Math.max(0,Math.min(t[i-1],e));let s=0,r=i-1;for(;r-s>1;){let u=s+r>>1;t[u]<=e?s=u:r=u}let o=n[s],a=n[Math.min(s+1,i-1)],c=t[Math.min(s+1,i-1)]-t[s]||1,l=(e-t[s])/c,h=a.x-o.x,f=a.z-o.z,d=Math.hypot(h,f)||1;return{x:o.x+h*l,z:o.z+f*l,tx:h/d,tz:f/d}}function rA(n,t,e){let i={x:n[0].x,z:n[0].z,s:0,d:1/0};for(let s=0;s+1<n.length;s++){let r=n[s],o=n[s+1],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c||1,h=Math.max(0,Math.min(1,((e.x-r.x)*a+(e.z-r.z)*c)/l)),f=r.x+a*h,d=r.z+c*h,u=Math.hypot(e.x-f,e.z-d);u<i.d&&(i={x:f,z:d,s:t[s]+Math.hypot(f-r.x,d-r.z),d:u})}return i}function cy(n,t){let e=i=>Math.hypot(Math.max(i.x0-n,0,n-i.x1),Math.max(i.z0-t,0,t-i.z1));return Math.min(e(aA),e(co))}var mr=null;function Ja(n,t){let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/2147483648-1}function Sh(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Ja(e,i),l=Ja(e+1,i),h=Ja(e,i+1),f=Ja(e+1,i+1);return c+(l-c)*o+(h-c)*a+(c-l-h+f)*o*a}function ly(n,t){return 1*Sh(n/60,t/60)+.4*Sh(n/26+17.3,t/26-9.1)+.12*Sh(n/13-3.7,t/13+21.4)}function hy(n,t){if(!mr||Math.hypot(n,t)<300)return 0;let e=1/0;for(let o=0;o<mr.length;o++)e=Math.min(e,Th(mr[o],mr[(o+1)%mr.length],{x:n,z:t}));let i=-e;if(i<=18)return 0;let s=Math.min(1,(i-18)/22);return s*s*(3-2*s)*ly(n,t)*fy}var uy=2,fy=1.8;function Zt(n,t){let e=Math.max(0,Math.min(1,(cy(n,t)-20)/60)),i=e*e*(3-2*e);return(i<=0?0:uy*(1.6*Math.sin(n*.0062+.7)*Math.cos(t*.0049+1.9)+1.1*Math.sin((n+t)*.0093+2.3)+.7*Math.cos((n-1.3*t)*.0117+.4))*i)+hy(n,t)}function cA(n=20260612){let t=Ki(n),e=[];for(let M=0;M<40;M++){let R=M/40*Math.PI*2+(t()-.5)*.08,w=395+30*Math.sin(3*R+1.3)+18*Math.sin(5*R+.4)+8*Math.sin(9*R+2.1);e.push({x:Math.cos(R)*w,z:Math.sin(R)*w})}let i=[[-180,-180],[60,-180],[60,180],[-180,180],[60,-120],[360,-120],[360,540],[60,540]];for(let[M,R]of i){let w=Math.hypot(M,R)||1;e.push({x:M+M/w*34,z:R+R/w*34})}let s=ry(e);mr=s;let r=1e4,o=[];for(let[M,R]of[[aA,"centre"],[co,"society"]])o.push({poly:nA(s,M.x0,M.x1,M.z0,M.z1),pinned:R});let a=[[-r,-180,-r,r],[-180,60,180,r],[-180,60,-r,-180],[60,360,540,r],[60,360,-r,-120],[360,r,-r,r]];for(let M of a){let R=nA(s,...M);if(R.length<3||Math.abs(qa(R))<2e3)continue;let w=Math.abs(qa(R)),b=Math.min(...R.map(C=>C.x)),I=Math.max(...R.map(C=>C.x)),W=Math.min(...R.map(C=>C.z)),$=Math.max(...R.map(C=>C.z)),U=Math.max(1,Math.round(w/4e4)),F=[];for(let C=0;C<2e3&&F.length<U;C++){let V=b+t()*(I-b),G=W+t()*($-W);Ka(R,{x:V,z:G},12)&&(F.some(Q=>Math.hypot(Q.x-V,Q.z-G)<75)||F.push({x:V,z:G}))}F.length===0&&F.push(_h(R));for(let C=0;C<F.length;C++){let V=F[C],G=R;for(let Q=0;Q<F.length;Q++){if(Q===C)continue;let K=F[Q];if(G=oo(G,K.x-V.x,K.z-V.z,(K.x*K.x+K.z*K.z-V.x*V.x-V.z*V.z)/2),G.length<3)break}G.length>=3&&Math.abs(qa(G))>=4e3&&o.push({poly:G,pinned:null})}}o.forEach((M,R)=>{M.id=R});for(let M of o){let R=_h(M.poly);if(M.area=Math.abs(qa(M.poly)),M.pinned)M.frame={ox:0,oz:0,a:0,s:60};else{let b=(t()-.5)*.7,I=50+t()*24,W=I/2;M.frame={ox:R.x-W*(Math.cos(b)-Math.sin(b)),oz:R.z-W*(Math.sin(b)+Math.cos(b)),a:b,s:I}}let w=Math.hypot(R.x,R.z);M.pinned==="centre"?M.district="old":M.pinned==="society"?M.district="society":w<230?M.district=t()<.4?"market":"core":w<330?M.district=t()<.5?"residential":"market":M.district=t()<.5?"industrial":"residential"}let c=M=>{let R=_h(M.poly);return Math.hypot(R.x,R.z)},l=o.filter(M=>!M.pinned).sort((M,R)=>c(M)-c(R));for(let M of l.slice(0,2))M.district="core";let h=[],f=new Set;for(let M of o)for(let R of M.poly){let w=bh(R.x,R.z);f.has(w)||(f.add(w),h.push(R))}let d=new Map,u=(M,R)=>{let w=bh(M.x,M.z),b=bh(R.x,R.z);return w<b?w+"|"+b:b+"|"+w};for(let M of o){M.arts=[];for(let R=0;R<M.poly.length;R++){let w=M.poly[R],b=M.poly[(R+1)%M.poly.length],I=Math.hypot(b.x-w.x,b.z-w.z),W=[];for(let U of h){let F=((U.x-w.x)*(b.x-w.x)+(U.z-w.z)*(b.z-w.z))/(I*I);if(F<=1e-6||F>=1-1e-6)continue;let C=w.x+(b.x-w.x)*F,V=w.z+(b.z-w.z)*F;Math.hypot(U.x-C,U.z-V)<.05&&W.push({t:F,p:U})}W.sort((U,F)=>U.t-F.t);let $=[w,...W.map(U=>U.p),b];for(let U=0;U+1<$.length;U++){let F=$[U],C=$[U+1],V=u(F,C);if(!d.has(V)){let G=Math.hypot(C.x-F.x,C.z-F.z),Q=Ki(sy(V)),K=Math.max(1,Math.floor(G/30)),j=-(C.z-F.z)/G,lt=(C.x-F.x)/G,Z=M.pinned?0:Math.min(2,G*.03),ct=[F];for(let xt=1;xt<K;xt++){let Et=xt/K,Mt=(Q()-.5)*2*Z;ct.push({x:F.x+(C.x-F.x)*Et+j*Mt,z:F.z+(C.z-F.z)*Et+lt*Mt})}ct.push(C),d.set(V,{a:F,b:C,pts:ct,cum:iA(ct),nodes:[]})}M.arts.push(d.get(V))}}}let p=[],g=new Map,A=(M,R)=>{let w=Math.floor(M/2),b=Math.floor(R/2);for(let $=-1;$<=1;$++)for(let U=-1;U<=1;U++){let F=g.get(w+$+","+(b+U));if(F){for(let C of F)if(Math.hypot(p[C].x-M,p[C].z-R)<1.2)return C}}let I=p.length;p.push({x:M,z:R,out:[]});let W=w+","+b;return g.has(W)||g.set(W,[]),g.get(W).push(I),I};for(let M of d.values())M.nodes.push({s:0,id:A(M.a.x,M.a.z)}),M.nodes.push({s:M.cum[M.cum.length-1],id:A(M.b.x,M.b.z)});let m=(M,R)=>{let w=sA(M.pts,M.cum,R),b=A(w.x,w.z);return M.nodes.some(I=>I.id===b)||M.nodes.push({s:R,id:b}),b},x=[];for(let M of o){if(M.pinned==="society")continue;let{ox:R,oz:w,a:b,s:I}=M.frame,W={x:Math.cos(b),z:Math.sin(b)},$={x:-Math.sin(b),z:Math.cos(b)},U={x:R,z:w},F=Math.max(...M.poly.map(G=>Math.hypot(G.x-R,G.z-w)))+I,C=Math.ceil(F/I)+1,V=[];for(let G=-C;G<=C;G++)for(let Q of["u","v"]){let K=Q==="u"?{x:U.x+G*I*W.x,z:U.z+G*I*W.z}:{x:U.x+G*I*$.x,z:U.z+G*I*$.z},j=Q==="u"?$:W;if(ay(M.poly,K,j))continue;let lt=oy(M.poly,K,j);!lt||lt[1]-lt[0]<30||V.push({fam:Q,k:G,P0:K,D:j,t0:lt[0],t1:lt[1],params:[]})}for(let G of V)for(let Q of[G.t0,G.t1]){let K={x:G.P0.x+G.D.x*Q,z:G.P0.z+G.D.z*Q},j=null;for(let lt of M.arts){let Z=rA(lt.pts,lt.cum,K);(!j||Z.d<j.nr.d)&&(j={art:lt,nr:Z})}G.params.push({id:m(j.art,j.nr.s),t:0})}for(let G of V)for(let Q of V){if(G.fam!=="u"||Q.fam!=="v")continue;let K=U.x+G.k*I*W.x+Q.k*I*$.x,j=U.z+G.k*I*W.z+Q.k*I*$.z,lt=Q.k*I,Z=G.k*I;if(lt<G.t0||lt>G.t1||Z<Q.t0||Z>Q.t1||!Ka(M.poly,{x:K,z:j},.5))continue;let ct=A(K,j);G.params.push({id:ct,t:0}),Q.params.push({id:ct,t:0})}for(let G of V){for(let K of G.params){let j=p[K.id];K.t=(j.x-G.P0.x)*G.D.x+(j.z-G.P0.z)*G.D.z}G.params.sort((K,j)=>K.t-j.t);let Q=[];for(let K of G.params)(!Q.length||Q[Q.length-1].id!==K.id)&&Q.push(K);for(let K=0;K+1<Q.length;K++)x.push({a:Q[K].id,b:Q[K+1].id,cls:"street",pts:[p[Q[K].id],p[Q[K+1].id]]})}}for(let M of d.values()){M.nodes.sort((w,b)=>w.s-b.s);let R=[];for(let w of M.nodes)(!R.length||R[R.length-1].id!==w.id)&&R.push(w);for(let w=0;w+1<R.length;w++){let b=R[w].s,I=R[w+1].s,W=[p[R[w].id]];for(let $=0;$<M.pts.length;$++)M.cum[$]>b+.01&&M.cum[$]<I-.01&&W.push(M.pts[$]);W.push(p[R[w+1].id]),x.push({a:R[w].id,b:R[w+1].id,cls:"avenue",pts:W})}}let v=[];for(let M of x){if(M.a===M.b)continue;let R=M.pts.map(I=>({x:I.x,z:I.z})),w=iA(R),b=w[w.length-1];b<1||v.push({id:v.length,a:M.a,b:M.b,cls:M.cls,pts:R,cum:w,len:b,w:M.cls==="avenue"?7*2:6*2})}for(let M of p)M.out=[];for(let M of v)p[M.a].out.push(M.id),p[M.b].out.push(M.id);let _=[];for(let M of o){if(M.pinned==="society")continue;let{ox:R,oz:w,a:b,s:I}=M.frame,W=Math.cos(b),$=Math.sin(b),U=(G,Q)=>({x:R+G*W-Q*$,z:w+G*$+Q*W}),F=(M.pinned?10:12)-.05,C=Math.max(...M.poly.map(G=>Math.hypot(G.x-R,G.z-w)))+I,V=Math.ceil(C/I)+1;for(let G=-V;G<V;G++)for(let Q=-V;Q<V;Q++){let K=G*I+10,j=(G+1)*I-10,lt=Q*I+10,Z=(Q+1)*I-10,ct=!1;for(let Ut=0;Ut<12;Ut++){let O=[U(K,lt),U(j,lt),U(j,Z),U(K,Z)].map(gt=>!Ka(M.poly,gt,F));if(!O.some(Boolean)){ct=!0;break}if(O[0]&&(K+=2,lt+=2),O[1]&&(j-=2,lt+=2),O[2]&&(j-=2,Z-=2),O[3]&&(K+=2,Z-=2),j-K<14||Z-lt<14)break}if(!ct)continue;if(M.pinned==="centre"&&G===0&&Q===0){_.push({id:_.length,cell:M.id,district:"old",kind:"hospital",park:!1,ox:0,oz:0,a:0,cu:en.x,cv:en.z,hu:en.half,hv:en.half});continue}let xt=t(),Et=!M.pinned&&t()<(M.district==="outer"||M.district==="residential"?.2:.1),Mt=(K+j)/2,Tt=(lt+Z)/2,zt=Et||xt<.5?[[K,j,lt,Z]]:xt<.75?[[K,Mt-2,lt,Z],[Mt+2,j,lt,Z]]:[[K,j,lt,Tt-2],[K,j,Tt+2,Z]];for(let[Ut,qt,O,gt]of zt)qt-Ut<10||gt-O<10||_.push({id:_.length,cell:M.id,district:M.district,kind:Et?"park":"lot",park:Et,ox:R,oz:w,a:b,cu:(Ut+qt)/2,cv:(O+gt)/2,hu:(qt-Ut)/2,hv:(gt-O)/2})}}let T=0;for(let M of _){if(T>=2)break;M.district==="outer"&&!M.park&&M.hu>12&&M.hv>12&&(M.kind="temple",M.hu=8,M.hv=8,T++)}let P={x0:Math.min(...s.map(M=>M.x)),x1:Math.max(...s.map(M=>M.x)),z0:Math.min(...s.map(M=>M.z)),z1:Math.max(...s.map(M=>M.z))};return{seed:n,outline:s,bounds:P,cells:o,nodes:p,pieces:v,lots:_,pointOn(M,R){let w=sA(M.pts,M.cum,R);return{x:w.x,z:w.z,tx:w.tx,tz:w.tz}},nearestRoad(M,R,w){let b=null;for(let I of v){if(w&&!w(I))continue;let W=rA(I.pts,I.cum,{x:M,z:R});(!b||W.d<b.d)&&(b={piece:I,s:W.s,d:W.d,x:W.x,z:W.z})}return b},next(M,R,w){let b=R>0?M.b:M.a,I=p[b].out.filter(F=>F!==M.id),W=I.length?I[Math.floor(w()*I.length)]:M.id,$=v[W],U=$.a===b?1:-1;return{piece:$,dir:U,s:U>0?0:$.len}},inside(M,R,w=0){return Ka(s,{x:M,z:R},w)},clamp(M,R=3){for(let w=0;w<2;w++)for(let b=0;b<s.length;b++){let I=s[b],W=s[(b+1)%s.length],$=Th(I,W,M);if($<R){let U=W.x-I.x,F=W.z-I.z,C=Math.hypot(U,F)||1;M.x+=-F/C*(R-$),M.z+=U/C*(R-$)}}return M},groundY:Zt}}var dy=.16,Rh=.35,Ji=16,gr=9;function Ch(){return{p:[],uv:[],idx:[],n:0}}function lA(n,t,e){let i=n.n;for(let s=0;s<t.length;s++)n.p.push(t[s][0],t[s][1],t[s][2],e[s][0],e[s][1],e[s][2]),n.uv.push(t[s][3],t[s][4],e[s][3],e[s][4]);for(let s=0;s+1<t.length;s++){let r=i+2*s,o=r+1,a=r+2,c=r+3;n.idx.push(r,a,o,o,a,c)}n.n+=2*t.length}function Ay(n,t,e,i,s,r=18){let o=n.n;n.p.push(t,e,i),n.uv.push(t/Ji,i/Ji);for(let a=0;a<=r;a++){let c=a/r*Math.PI*2;n.p.push(t+Math.cos(c)*s,e,i+Math.sin(c)*s),n.uv.push((t+Math.cos(c)*s)/Ji,(i+Math.sin(c)*s)/Ji)}for(let a=0;a<r;a++)n.idx.push(o,o+2+a,o+1+a);n.n+=r+2}function Ph(n){let t=new pe;return t.setAttribute("position",new Jt(n.p,3)),t.setAttribute("uv",new Jt(n.uv,2)),t.setIndex(n.idx),t.computeVertexNormals(),t}function hA(n,t,e,i,s,r,o,a,c,l){n.push({x:t,y:e,z:i,nx:s,nz:r,tx:o,tz:a,sx:c,sy:l})}function uA(n,t,e){let i=Ch(),s=Ch(),r=Ch(),o=[],a=[],c=[],l=[],h=[],f=6.9,d=T=>t.nodes[T].out.length>=3;for(let T of t.pieces){let P=T.w/2,M=Math.max(2,Math.ceil(T.len/2)),R=[];for(let F=0;F<=M;F++){let C=F/M*T.len,V=t.pointOn(T,C);R.push({x:V.x,z:V.z,tx:V.tx,tz:V.tz,s:C})}let w=[],b=[];for(let F of R){let C=-F.tz,V=F.tx,G=Zt(F.x,F.z)+.03,Q=F.x+C*P,K=F.z+V*P,j=F.x-C*P,lt=F.z-V*P;w.push([Q,G,K,Q/Ji,K/Ji]),b.push([j,G,lt,j/Ji,lt/Ji])}lA(i,w,b);let I=d(T.a),W=d(T.b),$=I?gr:0,U=T.len-(W?gr:0);if(U-$>2){let F=Math.max(2,Math.ceil((U-$)/2));for(let C of[1,-1]){let V=[],G=[];for(let Q=0;Q<=F;Q++){let K=$+Q/F*(U-$),j=t.pointOn(T,K),lt=-j.tz*C,Z=j.tx*C,ct=Zt(j.x,j.z)+dy;V.push([j.x+lt*P,ct,j.z+Z*P,0,0]),G.push([j.x+lt*(P+Rh),ct,j.z+Z*(P+Rh),1,0])}lA(s,V,G)}}if(T.cls==="avenue"&&T.len>24)for(let F=gr+2;F<T.len-gr-2;F+=8){let C=t.pointOn(T,F);hA(o,C.x,Zt(C.x,C.z)+.05,C.z,-C.tz,C.tx,C.tx,C.tz,.22,3)}if(T.len>40)for(let F=gr+12;F<T.len-gr-12;F+=26)for(let C of[1,-1]){let V=t.pointOn(T,F),G=P+2.2;l.push([V.x-V.tz*G*C,V.z+V.tx*G*C])}if(T.len>30)for(let F of[1,-1]){let C=P+2.2;for(let V=0;V+10<=T.len;V+=10){let G=t.pointOn(T,V),Q=t.pointOn(T,V+10);h.push(G.x-G.tz*C*F,f+Zt(G.x,G.z),G.z+G.tx*C*F,Q.x-Q.tz*C*F,f+Zt(Q.x,Q.z),Q.z+Q.tx*C*F)}}}for(let T of t.nodes){if(!T.out.length)continue;let P=0;for(let M of T.out)P=Math.max(P,t.pieces[M].w/2);if(Ay(r,T.x,Zt(T.x,T.z)+.035,T.z,P+.3),!(T.out.length<3)){for(let M of T.out){let R=t.pieces[M],b=R.a===T.id?10:R.len-10;if(R.len<24)continue;let I=t.pointOn(R,b),W=R.w/2,$=-I.tz,U=I.tx;for(let F=0;F<6;F++){let C=(F-2.5)*1.1,V=I.x+I.tx*C,G=I.z+I.tz*C;hA(a,V,Zt(V,G)+.04,G,$,U,I.tx,I.tz,W*1.7,.55)}}for(let M of[-1,1])for(let R of[-1,1])c.push([T.x+M*7.6,T.z+R*7.6])}}let u=(T,P,M=!1)=>{let R=new Lt(T,P);return R.receiveShadow=!0,R.castShadow=M,n.add(R),R};u(Ph(i),e.asphalt),u(Ph(r),e.asphalt),u(Ph(s),e.kerb,!0);let p=new He(1,1),g=new _e,A=new D,m=new D,x=new ee,v=(T,P)=>{let M=new fe(p,T,P.length);return P.forEach((R,w)=>{x.makeBasis(new D(R.nx,0,R.nz),new D(R.tx,0,R.tz),new D(0,1,0)),g.setFromRotationMatrix(x),A.set(R.x,R.y,R.z),m.set(R.sx,R.sy,1),x.compose(A,g,m),M.setMatrixAt(w,x)}),M.receiveShadow=!0,n.add(M),M};v(e.paint,o),v(e.zebra,a);let _=new pe;return _.setAttribute("position",new Jt(h,3)),n.add(new La(_,new Es({color:1907997}))),{lampSpots:c,treeSpots:l}}function fA(n){let t=[];for(let e of n.pieces){let i=e.w/2+Rh+.3,s=Math.max(2,Math.ceil(e.len/2)),r=[],o=[];for(let a=0;a<=s;a++){let c=n.pointOn(e,a/s*e.len);r.push([c.x-c.tz*i,c.z+c.tx*i]),o.push([c.x+c.tz*i,c.z-c.tx*i])}t.push(r.concat(o.reverse()))}for(let e of n.nodes){if(e.out.length<2)continue;let i=9,s=[];for(let r=0;r<12;r++)s.push([e.x+i*Math.cos(r/12*Math.PI*2),e.z+i*Math.sin(r/12*Math.PI*2)]);t.push(s)}return t}var dA={leg:{p:"PQrXvQrXozwAAAAAThLKvQrXozzBGRo97rqkvQrXozykzpA9PQpXvQrXozwkGcM9f12VvArXozyF2909f12VPArXozyF2909PQpXPQrXozwkGcM97rqkPQrXozykzpA9ThLKPQrXozzBGRo9PQrXPQrXozyKf3gjThLKPQrXozzBGRq97rqkPQrXozykzpC9PQpXPQrXozwkGcO9f12VPArXozyF2929f12VvArXozyF2929PQpXvQrXozwkGcO97rqkvQrXozykzpC9ThLKvQrXozzBGRq9FK7VvSlcD7wAAAAAJMvIvSlcD7xcvxc9ObCjvSlcD7yUmI49FK5VvSlcD7x8HsA9q2uUvClcD7xCeNo9q2uUPClcD7xCeNo9FK5VPSlcD7x8HsA9ObCjPSlcD7yUmI49JMvIPSlcD7xcvxc9FK7VPSlcD7wktHQjJMvIPSlcD7xcvxe9ObCjPSlcD7yUmI69FK5VPSlcD7x8HsC9q2uUPClcD7xCeNq9q2uUvClcD7xCeNq9FK5VvSlcD7x8HsC9ObCjvSlcD7yUmI69JMvIvSlcD7xcvxe9CtfTvc3MTL0AAAAAghDHvc3MTL3NaBQ9Y0eivc3MTL2OdYs9CtdTvc3MTL2T5Ls9fCSTvM3MTL31qdU9fCSTPM3MTL31qdU9CtdTPc3MTL2T5Ls9Y0eiPc3MTL2OdYs9ghDHPc3MTL3NaBQ9CtfTPc3MTL0aUm8jghDHPc3MTL3NaBS9Y0eiPc3MTL2OdYu9CtdTPc3MTL2T5Lu9fCSTPM3MTL31qdW9fCSTvM3MTL31qdW9CtdTvc3MTL2T5Lu9Y0eivc3MTL2OdYu9ghDHvc3MTL3NaBS9PQrRvbgexb0AAAAA8G7Evbgexb0iahA9SSKgvbgexb2QtIc9PQpRvbgexb3V1bY9mjKRvLgexb2h6c89mjKRPLgexb2h6c89PQpRPbgexb3V1bY9SSKgPbgexb2QtIc98G7EPbgexb0iahA9PQrRPbgexb374Ggj8G7EPbgexb0iahC9SSKgPbgexb2QtIe9PQpRPbgexb3V1ba9mjKRPLgexb2h6c+9mjKRvLgexb2h6c+9PQpRvbgexb3V1ba9SSKgvbgexb2QtIe98G7Evbgexb0iahC9zczMvSlcD74AAAAA9XLAvSlcD75pFww9yuKcvSlcD76VpIM9zcxMvSlcD76sXLE9qkCOvClcD75KsMk9qkCOPClcD75KsMk9zcxMPSlcD76sXLE9yuKcPSlcD76VpIM99XLAPSlcD75pFww9zczMPSlcD75P6GEj9XLAPSlcD75pFwy9yuKcPSlcD76VpIO9zcxMPSlcD76sXLG9qkCOPClcD75KsMm9qkCOvClcD75KsMm9zcxMvSlcD76sXLG9yuKcvSlcD76VpIO99XLAvSlcD75pFwy98KfGva5HOb4AAAAA86y6va5HOb6eVAc96C2Yva5HOb6UVn498KdGva5HOb6gVas9KvyJvK5HOb6Z1cI9KvyJPK5HOb6Z1cI98KdGPa5HOb6gVas96C2YPa5HOb6UVn4986y6Pa5HOb6eVAc98KfGPa5HOb7qOloj86y6Pa5HOb6eVAe96C2YPa5HOb6UVn698KdGPa5HOb6gVau9KvyJPK5HOb6Z1cK9KvyJvK5HOb6Z1cK98KdGva5HOb6gVau96C2Yva5HOb6UVn6986y6va5HOb6eVAe92/m+vQrXY74AAAAAcHWzvQrXY767BQI9zUuSvQrXY761XHQ92/k+vQrXY742naQ9iqaEvArXY744Mbs9iqaEPArXY744Mbs92/k+PQrXY742naQ9zUuSPQrXY761XHQ9cHWzPQrXY767BQI92/m+PQrXY76dq1EjcHWzPQrXY767BQK9zUuSPQrXY761XHS92/k+PQrXY742naS9iqaEPArXY744Mbu9iqaEvArXY744Mbu92/k+vQrXY742naS9zUuSvQrXY761XHS9cHWzvQrXY767BQK9K4e2vVyPhr4AAAAALYWrvVyPhr6c/fg8FtOLvVyPhr6F+Wk9K4c2vVyPhr7bnZ09s5B9vFyPhr4qPLM9s5B9PFyPhr4qPLM9K4c2PVyPhr7bnZ09FtOLPVyPhr6F+Wk9LYWrPVyPhr6c/fg8K4e2PVyPhr7zwUgjLYWrPVyPhr6c/fi8FtOLPVyPhr6F+Wm9K4c2PVyPhr7bnZ29s5B9PFyPhr4qPLO9s5B9vFyPhr4qPLO9K4c2vVyPhr7bnZ29FtOLvVyPhr6F+Wm9LYWrvVyPhr6c/fi8exSuvZqZmb4AAAAA6pSjvUuKmb5PJ+48X1qFvdR8mb6Iyl89exQuvdZymb6pwZY9U9RxvIVtmb4Yb6s9U9RxPIVtmb4Yb6s9exQuPdZymb6pwZY9X1qFPdR8mb6Iyl896pSjPUuKmb5PJ+48exSuPZqZmb4SBUAj6pSjPemomb5PJ+68X1qFPWC2mb6Iyl+9exQuPV7Amb6pwZa9U9RxPK/Fmb4Yb6u9U9RxvK/Fmb4Yb6u9exQuvV7Amb6pwZa9X1qFvWC2mb6Iyl+96pSjvemomb5PJ+68F9mkvWZmqr68dJM5Deiaveg6qr7o0eQ80Y98vakUqr7iAVY9F9kkvUb4qb4z9489IwFlvCzpqb73oaM9IwFlPCzpqb73oaM9F9kkPUb4qb4z94890Y98PakUqr7iAVY9DeiaPeg6qr7o0eQ8F9mkPWZmqr68dJM5DeiaPeSRqr5CNuC80Y98PSO4qr4QtFO9F9kkPYbUqr5J0I69IwFlPKDjqr4Ne6K9IwFlvKDjqr4Ne6K9F9kkvYbUqr5J0I690Y98vSO4qr4QtFO9DeiaveSRqr5CNuC8g8CavZqZub6mm0Q6WGuRvXF4ub58TNw8BRhtvUhbub7JT0w9g8AavaRFub7JGYk9rvpWvB86ub7MsZs9rvpWPB86ub7MsZs9g8AaPaRFub7JGYk9BRhtPUhbub7JT0w9WGuRPXF4ub58TNw8g8CaPZqZub6mm0Q6WGuRPcO6ub7CAtC8BRhtPezXub7rKka9g8AaPZDtub5bB4a9rvpWPBX5ub5en5i9rvpWvBX5ub5en5i9g8AavZDtub5bB4a9BRhtvezXub7rKka9WGuRvcO6ub7CAtC8sp2RvfYoyL4bL106k9WIvWJTyL45LtI8vhhfvbB4yL5Jd0I9sp0RvWCUyL7JZoI9oklKvByjyL7UDJQ9oklKPByjyL7UDJQ9sp0RPWCUyL7JZoI9vhhfPbB4yL5Jd0I9k9WIPWJTyL45LtI8sp2RPfYoyL4bL106k9WIPYr+x75HW8S8vhhfPTzZx77RjTu9sp0RPYy9x74a5H29oklKPNCux74YmJC9oklKvNCux74YmJC9sp0RvYy9x74a5H29vhhfvTzZx77RjTu9k9WIvYr+x75HW8S8lkOLvT0K174AAAAAiN2CvfG2176v1MM8ZV1Vvc9O2L5QBTg9lkMLvYi/2L407nc9qXZBvIP72L7T94w9qXZBPIP72L7T94w9lkMLPYi/2L407nc9ZV1VPc9O2L5QBTg9iN2CPfG2176v1MM8lkOLPT0K175D5R0jiN2CPYld1r6v1MO8ZV1VPavF1b5QBTi9lkMLPfJU1b407ne9qXZBPPcY1b7T94y9qXZBvPcY1b7T94y9lkMLvfJU1b407ne9ZV1VvavF1b5QBTi9iN2CvYld1r6v1MO8Vg6Jvdej5r53vh+7X8qAvY/T575Kz608Y/tRvaTe6L6FGyw9Vg4JveGk6b7jWGs9bWU+vFwO6r6If4Y9bWU+PFwO6r6If4Y9Vg4JPeGk6b7jWGs9Y/tRPaTe6L6FGyw9X8qAPY/T575Kz608Vg6JPdej5r53vh+7X8qAPR905b7ovtW8Y/tRPQpp5L5TE0C9Vg4JPc2i476xUH+9bWU+PFI5475we5C9bWU+vFI5475we5C9Vg4Jvc2i476xUH+9Y/tRvQpp5L5TE0C9X8qAvR905b7ovtW8XrqJvWZm9r6mm8S7B2yBvRvV977S3ZI89AJTvZQX+b4Cnx89XroJve4G+r6Vl189aVQ/vEmG+r6w0IA9aVQ/PEmG+r6w0IA9XroJPe4G+r6Vl1899AJTPZQX+b4Cnx89B2yBPRvV977S3ZI8XrqJPWZm9r6mm8S7B2yBPbH39L6mK/W89AJTPTi1877sxVC9XroJPd7F8r4/X4i9aVQ/PING8r4kZJm9aVQ/vING8r4kZJm9XroJvd7F8r4/X4i99AJTvTi1877sxVC9B2yBvbH39L6mK/W8ASuLvYXrAr8IrBy8b8aCvbiOA7+41HI8vTdVvT0eBL93iRQ9ASsLvcKIBL/quVU9hFRBvHDBBL+oaXg9hFRBPHDBBL+oaXg9ASsLPcKIBL/quVU9vTdVPT0eBL93iRQ9b8aCPbiOA7+41HI8ASuLPYXrAr8IrBy8b8aCPVJIAr8yCwu9vTdVPc24Ab9732K9ASsLPUhOAb/3B5K9hFRBPJoVAb/WX6O9hFRBvJoVAb/WX6O9ASsLvUhOAb/3B5K9vTdVvc24Ab9732K9b8aCvVJIAr8yCwu9lkOLvXE9Cr+mm0S8iN2CvQajCr8sDk48ZV1VvVr8Cr+0CQw9lkMLvac+C78svk09qXZBvO9hC78mtHA9qXZBPO9hC78mtHA9lkMLPac+C78svk09ZV1VPVr8Cr+0CQw9iN2CPQajCr8sDk48lkOLPXE9Cr+mm0S8iN2CPdzXCb9e0RW9ZV1VPYh+Cb+GV269lkMLPTs8Cb8ABpi9qXZBPPMYCb/9gKm9qXZBvPMYCb/9gKm9lkMLvTs8Cb8ABpi9ZV1VvYh+Cb+GV269iN2CvdzXCb9e0RW9JzGKvQAAEb8GgVW8ptuBvQgnEb+Yjjo88bhTvVpJEb9YlwY9JzEKvdRiEb8c30c9bPk/vGJwEb9Am2o9bPk/PGJwEb9Am2o9JzEKPdRiEb8c30c98bhTPVpJEb9YlwY9ptuBPQgnEb+Yjjo8JzGKPQAAEb8GgVW8ptuBPfjYEL8pZBm98bhTPaa2EL/aV3G9JzEKPSydEL/PT5m9bPk/PJ6PEL/iraq9bPk/vJ6PEL/iraq9JzEKvSydEL/PT5m98bhTvaa2EL/aV3G9ptuBvfjYEL8pZBm9/tSIvSlcF7+HFlm8fJSAvSBWF7/nnTE8iKNRvdJQF7+4LQM9/tQIveJMF7+8lUM9xBU+vMlKF7/S2mU9xBU+PMlKF7/S2mU9/tQIPeJMF7+8lUM9iKNRPdJQF7+4LQM9fJSAPSBWF7/nnTE8/tSIPSlcF7+HFlm8fJSAPTJiF7+98hi9iKNRPYBnF7/8uG+9/tQIPXBrF7+AEJi9xBU+PIltF78LM6m9xBU+vIltF78LM6m9/tQIvXBrF7+AEJi9iKNRvYBnF7/8uG+9fJSAvTJiF7+98hi9xSCGvVyPHb+YblK8BBR8vd1nHb8upi48+35NvSJFHb8qUgA9xSAGvVorHb8tKD89I1Q6vKMdHb9cl2A9I1Q6PKMdHb9cl2A9xSAGPVorHb8tKD89+35NPSJFHb8qUgA9BBR8Pd1nHb8upi48xSCGPVyPHb+YblK8BBR8Pdu2Hb/Y4BS9+35NPZbZHb92iWm9xSAGPV7zHb+8L5S9I1Q6PBUBHr9U56S9I1Q6vBUBHr9U56S9xSAGvV7zHb+8L5S9+35NvZbZHb92iWm9BBR8vdu2Hb/Y4BS9JAaBvQrXI7+mm0S8XHxyvYCRI78a0yw8Ha1FvVlUI79f2fg8JAYBvfUmI78CtTg9/jwzvM4OI79gyFg9/jwzPM4OI79gyFg9JAYBPfUmI78CtTg9Ha1FPVlUI79f2fg8XHxyPYCRI78a0yw8JAaBPQrXI7+mm0S8XHxyPZQcJL+agg29Ha1FPbtZJL+Cul69JAYBPR+HJL9qgY29/jwzPEafJL8ai529/jwzvEafJL8ai529JAYBvR+HJL9qgY29Ha1FvbtZJL+Cul69XHxyvZQcJL+agg29HoVvveF6Kr8fhSu8PhNhvccYKr8P1is8o3s3vYLCKb+m4+w8HoXvvHqCKb/beC49bF4mvGhgKb+fSEw9bF4mPGhgKb+fSEw9HoXvPHqCKb/beC49o3s3PYLCKb+m4+w8PhNhPccYKr8P1is8HoVvPeF6Kr8fhSu8PhNhPfvcKr8TuAC9o3s3PUAzK79jNEy9HoXvPEhzK7+1HYK9bF4mPFqVK7+XBZG9bF4mvFqVK7+XBZG9HoXvvEhzK7+1HYK9o3s3vUAzK79jNEy9PhNhvfvcKr8TuAC9tMhWva5HMb8CKwe8uNRJvc/aML9MSi48uogkvRJ7ML8rNt88tMjWvAM0ML8YGiI9+S8VvDQOML9q+Dw9+S8VPDQOML9q+Dw9tMjWPAM0ML8YGiI9uogkPRJ7ML8rNt88uNRJPc/aML9MSi48tMhWPa5HMb8CKwe8uNRJPY20Mb8oUN68uogkPUoUMr+WMDO9tMjWPFlbMr+Yr2W9+S8VPCiBMr/1RoC9+S8VvCiBMr/1RoC9tMjWvFlbMr+Yr2W9uogkvUoUMr+WMDO9uNRJvY20Mb8oUN68Di0+vY/CN783icG7/bQyvbpfN7/qYDM8664RvdEIN7/iG9M8Di2+vE/INr9snRY9SRgEvPylNr9Sly49SRgEPPylNr9Sly49Di2+PE/INr9snRY9664RPdEIN7/iG9M8/bQyPbpfN7/qYDM8Di0+PY/CN783icG7/bQyPWQlOL8Rdbq8664RPU18OL8/8Bm9Di2+PM+8OL+6/0a9SRgEPCLfOL+g+V69SRgEvCLfOL+g+V69Di2+vM+8OL+6/0a9664RvU18OL8/8Bm9/bQyvWQlOL8Rdbq8MQgsvaRwPb9vEoO7PqghvfYgPb8u1zk8v8gDvePaPL/dcss8MQisvOGmPL8yvg49/vvuuzWLPL+HkSQ9/vvuOzWLPL+HkSQ9MQisPOGmPL8yvg49v8gDPePaPL/dcss8PqghPfYgPb8u1zk8MQgsPaRwPb9vEoO7PqghPVLAPb/PdJ68v8gDPWUGPr8Kfga9MQisPGc6Pr/Ogi+9/vvuOxNWPr8jVkW9/vvuuxNWPr8jVkW9MQisvGc6Pr/Ogi+9v8gDvWUGPr8Kfga9PqghvVLAPb/PdJ688KcivSlcQr8xCCy7vtgYvZsaQr91oEI8FTT5vPXgQb+2zMk88KeivCy2Qb8VrQs9mPXhu2efQb/7TiA9mPXhO2efQb/7TiA98KeiPCy2Qb8VrQs9FTT5PPXgQb+2zMk8vtgYPZsaQr91oEI88KciPSlcQr8xCCy7vtgYPbedQr9HUoy8FTT5PF3XQr/CzvS88KeiPCYCQ78bLiG9mPXhO+sYQ78B0DW9mPXhu+sYQ78B0DW98KeivCYCQ78bLiG9FTT5vF3XQr/CzvS8vtgYvbedQr9HUoy8yHYevVK4Rr+mm8S6TugUvcN8Rr9wvk086sfyvGRIRr9VJMw8yHaevIQhRr9Tpws9yCLcu9UMRr+kph89yCLcO9UMRr+kph89yHaePIQhRr9Tpws96sfyPGRIRr9VJMw8TugUPcN8Rr9wvk08yHYePVK4Rr+mm8S6TugUPeHzRr9a5X686sfyPEAoR7/Jt+S8yHaePCBPR78N8Re9yCLcO89jR79e8Cu9yCLcu89jR79e8Cu9yHaevCBPR78N8Re96sfyvEAoR7/Jt+S8TugUveHzRr9a5X68w/Ucva5HSr8K1yO6gX4TvW0OSr9QY1g8B3rwvBTcSb8y1888w/WcvLa2Sb+I5gw96gvau9OiSb/JkyA96gvaO9OiSb/JkyA9w/WcPLa2Sb+I5gw9B3rwPBTcSb8y1888gX4TPW0OSr9QY1g8w/UcPa5HSr8K1yO6gX4TPe+ASr8y3my8B3rwPEizSr+iFNq8w/WcPKbYSr9ABRK96gvaO4nsSr+BsiW96gvau4nsSr+BsiW9w/WcvKbYSr9ABRK9B3rwvEizSr+iFNq8gX4Tve+ASr8y3my846Ubvc3MTL8AAAAA40ISvf2TTL8msl88cXfuvAhiTL+UNNI846WbvPM8TL+/mg09VDnYuzgpTL/UBiE9VDnYOzgpTL/UBiE946WbPPM8TL+/mg09cXfuPAhiTL+UNNI840ISPf2TTL8msl8846UbPc3MTL/gXLQi40ISPZ0FTb8msl+8cXfuPJI3Tb+UNNK846WbPKdcTb+/mg29VDnYO2JwTb/UBiG9VDnYu2JwTb/UBiG946WbvKdcTb+/mg29cXfuvJI3Tb+UNNK840ISvZ0FTb8msl+8AAAAAArXozwAAAAAAAAAAM3MTL8AAAAA",n:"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",i:"AAASABMAAAATAAEAAQATABQAAQAUAAIAAgAUABUAAgAVAAMAAwAVABYAAwAWAAQABAAWABcABAAXAAUABQAXABgABQAYAAYABgAYABkABgAZAAcABwAZABoABwAaAAgACAAaABsACAAbAAkACQAbABwACQAcAAoACgAcAB0ACgAdAAsACwAdAB4ACwAeAAwADAAeAB8ADAAfAA0ADQAfACAADQAgAA4ADgAgACEADgAhAA8ADwAhACIADwAiABAAEAAiACMAEAAjABEAEQAjABIAEQASAAAAEgAkACUAEgAlABMAEwAlACYAEwAmABQAFAAmACcAFAAnABUAFQAnACgAFQAoABYAFgAoACkAFgApABcAFwApACoAFwAqABgAGAAqACsAGAArABkAGQArACwAGQAsABoAGgAsAC0AGgAtABsAGwAtAC4AGwAuABwAHAAuAC8AHAAvAB0AHQAvADAAHQAwAB4AHgAwADEAHgAxAB8AHwAxADIAHwAyACAAIAAyADMAIAAzACEAIQAzADQAIQA0ACIAIgA0ADUAIgA1ACMAIwA1ACQAIwAkABIAJAA2ADcAJAA3ACUAJQA3ADgAJQA4ACYAJgA4ADkAJgA5ACcAJwA5ADoAJwA6ACgAKAA6ADsAKAA7ACkAKQA7ADwAKQA8ACoAKgA8AD0AKgA9ACsAKwA9AD4AKwA+ACwALAA+AD8ALAA/AC0ALQA/AEAALQBAAC4ALgBAAEEALgBBAC8ALwBBAEIALwBCADAAMABCAEMAMABDADEAMQBDAEQAMQBEADIAMgBEAEUAMgBFADMAMwBFAEYAMwBGADQANABGAEcANABHADUANQBHADYANQA2ACQANgBIAEkANgBJADcANwBJAEoANwBKADgAOABKAEsAOABLADkAOQBLAEwAOQBMADoAOgBMAE0AOgBNADsAOwBNAE4AOwBOADwAPABOAE8APABPAD0APQBPAFAAPQBQAD4APgBQAFEAPgBRAD8APwBRAFIAPwBSAEAAQABSAFMAQABTAEEAQQBTAFQAQQBUAEIAQgBUAFUAQgBVAEMAQwBVAFYAQwBWAEQARABWAFcARABXAEUARQBXAFgARQBYAEYARgBYAFkARgBZAEcARwBZAEgARwBIADYASABaAFsASABbAEkASQBbAFwASQBcAEoASgBcAF0ASgBdAEsASwBdAF4ASwBeAEwATABeAF8ATABfAE0ATQBfAGAATQBgAE4ATgBgAGEATgBhAE8ATwBhAGIATwBiAFAAUABiAGMAUABjAFEAUQBjAGQAUQBkAFIAUgBkAGUAUgBlAFMAUwBlAGYAUwBmAFQAVABmAGcAVABnAFUAVQBnAGgAVQBoAFYAVgBoAGkAVgBpAFcAVwBpAGoAVwBqAFgAWABqAGsAWABrAFkAWQBrAFoAWQBaAEgAWgBsAG0AWgBtAFsAWwBtAG4AWwBuAFwAXABuAG8AXABvAF0AXQBvAHAAXQBwAF4AXgBwAHEAXgBxAF8AXwBxAHIAXwByAGAAYAByAHMAYABzAGEAYQBzAHQAYQB0AGIAYgB0AHUAYgB1AGMAYwB1AHYAYwB2AGQAZAB2AHcAZAB3AGUAZQB3AHgAZQB4AGYAZgB4AHkAZgB5AGcAZwB5AHoAZwB6AGgAaAB6AHsAaAB7AGkAaQB7AHwAaQB8AGoAagB8AH0AagB9AGsAawB9AGwAawBsAFoAbAB+AH8AbAB/AG0AbQB/AIAAbQCAAG4AbgCAAIEAbgCBAG8AbwCBAIIAbwCCAHAAcACCAIMAcACDAHEAcQCDAIQAcQCEAHIAcgCEAIUAcgCFAHMAcwCFAIYAcwCGAHQAdACGAIcAdACHAHUAdQCHAIgAdQCIAHYAdgCIAIkAdgCJAHcAdwCJAIoAdwCKAHgAeACKAIsAeACLAHkAeQCLAIwAeQCMAHoAegCMAI0AegCNAHsAewCNAI4AewCOAHwAfACOAI8AfACPAH0AfQCPAH4AfQB+AGwAfgCQAJEAfgCRAH8AfwCRAJIAfwCSAIAAgACSAJMAgACTAIEAgQCTAJQAgQCUAIIAggCUAJUAggCVAIMAgwCVAJYAgwCWAIQAhACWAJcAhACXAIUAhQCXAJgAhQCYAIYAhgCYAJkAhgCZAIcAhwCZAJoAhwCaAIgAiACaAJsAiACbAIkAiQCbAJwAiQCcAIoAigCcAJ0AigCdAIsAiwCdAJ4AiwCeAIwAjACeAJ8AjACfAI0AjQCfAKAAjQCgAI4AjgCgAKEAjgChAI8AjwChAJAAjwCQAH4AkACiAKMAkACjAJEAkQCjAKQAkQCkAJIAkgCkAKUAkgClAJMAkwClAKYAkwCmAJQAlACmAKcAlACnAJUAlQCnAKgAlQCoAJYAlgCoAKkAlgCpAJcAlwCpAKoAlwCqAJgAmACqAKsAmACrAJkAmQCrAKwAmQCsAJoAmgCsAK0AmgCtAJsAmwCtAK4AmwCuAJwAnACuAK8AnACvAJ0AnQCvALAAnQCwAJ4AngCwALEAngCxAJ8AnwCxALIAnwCyAKAAoACyALMAoACzAKEAoQCzAKIAoQCiAJAAogC0ALUAogC1AKMAowC1ALYAowC2AKQApAC2ALcApAC3AKUApQC3ALgApQC4AKYApgC4ALkApgC5AKcApwC5ALoApwC6AKgAqAC6ALsAqAC7AKkAqQC7ALwAqQC8AKoAqgC8AL0AqgC9AKsAqwC9AL4AqwC+AKwArAC+AL8ArAC/AK0ArQC/AMAArQDAAK4ArgDAAMEArgDBAK8ArwDBAMIArwDCALAAsADCAMMAsADDALEAsQDDAMQAsQDEALIAsgDEAMUAsgDFALMAswDFALQAswC0AKIAtADGAMcAtADHALUAtQDHAMgAtQDIALYAtgDIAMkAtgDJALcAtwDJAMoAtwDKALgAuADKAMsAuADLALkAuQDLAMwAuQDMALoAugDMAM0AugDNALsAuwDNAM4AuwDOALwAvADOAM8AvADPAL0AvQDPANAAvQDQAL4AvgDQANEAvgDRAL8AvwDRANIAvwDSAMAAwADSANMAwADTAMEAwQDTANQAwQDUAMIAwgDUANUAwgDVAMMAwwDVANYAwwDWAMQAxADWANcAxADXAMUAxQDXAMYAxQDGALQAxgDYANkAxgDZAMcAxwDZANoAxwDaAMgAyADaANsAyADbAMkAyQDbANwAyQDcAMoAygDcAN0AygDdAMsAywDdAN4AywDeAMwAzADeAN8AzADfAM0AzQDfAOAAzQDgAM4AzgDgAOEAzgDhAM8AzwDhAOIAzwDiANAA0ADiAOMA0ADjANEA0QDjAOQA0QDkANIA0gDkAOUA0gDlANMA0wDlAOYA0wDmANQA1ADmAOcA1ADnANUA1QDnAOgA1QDoANYA1gDoAOkA1gDpANcA1wDpANgA1wDYAMYA2ADqAOsA2ADrANkA2QDrAOwA2QDsANoA2gDsAO0A2gDtANsA2wDtAO4A2wDuANwA3ADuAO8A3ADvAN0A3QDvAPAA3QDwAN4A3gDwAPEA3gDxAN8A3wDxAPIA3wDyAOAA4ADyAPMA4ADzAOEA4QDzAPQA4QD0AOIA4gD0APUA4gD1AOMA4wD1APYA4wD2AOQA5AD2APcA5AD3AOUA5QD3APgA5QD4AOYA5gD4APkA5gD5AOcA5wD5APoA5wD6AOgA6AD6APsA6AD7AOkA6QD7AOoA6QDqANgA6gD8AP0A6gD9AOsA6wD9AP4A6wD+AOwA7AD+AP8A7AD/AO0A7QD/AAAB7QAAAe4A7gAAAQEB7gABAe8A7wABAQIB7wACAfAA8AACAQMB8AADAfEA8QADAQQB8QAEAfIA8gAEAQUB8gAFAfMA8wAFAQYB8wAGAfQA9AAGAQcB9AAHAfUA9QAHAQgB9QAIAfYA9gAIAQkB9gAJAfcA9wAJAQoB9wAKAfgA+AAKAQsB+AALAfkA+QALAQwB+QAMAfoA+gAMAQ0B+gANAfsA+wANAfwA+wD8AOoA/AAOAQ8B/AAPAf0A/QAPARAB/QAQAf4A/gAQAREB/gARAf8A/wARARIB/wASAQABAAESARMBAAETAQEBAQETARQBAQEUAQIBAgEUARUBAgEVAQMBAwEVARYBAwEWAQQBBAEWARcBBAEXAQUBBQEXARgBBQEYAQYBBgEYARkBBgEZAQcBBwEZARoBBwEaAQgBCAEaARsBCAEbAQkBCQEbARwBCQEcAQoBCgEcAR0BCgEdAQsBCwEdAR4BCwEeAQwBDAEeAR8BDAEfAQ0BDQEfAQ4BDQEOAfwADgEgASEBDgEhAQ8BDwEhASIBDwEiARABEAEiASMBEAEjAREBEQEjASQBEQEkARIBEgEkASUBEgElARMBEwElASYBEwEmARQBFAEmAScBFAEnARUBFQEnASgBFQEoARYBFgEoASkBFgEpARcBFwEpASoBFwEqARgBGAEqASsBGAErARkBGQErASwBGQEsARoBGgEsAS0BGgEtARsBGwEtAS4BGwEuARwBHAEuAS8BHAEvAR0BHQEvATABHQEwAR4BHgEwATEBHgExAR8BHwExASABHwEgAQ4BIAEyATMBIAEzASEBIQEzATQBIQE0ASIBIgE0ATUBIgE1ASMBIwE1ATYBIwE2ASQBJAE2ATcBJAE3ASUBJQE3ATgBJQE4ASYBJgE4ATkBJgE5AScBJwE5AToBJwE6ASgBKAE6ATsBKAE7ASkBKQE7ATwBKQE8ASoBKgE8AT0BKgE9ASsBKwE9AT4BKwE+ASwBLAE+AT8BLAE/AS0BLQE/AUABLQFAAS4BLgFAAUEBLgFBAS8BLwFBAUIBLwFCATABMAFCAUMBMAFDATEBMQFDATIBMQEyASABMgFEAUUBMgFFATMBMwFFAUYBMwFGATQBNAFGAUcBNAFHATUBNQFHAUgBNQFIATYBNgFIAUkBNgFJATcBNwFJAUoBNwFKATgBOAFKAUsBOAFLATkBOQFLAUwBOQFMAToBOgFMAU0BOgFNATsBOwFNAU4BOwFOATwBPAFOAU8BPAFPAT0BPQFPAVABPQFQAT4BPgFQAVEBPgFRAT8BPwFRAVIBPwFSAUABQAFSAVMBQAFTAUEBQQFTAVQBQQFUAUIBQgFUAVUBQgFVAUMBQwFVAUQBQwFEATIBRAFWAVcBRAFXAUUBRQFXAVgBRQFYAUYBRgFYAVkBRgFZAUcBRwFZAVoBRwFaAUgBSAFaAVsBSAFbAUkBSQFbAVwBSQFcAUoBSgFcAV0BSgFdAUsBSwFdAV4BSwFeAUwBTAFeAV8BTAFfAU0BTQFfAWABTQFgAU4BTgFgAWEBTgFhAU8BTwFhAWIBTwFiAVABUAFiAWMBUAFjAVEBUQFjAWQBUQFkAVIBUgFkAWUBUgFlAVMBUwFlAWYBUwFmAVQBVAFmAWcBVAFnAVUBVQFnAVYBVQFWAUQBVgFoAWkBVgFpAVcBVwFpAWoBVwFqAVgBWAFqAWsBWAFrAVkBWQFrAWwBWQFsAVoBWgFsAW0BWgFtAVsBWwFtAW4BWwFuAVwBXAFuAW8BXAFvAV0BXQFvAXABXQFwAV4BXgFwAXEBXgFxAV8BXwFxAXIBXwFyAWABYAFyAXMBYAFzAWEBYQFzAXQBYQF0AWIBYgF0AXUBYgF1AWMBYwF1AXYBYwF2AWQBZAF2AXcBZAF3AWUBZQF3AXgBZQF4AWYBZgF4AXkBZgF5AWcBZwF5AWgBZwFoAVYBaAF6AXsBaAF7AWkBaQF7AXwBaQF8AWoBagF8AX0BagF9AWsBawF9AX4BawF+AWwBbAF+AX8BbAF/AW0BbQF/AYABbQGAAW4BbgGAAYEBbgGBAW8BbwGBAYIBbwGCAXABcAGCAYMBcAGDAXEBcQGDAYQBcQGEAXIBcgGEAYUBcgGFAXMBcwGFAYYBcwGGAXQBdAGGAYcBdAGHAXUBdQGHAYgBdQGIAXYBdgGIAYkBdgGJAXcBdwGJAYoBdwGKAXgBeAGKAYsBeAGLAXkBeQGLAXoBeQF6AWgBegGMAY0BegGNAXsBewGNAY4BewGOAXwBfAGOAY8BfAGPAX0BfQGPAZABfQGQAX4BfgGQAZEBfgGRAX8BfwGRAZIBfwGSAYABgAGSAZMBgAGTAYEBgQGTAZQBgQGUAYIBggGUAZUBggGVAYMBgwGVAZYBgwGWAYQBhAGWAZcBhAGXAYUBhQGXAZgBhQGYAYYBhgGYAZkBhgGZAYcBhwGZAZoBhwGaAYgBiAGaAZsBiAGbAYkBiQGbAZwBiQGcAYoBigGcAZ0BigGdAYsBiwGdAYwBiwGMAXoBjAGeAZ8BjAGfAY0BjQGfAaABjQGgAY4BjgGgAaEBjgGhAY8BjwGhAaIBjwGiAZABkAGiAaMBkAGjAZEBkQGjAaQBkQGkAZIBkgGkAaUBkgGlAZMBkwGlAaYBkwGmAZQBlAGmAacBlAGnAZUBlQGnAagBlQGoAZYBlgGoAakBlgGpAZcBlwGpAaoBlwGqAZgBmAGqAasBmAGrAZkBmQGrAawBmQGsAZoBmgGsAa0BmgGtAZsBmwGtAa4BmwGuAZwBnAGuAa8BnAGvAZ0BnQGvAZ4BnQGeAYwBngGwAbEBngGxAZ8BnwGxAbIBnwGyAaABoAGyAbMBoAGzAaEBoQGzAbQBoQG0AaIBogG0AbUBogG1AaMBowG1AbYBowG2AaQBpAG2AbcBpAG3AaUBpQG3AbgBpQG4AaYBpgG4AbkBpgG5AacBpwG5AboBpwG6AagBqAG6AbsBqAG7AakBqQG7AbwBqQG8AaoBqgG8Ab0BqgG9AasBqwG9Ab4BqwG+AawBrAG+Ab8BrAG/Aa0BrQG/AcABrQHAAa4BrgHAAcEBrgHBAa8BrwHBAbABrwGwAZ4BsAHCAcMBsAHDAbEBsQHDAcQBsQHEAbIBsgHEAcUBsgHFAbMBswHFAcYBswHGAbQBtAHGAccBtAHHAbUBtQHHAcgBtQHIAbYBtgHIAckBtgHJAbcBtwHJAcoBtwHKAbgBuAHKAcsBuAHLAbkBuQHLAcwBuQHMAboBugHMAc0BugHNAbsBuwHNAc4BuwHOAbwBvAHOAc8BvAHPAb0BvQHPAdABvQHQAb4BvgHQAdEBvgHRAb8BvwHRAdIBvwHSAcABwAHSAdMBwAHTAcEBwQHTAcIBwQHCAbABwgHUAdUBwgHVAcMBwwHVAdYBwwHWAcQBxAHWAdcBxAHXAcUBxQHXAdgBxQHYAcYBxgHYAdkBxgHZAccBxwHZAdoBxwHaAcgByAHaAdsByAHbAckByQHbAdwByQHcAcoBygHcAd0BygHdAcsBywHdAd4BywHeAcwBzAHeAd8BzAHfAc0BzQHfAeABzQHgAc4BzgHgAeEBzgHhAc8BzwHhAeIBzwHiAdAB0AHiAeMB0AHjAdEB0QHjAeQB0QHkAdIB0gHkAeUB0gHlAdMB0wHlAdQB0wHUAcIB1AHmAecB1AHnAdUB1QHnAegB1QHoAdYB1gHoAekB1gHpAdcB1wHpAeoB1wHqAdgB2AHqAesB2AHrAdkB2QHrAewB2QHsAdoB2gHsAe0B2gHtAdsB2wHtAe4B2wHuAdwB3AHuAe8B3AHvAd0B3QHvAfAB3QHwAd4B3gHwAfEB3gHxAd8B3wHxAfIB3wHyAeAB4AHyAfMB4AHzAeEB4QHzAfQB4QH0AeIB4gH0AfUB4gH1AeMB4wH1AfYB4wH2AeQB5AH2AfcB5AH3AeUB5QH3AeYB5QHmAdQB5gH4AfkB5gH5AecB5wH5AfoB5wH6AegB6AH6AfsB6AH7AekB6QH7AfwB6QH8AeoB6gH8Af0B6gH9AesB6wH9Af4B6wH+AewB7AH+Af8B7AH/Ae0B7QH/AQAC7QEAAu4B7gEAAgEC7gEBAu8B7wEBAgIC7wECAvAB8AECAgMC8AEDAvEB8QEDAgQC8QEEAvIB8gEEAgUC8gEFAvMB8wEFAgYC8wEGAvQB9AEGAgcC9AEHAvUB9QEHAggC9QEIAvYB9gEIAgkC9gEJAvcB9wEJAvgB9wH4AeYBCgIAAAEACgIBAAIACgICAAMACgIDAAQACgIEAAUACgIFAAYACgIGAAcACgIHAAgACgIIAAkACgIJAAoACgIKAAsACgILAAwACgIMAA0ACgINAA4ACgIOAA8ACgIPABAACgIQABEACgIRAAAACwL5AfgBCwL6AfkBCwL7AfoBCwL8AfsBCwL9AfwBCwL+Af0BCwL/Af4BCwIAAv8BCwIBAgACCwICAgECCwIDAgICCwIEAgMCCwIFAgQCCwIGAgUCCwIHAgYCCwIIAgcCCwIJAggCCwL4AQkC"},shoe:{p:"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",n:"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",i:"AAAQABEAAAARAAEAAQARABIAAQASAAIAAgASABMAAgATAAMAAwATABQAAwAUAAQABAAUABUABAAVAAUABQAVABYABQAWAAYABgAWABcABgAXAAcABwAXABgABwAYAAgACAAYABkACAAZAAkACQAZABoACQAaAAoACgAaABsACgAbAAsACwAbABwACwAcAAwADAAcAB0ADAAdAA0ADQAdAB4ADQAeAA4ADgAeAB8ADgAfAA8ADwAfABAADwAQAAAAEAAgACEAEAAhABEAEQAhACIAEQAiABIAEgAiACMAEgAjABMAEwAjACQAEwAkABQAFAAkACUAFAAlABUAFQAlACYAFQAmABYAFgAmACcAFgAnABcAFwAnACgAFwAoABgAGAAoACkAGAApABkAGQApACoAGQAqABoAGgAqACsAGgArABsAGwArACwAGwAsABwAHAAsAC0AHAAtAB0AHQAtAC4AHQAuAB4AHgAuAC8AHgAvAB8AHwAvACAAHwAgABAAIAAwADEAIAAxACEAIQAxADIAIQAyACIAIgAyADMAIgAzACMAIwAzADQAIwA0ACQAJAA0ADUAJAA1ACUAJQA1ADYAJQA2ACYAJgA2ADcAJgA3ACcAJwA3ADgAJwA4ACgAKAA4ADkAKAA5ACkAKQA5ADoAKQA6ACoAKgA6ADsAKgA7ACsAKwA7ADwAKwA8ACwALAA8AD0ALAA9AC0ALQA9AD4ALQA+AC4ALgA+AD8ALgA/AC8ALwA/ADAALwAwACAAMABAAEEAMABBADEAMQBBADIAQQBCADIAMgBCAEMAMgBDADMAMwBDAEQAMwBEADQANABEAEUANABFADUANQBFAEYANQBGADYANgBGADcARgBHADcANwBHAEgANwBIADgAOABIAEkAOABJADkAOQBJAEoAOQBKADoAOgBKAEsAOgBLADsAOwBLAEwAOwBMADwAPABMAE0APABNAD0APQBNAE4APQBOAD4APgBOAE8APgBPAD8APwBPAEAAPwBAADAAQABQAFEAQABRAEEAQQBRAFIAQQBSAEIAQgBSAEMAUgBTAEMAQwBTAFQAQwBUAEQARABUAFUARABVAEUARQBVAEYAVQBWAEYARgBWAFcARgBXAEcARwBXAFgARwBYAEgASABYAFkASABZAEkASQBZAFoASQBaAEoASgBaAFsASgBbAEsASwBbAFwASwBcAEwATABcAF0ATABdAE0ATQBdAF4ATQBeAE4ATgBeAF8ATgBfAE8ATwBfAFAATwBQAEAAUABgAGEAUABhAFEAUQBhAGIAUQBiAFIAUgBiAGMAUgBjAFMAUwBjAGQAUwBkAFQAVABkAGUAVABlAFUAVQBlAGYAVQBmAFYAVgBmAGcAVgBnAFcAVwBnAGgAVwBoAFgAWABoAGkAWABpAFkAWQBpAGoAWQBqAFoAWgBqAGsAWgBrAFsAWwBrAGwAWwBsAFwAXABsAG0AXABtAF0AXQBtAG4AXQBuAF4AXgBuAG8AXgBvAF8AXwBvAGAAXwBgAFAAYABwAHEAYABxAGEAYQBxAHIAYQByAGIAYgByAHMAYgBzAGMAYwBzAHQAYwB0AGQAZAB0AHUAZAB1AGUAZQB1AHYAZQB2AGYAZgB2AHcAZgB3AGcAZwB3AHgAZwB4AGgAaAB4AHkAaAB5AGkAaQB5AHoAaQB6AGoAagB6AHsAagB7AGsAawB7AHwAawB8AGwAbAB8AH0AbAB9AG0AbQB9AH4AbQB+AG4AbgB+AH8AbgB/AG8AbwB/AHAAbwBwAGAAcACAAIEAcACBAHEAcQCBAIIAcQCCAHIAcgCCAIMAcgCDAHMAcwCDAIQAcwCEAHQAdACEAIUAdACFAHUAdQCFAIYAdQCGAHYAdgCGAIcAdgCHAHcAdwCHAIgAdwCIAHgAeACIAIkAeACJAHkAeQCJAIoAeQCKAHoAegCKAIsAegCLAHsAewCLAIwAewCMAHwAfACMAI0AfACNAH0AfQCNAI4AfQCOAH4AfgCOAI8AfgCPAH8AfwCPAIAAfwCAAHAAgACQAJEAgACRAIEAgQCRAJIAgQCSAIIAggCSAJMAggCTAIMAgwCTAJQAgwCUAIQAhACUAJUAhACVAIUAhQCVAJYAhQCWAIYAhgCWAJcAhgCXAIcAhwCXAJgAhwCYAIgAiACYAJkAiACZAIkAiQCZAJoAiQCaAIoAigCaAJsAigCbAIsAiwCbAJwAiwCcAIwAjACcAJ0AjACdAI0AjQCdAJ4AjQCeAI4AjgCeAJ8AjgCfAI8AjwCfAJAAjwCQAIAAkACgAKEAkAChAJEAkQChAKIAkQCiAJIAkgCiAKMAkgCjAJMAkwCjAKQAkwCkAJQAlACkAKUAlAClAJUAlQClAKYAlQCmAJYAlgCmAKcAlgCnAJcAlwCnAKgAlwCoAJgAmACoAKkAmACpAJkAmQCpAKoAmQCqAJoAmgCqAKsAmgCrAJsAmwCrAKwAmwCsAJwAnACsAK0AnACtAJ0AnQCtAK4AnQCuAJ4AngCuAK8AngCvAJ8AnwCvAKAAnwCgAJAAoACwALEAoACxAKEAoQCxALIAoQCyAKIAogCyALMAogCzAKMAowCzALQAowC0AKQApAC0ALUApAC1AKUApQC1ALYApQC2AKYApgC2ALcApgC3AKcApwC3ALgApwC4AKgAqAC4ALkAqAC5AKkAqQC5ALoAqQC6AKoAqgC6ALsAqgC7AKsAqwC7ALwAqwC8AKwArAC8AL0ArAC9AK0ArQC9AL4ArQC+AK4ArgC+AL8ArgC/AK8ArwC/ALAArwCwAKAAsADAAMEAsADBALEAsQDBAMIAsQDCALIAsgDCAMMAsgDDALMAswDDAMQAswDEALQAtADEAMUAtADFALUAtQDFAMYAtQDGALYAtgDGAMcAtgDHALcAtwDHAMgAtwDIALgAuADIAMkAuADJALkAuQDJAMoAuQDKALoAugDKAMsAugDLALsAuwDLAMwAuwDMALwAvADMAM0AvADNAL0AvQDNAM4AvQDOAL4AvgDOAM8AvgDPAL8AvwDPAMAAvwDAALAA0AAAAAEA0AABAAIA0AACAAMA0AADAAQA0AAEAAUA0AAFAAYA0AAGAAcA0AAHAAgA0AAIAAkA0AAJAAoA0AAKAAsA0AALAAwA0AAMAA0A0AANAA4A0AAOAA8A0AAPAAAA0QDBAMAA0QDCAMEA0QDDAMIA0QDEAMMA0QDFAMQA0QDGAMUA0QDHAMYA0QDIAMcA0QDJAMgA0QDKAMkA0QDLAMoA0QDMAMsA0QDNAMwA0QDOAM0A0QDPAM4A0QDAAM8A"},sleeve:{p:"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",n:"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",i:"AAASABMAAAATAAEAAQATABQAAQAUAAIAAgAUABUAAgAVAAMAAwAVABYAAwAWAAQABAAWABcABAAXAAUABQAXABgABQAYAAYABgAYABkABgAZAAcABwAZABoABwAaAAgACAAaABsACAAbAAkACQAbABwACQAcAAoACgAcAB0ACgAdAAsACwAdAB4ACwAeAAwADAAeAB8ADAAfAA0ADQAfACAADQAgAA4ADgAgACEADgAhAA8ADwAhACIADwAiABAAEAAiACMAEAAjABEAEQAjABIAEQASAAAAEgAkACUAEgAlABMAEwAlACYAEwAmABQAFAAmACcAFAAnABUAFQAnACgAFQAoABYAFgAoACkAFgApABcAFwApACoAFwAqABgAGAAqACsAGAArABkAGQArACwAGQAsABoAGgAsAC0AGgAtABsAGwAtAC4AGwAuABwAHAAuAC8AHAAvAB0AHQAvADAAHQAwAB4AHgAwADEAHgAxAB8AHwAxADIAHwAyACAAIAAyADMAIAAzACEAIQAzADQAIQA0ACIAIgA0ADUAIgA1ACMAIwA1ACQAIwAkABIAJAA2ADcAJAA3ACUAJQA3ADgAJQA4ACYAJgA4ADkAJgA5ACcAJwA5ADoAJwA6ACgAKAA6ADsAKAA7ACkAKQA7ADwAKQA8ACoAKgA8AD0AKgA9ACsAKwA9AD4AKwA+ACwALAA+AD8ALAA/AC0ALQA/AEAALQBAAC4ALgBAAEEALgBBAC8ALwBBAEIALwBCADAAMABCAEMAMABDADEAMQBDAEQAMQBEADIAMgBEAEUAMgBFADMAMwBFAEYAMwBGADQANABGAEcANABHADUANQBHADYANQA2ACQANgBIAEkANgBJADcANwBJAEoANwBKADgAOABKAEsAOABLADkAOQBLAEwAOQBMADoAOgBMAE0AOgBNADsAOwBNAE4AOwBOADwAPABOAE8APABPAD0APQBPAFAAPQBQAD4APgBQAFEAPgBRAD8APwBRAFIAPwBSAEAAQABSAFMAQABTAEEAQQBTAFQAQQBUAEIAQgBUAFUAQgBVAEMAQwBVAFYAQwBWAEQARABWAFcARABXAEUARQBXAFgARQBYAEYARgBYAFkARgBZAEcARwBZAEgARwBIADYASABaAFsASABbAEkASQBbAFwASQBcAEoASgBcAF0ASgBdAEsASwBdAF4ASwBeAEwATABeAF8ATABfAE0ATQBfAGAATQBgAE4ATgBgAGEATgBhAE8ATwBhAGIATwBiAFAAUABiAGMAUABjAFEAUQBjAGQAUQBkAFIAUgBkAGUAUgBlAFMAUwBlAGYAUwBmAFQAVABmAGcAVABnAFUAVQBnAGgAVQBoAFYAVgBoAGkAVgBpAFcAVwBpAGoAVwBqAFgAWABqAGsAWABrAFkAWQBrAFoAWQBaAEgAWgBsAG0AWgBtAFsAWwBtAG4AWwBuAFwAXABuAG8AXABvAF0AXQBvAHAAXQBwAF4AXgBwAHEAXgBxAF8AXwBxAHIAXwByAGAAYAByAHMAYABzAGEAYQBzAHQAYQB0AGIAYgB0AHUAYgB1AGMAYwB1AHYAYwB2AGQAZAB2AHcAZAB3AGUAZQB3AHgAZQB4AGYAZgB4AHkAZgB5AGcAZwB5AHoAZwB6AGgAaAB6AHsAaAB7AGkAaQB7AHwAaQB8AGoAagB8AH0AagB9AGsAawB9AGwAawBsAFoAbAB+AH8AbAB/AG0AbQB/AIAAbQCAAG4AbgCAAIEAbgCBAG8AbwCBAIIAbwCCAHAAcACCAIMAcACDAHEAcQCDAIQAcQCEAHIAcgCEAIUAcgCFAHMAcwCFAIYAcwCGAHQAdACGAIcAdACHAHUAdQCHAIgAdQCIAHYAdgCIAIkAdgCJAHcAdwCJAIoAdwCKAHgAeACKAIsAeACLAHkAeQCLAIwAeQCMAHoAegCMAI0AegCNAHsAewCNAI4AewCOAHwAfACOAI8AfACPAH0AfQCPAH4AfQB+AGwAfgCQAJEAfgCRAH8AfwCRAJIAfwCSAIAAgACSAJMAgACTAIEAgQCTAJQAgQCUAIIAggCUAJUAggCVAIMAgwCVAJYAgwCWAIQAhACWAJcAhACXAIUAhQCXAJgAhQCYAIYAhgCYAJkAhgCZAIcAhwCZAJoAhwCaAIgAiACaAJsAiACbAIkAiQCbAJwAiQCcAIoAigCcAJ0AigCdAIsAiwCdAJ4AiwCeAIwAjACeAJ8AjACfAI0AjQCfAKAAjQCgAI4AjgCgAKEAjgChAI8AjwChAJAAjwCQAH4AkACiAKMAkACjAJEAkQCjAKQAkQCkAJIAkgCkAKUAkgClAJMAkwClAKYAkwCmAJQAlACmAKcAlACnAJUAlQCnAKgAlQCoAJYAlgCoAKkAlgCpAJcAlwCpAKoAlwCqAJgAmACqAKsAmACrAJkAmQCrAKwAmQCsAJoAmgCsAK0AmgCtAJsAmwCtAK4AmwCuAJwAnACuAK8AnACvAJ0AnQCvALAAnQCwAJ4AngCwALEAngCxAJ8AnwCxALIAnwCyAKAAoACyALMAoACzAKEAoQCzAKIAoQCiAJAAogC0ALUAogC1AKMAowC1ALYAowC2AKQApAC2ALcApAC3AKUApQC3ALgApQC4AKYApgC4ALkApgC5AKcApwC5ALoApwC6AKgAqAC6ALsAqAC7AKkAqQC7ALwAqQC8AKoAqgC8AL0AqgC9AKsAqwC9AL4AqwC+AKwArAC+AL8ArAC/AK0ArQC/AMAArQDAAK4ArgDAAMEArgDBAK8ArwDBAMIArwDCALAAsADCAMMAsADDALEAsQDDAMQAsQDEALIAsgDEAMUAsgDFALMAswDFALQAswC0AKIAtADGAMcAtADHALUAtQDHAMgAtQDIALYAtgDIAMkAtgDJALcAtwDJAMoAtwDKALgAuADKAMsAuADLALkAuQDLAMwAuQDMALoAugDMAM0AugDNALsAuwDNAM4AuwDOALwAvADOAM8AvADPAL0AvQDPANAAvQDQAL4AvgDQANEAvgDRAL8AvwDRANIAvwDSAMAAwADSANMAwADTAMEAwQDTANQAwQDUAMIAwgDUANUAwgDVAMMAwwDVANYAwwDWAMQAxADWANcAxADXAMUAxQDXAMYAxQDGALQAxgDYANkAxgDZAMcAxwDZANoAxwDaAMgAyADaANsAyADbAMkAyQDbANwAyQDcAMoAygDcAN0AygDdAMsAywDdAN4AywDeAMwAzADeAN8AzADfAM0AzQDfAOAAzQDgAM4AzgDgAOEAzgDhAM8AzwDhAOIAzwDiANAA0ADiAOMA0ADjANEA0QDjAOQA0QDkANIA0gDkAOUA0gDlANMA0wDlAOYA0wDmANQA1ADmAOcA1ADnANUA1QDnAOgA1QDoANYA1gDoAOkA1gDpANcA1wDpANgA1wDYAMYA2ADqAOsA2ADrANkA2QDrAOwA2QDsANoA2gDsAO0A2gDtANsA2wDtAO4A2wDuANwA3ADuAO8A3ADvAN0A3QDvAPAA3QDwAN4A3gDwAPEA3gDxAN8A3wDxAPIA3wDyAOAA4ADyAPMA4ADzAOEA4QDzAPQA4QD0AOIA4gD0APUA4gD1AOMA4wD1APYA4wD2AOQA5AD2APcA5AD3AOUA5QD3APgA5QD4AOYA5gD4APkA5gD5AOcA5wD5APoA5wD6AOgA6AD6APsA6AD7AOkA6QD7AOoA6QDqANgA6gD8AP0A6gD9AOsA6wD9AP4A6wD+AOwA7AD+AP8A7AD/AO0A7QD/AAAB7QAAAe4A7gAAAQEB7gABAe8A7wABAQIB7wACAfAA8AACAQMB8AADAfEA8QADAQQB8QAEAfIA8gAEAQUB8gAFAfMA8wAFAQYB8wAGAfQA9AAGAQcB9AAHAfUA9QAHAQgB9QAIAfYA9gAIAQkB9gAJAfcA9wAJAQoB9wAKAfgA+AAKAQsB+AALAfkA+QALAQwB+QAMAfoA+gAMAQ0B+gANAfsA+wANAfwA+wD8AOoA/AAOAQ8B/AAPAf0A/QAPARAB/QAQAf4A/gAQAREB/gARAf8A/wARARIB/wASAQABAAESARMBAAETAQEBAQETARQBAQEUAQIBAgEUARUBAgEVAQMBAwEVARYBAwEWAQQBBAEWARcBBAEXAQUBBQEXARgBBQEYAQYBBgEYARkBBgEZAQcBBwEZARoBBwEaAQgBCAEaARsBCAEbAQkBCQEbARwBCQEcAQoBCgEcAR0BCgEdAQsBCwEdAR4BCwEeAQwBDAEeAR8BDAEfAQ0BDQEfAQ4BDQEOAfwADgEgASEBDgEhAQ8BDwEhASIBDwEiARABEAEiASMBEAEjAREBEQEjASQBEQEkARIBEgEkASUBEgElARMBEwElASYBEwEmARQBFAEmAScBFAEnARUBFQEnASgBFQEoARYBFgEoASkBFgEpARcBFwEpASoBFwEqARgBGAEqASsBGAErARkBGQErASwBGQEsARoBGgEsAS0BGgEtARsBGwEtAS4BGwEuARwBHAEuAS8BHAEvAR0BHQEvATABHQEwAR4BHgEwATEBHgExAR8BHwExASABHwEgAQ4BMgEAAAEAMgEBAAIAMgECAAMAMgEDAAQAMgEEAAUAMgEFAAYAMgEGAAcAMgEHAAgAMgEIAAkAMgEJAAoAMgEKAAsAMgELAAwAMgEMAA0AMgENAA4AMgEOAA8AMgEPABAAMgEQABEAMgERAAAAMwEhASABMwEiASEBMwEjASIBMwEkASMBMwElASQBMwEmASUBMwEnASYBMwEoAScBMwEpASgBMwEqASkBMwErASoBMwEsASsBMwEtASwBMwEuAS0BMwEvAS4BMwEwAS8BMwExATABMwEgATEB"},hand:{p:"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",n:"8ds0v3UsNT+URLg7IMkcv5DyMT8jwsA+GPrIvialLD9hGSA/JQMIvlAfKT8zJj0/HgMIPlAfKT80Jj0/EfrIPialLD9jGSA/HskcP4/yMT8rwsA+8Ns0P3UsNT+eRbg7cMgcP990Mz92Fru+K/jIPocoLz8XWR2/WQEIPlkWLD/DdDq/UgEIvlkWLD/DdDq/KfjIvogoLz8YWR2/cMgcv990Mz93Fru+DQ59v5/fGj4EB6Y6X2ZYv6ff4z1lxgU/Fd0Gvy/VID36XFk/+dcyvlbNE7wFDnw/+NcyPlbNE7wFDnw/Fd0GPzLVID38XFk/XmZYP6ff4z1lxgU/Dw59P57fGj6wBaY6mWdYP/zx9T0kRAW/z+EGP4HkWz1NJlm/uuIyPmTt/TtADny/uuIyvnPt/TtADny/zeEGv4XkWz1NJlm/mWdYv/3x9T0jRAW/mzd9vw6TFj46aoq55gBTv6Pg2z27VA4/6IP7vsRRGT2vxl4/tKcivi5z47tZvnw/uqciPidz47tZvnw/6YP7PsRRGT2uxl4/5gBTP6Lg2z26VA4/mzd9PwyTFj45aoq5GNVSP7P45T3YVQ6/U0/7PpQkPT38uV6/SY4iPh/sdDuBwHy/T44ivj3sdDuBwHy/VU/7vpckPT37uV6/GNVSv7b45T3YVQ6/n9R9v0v8BD4Bdlq7Q8hNv03LzT3RFxY/qJvqvl2SKz1ESmM/XmcUvo9MvDsES30/YGcUPpxMvDsES30/qJvqPluSKz1DSmM/Q8hNP03LzT3RFxY/n9R9P0n8BD5ieFq71GZNP/ZQtj3aFRe/Xy/qPshT2zxxjGO/TS8UPs4tHLwmS32/TC8Uvs4tHLwmS32/XS/qvtFT2zxxjGO/1mZNv/5Qtj3aFRe/Uo9+v3FM2D28QAS8pw1KvzZFzz20Cxs/f+Xevo39hD0D3mU/rPgKvlGBKD2paX0/tfgKPliBKD2paX0/guXePo39hD0C3mU/pw1KPzpFzz23Cxs/UY9+P3RM2D01QQS841FJPwvjWz0YiR2/TBfePvjCCrtHqWa/gYQKPpAn+7yLhn2/doQKvown+7yLhn2/SBfevqnCCrtHqWa/5VFJvxPjWz0UiR2/2Rl/v11pqj08eBm8vspHv3ID4D1tlx0/52nYvoN2yz3em2Y/B/gFvmQNtj0Dx3w/D/gFPmsNtj0Dx3w/5mnYPoF2yz3fm2Y/ucpHP2kD4D10lx0/2Rl/P19pqj2udxm8XS5HP2QilzwFwCC/fb7XPmGQ/rzNBmi/sZMFPrx6V719dH2/q5MFvrp6V719dH2/eb7XvlqQ/rzQBmi/XS5Hv18ilzwDwCC/OL1/vwVpNz30Fbm7Kh5Hv/Euwz2HCR8/4xnWvnLc3T0d4mY/7CYEvtOv3z2MUHw/8iYEPtmv3z2MUHw/3hnWPm/c3T0e4mY/JR5HP+guwz2MCR8/OL1/Pw1pNz2HE7m7ddxGP2UXwbwYGiG/N9TVPspogb3TCmi/if4DPlxAn70pFX2/hf4DvllAn70pFX2/NtTVvspogb3VCmi/ctxGv4YXwbwaGiG/Cet/vzF8zbz8o1Q7TdtGvwkAIz315SA/zXnVvkvikj0G9mc/qq4Dvhi0pz3rAX0/tq4DPh+0pz3rAX0/2XnVPlTikj0D9mc/TdtGPxwAIz3z5SA/Cet/P+p7zbzmpVQ7hP9GP6FLqr3+oR+/wpvVPj/I2L2ZEme/I8ADPpUY5b1/QHy/GcADvooY5b1+QHy/wZvVvjrI2L2ZEme/hP9Gv61Lqr3+oR+/T/x9v/su/70S1Ug8XeBFvyHkT73J5iE/uiLVvqx8cbmzw2g/WaEDvt5qnjzv030/b6EDPulqnjzv030/0CLVPjR1cbmuw2g/YeBFPwzkT73G5iE/UPx9P/Mu/70j1kg8YxJGP7MiJr54xhy/A1HVPvZhJb5YBWW/wLgDPrWFIL5rrnq/w7gDvreFIL5rrnq/CFHVvvxhJb5XBWW/ZBJGv7oiJr54xhy/Qpp5v+ivYr4E/Jg8325Dv21nDL7alSE/wgHUvrQGib1FZGg/tVQDvtRAGL0atX0/vVQDPtRAGL0atX0/zgHUPrIGib1DZGg/425DP2pnDL7XlSE/RJp5P+avYr7h/Jg8bnVDP1nndb70dxm/0AbUPkYRXr60TmK/dlYDPgIyTr7pmHi/glYDvgwyTr7omHi/3AbUvlMRXr6wTmK/bHVDv13ndb72dxm/9+V1v5Hqjb6iN708DKpBv6SRPb4NkyA/BffTvjYc0b2bj2c/Yc8Dvv8shr3RUH0/YM8DPv0shr3RUH0///bTPi0c0b2cj2c/C6pBP6CRPb4MkyA/+OV1P4/qjb6eN708EKpBP+yhkr7rgxa/GffTPgI2gL5iCmC/X88DPuXfab6wC3e/YM8Dvubfab6wC3e/GPfTvgE2gL5iCmC/DqpBv+yhkr7wgxa/7Md0v4hklb6SL8c8QL5Bv4zOSr7pdh8/VJ7VvpF25L345GY/MkMFvvYilb0tI30/L0MFPvMilb0tI30/S57VPoh25L385GY/Qb5BP4rOSr7odh8/7Md0P4hklb4FL8c8PL5BP/3KmL6C3xS/VZ7VPhfDhL6a+16/OUMFPnMicb5rj3a/MUMFvmoicb5sj3a/TZ7VvhDDhL6e+16/Ob5Bv/vKmL6G3xS/wHosv0mFPL91W3s9w0sFv2QeM78Zevo+4kqQvnxsLr/q7yw/QZyzvXGRLL9xwTs/NpyzPXGRLL9xwTs/2kqQPnxsLr/t7yw/xEsFP2ceM78Uevo+wnosP0iFPL8EW3s9w0sFP4JgRb+Kuru+x0qQPlmkSL+Org2/cJuzPa9DSb90mhy/YZuzva1DSb92mhy/wkqQvlekSL+Qrg2/xEsFv4JgRb+Luru+AAAAAPX9fz/6VAE8AAAAAKEdf7/YEqo9",i:"AAAOAA8AAAAPAAEAAQAPABAAAQAQAAIAAgAQABEAAgARAAMAAwARABIAAwASAAQABAASABMABAATAAUABQATABQABQAUAAYABgAUABUABgAVAAcABwAVABYABwAWAAgACAAWABcACAAXAAkACQAXABgACQAYAAoACgAYABkACgAZAAsACwAZABoACwAaAAwADAAaABsADAAbAA0ADQAbAA4ADQAOAAAADgAcAB0ADgAdAA8ADwAdAB4ADwAeABAAEAAeAB8AEAAfABEAEQAfACAAEQAgABIAEgAgACEAEgAhABMAEwAhACIAEwAiABQAFAAiACMAFAAjABUAFQAjACQAFQAkABYAFgAkACUAFgAlABcAFwAlACYAFwAmABgAGAAmACcAGAAnABkAGQAnACgAGQAoABoAGgAoACkAGgApABsAGwApABwAGwAcAA4AHAAqACsAHAArAB0AHQArACwAHQAsAB4AHgAsAC0AHgAtAB8AHwAtAC4AHwAuACAAIAAuAC8AIAAvACEAIQAvADAAIQAwACIAIgAwADEAIgAxACMAIwAxADIAIwAyACQAJAAyADMAJAAzACUAJQAzADQAJQA0ACYAJgA0ADUAJgA1ACcAJwA1ADYAJwA2ACgAKAA2ADcAKAA3ACkAKQA3ACoAKQAqABwAKgA4ADkAKgA5ACsAKwA5ADoAKwA6ACwALAA6ADsALAA7AC0ALQA7ADwALQA8AC4ALgA8AD0ALgA9AC8ALwA9AD4ALwA+ADAAMAA+AD8AMAA/ADEAMQA/AEAAMQBAADIAMgBAAEEAMgBBADMAMwBBAEIAMwBCADQANABCAEMANABDADUANQBDAEQANQBEADYANgBEAEUANgBFADcANwBFADgANwA4ACoAOABGAEcAOABHADkAOQBHAEgAOQBIADoAOgBIAEkAOgBJADsAOwBJAEoAOwBKADwAPABKAEsAPABLAD0APQBLAEwAPQBMAD4APgBMAE0APgBNAD8APwBNAE4APwBOAEAAQABOAE8AQABPAEEAQQBPAFAAQQBQAEIAQgBQAFEAQgBRAEMAQwBRAFIAQwBSAEQARABSAFMARABTAEUARQBTAEYARQBGADgARgBUAFUARgBVAEcARwBVAFYARwBWAEgASABWAFcASABXAEkASQBXAFgASQBYAEoASgBYAFkASgBZAEsASwBZAFoASwBaAEwATABaAFsATABbAE0ATQBbAFwATQBcAE4ATgBcAF0ATgBdAE8ATwBdAF4ATwBeAFAAUABeAF8AUABfAFEAUQBfAGAAUQBgAFIAUgBgAGEAUgBhAFMAUwBhAFQAUwBUAEYAVABiAGMAVABjAFUAVQBjAGQAVQBkAFYAVgBkAGUAVgBlAFcAVwBlAGYAVwBmAFgAWABmAGcAWABnAFkAWQBnAGgAWQBoAFoAWgBoAGkAWgBpAFsAWwBpAGoAWwBqAFwAXABqAGsAXABrAF0AXQBrAGwAXQBsAF4AXgBsAG0AXgBtAF8AXwBtAG4AXwBuAGAAYABuAG8AYABvAGEAYQBvAGIAYQBiAFQAYgBwAHEAYgBxAGMAYwBxAHIAYwByAGQAZAByAHMAZABzAGUAZQBzAHQAZQB0AGYAZgB0AHUAZgB1AGcAZwB1AHYAZwB2AGgAaAB2AHcAaAB3AGkAaQB3AHgAaQB4AGoAagB4AHkAagB5AGsAawB5AHoAawB6AGwAbAB6AHsAbAB7AG0AbQB7AHwAbQB8AG4AbgB8AH0AbgB9AG8AbwB9AHAAbwBwAGIAcAB+AH8AcAB/AHEAcQB/AIAAcQCAAHIAcgCAAIEAcgCBAHMAcwCBAIIAcwCCAHQAdACCAIMAdACDAHUAdQCDAIQAdQCEAHYAdgCEAIUAdgCFAHcAdwCFAIYAdwCGAHgAeACGAIcAeACHAHkAeQCHAIgAeQCIAHoAegCIAIkAegCJAHsAewCJAIoAewCKAHwAfACKAIsAfACLAH0AfQCLAH4AfQB+AHAAfgCMAI0AfgCNAH8AfwCNAI4AfwCOAIAAgACOAI8AgACPAIEAgQCPAJAAgQCQAIIAggCQAJEAggCRAIMAgwCRAJIAgwCSAIQAhACSAJMAhACTAIUAhQCTAJQAhQCUAIYAhgCUAJUAhgCVAIcAhwCVAJYAhwCWAIgAiACWAJcAiACXAIkAiQCXAJgAiQCYAIoAigCYAJkAigCZAIsAiwCZAIwAiwCMAH4AjACaAJsAjACbAI0AjQCbAJwAjQCcAI4AjgCcAJ0AjgCdAI8AjwCdAJ4AjwCeAJAAkACeAJ8AkACfAJEAkQCfAKAAkQCgAJIAkgCgAKEAkgChAJMAkwChAKIAkwCiAJQAlACiAKMAlACjAJUAlQCjAKQAlQCkAJYAlgCkAKUAlgClAJcAlwClAKYAlwCmAJgAmACmAKcAmACnAJkAmQCnAJoAmQCaAIwAmgCoAKkAmgCpAJsAmwCpAKoAmwCqAJwAnACqAKsAnACrAJ0AnQCrAKwAnQCsAJ4AngCsAK0AngCtAJ8AnwCtAK4AnwCuAKAAoACuAK8AoACvAKEAoQCvALAAoQCwAKIAogCwALEAogCxAKMAowCxALIAowCyAKQApACyALMApACzAKUApQCzALQApQC0AKYApgC0ALUApgC1AKcApwC1AKgApwCoAJoAtgAAAAEAtgABAAIAtgACAAMAtgADAAQAtgAEAAUAtgAFAAYAtgAGAAcAtgAHAAgAtgAIAAkAtgAJAAoAtgAKAAsAtgALAAwAtgAMAA0AtgANAAAAtwCpAKgAtwCqAKkAtwCrAKoAtwCsAKsAtwCtAKwAtwCuAK0AtwCvAK4AtwCwAK8AtwCxALAAtwCyALEAtwCzALIAtwC0ALMAtwC1ALQAtwCoALUA"},canopyA:{p:"O43VvnC1Q78u2KO+6OY+P8Ci4L3HNA8/MaEFvj0at719p3c/vefHvM52QL+cuQS/CGb+PUFyVb4zn4G/O8wfP+qSBr+S/+G+s3VlP9i1pj7T0A2/Q5FBP7mPMj7CfUi/5+vzPuaDpbxM6Hq/mUNrPmbtKj5gGYy/q7cXP8XQzz7RIma/zO3IvteG0jz+K3K/C+JcvuVvmz5iPYq/HQcjv7HGzD6lTT6/QO11PwRLEr3nhlk9Ud9oP6x0dr743HG+0VZGP4UiID7Wtkg+AAAAAKuSdL+QXKOyaDIsvo4wab+WUIu+r6AdP8brPr9KoZ0yAbU0v7AuGb8I//Y9AT1Sv4rexb5RrEC+2sI+v63+vbxEex6/MGlZvr2kfT8OoYy9R85yv/L/yD2D0CK+W8xhv3bq3z553I++cLJhv+9W7T7WHHA+VIwDP5C8Zz/CNDA+1PNCP19lFz9D59e+UE6hPTIMgD8Sw6M+oWhnP9S+576wbbs+Y8E5P2BAMb8ZTK0+f38ev4SGCb8xVuE+xsgtv6BtDz+AA+4+7rAJPpZT3L5DrW4/RhZsPrhKUL/u68k+rTadPp/yfLu1aIU/bcCivkhuAr8zIhs/gh4Av33xCj7xcDI/Z31BPQSNaj53nXQ/FBc9PkZ/ST+hySA/JjfAPgmniz4JmG0/2mYwPyF9nT6oFxY/m4/3PnixOD+tYQw/yFYgvhAXRD8d0Qs/yG3IvsXMY725S0s/83BYv4ouP75UpgY//GN/vXCr574vwVU/XiTOPqRB2b6Tl1k/CPAnP8k8Ij+MbBM+gEEEvylGYT+XGEs+mAp5v/NZFr4pV5E+RBOlvkYQXr+pS+g9YadzvegiVb/pncQ+3ityP+m3Ab8uIGA9TVdRPuqtfT/I8Ta+MXYKP/KGNj/0LRS/aZ84v9d7Pz8GvZW+p862PqOoRL8dsuW9xNIaPrb2Vr8eiay+zCl9P4ixYz5/Vae+5puIvdmGBz/cw4S/qnZuvpmARD/ZtDe/AIL5vimoEj/W20m/TukUvwEuzL7sW/S+ZoDOPqae2r53j0C/",n:"SV4Ov63sMr/vPua+zmFWPy1Kvj334Ak/jm7TvqCecb2+qWg/cJGmvQ0COr8Lpy6/fB66vJdA975sGGC/XsgZPzVBIb/aD/y+oT1gPyg0hj7jW8++j0RDP/oc9L1ptiK/AscCP2amjL54iVC/n+w6Pi+9oTzdpXu/qX0FP4Thzz5eIEC/VKf8vh8Ynb56WFC/iiWlvp6mrj3wVHG/xFk9v6M4YD5U6SK/ImZ1P3BwQz5vclg+IA1lP7K7i77M/7S+PplkP9khqD6EoJ0+Y1rcPShWfr+C/xc9hiBLvq3Na7+2gqu+MbnCPvTEZ78Ie0G+dfA3v82RMb92elE93GpIv8JjCr+rsp2+ZMFHvzPwZr5eVRW/mT9Nvh5MeT+zqNu9vu56v60aZrxfOUq+BkJtv7x9jD4OToO+Ls1hvy0HxT4ZNYs+pL0ZP/bBSD+Mzh8++Og/P676Ij8eOjm+LhdyPJ9rcT/IJqo+IJ1cP3Ljgr4zWOA+oj4EP8UOS7/nGqU+JdcEv79fJ7/j+gw/oM0Sv/Rr8z7Iyyo/NOINvTlrD79r3lM/m7k2PqMbaL+EtMM+mrSYPoS6lTzJTXQ/gx7SvnNdGb8yATA/7qj3vojqeT7BK1c/QstVvo8Dxj4j82U/1fbBPcr1LD/CKzs/jwjDPpIj0T4cWVQ/Od9cP66fgD5Wo+A+bQQSP+PIGz8IOw0/X6GXvvjjIz/tdTU/cugAv4krmL06W1w/4fs4vwAsXr4MBig/Tk+7vqteF78u/Tc/LtfiPjbV/r5w4j4/iJJjP0Ngzz6s7Vo+Go31vsJtVT+/JYw+N8l1v7r5P77Qe1Q+JM/QvvzwY7+cA08+iNoqvjaPWr+yiPw+joJiP7W7576M3OK9LU45PtxZdT+OBGK+7+HePhgGST+yceG+qkYrv1XJND+nNW2+Q1a5PvrSar9F/ym+IbGfPosnYL/D17y+BEd8P99DHD4mCZm9VewHvY69Dj95V1S/FjMnvv3qVz8PBwO/Qj0Iv8IACz/BSia/pQASv71FEL9v/Bi/hK3QPmHrHr9hciu/",i:"BAALAAwABAAMAAkABQAIAA8AAAADABIAJAAnAAIAAQAqACQAJAApACcAJAAqACkAKgArACkAKQArACcAKwAoACcAKwAdACgAKAAsACcALAAmACcALAAhACYAJgAtACcAJwAtAAIAJgAuAC0ALgAlAC0AIQAuACYALgAgACUALQAvAAIAAgAvACIALQAlAC8ALwAjACIAJQA1AC8ALwA1ACMAIgAkAAIAIwAwACIAIgAwACQAIwAfADAAHwAeADAAMAAeACQAHgABACQAEAAqAAEAPAAxABAAEAAxACoAMQArACoAPAAcADEAHAAbADEAMQAbACsAGwAdACsAHQAsACgAFwAyAB0AHQAyACwAMgAhACwAGgAuACEAGQAYABoAGAAzABoAGgAzAC4AFgAVABgAGAAVADMAFQAUADMAMwAUAC4AFAAgAC4AAAA0ABQAFAA0ACAANAAlACAANAA1ACUAAAASADQAEgARADQANAARADUAEQAjADUAEwAfACMABQA2ABMAEwA2AB8ANgAeAB8ABQAPADYANgAOAB4AHgAOAAEAHAA4ABsAGwA3AB0ANwAXAB0AGwA4ADcAMgAaACEAFwA5ADIAMgA5ABoAOQAZABoAOQANABkADQAWABkAGQAWABgAFQBAABQAQAAAABQAEQA6ACMAEgA7ABEAOgATACMAEQA7ADoAOgAFABMAEgADADsAOwAFADoADgAQAAEANgAPAA4ADwA8AA4ADgA8ABAACAAHAA8ADwAHADwABwAGADwABgAcADwACgA4ABwACQA9AAoACgA9ADgAPQA+ADgAPgA3ADgACQAMAD0APgAXADcAPgA5ABcAPQA/AD4APgA/ADkAPwANADkAPQAMAD8ADAANAD8ADAALAA0ACwAWAA0ACwBAABYAFgBAABUACwAEAEAAQAADAAAABgAKABwABgAHAAoABwAIAAoACAAJAAoABQBBAAgAQQAEAAgACAAEAAkAQAAEAAMABABBAAMAAwBBADsAQQAFADsA"},canopyB:{p:"smNIPp7BXL92KAY/RKAOv1YBLD9UnZQ+vo1mP7zN0bvXLRU/7rBBvbGTFb9Y9xq/zaCZPYeUtL7+PH2/YYg7P1ttMz7w70e/pxzvPhK5rT5KHW+/fjFNP5THAD/oS8K+Sh4LvwAAAABXGWG/9dWevvGZlb3xpom/MNIMPS9KCD4o75G/hKfrPoxtIz88iAS/+oGFP4jyX75Hu9C88QGJP/CMfj4viFA9sUudPn/hY79hxZc+HEcsvRtjQL9a5MK+8rc4P1uiHb/uzES8IYpUv4gg+rtbKKi+PQr2vkxRNb9Dw4s+BL5Kv4NVKD9fLOu8RFgdvnRCSD+9cNu+Q9xsv9N4BT71TWq+2mF0vwwRwz7Ch/a994Zcv+rv4j4Gs4A+rIrvvcS4iz9w4c08EVi+PZ28gj8DkuA+P9irPoZfNb+mgRY/B1bBPnzbJj5ycmo/g5ghPmgwEr5QRW0/TYOovlWcWr4g4YI/UYQev+W7AL9gDCI/ml0kvqj8tT5FR3Y/0oEBv3h24T3luXc/hWg1v3EXmT7JAgI/nxtavTxbPD/7hlU/hLGGPi1KZD+V0QM/V8DlPocLBz804Dk//BO0vtu1PT/R9Tw/TfY4v42sHb7XhEc/+yjxvYj7774s0l4/IKswPwyFsL43Uxg/eTFZPxW64z4AYMk+w3NTPxo9Iz/anYa8FLH3PkHRXj8pyok+zo4dvgaJhz/Pjp0+l5Nwv9ZqQD1pUtE+R4xlv6Pyob5zz7I+WWZ9vWV7Zr+RWow+9Xg5PyBxJ7/i1pg+tjx8P9Jfgr6TGII+qTS7PgMefj/kAaq9YWucvREMeD8W2ly+338Lv5gILz/Cgbi+RE84v6By/76gDWm9GwhGvyPklL6acNe+rmwFv8vsEr+hrQK+J1MxPol4Rr/UL8C+EgRoPxYFe70W/eO+55PIvNyC/j7yqmu/kwfZvhRG0D45wGG/Qk86v9Z2gD5EoAW/i40sv3Mv1r4ksQG/Se6svriR375JMj6/zAENPzgFqL6UjUK/4krKPsXvnb3JtoW/wkG8PiGeDL9egwi/",n:"fAoePicgWL8kZQM/uXkmv5kkLj8YKa0+w0NEP/DQJ73uByQ/+iADvqcuV79bwAa/YrlVPZZWJL831UO/BoBEP1g+Bj6cnSC/P7XaPk/w/T5riUG/cbU0P/U5Fj+LGcu+MShBv2/5Vr0OeCe/T8LMvjv4Tr5O3GS/I+NFPHG4ID7ozny/IRqzPt4OST/FvAK/3bVtP9cbsr4pnAS+51p4P4sQeD5a5Uc8BHehPl2Dcr/QcmU9jGOTvsWRXL+ZDNa+UTIcP0MJQb/6BHm+/xNmv99tTb7kn8e+wAwAv2FUXb+GjkU93AUxvzCLOD91Az+9HCMjvmyoVD/1jwi/bF9uvxNsAr6R8a6+xHhuv3JXlz4O7li+vNpEv75++z5bftE+AtJkvp0cdj8ukCS+IIMuPh2oZz9trcc+1CLUPm8UFL8V4jM/QzTAPg1Uhj2krmw/sT+OPh+gbL5Js24/nqgovm0hkL5kAHI/MuoMv9MbLL/yb/0+z50AvcYrej7JHHg/8qP/vmPKSj5B71c//rU3v7fh6T7gkwY/WWQePa5KFj/dAE8/laPoPg9VNj9F+Ag/IocCP9x28z4+hTc/RqUDv+/UHz+lhxY/A209v0SYJr4tFyc/x26XPGsjFb+HBFA/pM4PP3050L5Dbzg/Mzk+Pzo++j6KDuo+wgw8P0z+LD9+PHu9cYgRP2c1RT+o2ZM+6MCvvpTPaT/PXGA+HXVwv7yG0T1usac+AuFkv8zu2r5XrQg+XtByvrMQeL+P7I09DFosP+2sMr+D/Xk+8QFkP7VuuL5eDY4+61jAPrzjYz8x9IO+PkgavtTDTz+VgRC/POHyvk65Sz+Et8C+Lio0vz9OLb9KnFy+OLBavx/iU74aLfS+29PdvlJ1W79RcI6+/Ad/PpTvXr/9+9i+rXdfPy4fRb7PhOW+RKm3vHG3Nz9cMDK/pVABvyZ8Bj/aSi+/IQxSv4BEdD4E/gS/1lQtv37TIr89hr2+fiSxvuyUQ79tbAu/AZURP0AvFr83mhO/16bdPnbJXb7hAWC/3BS3Ps/3Tb9Ww/K+",i:"CgBAAAQACgAEAAkAPwA5AAwABwALACoAPwAMABAAAgAkABsAGwAkACIAJAAjACIAAgApACQAKQArACQAJAArACMAGwAfABwAIgAfABsAIgAlAB8AHwAlACAAJQAhACAAIwAZACIAGQAlACIAJQABACEAHwAdABwAIQAtACAAHwAgAB0ALQAmACAAIAAmAB0AJgAeAB0ALQAuACYAJgAuAB4AHQAnABwAHQAeACcAHgAAACcAJwAAABoAJwAoABwAHAAoABsAKAACABsAGgAoACcADQApAAIABwAqAA0ADQAqACkAKgArACkAGAAsABkALAAlABkAGAABACwALAABACUAMwAUABgAFAATABgAGAATAAEAFwAhAAEAFgAtABcAFwAtACEAFgAVAC0AFQAuAC0AFQARAC4AEgAeAC4ANQA3ABIANwAvABIAEgAvAB4ALwAAAB4ADwAvADcALwAOAAAADgAaAAAAEAAwAA4ADgAwABoAMAAoABoAEAAxADAAMAAxACgAMQACACgAEAAMADEAKwAZACMAKgAyACsAKwAyABkAMgAYABkAMgAzABgAKgALADIACwAUADIAMgAUADMAFAA0ABMAAQATABcAEwAWABcANAAWABMANAA8ABYAFgA8ABUAPAARABUAEQA1AC4ALgA1ABIAEQA2ADUANgA3ADUANgA9ADcADwA4AC8ALwA4AA4AOABBAA4ADgBBABAAQQA/ABAAMQANAAIAMQAMAA0AOQANAAwAOQAFAA0ADQAFAAcABgALAAcACgA6AAYABgA6AAsAOgAUAAsAOgA0ABQACgA7ADoAOgA7ADQAOwA8ADQACgAJADsACQAIADsAOwAIADwACAARADwACAA9ABEAEQA9ADYACAAJAD0ACQA+AD0APgA3AD0ABAA+AAkAPgADADcABQAGAAcAOQA/AAUAPwBAAAUABQBAAAYAQAAKAAYAAwAPADcAAwA4AA8APgAEAAMABABBAAMAAwBBADgAQAA/AAQABAA/AEEA"},rock:{p:"ZEmVvngxoj0zU82+H+UaPifb+zzSaZ4+sHc+v8QWtj5ZMKU+FEkevhTgaj5vNxW/wI+BvVZ9AT9JTVO/yiLYPsWgcj/lZEO/6SYxP4fFaT+22Ce/GWFKvwiAKT/2tAK/4pq0vk+0Fz+cQjG/JzIuv0r9uD5tOuK+jX6ZvooTjD9NkjS/aoQGvfnXTD8UAEu/keJAv4qXiz/yf/q+QlgSP4YvnD+L7Oq+6V6DP2Oo8j7HBoqyXA9yP7X9Pz+cABo+iZaTPRMu6bsRE/o8ZQj6vX0GK7tftUy+op44P9StXT5zhWe+0eQzP73pDz4Inr08r/jSPsjtCj7al04+wwyBv+vE9D6GloeymEx+vz/ANj9N9Iu+mMXIvlVJHD5kfMo8uXYXv2HihD5Wqlw+q8NNv3H5mT+Wo1296uAnvw7ylz9EMJK+LTp3v5DcZz8LDDM9e91svx4zhT97/2o+UeYZP3I/pT/0cJY97gtFP/dphT+JzGS+3dOUvCeaqz8B4eC+pmQEPcKTrT+bsAA+JxgzPy2x5z65EQU/IRIyP8seOT5zZLE+4aADPVDkUj3bA+0+gTBJv3MLaz8Wvso+uVeNvhurpj9USPA+hZ4EP7PHpD96tvQ+yD9kPwICYz/hhuo+aFH3vP/X3D5Kn0Y/+qN/PniXLT7Mahk/B15OP/xTMz87Fx8/aqMIPj09Oj+v4F4/nluAvitWIj/8LEk/JfrgvTZUcj9LNkY/SCL3vr8YeD9BBgs/EFMsPm/EmT99jR4/MwkwP6GGaD9g4Ck/O1spP/iIij/m0AA/MMe7vnF8jz+UkRk/LC88v25WUD8ysxY/q1Ynvz5Byz6B/Rc/0gC8viVglD7HzR8/oKcwvhvPQD43nQE/X9YlP6DDAD9KJyM/N2xYPxnxjT/8vYA9cBo8P40Vnj+7wYM+GVW0voSTtj8FTYY8sV4Ev40PsD9nN4k+OnWEvzkWNT+vIxM1LONjv66nDz8DHL4+LIgTvoBrWjx+zXo+IDVaP/Rn0z7o8G0+4+TSPgmuoD/DM0W+3cJbPsHPqT9Zbd2+3AxTv9IbcD8Kd5q+oZJ9v2v4uj7dQIq+bVkYv39eMD6ISGm+9YgCP7fdcD68Z+S+p8WCPzW+Rz8/Xzs8nqV2P3CbFD/vhpK+umxXPySqOj8KS7q+S0vOPnYxlT/jWS+/EywuvbW3lj8DvRq/ExYuv4JHZz8bxye/oOENv/gtDD9rvQi/0KQPv8JPWj66k/G+njcgP4kPzj7l0xK/9X5ZPn0lTj+ZSkW/g9cQPmt86T68cUu/VNLFPiKRzD6dhSW/",n:"XmEIvoSRZL/GRdy+N8FWPn4Sd7/vcCA+jq4Rv699SL+ZUIA+2+NuvCWFPL9gJy2/lFYPvtV9Zr7S13a/Q1BgPmSvVD2qbXm/4LMvPyVwJz7sajW/f8ghv2gz5b3PUUS//hvMvuoYPr4C62W/U3TvvnRc6b6w30G/xTMsvoO+Gz+Sj0a/I7KbvS9l9D2rbH2/fqA3v6zREz+lqse+hXUMP+yHTj8alGC+AW9uPyXasr7w5dE9w5VrPxjsTD1ptsY+hfOcPYgSf79zFxe9nTeZvYPpfL/a1Aq+mjsFP2hOSL8EEq++mKf1PoKZYL/68Qa8VBp9PtnGd78UjTw9tv5ivwVj2b6jZzs+Vx9iv0n8az5eCdG+2UPBvvyqa7+NVc093ZDbvoNMYb/HxVA+rOEwv3DYMT9+vUy+D732vsJkTj95s6++Cb1yvxnaoD4VJUE9B89dv2vZkz7LidA+LfmvPpkybD8fHDO+rkw/P/7FGD87rZW+nPyKvW/zZD+SaeK+Xvc4Ph5Iez9LnH+9mAlRPwt9ub6YHOY+NtwTP4qzPL/TnLM+DpeovU6fWr/XgwM/IeMwv2I91z5xjBY/8N4Bvgl3Uj8hFA4/vQ6mPmxRRj/d9wo/uz1iP2Y+kD4FTr8+VSlRvc4a574lEGQ/IBEoPs+UMb/dijM/JuI7PxMQNb6v4yc/l0yyPauh5DyK7X4/2hmcvtUBBL0JrHM/1f5cvrW9wj4LOWY/S+bOvtqPhj4KS2A/XquJPZVmKD9gC0A/TkvqPuCivz5OeU4/sDcPP6uRFD/Hfxc/WbrLvk+r2T47H1A/3swUv0j6rD6kgj0/yVcGv6jAB7+3dyo/qNWBvoaPOL92GiU/fcOKvrDJR78MPxA/swv0Proc0b7rSEc/HhlLP1K+Gj8Y3ZO9ELM1P/3AKz8541s+sgoIvr/kfD/WwqS9nWu5vuTnXT/Ue68+UQJ9v19L4j1YANc9mMBbvyKfWL44RO8+8J+Yvixwcb/LuxY+U2VWP6AFs763BNc+A3GiPvgFcj8vnJi9xtMGPheocz8L3Y2+BkhYv5XfzT4ysbS+1cdHv0+6C78LNJy+m3Divs8xZb8N3Fq9ZuSLPpo1Ub9Z5wG/jN91P1F9ij4ap4c9gw5aPwgGm72XtQS/3zVTP0jcSj44ege/TSE4PhECIT/VoUG/BYmnva/eOz8xoiy/1v4Sv9LQ4z21pU+/x4HdvnScwr6fSVG/zdcHv47THr821xO/4QEAP9vq3774WT+/355EPnd2v70OGHq/uil0Ptjhxr7n3GO/YHeMPhxM974h31S/",i:"CwBQAAQAEgBOAEcAAAADABEAAAARAEQAAQAiACkAAgAYADQADwAnACoAKgAwACsAMAAvACsAMAAxAC8AKgAnADAAJwAxADAAMQAmAC8ALwAtACsALwAyAC0ALQAyAC4AJgAlAC8ALwAlADIAMgAkAC4ALQAsACsALgAsAC0ALgAzACwAMwA0ACwALgAkADMAMwA9ADQAPQACADQALAAoACsANAA1ACwALAA1ACgANQA2ACgANgApACgANAAYADUAGAA2ADUANgAjACkAIwABACkAKQA3ACgAKAA3ACsANwAqACsAKQAiADcAIgAhADcANwAhACoAIQAPACoARgA4AA8AHgA4AEYADwA4ACcAOAAxACcAOAA5ADEAOQAmADEAHgAdADgAOAAdADkAOQAdACYAHwA6ACAAIAA6ACYAOgAlACYAOgA7ACUAOwAyACUAHwAaADoAGgAZADoAOgAZADsAOwAkADIAFgA8ABsAHAAbACQAGwAzACQAPAA9ABsAGwA9ADMAFgAVADwAPAAVAD0AFQACAD0AFwA+ABgAGAA+ADYAPgAjADYARAARABcAEQAQABcAFwAQAD4AEAABAD4APgABACMAFAAiAAEAEwAiABQAEwA/ACIAIgA/ACEAEgAOABMAEwAOAD8ADgAPAD8APwAPACEAHQAgACYAHgBAAB0AHQBAACAAQABBACAAQQAfACAAHgANAEAADQBBAEAAOwAcACQAOwAZABwAGQAbABwAGgBCABkAGQBCABsAQgAWABsAGgAMAEIAFQAYAAIAFgBDABUAFQBDABgAQwBEABgAGABEABcAFgAHAEMABwAJAEMAQwAJAEQACQBNAEQATQAAAEQAAQAQABQAEAATABQAEQBFABAAEABFABMARQASABMAAwBFABEADgBGAA8AEgBHAA4ADgBHAEYARwBIAEYASAAeAEYABgANAB4ABQBJAAYABgBJAA0ASQBBAA0ABQBKAEkASQBKAEEASgAfAEEATwALAAUACwAKAAUABQAKAEoASgAaAB8ASgAKABoACgAMABoACwBLAAoACgBLAAwASwBCAAwACwAIAEsACAAHAEsASwAHAEIABwAWAEIACABMAAcATAAJAAcACABNAEwATABNAAkACwAEAAgACAAEAE0ABAADAE0AAwAAAE0ASAAGAB4ARwBOAEgASABOAAYATgBPAAYABgBPAAUATgBRAE8AUQBQAE8AUAALAE8ABABQAAMAUABRAAMAAwBRAEUAUQBOAEUATgASAEUA"},bush:{p:"wT1EP4Eulz5WAaG+WSZPPwAHkz82i7G+60cuPg08pT3ieYM+VaNYv2UWCT/QSgg/GCi1vnu1WT8JCHE/UFo+vUmeUj/MDYe/YPGJPa4HoT5++Sa/3uQdPgklfj9C74G/XxPjPhJBkj/5E2O/qTMnP7snfD/SB02/I2ZovjY0Vj+dS3O/IjnivtMshT4x6QO/R2AWv8SyzD6gMxu/Y59evz5/gj9mrN6+5Q/bviy+uj9Klhy/FggNP8UCvD9oLAW/MmWFPwWELj8PfxI+Cx+APz9I+D4N8aG+NE9YP7pvkT8ntJs9Ov1jP5KAWT8Pp9M+fYAqPwl91D0smhK8LbzxPjgYlj0BP4s+fgVDvzb2aj6W0Y4+ZKhgv8tBtz5eqZ87iPptv1AiAz8Pnoi+fUQcvsUfLz4fZpe+47g5v8TScj45EIa+yS6Ev7eIgD+0z4q+LkeCv2cYlD9a2dg7Quxyv/W7qT8jCwY+Ee6oPgH6zz9AL7E9NsoOP/ISvj9F5IG+4bavvsA13j9twI++vcqPPSqp4z+hqwy+8W1CP/cqmz/5BRk/2eUJvqjNAD+5cHw/VvCjPgAX7D6qD0U/hK+ePjHQtT6mIgg/fT4xP88yiz+Ffkg/GWnAPtrVhT+bKW0/M+EavzV1fj511w0/lsc1vxGAgz/E9EY/jAgnv0n6pj/ujA0/bFaQvXiFoz+OJ2E/1NlVPA2Lvj8EZSg/yiz0PkA0vD9K/y0/dAnFvnQNwT+/TtQ+zPlLvzULNz+eMzo/gF2zvj80ej6oYiY/4LJLvV3XmT5LTio/fyAbPxKaRD8Oo1M/pAsyPyKswT84gls+gBzBvh3T3j886Cq7naRWv7NYSz8SVVg+tudwvtYRxDsKFKc+BG6RPRrefTykYa69KgM2P8zeuz6hlcs+wf9bv3Patj9l6pK+WM28Pu2wHD41jbK+uxmCP389ej9vCF6+/tGAP8woRT+n3J++2qPDPk4wtz8PMzC/Mlk5vsMZyz+iOBa/QLPivnDvgj+XcDW/cgcvPjLOFT/WaHa/L3MYP0Iczj7+VS6/",n:"aHj9PnK8R79ywMO+i4FNP2LWAz9F6Zm+mqDnPbfhZ79jFNE+u3Rtv2cqgb5bIo0+cEiAvsxyrT1Z4nY/v6pevhoKCz0nuXm/zSTpvBfwT7+UJRW/KAigPeOMhD47dna/op3IPmXQyz6nV1S/VrkqP4MVED78Uzu/Sz4HvzGGMT7Tx1S/AsE3vt6JVr+f5wO/VEECvwMW6L4MXDu/3Aomv+Kdpj1vu0G/5NfWvrV1Aj8rS0C/tPTZPpaQWj+Ze5m+9Yp0P0F3+70ly4k+BMldP1MUy756ZZu+LW1lPz6r3j6kn7M9Wj9pPyvVvz2qfc0+ARIFP4urWr/Cwlq8/l6CPrJ8W7+ABOU+fBo5v7V/K7/5jCw+1/hpv55kyr58BLw9t9xpv8sQmL4KUY6+FhjqvT4yZb+Gcdy+z/AGvwMLS79KNpy+lW90v1gWfLsmIpi+1tl9vxforT04tMc9T0ZOvz9gCT9fSoA+HbaePnoicT8vOgQ+0pMTP7cxTD/0njW+VRaGvr9kaz+dFJa+t4lPPtVlej+AokC9pRRXP7OCyT7oC78+GCoMvRZk2b7qnGc/w9unPk8qM7+HdCI/4ztiPjm4Tr/IAww/KbQqP0cPQz61cDg/yBJiPrynOD7iYHU/vN/vvtEPMr8ecgs/iwQZv9hfpz7lZTs/lwDNvsUNLz++KBw/UZgKvkIJBD+KkVg/+ey8vWYKWT9YrwU/cC2jPgOlQj+K4xA/YnajvvTASz/drgM/bZlDv6EFG76ziyA/DQvgvXLjRb9/+R8/wMBMPiPeTr+t2Q0/zNgPP+dnib5KT0g/v9IoP1SzPz9KNYc943yXvnGWbz8m0kM+8AR3v8Gbcr4Xsuc9YyegvUmxdr830II+VSETvIWJer9yNlK+7/odP2MrFr8eRAY/T541vzhDGj+mH7u+zKspPhlNY79HvNu+kiJjP9vCzz7ZqGC+Y21sPyZSrz26ZL++9RyVPmxyOD9THCG/PYOrvSSIQT+3Mia/EgcLv3uEKj6CsFK/6OELPp5c8b6UC1+/BIPfPkBBFb+kaS+/",i:"AABBABEABQAKAAcAPgAOACAAAQAPAB8ADQAYABsAEwAiACYAMgAmACcAJgAtACcAJwAtACsALQAsACsAJgAiAC0ALQAeACwAJwArAAQAKwApAAQALAAuACsAKwAuACkALgAqACkAKQAvAAQABAAvACMALwAoACMAKgAdACkAHQAvACkALwADACgAKAAwACMAMAAxACMAIwAxACQAMQAlACQAMQACACUAIwAnAAQAJAAyACMAIwAyACcAJQA4ACQAJAA4ADIAMgATACYAEwASACIAAQAzABIAEgAzACIAMwAtACIAHwAzAAEAMwAeAC0AIQAsAB4AIAA0ACEAIQA0ACwANAAuACwANAAqAC4AGwA1ABwAHAAvAB0AHAA1AC8ANQADAC8AGwAYADUAGAAXADUAFwAWADUANQAWAAMAFgAoAAMAGgA2ABYAGQA3ABoAFgA2ACgANgAwACgAGgA3ADYANgAxADAANwACADYANgACADEAFQAlAAIAFAA4ABUAFQA4ACUAAAARABQAEQAQABQAFAAQADgAOAAQADIAEAATADIAMwAfAB4AHwAhAB4ADwA9AB8AHwA9ACEAPQA+ACEAIQA+ACAANAAdACoAIAA5ADQANAA5AB0AHQA5ABwAOQAbABwAIAAOADkADgANADkAOQANABsAFwAaABYAGAAaABcADQAMABgAGAAMABoADAALABoAGgALABkAAgA3ABUANwAUABUANwA6ABQAOgAAABQAGQAGADcABgA6ADcAOgBBAAAAEQA8ABAAEAA7ABMAOwASABMAEAA8ADsAOwABABIAPAABADsACQAPAAEACAA9AAkACQA9AA8ACAAHAD0ABwA+AD0ABwAOAD4ABwA/AA4APwANAA4ABwAKAD8APwAMAA0ACgAMAD8ABQAMAAoAPAAJAAEAEQAJADwACQAHAAgAEQBBAAkAQQBAAAkACQBAAAcAQAAFAAcACwAGABkADAAGAAsABQBAAAwADABAAAYAQABBAAYABgBBADoA"},hedgeA:{p:"ys+YPStvDzz0xoE9AzI9v2G9Nz+JuGM+WpDGPTHl2j6oJPc+2fVXvnxI/j26vY2+LhGlvQZ7yj6ByfC+IY4bP0jthT4edZq+aQYtP5xeED9hLIa+o98FP2QkJD/kurK+uNRLvxxG9z6QbbC+wg3gvol40j5MIua+b81ov2zc4T5cA42+uTsAv7h/OD+xGtO+y42svtnUFT/U4uS+AvYGP4XFPT8nEYS+cl96P2gbrj5ivRqy1X5oP7JSlz4sGyO+zhxuPyPLMj9K9gq+8jRvP7woHT8GUAu9SiCBP75RAT+6ypQ8Y6kWP5iTGj4JHdS8meIUP84pID5+rNg9PYBvv+JlhT5V5gc+rYF7v39k1D43DwS+CQEHv/HiPj+1xn2+l0CBvxcsDD/tyxa+DC2Fv80RIj80x3g6iLNkvxExMT/k6q49TFMtP6YvOD/hHky+XOVlP+cU2D6lHgk+1mhPv+iCsz4QMIA+MDWwPkUkQD9RTkw+PFJjP+72DT9n+oE+p3V7PoMugj6v8vE+6mCDPui6Aj7ug7k+pI4SP7l1Ez813Mk+X0eoPipCFz+9a/U+3JScvqbw5z5Rn9g+xuGuvqiOmT60c/A+z8Ekv5BUgj53UrU+xOUovveXLD/vlv0+D1/XvuzwPT/9fMA+gcIgv0Q4MD9saa0+Ok+TPtDcNT8B+NU+kwYsvwj4+D4Fq7k+H3fHvlwASz54d8c+RA40Pb7v6D3zwZo+5VMJPzvEND4MNYw+CI0rP3tQ5D543aw++yFOP94ONT/9W4k+1dhDPzq4PD9VNzo9aeFWvwu/Gz+3DnU+LcdtvymIuT5C8/E8tuaAvkbmj7wAgQ69VI1VP/ZdVz7VoYO1XOZeP8tQlD6i+Q4+GOZFv4jVKz9hySG+dOBYv58DRD4bTgI8wFxZv0/xnD46Zj++2J7VvpRl6j0GVBa+JmntPWKNcj1wOA6+NgTFPsCa0j3czRW+izEWPoFzMj8CPO6+o+zWvkO/cj4TvM++7ucoP/xTxz5J4re+pVlZPqJOCT9J8v++IyYOPgfdhD5Ulum+",n:"NG38PUvQfL+yGsg9IBSvvljbXz9rMbA+MbM+vCc4JL3exn8/WYGSvXXaVr8N+wm/QE+XveDW9L2TdX2/avu0t7jxG79MBUu/ZEAIP7Srgj6HpU6/HcrgPkK4mD5S9li/jIX4vo67n7yWw1+/yCk/vuR4172eDXq/TPIcv47Ebb59UEG/KgRpvtt8LT99AjO/MUG2vTeU0D3YpX2/rd1NPj1cZT+Aysq+YMBoP5+Yz775GsI9TWExP+wy3765BxO/U7tSP2gHyT7y/9G+8CpiP9Uk1T6+Dly+1pR9P3L+Cz7TLDC86OeDPjyKdb96gu+9EJ+SPjimcr+yRA8+3ixiv/t1sb4QV6E+ZTtbv5bo+b7cfyy+994fvidiez/MWdq9Wi5ZvxqMgz7r/+y+b95jv+tt4z5LutA9ntPXvtyuYj9rOEg+cOOePhnxSD/PSAm/MR4zPy7Onr42xCQ/tvAyv7r9er3GZjY/SQP0PA7Zfj/oPrg9cfU7P9bmAr1DnC0/rfUNPt8ezL7zE2g/XM71PW7xT780HxI/ICGsPjguBT4Mym4/nh5hPvSaXD43knM/V5BAvniaDj555Hg/NnwEvll4Rr6083g/42zNvvi+DL/xjTs/kEoIvnbYzj7Tr2c/1NZAvqzmRz/qexg/df+0vupXAT/fiEk/OnwEPk3iSz+yOhc/AVzTvvQcZj2euWg/Mp42vvc2X7/fd+k+V8uivQ/7Vr8Hfwk/wSjRPkRhPb+a3wg/CGruPgT4lb5byFU/UXX3PrQ1Mj/+5Qc/QfiQPghIdT8HiC49u4Iuv/iXfT78PjA/7mxxvxa0lb6YVCI+qfEYvi53fL8AdZK9aUziPt+YZb8COok8GTIXP59k8b6wpyc/akbJvmepXj/vtJi+W84Qv9GjUL/gyAC++cwLv9JaML8zDvS+gdGavrpDVb+8Ku2+2pEePu5GZ7/gssy+tClhPiK9b78g5Yu++FKMPWkXKj+whD6/umNwvoQMHL9y1kG/zADoPra0o71TSmO/TAclPkpRij20D3y/RPTQPYQJDL90tFS/",i:"BAAMAEAABQAPABMAAwA0ADoACgAWABgAAAAuACEAAQAyACkAIgAqACMALwAfACIAHwAwACIAIgAwACoAMAAeACoAIwAnAAIAKgAnACMAKgAoACcAHgAoACoAKAABACkAJwAkAAIAKAAkACcAKQArACgAKAArACQAJAArACUAKwAmACUAKQAyACsAMgAdACsAKwAdACYAHQAVACYAJgAsACUAJAAlAAIAJQAgAAIALAAtACUAJQAtACAALQAhACAAJgAtACwALQAAACEAIQAuACAAAgAgACMAIAAiACMALgAvACAAIAAvACIALgAcAC8AHAAfAC8AEQAwABIAEAAxABEAEgAwAB8AEQAxADAAMQAeADAAEAAbADEAHgABACgAHgAXAAEAGgAyAAEAGQAyABoAGQAzADIAMwAdADIAGAAWABkAFgAzABkAMwAVAB0AOAAmABUAOgA0ADgAOAA0ACYANAAtACYANAAAAC0AFAAuAAAAEwA1ABQANQA2ABQAFAA2AC4ANgAcAC4AEwAPADUADwAOADUANQAOADYADgAcADYAGwANADEAMQANAB4ADQAXAB4AAQAXABoAFwA3ABoAGgA3ABkANwAYABkAMwA4ABUAFgA5ADMAMwA5ADgAOQA6ADgAFgAKADkANAA7AAAAAAA7ABQAOwATABQAOwA8ABMANAADADsAAwA8ADsAPAAFABMAHAASAB8ADgASABwADgAPABIADwARABIADwAGABEAEQAGABAABgAbABAABwANABsAQAA9AAcABwA9AA0AQAAMAD0APQALAA0ACwAXAA0ACwA3ABcAPQAMAAsACwAYADcADAAJAAsACQAIAAsACwAIABgACAAKABgACAA5AAoACQA+AAgACAA+ADkAPgA6ADkADAAEAAkABAA+AAkAPgADADoABgAHABsADwA/AAYAPwBAAAYABgBAAAcADwAFAD8APwBBAEAAQQAEAEAAPgBBAAMABABBAD4AQQA8AAMAQQA/ADwAPwAFADwA"},hedgeB:{p:"w8bRvlw/Tz1uUCK+Jlhav5Em8T5JQE6+70dQvxpUaj6vGUs+Iv9Ev0WzMz/9/3g+x3Q5PtMqET/X4fg+XGFfvfqKCj439q++JBFeP2ruoD77s5S+rCUHP3GTKj+tfJi+kZwwv7aitz4+xsW+lt47vssj3z7DcPS+mgI2v0u4jj5273u+xghWP42dyj55xOA9MG1WP9vjdD7yREq+qjVYPyivJz/lXhe+i4t+P0JjGT+CUR0yMitjP6nHAD8y0zM+Ap+BPrV2djv6BJg9spMsP8yIOT7PgPG8hDeIvxsvjz6wVQE8cUgRv6G81D3dCe88TqeFv245Ij9/15K8q+pRvzwHMj/50Is9mp6LPgkmPj+Wwii8css6P7T4Lj/j0Wi+gs6KvgS7OD8I0ic91VVYP5BhsD6OwYI+nDIjPyy8CT7zyn4+MDSavs8TsT1+wow+c71fP5UbET9LO4c+IJCrPj5brj6eCeQ+AbzgPgy8Kj7Hi6g+X7KRvh9kxz6MXwU/ggnkvgntWD5NasY+wHUNvm4qID+2M/I+31gmvzn6Lj8Dy74+pAaEPhC1MT+si9I+XupKv7bjHT9gFJ0+hi0lv+QxzD5HHLg+Zm32vXkkKD7kgNM+kHI2PyccxD4KILM+7mxMP4sMLT/5roY+9sxJP6glNj+I0gI+NhWAv/DwBz9wfxU+OcySv3xN3T7MCQK8BThbv+kapD53bG8+JsdJvXqk5TwYsqK9ihzqO+QSVTslJ3Q+GcM1P7wJAT4lyBU+2chWP2M0lj6XyK09jQUKv6A/Lj8OBKO+Qadhv0bbcj7lRQi+RjQFPj8igD2sOoq+ECgKPz3Q5j3jZIm+A4aBPzFX6D4AAAAAjmqFPwAnvz4WuRu+NLFyP7rmBj+Aog2+JUe9PsdtMT9xNcC+JHMPPuurJz/Sh+S+rpdJvo2NMD94OeO+gFrivnNoCT/DkOy+w1M+v9UmCz87hJu+q1y6vtnFqT4mb+m+5U3jvkLpQD7eD7K+wt5aPget+T7fIwS/0VRpPn62kT7pZt6+oIDSPpm5Lj7Y+cG+",n:"efJGvpmndL+Df2K+kDAnvz0ajb2YD0G/LD3WvsmdRb8rBvU+45b/vpXZUz8dhIM+8IcLPp1vUT4LJng/0chhvX5ILr9g+zq/ojIHP8oYh76MoE6/PjGPPteLOz8T3B6/E70Ov8x2lr4vwEa/sdOBvRQPPj11NX+/1scNv1Zw774yWzC/AC1iP9WRmb5VObg+l5v0PkZ1W79mm0S+xW7+PvBBNT9/cQC/QqleP+cZ/D6JJwU93JZgP0G3GL5VkOk+TIoZPu8Lfb/wPq881YfmPuiLY7+a5a29k4g/vyjDKb+VFrQ8jmWavssocr9xqPQ9YBUyv9BsND/4fg6+pACbvs8Ucz/lAag9jg+mPLLrfz/zrmy8garePpQRsz7pbFS/X/oSvbVufz8qlGW9qI5SP82Pi756mP8+kznFPgEtOr9TbhE/zwVlvrJyYL+1/9k+CJddPy77WD7sTeg+WW5EPtW1hb4EMHI/4ddCPrXAFr/UFkk/H0EXvm1NBL6vBXs/jkOdvr77Fb8A/D8/1GY2vdndAj8guls/vHCTvrA1Ij+c0Tc/7SrqPbhRSz+qxhg/EMIhv4dvhj7rrzo/TNXevhC4ML5/NWI/4VClvHn8Gr/9r0s/0STTPvRdF76XIGY/ct7qPh+AKT/DtBc/r62WPrLVcz//66A9q00rv5xmlz6Xhy4/AHh+v/UBG72cztG9WiUMvzFOkb4uiUk/WednvcsEfr+GVeK9oGeLvKr2br8qc7c+xnIdP7KGR79jqvQ9x5lFP/WbFr9lzHY+sVeDviAGVz/X2fS+u+n9vidZJb8wlhS/61msPHhxZL+V1Oa+jkiyPhIOWL/n5tC+puNwP4Xo370rA6Q+lPlvPxLuUb40IpC+ivczP4lx0z68ORS/snq2PmLt+j5wpEu/UkakPX0NCj8sm1a/m9dmvShBOD+BIzG/y5p8volwdT53YXC/p50OvzZdsj42/EC/kDD5vRh5qb57jW+/lDRnvr4cML+9kzC/RJwPPt0ckj2hz3y/CCORPbTjyb6cjmq/g841Pnz3BL9p/FW/",i:"CQA/AD0ADABBAAYACQA5AD8AAAAzAC0AAQAKACsAAgAbACAAAwAkACIAFgAYACMADwAcACcAJwAcAAQAHAAoAAQABAAoACMAIwAhAAQAIwAiACEAGAADACMAIwADACIAIQAfAAQAIgAfACEAIgAkAB8AJAAlAB8AHwAlACAAJQAsACAALAACACAAHwAdAAQAIAAmAB8AHwAmAB0AJgAeAB0AIAAbACYAGwAuACYAJgAuAB4ALgAaAB4AHgAnAB0AHQAnAAQAHgAaACcAGgAZACcAGQAPACcADgAoAA8ADQApAA4ADwAoABwADgApACgAKQAjACgADQAXACkAFwAWACkAKQAWACMAGAAVAAMAFQAkAAMAFAAqABUAAQArABQAFQAqACQAKgAlACQAFAArACoAKwAsACoAKgAsACUAKwASACwAEgACACwAEgAbAAIAAAAtABMAEgATABsALQAuABMAEwAuABsALQAQAC4AEAAaAC4AEQAvABAAEAAvABoAEQAwAC8ALwAwABoAMAAZABoADAAwABEAMAALABkACwAPABkAFgAVABgAFwAHABYABwA4ABYAOAA6ABYAFgA6ABUAOgAxABUAMQAUABUAMQA8ABQAFAA8AAEAKwAyABIAEgAyABMAMgAAABMAKwAKADIACgA+ADIAMgA+AAAALQAzABAAMwA0ABAAEAA0ABEANAAMABEAMAA1AAsADAA2ADAACwA1AA8ANQAOAA8AMAA2ADUANgA3ADUANQA3AA4ANwANAA4ADAAGADYANgAGADcABgANADcAPwA5AAcABwA5ADgAOQA6ADgAOQA7ADoAOgA7ADEAOwA8ADEAOQAJADsAOwAIADwACAABADwACAAKAAEACQA9ADsAOwA9AAgAPQA+AAgACAA+AAoAPQAFAD4ABQAAAD4ADQAHABcABgAHAA0ABgA/AAcAQQBAAAYABgBAAD8ABQAzAAAAPQBAAAUAQABBAAUABQBBADMAQQA0ADMAPQA/AEAAQQAMADQA"},hedgeC:{p:"fN+IPr94Ej+ns9K+N1CLvnwP5D1KVXC+vROSPheVZj2zVnc+exo4v5wwpj6RLVk+HEByP/kcsj7l8hs8oZfQO+jA4T7FX/s+2doRP6c+Lj//RaS+p7s4v8DPrD6t99y+E1hpv/5XrD5SCY2+glWTvvwZDT+R/Ny+XQKsvf32OT//gai+Sb01PzVFSz46KEG+8Tx9P7ZgGT+2ghwyV9seP0yujz3z2x4y7m/mPpaocz0Z8W4+usVuv3d91z7Mo8299QWuvsCZvD3xY+G9MjDtvsrokj3nkAk+WXozv5DnED4sMgM+Gm1zv6uHMD9Jifw9lLCFvwdyGz8kQCUy2eMtP3JNNT+7S26+Baa2vbRcPD9pD/G8MjZDP4L6mj5RY4U+MNAIv/7NFT6tMIE+fFY4PlJ6Xj4DVrQ+ykHgPsmlDz8DsOs+4RLSPdlMEj8//w0/h1OavjJSmz6z4+o+mWQPv72SiD72z58+hQKpvvYs9j6DrOk++KZMv3sgCz8K/p8+nOnTvvpPNz8+44s+aoE1PqOVLj9Cyes+UZNyPkZiOT9U3E8+FuJhP6RkED/BlYQ+Bx4bP9VRKj9weIM+hDYZvksYJz8mU+c+suhWv/x44T7SXZ0+gmHbPuAtgT5HNrg+VJhBP8Gc2T7MPrk+R5RiPxTIKz8f2gw+4ItHP0FxMz9AZGa9f/uCv+SRCD/V4Rg+m8x/v+qz6D7oJac0A+xvv0+lrT4ckGg8mGKbPeyKnjzLM/g9tBJUP/Yvhj6vI6w8bmttvwP1Mj+Wf0qpEMz4vqG9LT/Yuqu+tcxcv8GRIz9l2SO+g75bv45zWD5lcEm90/46v9Xu7z1N4yW+QpY+PrAiwLusvt29ST+MPszVnj3fBI2+jEyGP++z6D4AAAAAKC5aP09nsT7DVF2+aPxWPw7n7D608nu+vvgbvnzmMT+IrOO+ZFBMv32q9j7Gjra+/Ur4vWLhmT5yK9W+E2Tqvp1qWT7loL2+LjcnPzgY0D4NBsO+f3/wPupB6j7xk/S+zpWePfUJSz6ii9W+gIK9PqjmWT66986+",n:"t9iFPWi0kD4G/nS/bk+zvWXEYL9Q8fC+wYY1PCYNT79VhhY/mMYPvxziJr+OcAI/K6c2P4/9L7+5ogo+nTOlu3Oby7474mo/3H6EPhRCIj+VmTq/SnmrvlPDb75jpmm/aCBfvzAkRr6Mn+a+pjTWvaY1vj21e32/ajOIvLXJfD9CziC+VgoDP1tQOb/I1uy+t1NOP2VTEz+PAA6+gJbrPqIzY789VMq8V9Z1PnI5Ur/shwQ/vDFpv25LEr78Lca+JHi8vY4RfL+46he+4pgdvqyLd7+kCFA+GYIKv6K7Qr/borc+Grz3vhQfSj8QScE+vUZsv1tYkz4w34K+haq6PkMMUj9rbuG+AgufvHryfz+Au8O7NfgVP95UF7/h7Q0/fWGJvj3CKb9h4jI/BA/BOy9GEL/Ld1M/IDKfPrhjfT5z62o/FW/UPNatBj54sH0/37wSvp5SCr87RFQ/H724vjG+Fb+m9Tk/kPFoviKu1j3v1nc/IGC+vqvevT7521k/QDgSvrfcbD/H9LM+TGTiPWNLVD9/PAw/i4VrPXogfj9ydNk96rssP0FQhD4c+zA/XJ9MPsfDXT9fbuo+uE9Evi0LJj+2kDw/QcoLv5H1rL5GQUQ/b6MzPrXX7b6CNV4/VJACP0KSUb7y4FU/MmX4Po/rUT8Vfps+qeOlvn28aT+5uX0+WCdgv9Y2fb3eR/U+8DRnv4C4wr7R+Uu+3jpMv4yAF7+AZ+w90JyQvfzEeb8DlVQ+yTofPymwRr92aNQ9zAm4vsa7aT8jeEW+1n5IvtKlSj89LhS/zT4RvyHRFD88TxW/vVM6v8zxK7+Rmw0+kC7Evsw5Zb9tMmi+Lj5pPL2ae78TYTy+HAUDPohbV79Hega/GGJ8P6x3K77/6Im7AYMsP/o74r6elxe/ptomP/5xJT5wsj2/SsJrvRJlFD/XFFC/QPwNv0OCxD7VAD2/23aWvYSvlL6cPnS/IWpRvb7jLr9NfTq/2yvwPqHos71L92C/hmimPh+5rj4uymG/BamovQLwBL9mwlm/BsxdPvdHEL/HEUy/",i:"AAA/ADwAAAA8AAkAAgAOABkAAwAYAB0ABAAjACgAKAAjABoAGgAhABsAIwAkABoAGgAkACEAJAAiACEAGwAeAAUAIQAlABsAGwAlAB4AJQAfAB4AJQAgAB8AIgAgACEAIQAgACUAHgAcAAUAHwAmAB4AHgAmABwAJgAdABwAJgADAB0AHAAZAAUAHQAZABwAGAACAB0AHQACABkAGQAnAAUABQAnABsAJwAaABsAJwAoABoAGQAOACcADgAXACcAJwAXACgAFwAEACgADAApACMAFQAqAAwAKQAkACMADAAqACkAKQAiACQAKgAVACkAFQAiACkAFgAgACIAFgATACAAEwAfACAAFAArABMADwAsABQAEwArAB8AKwAmAB8AFAAsACsALAAtACsAKwAtACYALQADACYADwAtACwAEgAYAAMAEgARABgAEQACABgAEAAuABEAEQAuAAIADQAXAA4ACwAvAA0ADQAvABcACwAEAC8ALwAEABcAFQAWACIAFQAKABYAFgAwABMAMAAUABMAFgAxADAAMQAyADAAMAAyABQAMgAPABQALQAzAAMADwAzAC0AAwAzABIAMwARABIAMwA0ABEANAAQABEADwAIADMACAA0ADMANAABABAALgAOAAIAEAA1AC4ALgA1AA4ANQANAA4ANQA2AA0ANgALAA0AEAABADUAAQA2ADUACwA4AAQABAA3ACMANwAMACMABAA4ADcAOAA5ADcANwA5AAwAOQAVAAwABgAKABUAAAA6AAYABgA6AAoACQA6AAAACgAxABYAOgAxAAoAOgAJADEACQA7ADEAOwAyADEACQAHADsAOwAPADIAOwAIAA8ACQA8AAcAOwAHAAgABwA0AAgAPAA9AAcABwA9ADQAPQABADQAPAABAD0AOQA+ABUAOAA+ADkAFQA+AAYAPgAAAAYAPgA/AAAAOAALAD4ACwBBAD4APgBBAD8APABAAAEAQAA2AAEAQABBADYAQQALADYAPAA/AEAAPwBBAEAA"}};function Bh(n){let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}function Cs(n){let t=dA[n];if(!t)throw new Error("no mesh named "+n);let e=new pe;e.setAttribute("position",new Le(new Float32Array(Bh(t.p).buffer),3)),e.setAttribute("normal",new Le(new Float32Array(Bh(t.n).buffer),3)),e.setIndex(new Le(new Uint16Array(Bh(t.i).buffer),1));let i=e.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),c=i.getZ(r);s[r*2]=(o+c)*3,s[r*2+1]=a*2}return e.setAttribute("uv",new Le(s,2)),e.computeBoundingSphere(),e}var AA={};function lo(n){return AA[n]||(AA[n]=Cs(n))}var Ps=1200,_i=1024,ho=512,ja=32,MA=ho-2*ja,Za=256,py=[{tile:8,amp:.012,paint:vy},{tile:8,amp:.05,paint:xy},{tile:8,amp:.04,paint:My},{tile:8,amp:.01,paint:wy}];function tc(n){return n<0?0:n>1?1:n}function Nn(n,t,e){let i=tc((e-n)/(t-n));return i*i*(3-2*i)}var Ue=(n,t,e)=>n+(t-n)*e;function xn(n,t,e){let i=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function $a(n,t,e,i,s){let r=Math.floor(n),o=Math.floor(t),a=n-r,c=t-o,l=(r%e+e)%e,h=(l+1)%e,f=(o%i+i)%i,d=(f+1)%i,u=a*a*(3-2*a),p=c*c*(3-2*c),g=xn(l,f,s),A=xn(h,f,s),m=xn(l,d,s),x=xn(h,d,s);return g+(A-g)*u+(m-g)*p+(g-A-m+x)*u*p}function bi(n,t,e,i,s){let r=0,o=.5,a=0;for(let c=0;c<i;c++){let l=2**c;r+=o*$a(n*e*l,t*e*l,e*l,e*l,s+c),a+=o,o*=.5}return r/a}var ec=0,Dh=0;function Ih(n,t,e,i){let s=Math.floor(n),r=Math.floor(t),o=9,a=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+l,f=r+c,d=(h%e+e)%e,u=(f%e+e)%e,p=h+xn(d,u,i),g=f+xn(d,u,i+1),A=Math.hypot(p-n,g-t);A<o&&(o=A,a=xn(d,u,i+2))}ec=o,Dh=a}function pA(n,t,e,i,s,r){let o=n*e,a=t*e,c=Math.floor(o),l=Math.floor(a),h=0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){let u=c+d,p=l+f,g=(u%e+e)%e,A=(p%e+e)%e,m=u+xn(g,A,61),x=p+xn(g,A,62),v=xn(g,A,63)*Math.PI,_=s+r*xn(g,A,64),T=o-m,P=a-x,M=T*Math.cos(v)+P*Math.sin(v),R=-T*Math.sin(v)+P*Math.cos(v),w=Math.exp(-(R*R)/(i*i))*(1-Nn(_*.6,_,Math.abs(M)));w>h&&(h=w)}return h}var ji=0,wA=0,EA=0,yA=0,my=[[236,234,224],[240,206,70],[78,112,232],[150,86,206],[236,128,42],[232,146,176]];function gy(n,t,e){if(ji=0,e<=.01)return;let i=64,s=n*i,r=t*i,o=Math.floor(s),a=Math.floor(r);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=o+l,f=a+c,d=(h%i+i)%i,u=(f%i+i)%i;if(xn(d,u,70)>.5*e)continue;let p=h+.2+.6*xn(d,u,71),g=f+.2+.6*xn(d,u,72),A=1-Nn(.2,.28,Math.hypot(s-p,r-g));if(A>ji){ji=A;let m=xn(d,u,73),x=my[m<.55?0:m<.7?1:m<.78?2:m<.84?3:m<.91?4:5];wA=x[0],EA=x[1],yA=x[2]}}}function vy(n,t,e){let i=bi(n,t,2,3,13),s=bi(n,t,16,3,15),r=pA(n,t,96,.12,.3,.3),o=pA(n,t,28,.05,.26,.18)*Nn(.45,.7,bi(n,t,8,2,17));gy(n,t,Nn(.5,.78,bi(n,t,3,2,18)));let a=Nn(.66,.82,bi(n,t,6,2,14))*.15,c=$a(n*160,t*160,160,160,12),l=Ue(44,96,i),h=Ue(80,146,i),f=Ue(30,56,i);l=Ue(l,128,s*.5),h=Ue(h,176,s*.5),f=Ue(f,70,s*.5),l=Ue(l,172,o*.5),h=Ue(h,202,o*.5),f=Ue(f,96,o*.5),l=Ue(l,176,a),h=Ue(h,164,a),f=Ue(f,90,a),l=Ue(l,wA,ji),h=Ue(h,EA,ji),f=Ue(f,yA,ji);let d=(.95+.08*c)*(1+.14*Math.max(r,o)-.06*(1-r));e.r=Math.min(255,l*d),e.g=Math.min(255,h*d),e.b=Math.min(255,f*d),e.h=.6*r+.3*o+.2*c+.15*s+.25*ji,e.q=.9+.06*(1-r)+.04*a-.1*ji}function xy(n,t,e){Ih(n*12,t*12,12,21);let i=ec,s=Dh,r=bi(n,t,64,2,22);e.h=.8*Math.pow(tc(1-1.6*i),.5)+.2*r;let o=(.75+.35*s)*(.9+.2*r),a=Nn(.35,.55,i);e.r=Ue(110*o,58,a),e.g=Ue(80*o,42,a),e.b=Ue(56*o,30,a),e.q=.93+.05*r}function My(n,t,e){Ih(n*44,t*44,44,31);let i=ec,s=Dh,r=bi(n,t,96,2,32);e.h=Math.pow(tc(1-1.9*i),.7)+.1*r;let o=s<.3?1:0,a=(.72+.28*s)*(.94+.12*r),c=Nn(.42,.55,i);e.r=Ue((150+20*o)*a,80,c),e.g=Ue((146+4*o)*a,78,c),e.b=Ue((140-18*o)*a,74,c),e.q=.7+.2*s+.05*r}function wy(n,t,e){let i=n%.5,s=t%.5,r=Math.min(i,.5-i,s,.5-s),o=1-Nn(.0036,.007,r),a=.93+.12*xn(Math.floor(n*2),Math.floor(t*2),41),c=bi(n,t,64,3,42);Ih(n*32,t*32,32,43);let l=1-Nn(.08,.16,ec),h=Nn(.55,.7,bi(n,t,2,3,44)),f=a*(.94+.1*c)*(1-.18*l)*(1-.06*h);e.r=Ue(188*f,120,o),e.g=Ue(186*f,118,o),e.b=Ue(180*f,114,o),e.h=.25*c-.35*l-.9*o,e.q=Ue(.85+.08*c,.95,o)}var mA=n=>tc(n*.5+.5)*255;function Ey(n,t,e,i){let s=MA,r=t%2*ho,o=Math.floor(t/2)*ho,a=new Float32Array(s*s),c=new Float32Array(s*s*3),l=new Float32Array(s*s),h={h:0,r:0,g:0,b:0,q:0};for(let p=0;p<s;p++)for(let g=0;g<s;g++){n.paint((g+.5)/s,(p+.5)/s,h);let A=p*s+g;a[A]=h.h,c[A*3]=h.r,c[A*3+1]=h.g,c[A*3+2]=h.b,l[A]=h.q}let f=s/n.tile*n.amp/2,d=new Float32Array(s*s),u=new Float32Array(s*s);for(let p=0;p<s;p++)for(let g=0;g<s;g++){let A=p*s+g;d[A]=(a[p*s+(g+1)%s]-a[p*s+(g-1+s)%s])*f,u[A]=(a[(p+1)%s*s+g]-a[(p-1+s)%s*s+g])*f}for(let p=0;p<ho;p++){let g=((p-ja)%s+s)%s;for(let A=0;A<ho;A++){let m=((A-ja)%s+s)%s,x=g*s+m,v=((o+p)*_i+r+A)*4;e[v]=c[x*3],e[v+1]=c[x*3+1],e[v+2]=c[x*3+2],e[v+3]=l[x]*255,i[v]=mA(d[x]),i[v+1]=mA(u[x]),i[v+2]=128,i[v+3]=255}}}function yy(n,t,e,i){let s=new Float32Array(t*t);for(let r=0;r<i;r++){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=0;for(let l=-e;l<=e;l++)c+=n[o*t+vr(a+l,t)];s[o*t+a]=c/(2*e+1)}for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=0;for(let l=-e;l<=e;l++)c+=s[vr(o+l,t)*t+a];n[o*t+a]=c/(2*e+1)}}}var vr=(n,t)=>n<0?0:n>=t?t-1:n;function by(n){let t=Za,e=Ps/t,i=new Float32Array(t*t),s=new Float32Array(t*t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=-Ps/2+(a+.5)*e,l=-Ps/2+(o+.5)*e,h=o*t+a;i[h]=Zt(c,l),s[h]=n.inside(c,l,-4)?1:0}yy(s,t,2,2);let r=new Uint8Array(t*t*4);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o*t+a,l=-Ps/2+(a+.5)*e,h=-Ps/2+(o+.5)*e,f=(i[o*t+vr(a+1,t)]-i[o*t+vr(a-1,t)])/(2*e),d=(i[vr(o+1,t)*t+a]-i[vr(o-1,t)*t+a])/(2*e),u=Math.hypot(f,d),p=s[c],g=1-p,A=4*p*g,m=Nn(.25,.55,u),x=Nn(.6,.8,$a(l/45,h/45,1e6,1e6,51)),v=Nn(.74,.9,$a(l/30,h/30,1e6,1e6,52)),_=g*(1-m)*(1-.8*x)*(1-.7*v),T=g*(.9*m+.8*x*(1-m))+p*.1*x,P=g*.9*v*(1-m)+A*.3,M=p*(1-.25*x)*(1-.9*A),R=_+T+P+M;R<1e-4&&(_=1,R=1),r[c*4]=Math.round(_/R*255),r[c*4+1]=Math.round(T/R*255),r[c*4+2]=Math.round(P/R*255),r[c*4+3]=Math.round(M/R*255)}return r}var _y=`varying vec2 vTerrXZ;
varying vec3 vTerrN;
`,Sy=`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform sampler2D uSplat;
varying vec2 vTerrXZ;
varying vec3 vTerrN;
const float TERRAIN_SIZE = ${Ps}.0;
const float ATLAS_INNER = ${(MA/_i).toFixed(9)};
const float ATLAS_PAD = ${(ja/_i).toFixed(9)};

vec2 tHash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float tNoise(vec2 p) {   // large-scale value noise, not periodic
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(tHash(i).x, tHash(i + vec2(1.0, 0.0)).x, u.x),
             mix(tHash(i + vec2(0.0, 1.0)).x, tHash(i + vec2(1.0, 1.0)).x, u.x), u.y);
}
// one layer, sampled stochastically: the four tile cells around t, each showing the tile from its own random offset,
// blended with weights that are sharp in the middle of each cell so the blend zones stay narrow
void tLayer(float layer, vec2 t, vec2 dtx, vec2 dty, out vec3 alb, out float rough, out vec2 slope) {
  vec2 q = t - 0.5;
  vec2 p = floor(q);
  vec2 f = q - p;
  // sharp blend: each tile keeps almost all the ground, and the change to the next tile takes about 1 m
  vec2 sh = smoothstep(vec2(0.38), vec2(0.62), f);
  vec2 origin = vec2(mod(layer, 2.0), floor(layer * 0.5)) * 0.5 + ATLAS_PAD;
  vec3 accA = vec3(0.0);
  float accR = 0.0, wsum = 0.0;
  vec2 accS = vec2(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 cell = p + vec2(float(i), float(j));
      float w = (i == 0 ? 1.0 - sh.x : sh.x) * (j == 0 ? 1.0 - sh.y : sh.y);
      vec2 off = tHash(cell + layer * vec2(13.0, 7.0));
      if (layer > 2.5) off = floor(off * 2.0) * 0.5;   // concrete: half-tile shifts keep the joints where they are
      // grass, soil and gravel: each cell also turns its tile a quarter turn or mirrors it, so neighbours never line up
      mat2 M = mat2(1.0, 0.0, 0.0, 1.0);
      vec2 c = vec2(0.0);
      if (layer < 2.5) {
        float o = floor(tHash(cell + layer * vec2(5.0, 9.0)).x * 4.0);
        if (o == 1.0) { M = mat2(0.0, -1.0, 1.0, 0.0); c = vec2(0.0, 1.0); }
        else if (o == 2.0) { M = mat2(-1.0, 0.0, 0.0, 1.0); c = vec2(1.0, 0.0); }
        else if (o == 3.0) { M = mat2(1.0, 0.0, 0.0, -1.0); c = vec2(0.0, 1.0); }
      }
      vec2 uv = origin + (M * fract(t + off) + c) * ATLAS_INNER;
      vec4 a = textureGrad(uAlbedo, uv, M * dtx * ATLAS_INNER, M * dty * ATLAS_INNER);
      vec4 n = textureGrad(uNormal, uv, M * dtx * ATLAS_INNER, M * dty * ATLAS_INNER);
      accA += a.rgb * w;
      accR += a.a * w;
      accS += (n.rg * 2.0 - 1.0) * w;
      wsum += w;
    }
  }
  wsum = max(wsum, 1e-4);
  alb = accA / wsum;
  rough = accR / wsum;
  slope = accS / wsum;
}
`,Ty=`
vec3 terrAlb = vec3(0.0);
float terrRough = 0.0;
vec2 terrSlope = vec2(0.0);
{
  vec2 dxz = dFdx(vTerrXZ), dyz = dFdy(vTerrXZ);   // taken here, outside the branches below
  vec4 splat = texture2D(uSplat, vTerrXZ / TERRAIN_SIZE + 0.5);
  float wsum = 0.0;
  for (int k = 0; k < 4; k++) {
    float w = splat[k];
    if (w < 0.02) continue;
    float inv = 1.0 / 8.0;   // every layer is 8 m per tile (see LAYERS), so the texel density is the same everywhere
    vec3 a;
    float r;
    vec2 s;
    tLayer(float(k), vTerrXZ * inv, dxz * inv, dyz * inv, a, r, s);
    terrAlb += a * w;
    terrRough += r * w;
    terrSlope += s * w;
    wsum += w;
  }
  wsum = max(wsum, 1e-4);
  terrAlb /= wsum;
  terrRough /= wsum;
  terrSlope /= wsum;
  // broad, warm and cool patches (about 160 m), mottling (about 20 m) and a fine speckle
  float big = tNoise(vTerrXZ * 0.006);
  float mid = tNoise(vTerrXZ * 0.05 + 31.0);
  float fine = tNoise(vTerrXZ * 1.7 + 7.0);
  terrAlb *= mix(vec3(0.93, 0.92, 0.87), vec3(1.05, 1.04, 0.98), big);
  terrAlb *= (0.95 + 0.10 * mid) * (0.98 + 0.04 * fine);
  diffuseColor.rgb *= terrAlb;
}
`,Cy=`
{
  vec3 terrGeo = normalize(vTerrN);
  vec3 terrWorld = normalize(vec3(terrGeo.x - terrSlope.x * terrGeo.y, terrGeo.y, terrGeo.z - terrSlope.y * terrGeo.y));
  normal = normalize((viewMatrix * vec4(terrWorld, 0.0)).xyz);
}
`;function gA(n,t){let e=new Ms(n,_i,_i);return e.colorSpace=t,e.generateMipmaps=!0,e.minFilter=Mi,e.magFilter=on,e.anisotropy=8,e.needsUpdate=!0,e}function Py(){let n=new Uint8ClampedArray(_i*_i*4),t=new Uint8ClampedArray(_i*_i*4);return py.forEach((e,i)=>Ey(e,i,n,t)),{albedoTex:gA(n,re),normalTex:gA(t,Sn)}}function vA(n,t,e){let i=new Ms(n,t,e);return i.magFilter=on,i.minFilter=on,i.generateMipmaps=!1,i.needsUpdate=!0,i}function xA({albedoTex:n,normalTex:t},e,i){let s=new ht({color:16777215,roughness:1,metalness:0});return s.userData.keepChannels=!0,s.customProgramCacheKey=()=>i,s.onBeforeCompile=r=>{r.uniforms.uAlbedo={value:n},r.uniforms.uNormal={value:t},r.uniforms.uSplat={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+_y).replace("#include <begin_vertex>",`#include <begin_vertex>
	vTerrXZ = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;
	vTerrN = normalize( mat3( modelMatrix ) * objectNormal );`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Sy).replace("#include <map_fragment>",Ty).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * terrRough;").replace("#include <normal_fragment_maps>",Cy)},s}var Lh=null;function bA(n){let t=Py(),e=by(n);Lh=e;let i=xA(t,vA(e,Za,Za),"ground-blend-v1"),s=xA(t,vA(new Uint8Array([255,0,0,0]),1,1),"lawn-grass-v1");return{ground:i,grass:s}}function _A(){return Lh?{data:Lh,n:Za,size:Ps}:null}var Rs={time:{value:0},wind:{value:new _t(.9,.44).normalize().multiplyScalar(.45)}},Ry=`
#ifdef USE_INSTANCING
  vec3 swayBase = instanceMatrix[3].xyz;
  float swayH = transformed.y * instanceMatrix[1].y;
#else
  vec3 swayBase = vec3(0.0);
  float swayH = transformed.y;
#endif
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 swayWP = modelMatrix * mvPosition;
float swayGust = 0.7 + 0.3 * sin(dot(swayBase.xz, vec2(0.21, 0.37)) - uTime * 1.3) + 0.15 * sin(uTime * 2.7 + swayBase.x);
float swayBend = clamp(swayH / 12.0, 0.0, 1.0);
swayWP.xz += uWind * swayGust * swayBend * swayBend * 1.8;
mvPosition = viewMatrix * swayWP;
gl_Position = projectionMatrix * mvPosition;
`,By=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 swayWP = modelMatrix * mvPosition;
float swayH = instanceMatrix[3].y - aBase.y;
float swayGust = 0.7 + 0.3 * sin(dot(aBase.xz, vec2(0.21, 0.37)) - uTime * 1.3) + 0.15 * sin(uTime * 2.7 + aBase.x);
float swayBend = clamp(swayH / 12.0, 0.0, 1.0);
swayWP.xz += uWind * swayGust * swayBend * swayBend * 1.8;
mvPosition = viewMatrix * swayWP;
gl_Position = projectionMatrix * mvPosition;
`;function Uh(n,{leaf:t=!1}={}){return n.onBeforeCompile=e=>{e.uniforms.uTime=Rs.time,e.uniforms.uWind=Rs.wind,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec2 uWind;
${t?"attribute vec3 aBase;":""}`).replace("#include <project_vertex>",t?By:Ry)},n.customProgramCacheKey=()=>t?"tree-leaf-sway-1":"tree-wood-sway-1",n}var qe=12,SA=45,zh=95,Ly=130,Dy=32,Iy=4,Uy=1.7,TA=.012,zy=3,xr=2,Fy=3,Hy=40,Ny=.35,CA=.3,Oy=new D(0,1,0),DA={value:new D(0,0,0)},ic=[],Nh=[];function sc(n){ic.push(n)}function Oh(n){Nh.push(n)}function IA(){return ic}var kh=null,fo=null,Fh=0,Hh=0,li=0,Zi=0,UA=null,$i=null,zA=null,FA=null,Mr=new Map,hi=1,uo=16,nc=null;function ky(){let n=new pe;return n.setAttribute("position",new Jt([-.5,0,0,.5,0,0,-.34,.5,0,.34,.5,0,0,1,0],3)),n.setAttribute("color",new Jt([.55,.55,.55,.55,.55,.55,.82,.82,.82,.82,.82,.82,1,1,1],3)),n.setAttribute("normal",new Jt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),n.setIndex([0,1,2,1,3,2,2,3,4,2,1,0,2,3,1,4,3,2]),n}function Gy(){let n=new pe;return n.setAttribute("position",new Jt([-.5,0,0,.5,0,0,0,1,0],3)),n.setIndex([0,1,2]),n}var Vy=`
  vec4 mvPosition = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  {
    vec3 root = ( modelMatrix * vec4( instanceMatrix[3].xyz, 1.0 ) ).xyz;
    float hgt = length( instanceMatrix[1].xyz );
    float t = clamp( transformed.y, 0.0, 1.0 );
    // this blade's own random numbers, from where its root is
    float r1 = fract( sin( dot( root.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    float r2 = fract( sin( dot( root.xz, vec2( 39.346, 11.135 ) ) ) * 24634.6345 );
    // its lean: a little off upright, in a direction of its own
    vec2 lean = vec2( cos( r1 * 6.2831853 ), sin( r1 * 6.2831853 ) ) * hgt * ( 0.08 + 0.2 * r2 );
    // the wind: broad gusts roll across the ground, finer ripples run through them, and each blade flutters
    float gust = 0.55 + 0.25 * sin( dot( root.xz, vec2( 0.05, 0.035 ) ) - uTime * 1.1 )
                       + 0.2 * sin( dot( root.xz, vec2( 0.21, -0.17 ) ) - uTime * 2.3 );
    vec2 push = uWind * gust * hgt * 0.7 + vec2( sin( uTime * 4.1 + r1 * 17.0 ), cos( uTime * 3.3 + r2 * 13.0 ) ) * 0.04 * hgt;
    // the player walking through: the blades near them bend away, most at their feet, none beyond 0.8 m
    vec2 away = root.xz - uPlayer.xy;
    float dp = length( away );
    float kp = clamp( 1.0 - dp / 0.8, 0.0, 1.0 ) * uPlayer.z;
    vec2 bend = ( dp > 0.0001 ? away / dp : vec2( 0.0 ) ) * kp * kp * hgt * 0.8;
    vec3 wp = ( modelMatrix * mvPosition ).xyz;
    wp.xz += ( lean + push + bend ) * t * t;
    mvPosition = viewMatrix * vec4( wp, 1.0 );
  }
  gl_Position = projectionMatrix * mvPosition;
`;function Qy(){$i||(UA=ky(),zA=Gy(),$i=new ht({vertexColors:!0,roughness:.8,metalness:0,side:oi}),$i.userData.keepChannels=!0,$i.emissive.setRGB(.01,.018,.004),$i.onBeforeCompile=n=>{n.uniforms.uTime=Rs.time,n.uniforms.uWind=Rs.wind,n.uniforms.uPlayer=DA,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec2 uWind;
uniform vec3 uPlayer;`).replace("#include <project_vertex>",Vy)},$i.customProgramCacheKey=()=>"grass-sway-2",FA=new Te({side:ye,colorWrite:!1}))}function Bs(n,t){if(!fo)return 0;let e=Math.floor((n-Fh)*xr),i=Math.floor((t-Hh)*xr);return e<0||i<0||e>=li||i>=Zi?0:fo[i*li+e]/255}function Wy(n,t){return .45+.55*(.5+.5*Math.sin(n*.19+1.7*Math.sin(t*.13))*Math.cos(t*.23-n*.09))}function Yy(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var PA=new D,RA=new _e,BA=new D,Xy=new ee,LA=new It;function qy(n,t){let e=n*qe,i=t*qe,s=qe+1,r=new Float32Array(s*s);for(let u=0;u<s;u++)for(let p=0;p<s;p++)r[u*s+p]=Zt(e+p,i+u);let o=Yy(Math.imul(n,73856093)^Math.imul(t,19349663)^1234567),a=[],c=[],l=Math.round(Dy*qe*qe);for(let u=0;u<l;u++){let p=e+o()*qe,g=i+o()*qe,A=Bs(p,g);if(A<.02||o()>Wy(p,g)*A)continue;let m=p-e,x=g-i,v=Math.min(qe-1,Math.floor(m)),_=Math.min(qe-1,Math.floor(x)),T=m-v,P=x-_,M=_*s+v,R=r[M]+(r[M+1]-r[M])*T,w=r[M+s]+(r[M+s+1]-r[M+s])*T,b=R+(w-R)*P+.03,I=[p,b,g,.14+.2*o()*o(),o()*Math.PI*2,o()];a.push(I),a.length%Iy===0&&c.push(I)}let h=(u,p,g,A)=>{if(!u.length)return null;let m=new fe(A?zA:UA,g,u.length);return u.forEach(([x,v,_,T,P,M],R)=>{RA.setFromAxisAngle(Oy,P),PA.set(x,v,_),BA.set(TA*p,T,TA*p),m.setMatrixAt(R,Xy.compose(PA,RA,BA)),A||(LA.setRGB(.09+.12*M,.22+.2*M,.035+.035*M),m.setColorAt(R,LA))}),m.instanceMatrix.needsUpdate=!0,A||(m.instanceColor.needsUpdate=!0,m.receiveShadow=!0),kh.add(m),m},f={x:e,z:i,near:h(a,1,$i,!1),far:h(c,Uy,$i,!1),caster:null,nN:a.length,nF:c.length},d=a.filter((u,p)=>p%Fy===0);return d.length&&(f.caster=h(d,1,FA,!0),f.caster.layers.set(1),f.caster.castShadow=!0,f.nS=d.length),f}function Ky(n){for(let t of[n.near,n.far,n.caster])t&&(kh.remove(t),t.dispose&&t.dispose())}function Jy(n,t,e){let i=_A(),s=i?i.size:1200;Fh=-s/2,Hh=-s/2,li=Math.round(s*xr),Zi=li;let r=document.createElement("canvas");r.width=li,r.height=Zi;let o=r.getContext("2d",{willReadFrequently:!0}),a=(h,f)=>[(h-Fh)*xr,(f-Hh)*xr],c=h=>{o.beginPath(),h.forEach(([f,d],u)=>{let[p,g]=a(f,d);u?o.lineTo(p,g):o.moveTo(p,g)}),o.closePath(),o.fill()};if(o.fillStyle="#000",o.fillRect(0,0,li,Zi),i){let h=document.createElement("canvas");h.width=h.height=i.n;let f=h.getContext("2d"),d=f.createImageData(i.n,i.n),u=i.data;for(let p=0;p<i.n*i.n;p++)d.data[p*4]=Math.min(255,u[p*4]+Ny*u[p*4+1]),d.data[p*4+1]=0,d.data[p*4+2]=0,d.data[p*4+3]=255;f.putImageData(d,0,0),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(h,0,0,li,Zi)}o.fillStyle="#fff";for(let h of ic)c(h);o.fillStyle="#000";for(let h of Nh)c(h);for(let h of n)c(h);for(let h of e){let[f,d]=a(h.x,h.z);o.beginPath(),o.arc(f,d,(h.r+.3)*xr,0,Math.PI*2),o.fill()}for(let h of t){if(h.a!==void 0){let g=Math.cos(h.a),A=Math.sin(h.a);c([[-h.hu,-h.hv],[h.hu,-h.hv],[h.hu,h.hv],[-h.hu,h.hv]].map(([m,x])=>[h.cx+m*g-x*A,h.cz+m*A+x*g]));continue}let[f,d]=a(Math.min(h.x0,h.x1),Math.min(h.z0,h.z1)),[u,p]=a(Math.max(h.x0,h.x1),Math.max(h.z0,h.z1));o.fillRect(f,d,u-f,p-d)}let l=o.getImageData(0,0,li,Zi).data;fo=new Uint8Array(li*Zi);for(let h=0;h<li*Zi;h++)fo[h]=l[h*4]}function HA(n,{solids:t=[],trees:e=[],roads:i=[]}={}){kh=n,Qy(),Jy(i,t,e),window.grassCover=Bs,window.grassStats=()=>{let s=0,r=0,o=0,a=0;for(let c of Mr.values())c.near&&(s+=c.near.count,c.near.visible&&o++),c.far&&(r+=c.far.count),c.caster&&(a+=c.caster.count);return{areas:ic.length,blocks:Nh.length,chunks:Mr.size,shown:o,nearBlades:s,farBlades:r,casters:a,quality:hi,frameMs:uo}}}function jy(n){window.GRASS_AUTO===!1||!(n>0)||n>.25||(uo+=(n*1e3-uo)*.05,uo>28&&hi>CA?hi=Math.max(CA,hi-.02):uo<20&&hi<1&&(hi=Math.min(1,hi+.01)))}function NA(n,t,e=null){Rs.time.value=t;let i=e||{x:n.x,z:n.z,dt:0},s=0;if(nc&&i.dt>0&&(s=Math.hypot(i.x-nc.x,i.z-nc.z)/i.dt),nc={x:i.x,z:i.z},DA.value.set(i.x,i.z,Math.min(1,s/3)),jy(i.dt),!fo)return;let r=Math.floor(n.x/qe),o=Math.floor(n.z/qe),a=Math.ceil((zh+qe)/qe),c=zy;for(let l=0;l<=a&&c>0;l++)for(let h=-l;h<=l&&c>0;h++)for(let f=-l;f<=l&&c>0;f++){if(Math.max(Math.abs(f),Math.abs(h))!==l)continue;let d=r+f,u=o+h,p=d+","+u;Mr.has(p)||Math.hypot(d*qe+qe/2-n.x,u*qe+qe/2-n.z)>zh+qe||(Mr.set(p,qy(d,u)),c--)}for(let[l,h]of Mr){let f=Math.hypot(h.x+qe/2-n.x,h.z+qe/2-n.z);if(f>Ly){Ky(h),Mr.delete(l);continue}h.near&&(h.near.visible=f<SA,h.near.count=Math.floor(h.nN*hi)),h.far&&(h.far.visible=f>=SA&&f<zh,h.far.count=Math.floor(h.nF*hi)),h.caster&&(h.caster.visible=f<Hy,h.caster.count=Math.floor(h.nS*hi))}}var Zy=230,$y=190,OA=60,t1=["#8b867e","#777069","#9a9287","#6e7068"],e1=["#2f7d3a","#3d8a3f","#2a6e34","#4a9a3e","#356f36"],n1=["#2e6b30","#3a7a36","#285e2c"],i1=new D(0,1,0),kA=new D,GA=new _e,VA=new D,s1=new ee,QA=new It;function Gh(n,t,e,i,s){let r=new Map;for(let o of i){let a=Math.floor(o.x/OA)+","+Math.floor(o.z/OA);r.has(a)||r.set(a,[]),r.get(a).push(o)}for(let o of r.values()){let a=new fe(t,e,o.length);o.forEach((c,l)=>{GA.setFromAxisAngle(i1,c.yaw),kA.set(c.x,c.y,c.z),VA.set(c.sx,c.sy,c.sz),a.setMatrixAt(l,s1.compose(kA,GA,VA)),QA.set(c.hue).multiplyScalar(c.br),a.setColorAt(l,QA)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,a.castShadow=s,a.receiveShadow=!0,n.add(a)}}function WA(n,{solids:t=[],trees:e=[],half:i=600}={}){let s=Ki(4242),r=(p,g,A)=>{for(let m of t)if(m.a!==void 0){let x=p-m.cx,v=g-m.cz,_=Math.cos(m.a),T=Math.sin(m.a),P=x*_+v*T,M=-x*T+v*_;if(Math.abs(P)<m.hu+A&&Math.abs(M)<m.hv+A)return!0}else if(p>m.x0-A&&p<m.x1+A&&g>m.z0-A&&g<m.z1+A)return!0;return!1},o=(p,g,A)=>e.some(m=>Math.hypot(m.x-p,m.z-g)<m.r+A),a=p=>p[Math.floor(s()*p.length)],c=[];for(let p=0;c.length<Zy&&p<9e3;p++){let g=(s()*2-1)*(i-20),A=(s()*2-1)*(i-20),m=Bs(g,A);if(m<.5||m>.95&&s()<.75||r(g,A,1.5)||o(g,A,1))continue;let x=.5+1.5*s()*s();c.push({x:g,y:Zt(g,A)-.2*x,z:A,yaw:s()*Math.PI*2,sx:x,sy:x*.8,sz:x,hue:a(t1),br:.8+.35*s()})}let l=[];for(let p=0;l.length<$y&&p<9e3;p++){let g=(s()*2-1)*(i-20),A=(s()*2-1)*(i-20),m=Bs(g,A);if(m<.4||m<.9&&s()<.6||r(g,A,1.8)||o(g,A,1.5))continue;let x=.8+.9*s();l.push({x:g,y:Zt(g,A)-.05,z:A,yaw:s()*Math.PI*2,sx:x,sy:x*.9,sz:x,hue:a(e1),br:.8+.4*s()})}let h=[];for(let p of IA()){let g=p.length,A=0,m=0;for(let[x,v]of p)A+=x,m+=v;A/=g,m/=g;for(let x=0;x<g;x++){let[v,_]=p[x],[T,P]=p[(x+1)%g],M=T-v,R=P-_,w=Math.hypot(M,R);if(w<3)continue;let b=-R/w,I=M/w;((v+T)/2-A)*b+((_+P)/2-m)*I<0&&(b=-b,I=-I);let W=Math.max(1,Math.floor(w/2.4)),$=w/W;for(let U=0;U<W;U++){let F=(U+.5)/W,C=v+M*F,V=_+R*F;if(Bs(C+b*1.4,V+I*1.4)>.15||Bs(C-b*1,V-I*1)<.9||r(C,V,1.2)||o(C,V,1))continue;let G=C-b*.5,Q=V-I*.5;h.push({x:G,y:Zt(G,Q),z:Q,yaw:Math.atan2(-R/w,M/w),sx:$/2,sy:1.1,sz:.9,hue:a(n1),br:.85+.25*s(),v:Math.floor(s()*3)})}}}let f=new ht({color:16777215,roughness:.95}),d=new ht({color:16777215,roughness:.9}),u=new ht({color:16777215,roughness:.92});return Gh(n,Cs("rock"),f,c,!0),Gh(n,Cs("bush"),d,l,!0),["hedgeA","hedgeB","hedgeC"].forEach((p,g)=>{Gh(n,Cs(p),u,h.filter(A=>A.v===g),!0)}),{rocks:c.length,bushes:l.length,hedges:h.length}}var YA=.6,r1=.06,ts=.04,rc=2,XA=1.6,o1=3;function a1(n,t){let e=Math.floor(n/8)*8,i=Math.floor(t/8)*8,s=(n-e)/8,r=(t-i)/8,o=Zt(e,i),a=Zt(e+8,i),c=Zt(e,i+8),l=Zt(e+8,i+8);return(o+(a-o)*s)*(1-r)+(c+(l-c)*s)*r}function c1(n){if(n.a!==void 0){let t=Math.cos(n.a),e=Math.sin(n.a),i=(s,r)=>[n.cx+s*t-r*e,n.cz+s*e+r*t];return{c:[n.cx,n.cz],p:[i(-n.hu,-n.hv),i(n.hu,-n.hv),i(n.hu,n.hv),i(-n.hu,n.hv)]}}return{c:[(n.x0+n.x1)/2,(n.z0+n.z1)/2],p:[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]]}}function qA(n,t){let e=[],i=[],s=[],r=c=>{let l=e.length/3;for(let[h,f,d,u]of c)e.push(h,a1(h,f)+r1+u,f),i.push(0,0,0,d);s.push(l,l+1,l+2,l,l+2,l+3)};for(let c of t){if(c.h<1.2)continue;let{c:l,p:h}=c1(c);for(let f=0;f<4;f++){let d=h[f],u=h[(f+1)%4],p=(d[0]+u[0])/2-l[0],g=(d[1]+u[1])/2-l[1],A=Math.hypot(p,g)||1,m=p/A,x=g/A,v=u[0]-d[0],_=u[1]-d[1],T=Math.hypot(v,_)||1e-6,P=v/T,M=_/T,R=Math.max(1,Math.ceil(T/o1));for(let W=0;W<R;W++){let $=[d[0]+v*(W/R),d[1]+_*(W/R)],U=[d[0]+v*((W+1)/R),d[1]+_*((W+1)/R)];r([[$[0],$[1],YA,0],[U[0],U[1],YA,0],[U[0]+m*rc,U[1]+x*rc,0,0],[$[0]+m*rc,$[1]+x*rc,0,0]]);let F=[$[0]+m*ts,$[1]+x*ts],C=[U[0]+m*ts,U[1]+x*ts];r([[F[0],F[1],.5,0],[C[0],C[1],.5,0],[C[0],C[1],0,XA],[F[0],F[1],0,XA]])}let w=Math.min(.7,T),b=[d[0]+m*ts,d[1]+x*ts],I=[d[0]+P*w+m*ts,d[1]+M*w+x*ts];r([[b[0],b[1],.35,0],[I[0],I[1],.35,0],[I[0],I[1],0,3.2],[b[0],b[1],0,3.2]])}}if(!s.length)return;let o=new pe;o.setAttribute("position",new Jt(e,3)),o.setAttribute("color",new Jt(i,4)),o.setIndex(s);let a=new Lt(o,new Te({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.name="contact-shade",a.renderOrder=1,n.add(a)}var wr=null,oc=null;function KA(){if(wr)return wr;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.6)"),e.addColorStop(.55,"rgba(0,0,0,0.42)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),wr=new Te({map:new ve(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),oc=new He(1,1),oc.rotateX(-Math.PI/2),wr}function ac(n,t){KA();let e=new Lt(oc,wr);return e.scale.set(n,1,t),e.position.y=.02,e.renderOrder=1,e}function JA(n,t){if(!t.length)return;KA();let e=new fe(oc,wr,t.length),i=new _e,s=new D,r=new D,o=new ee;t.forEach(([a,c,l,h],f)=>{s.set(a,Zt(a,c)+.05,c),r.set(l,1,h),e.setMatrixAt(f,o.compose(s,i,r))}),e.instanceMatrix.needsUpdate=!0,e.renderOrder=1,n.add(e)}var Vh=new ne(1,1,1),Qh=new Ce(1,1,1,20),jA=new ai,ZA=new _e,$A=new ee,l1=new D,h1=new D,u1=new It,tp=.045;function Wh(n,t,e){return{x:n.wx+t*Math.cos(n.a)-e*Math.sin(n.a),z:n.wz+t*Math.sin(n.a)+e*Math.cos(n.a)}}function Er(n,t,e,i){if(!e.length)return;let s=new ht({color:16777215,roughness:.75}),r=new fe(t,s,e.length);e.forEach((o,a)=>{jA.set(o.tilt||0,o.turn||0,0,"YXZ"),ZA.setFromEuler(jA),$A.compose(l1.set(o.p[0],o.p[1],o.p[2]),ZA,h1.set(o.s[0],o.s[1],o.s[2])),r.setMatrixAt(a,$A),r.setColorAt(a,u1.set(o.c))}),r.name=i,r.castShadow=!0,r.receiveShadow=!0,n.add(r)}function ep(n,t){let e=Ki(7717),i=[],s=[],r=[],o=a=>a[Math.floor(e()*a.length)];for(let{lot:a,y:c}of t){let{hu:l,hv:h}=a,f=-a.a,d=u=>Wh(a,(e()*2-1)*(l-u),(e()*2-1)*(h-u));if(l>4&&h>4&&e()<.4){let u=d(2.5);i.push({p:[u.x,c+3.5,u.z],s:[.16,7,.16],c:12568011}),i.push({p:[u.x,c+6,u.z],turn:f+.4,s:[2.4,.08,.08],c:9081496}),i.push({p:[u.x,c+4.8,u.z],turn:f+.4,s:[1.7,.08,.08],c:9081496})}if(e()<.4){let u=d(2.5);i.push({p:[u.x,c+.8,u.z],s:[.12,1.6,.12],c:10133670}),r.push({p:[u.x,c+1.9,u.z],turn:e()*Math.PI*2,tilt:-.9,s:[.8,.07,.8],c:15330543})}if(e()<.3){let u=d(3);i.push({p:[u.x,c+.4,u.z],turn:f,s:[2.4,.8,1.4],c:7304314}),i.push({p:[u.x,c+1.4,u.z],turn:f,tilt:.5,s:[2.6,.1,1.4],c:1845814})}if(e()<.35){let u=d(2.5);i.push({p:[u.x,c+.35,u.z],turn:f,s:[1.3,.7,1.3],c:5988712}),s.push({p:[u.x,c+1.35,u.z],s:[.7,1.3,.7],c:o([15987697,4159672,2830132])})}if(e()<.3){let u=e()<.5,p=Math.min(8,2*(u?h:l)-3);if(p>2){let g=e()<.5?-1:1,A=e()*2-1,m=u?g*(l-1.2):A*(l-p/2-.5),x=u?A*(h-p/2-.5):g*(h-1.2),v=Wh(a,m,x);i.push({p:[v.x,c+.475,v.z],turn:f,s:u?[.05,.95,p]:[p,.95,.05],c:14672870})}}}Er(n,Vh,i,"roof-clutter"),Er(n,Qh,s,"roof-drums"),Er(n,Qh,r,"roof-dishes")}function np(n,t,e){let i=Ki(8128),s=[],r=[],o=[],a=[3046706,7173243,1989288],c=[15909424,2781104,15262938],l=[12172995,11120822,13222576];for(let h of t.pieces){if(h.len<30)continue;let f=h.w/2;for(let d=0;d<Math.floor(h.len/40);d++){let u=12+i()*(h.len-24),p=i()<.5?-1:1,g=t.pointOn(h,u),A=-g.tz*p,m=g.tx*p,x=i();if(x<.5){let v=g.x+A*(f+1.1),_=g.z+m*(f+1.1);s.push({p:[v,Zt(v,_)+.55,_],s:[.34,1.1,.34],c:a[Math.floor(i()*a.length)]})}else if(x<.72){let v=g.x+A*(f+3.4),_=g.z+m*(f+3.4);r.push({p:[v,Zt(v,_)+1.4,_],turn:Math.atan2(-g.tz,g.tx),s:[4.5,2.8,.12],c:c[Math.floor(i()*c.length)]})}}}for(let h of e){if(i()>.4)continue;let f=Wh(h.lot,h.u,-h.lot.hv-.16);o.push({p:[f.x,h.base+1.1,f.z],turn:-h.lot.a,s:[h.w,2.2,.12],c:l[Math.floor(i()*l.length)]})}Er(n,Qh,s,"street-bins"),Er(n,Vh,r,"street-hoardings"),Er(n,Vh,o,"shop-shutters")}var Yh=class{constructor(){this.p=[],this.c=[],this.i=[]}shape(t,e,i){let s=this.p.length/3;t.forEach((r,o)=>{this.p.push(r[0],r[1],r[2]),this.c.push(e[0],e[1],e[2],i[o])});for(let r=1;r+1<t.length;r++)this.i.push(s,s+r,s+r+1)}mesh(t){if(!this.i.length)return;let e=new pe;e.setAttribute("position",new Jt(this.p,3)),e.setAttribute("color",new Jt(this.c,4)),e.setIndex(this.i);let i=new Lt(e,new Te({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));i.renderOrder=2,t.add(i)}};function es(n,t,e,i,s){let r=n.pointOn(t,e),o=r.x-r.tz*i*s,a=r.z+r.tx*i*s;return[o,Zt(o,a)+tp,a]}function ip(n,t){let e=Ki(9009),i=new Yh,s=[8221282,13222836,6186608];for(let r of t.pieces){let o=r.w/2;for(let a of[1,-1]){let c=Math.max(2,Math.ceil(r.len/3));for(let l=0;l<c;l++){let h=r.len*l/c,f=r.len*(l+1)/c;i.shape([es(t,r,h,a,o-.45),es(t,r,h,a,o-.02),es(t,r,f,a,o-.02),es(t,r,f,a,o-.45)],[.1,.1,.12],[0,.35,.35,0])}for(let l=2;l<r.len-4.8;l+=2.4){if(e()<.35)continue;let h=s[Math.floor(e()*s.length)],f=.16+e()*.08;i.shape([es(t,r,l,a,o+.5),es(t,r,l,a,o+1.7),es(t,r,l+2.4,a,o+1.7),es(t,r,l+2.4,a,o+.5)],[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255],[f,f,f,f])}}for(let a=0;a<Math.floor(r.len/35);a++){let c=e()*r.len,l=(e()*2-1)*(o-2.2),h=1.2+e()*1.6,f=.9+e()*1.1,d=t.pointOn(r,c),u=[];for(let p=0;p<10;p++){let g=p/10*Math.PI*2,A=Math.cos(g)*h,m=Math.sin(g)*f+l,x=d.x+d.tx*A-d.tz*m,v=d.z+d.tz*A+d.tx*m;u.push([x,Zt(x,v)+tp,v])}i.shape(u,[.12,.12,.13],u.map(()=>.22))}}i.mesh(n)}var f1=900,Ao=new qr(128,{generateMipmaps:!0,minFilter:Mi}),ni={glow:16747069,glowStrength:1.1,band:.9,horizon:16751194,horizonMix:.75,zenith:4865390,zenithMix:.55,cloud:16748362,cloudMix:.8,cloudShade:7035518,cloudShadeMix:.6},d1=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,A1=`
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
}`;function sp(n){let t={uZenith:{value:new It(2912194)},uHorizon:{value:new It(14673642)},uGround:{value:new It(8359794)},uSunCol:{value:new It(16773596)},uSunDir:{value:new D(0,1,0)},uCloudLit:{value:new It(16777215)},uCloudShade:{value:new It(11845839)},uDay:{value:1},uNight:{value:0},uWarm:{value:0},uSunVis:{value:1},uTime:{value:0},uCover:{value:.5},uGlow:{value:new It(ni.glow)},uGlowStrength:{value:ni.glowStrength},uBand:{value:ni.band}},e=new Ze({uniforms:t,vertexShader:d1,fragmentShader:A1,side:Xe,depthWrite:!1,fog:!1,toneMapped:!0}),i=new Lt(new Cn(f1,48,24),e);i.renderOrder=-1,i.frustumCulled=!1,i.name="sky",n.add(i),i.layers.set(1);let s=new Xr(1,2e3,Ao);s.layers.set(1),n.add(s);let r=0,o=new It(2912194),a=new It(ni.zenith),c=new It(725540),l=new It(8359794),h=new It(1777434),f=new It(ni.horizon),d=new It(16777215),u=new It(ni.cloud),p=new It(3885674),g=new It(11845839),A=new It(856608),m=new It(ni.cloudShade);return{mesh:i,setLight({dir:x,sunColor:v,fogColor:_}){let T=t,P=x.y,M=I=>Math.min(1,Math.max(0,I)),R=M((P+.1)/.25),w=M(1-Math.abs(P)/.22),b=M(-P/.1);T.uSunDir.value.copy(x).normalize(),T.uDay.value=R,T.uNight.value=b,T.uWarm.value=w,T.uSunVis.value=M((P+.03)/.06),v&&T.uSunCol.value.copy(v),T.uZenith.value.copy(c).lerp(o,R).lerp(a,w*ni.zenithMix),_&&T.uHorizon.value.copy(_).lerp(f,w*ni.horizonMix),T.uGround.value.copy(h).lerp(l,R),T.uCloudLit.value.copy(p).lerp(d,R).lerp(u,w*ni.cloudMix),T.uCloudShade.value.copy(A).lerp(g,R).lerp(m,w*ni.cloudShadeMix)},tick(x){t.uTime.value+=x},updateEnv(x,v,_){r-=_,!(r>0)&&(r=.5,s.position.copy(v),s.update(x,n))}}}var fp=3.4,Ge=3.2,yr=4,ie=128,Mn=yr*ie,dp=yr*fp,Ap=yr*Ge;function pp(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function p1(){let n=document.createElement("canvas"),t=document.createElement("canvas");return n.width=n.height=t.width=t.height=Mn,{ga:n.getContext("2d"),gh:t.getContext("2d")}}var mp=n=>{let t=Math.round(255*n);return`rgb(${t},${t},${t})`};function xe(n,t,e,i,s,r,o){i<=0||s<=0||(n.ga.fillStyle=r,n.ga.fillRect(t,e,i,s),n.gh.fillStyle=mp(o),n.gh.fillRect(t,e,i,s))}function po(n,t,e,i,s){let r=n.ga.createLinearGradient(0,t,0,t+e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function Jh(n,t,e,i,s,r){xe(n,t-4,e-4,i+8,s+8,r.frame,.45),xe(n,t,e,i,s,po(n,e,s,r.glassTop,r.glassBottom),.2),r.mullion&&xe(n,t+i/2-1.5,e,3,s,r.frame,.4),r.transom&&xe(n,t,e+s*.6,i,2.5,r.frame,.4),xe(n,t-7,e+s+4,i+14,5,r.stone,.95),xe(n,t-6,e+s+9,i+12,3,"#6b6459",.6),xe(n,t-6,e-10,i+12,4,r.stone,.9),r.shutters&&(xe(n,t-14,e-2,8,s+4,r.shutters,.7),xe(n,t+i+6,e-2,8,s+4,r.shutters,.7)),r.ac&&(xe(n,t+3,e+s-16,24,14,"#b9c0c6",.85),xe(n,t+5,e+s-9,20,2,"#6d757c",.9))}function lc(n,t,e,i,s){xe(n,t,e+ie-7,ie,7,i,.95),xe(n,t,e+ie-7,ie,2,s,1)}function m1(n,t,e,i){xe(n,t,e,ie,ie,po(n,e,ie,"#8fb6cc","#1b2d3b"),.2);let s=i();s<.35?xe(n,t,e,ie,ie,"rgba(255,255,255,0.12)",.2):s<.6&&xe(n,t,e,ie,ie,"rgba(0,0,0,0.18)",.2),i()<.2&&xe(n,t+5,e+12,ie-10,30,"#d7d0bf",.22),i()<.06&&xe(n,t+20,e+34,44,28,"#f0c878",.2),xe(n,t,e+ie-38,ie,32,"#2a343c",.5),xe(n,t,e+ie-38,ie,2,"#8c979f",.6),xe(n,t,e,5,ie,"#2b333a",.9),xe(n,t+ie-5,e,5,ie,"#2b333a",.9),xe(n,t,e+ie-40,ie,4,"#2b333a",.9),xe(n,t,e+ie-6,ie,6,"#6e7880",.92)}function rp(n,t,e,i,s=!1){let r=["#e8e1d0","#ddd4c0","#efe9db","#d6cdb9","#e4d8c2"][Math.floor(i()*5)];xe(n,t,e,ie,ie,r,.75);for(let o=0;o<2;o++)if(i()<.45){let a=t+i()*(ie-14),c=5+i()*9;xe(n,a,e,c,ie-8,po(n,e,ie,"rgba(70,60,44,0.22)","rgba(70,60,44,0)"),.75)}if(!s&&i()>.12){let o=i()<.55,a=o?48:36,c=o?60:50;Jh(n,t+(ie-a)/2,e+24,a,c,{frame:i()<.5?"#f3efe6":"#3b4046",stone:"#ece6d8",glassTop:"#8fa9bc",glassBottom:"#2a3b4b",mullion:o&&i()<.6,shutters:!o&&i()<.25?"#4d6e5c":null,ac:i()<.15})}lc(n,t,e,"#cfc6b3","#f4efe4")}function op(n,t,e,i,s=!1){xe(n,t,e,ie,ie,"#8e8478",.42);for(let r=0;r*8<ie-8;r++){let o=r%2?8:0;for(let a=-o;a<ie;a+=17){let c=i(),l=Math.max(0,a),h=Math.min(ie,a+16),f=`rgb(${148+c*42|0},${68+c*22|0},${50+c*16|0})`;xe(n,t+l,e+r*8+1,h-l,6,f,.85)}}!s&&i()>.1&&Jh(n,t+(ie-46)/2,e+24,46,58,{frame:"#e6e1d6",stone:"#d9cfbd",glassTop:"#6f8797",glassBottom:"#263540",mullion:i()<.5,ac:i()<.1}),lc(n,t,e,"#c7bba6","#ebe3d2")}function ap(n,t,e,i,s=!1){xe(n,t,e,ie,ie,"#c4c9ce",.7);let r=t+9,o=e+8,a=ie-18,c=ie-36;if(!s){xe(n,r-3,o-3,a+6,c+6,"#4a5258",.45),xe(n,r,o,a,c,po(n,o,c,"#a7c2d1","#2a3d4c"),.2);for(let l=1;l<3;l++)xe(n,r+a*l/3-1.5,o,3,c,"#4a5258",.4);xe(n,r,o+c*.55,a,2,"#4a5258",.4),xe(n,r,o+c+4,a,ie-(o+c+4)-10,"#3e4850",.55)}lc(n,t,e,"#9aa1a8","#e3e6e9")}function cp(n,t,e,i,s=!1){let r=["#c8b898","#b9a886","#d4c4a3","#bfae92"][Math.floor(i()*4)];xe(n,t,e,ie,ie,r,.72),xe(n,t,e,ie,26,po(n,e,26,"rgba(55,46,34,0.32)","rgba(55,46,34,0)"),.7),i()<.35&&xe(n,t+i()*ie*.6,e+ie*.5+i()*ie*.3,12+i()*18,10+i()*12,"rgba(80,95,80,0.28)",.6),i()<.3&&xe(n,t+i()*ie*.7,e+i()*ie*.5,10+i()*16,8+i()*14,"#9b8a70",.5),!s&&i()>.1&&Jh(n,t+(ie-40)/2,e+20,40,84,{frame:"#e8e0cd",stone:"#d9cdb5",glassTop:"#7b8f8e",glassBottom:"#243033",shutters:"#3e5d4a"}),lc(n,t,e,"#9e907a","#d9cdb8")}function g1(n){let t=n.getContext("2d").getImageData(0,0,Mn,Mn).data,e=document.createElement("canvas");e.width=e.height=Mn;let i=e.getContext("2d"),s=i.createImageData(Mn,Mn),r=s.data,o=(c,l)=>t[((l+Mn)%Mn*Mn+(c+Mn)%Mn)*4]/255,a=2.5;for(let c=0;c<Mn;c++)for(let l=0;l<Mn;l++){let h=-(o(l+1,c)-o(l-1,c))*a,f=(o(l,c+1)-o(l,c-1))*a,d=Math.sqrt(h*h+f*f+1),u=(c*Mn+l)*4;r[u]=(h/d*.5+.5)*255,r[u+1]=(f/d*.5+.5)*255,r[u+2]=(.5/d+.5)*255,r[u+3]=255}return i.putImageData(s,0,0),e}function lp(n,t){let e=new ve(n);return e.wrapS=e.wrapT=vn,t&&(e.colorSpace=re),e.anisotropy=16,e}function Si(n,t){let e=p1(),i=pp(t);for(let s=0;s<yr;s++)for(let r=0;r<yr;r++)n(e,r*ie,(yr-1-s)*ie,i);return e.ga.fillStyle="#77736c",e.ga.fillRect(0,0,12,12),e.gh.fillStyle=mp(.5),e.gh.fillRect(0,0,12,12),{map:lp(e.ga.canvas,!0),normal:lp(g1(e.gh.canvas),!1),roof:[6/Mn,1-6/Mn]}}function gp(){return{plaster:Si(rp,101),brick:Si(op,202),commercial:Si(ap,303),colonial:Si(cp,404),curtain:{...Si(m1,505),env:Ao.texture},bareColonial:Si((n,t,e,i)=>cp(n,t,e,i,!0),333),bareCommercial:Si((n,t,e,i)=>ap(n,t,e,i,!0),444),barePlaster:Si((n,t,e,i)=>rp(n,t,e,i,!0),111),bareBrick:Si((n,t,e,i)=>op(n,t,e,i,!0),222)}}function mo(n,t,e,i,s,r,o,a,c=16777215,l=.85,h=0){let f=e-t,d=s-i,u=o-r,p=new ne(f,u,d);p.translate(0,u/2,0);let g=p.attributes.position,A=p.attributes.normal,m=p.attributes.uv;for(let _=0;_<g.count;_++){let T,P;if(Math.abs(A.getX(_))>.5)T=g.getZ(_)+d/2,P=g.getY(_);else if(Math.abs(A.getY(_))>.5){m.setXY(_,a.roof[0],a.roof[1]);continue}else T=g.getX(_)+f/2,P=g.getY(_);m.setXY(_,T/dp,P/Ap)}m.needsUpdate=!0;let x=new ht({map:a.map,normalMap:a.normal,normalScale:new _t(1,1),color:c,roughness:l,metalness:h});a.env&&(x.envMap=a.env,x.envMapIntensity=1);let v=new Lt(p,x);return v.position.set((t+e)/2,r,(i+s)/2),v.castShadow=!0,v.receiveShadow=!0,n.add(v),v}var vp=.35,v1=.9,x1=1.8,M1=1.5,hp=["#4d6e5c","#3b5f7a","#8c3b2e","#e9e3d4"],w1="#c4cbd1",E1="#e6e0d2",y1="#f3efe6",b1="#3b4046",_1={plaster:"barePlaster",brick:"bareBrick",colonial:"bareColonial",commercial:"bareCommercial"};function Xh(n,t,e,i,s){let r=vp;if(n==="front"||n==="back"){let c=2*t/i,l=n==="front";return{s0:-t,s1:t,count:i,sp:c,c:h=>-t+(h+.5)*c,P:l?(h,f,d)=>[h,f,-e+d]:(h,f,d)=>[h,f,e-d],nrm:l?[0,0,-1]:[0,0,1],floorMin:l?1:0}}let o=2*e/s,a=n==="left";return{s0:-(e-r),s1:e-r,count:s,sp:o,c:c=>-e+(c+.5)*o,P:a?(c,l,h)=>[-t+h,l,c]:(c,l,h)=>[t-h,l,c],nrm:a?[-1,0,0]:[1,0,0],floorMin:0}}function S1(n,t,e,i){let s=Math.min(M1,n.sp-1),r=[];if(s<.8)return r;for(let o=Math.max(n.floorMin,Math.ceil(t/Ge-1e-6));o*Ge+Ge<=e+1e-6;o++){let a=o*Ge,c=v1*(.8+.3*i()),l=x1*(.85+.25*i()),h=a+c,f=Math.min(a+c+l,a+Ge-.5);for(let d=0;d<n.count;d++){if(i()>=.85)continue;let u=n.c(d),p=s*(.75+.25*i()),g=i()<.5,A=i()<.12,m=i()<.2?hp[Math.floor(i()*hp.length)]:null;r.push({a:u-p/2,b:u+p/2,c:h,d:f,dark:g,ac:A,shutters:m})}}return r}function T1(n,t,e,i,s){let r=[e,i];for(let c of s)r.push(c.c,c.d);let o=[...new Set(r.filter(c=>c>=e&&c<=i))].sort((c,l)=>c-l),a=[];for(let c=0;c+1<o.length;c++){let l=o[c],h=o[c+1],f=(l+h)/2,d=s.filter(p=>p.c<=f&&p.d>=f).sort((p,g)=>p.a-g.a),u=n;for(let p of d)p.a>u+1e-6&&a.push([u,p.a,l,h]),u=Math.max(u,p.b);u<t-1e-6&&a.push([u,t,l,h])}return a}function Ls(n,t,e,i,s,r,o){let a=[];for(let f of[t,e])for(let d of[i,s])for(let u of[r,o])a.push(n.P(f,d,u));let c=a.map(f=>f[0]),l=a.map(f=>f[1]),h=a.map(f=>f[2]);return{u0:Math.min(...c),u1:Math.max(...c),y0:Math.min(...l),y1:Math.max(...l),v0:Math.min(...h),v1:Math.max(...h)}}var is=new D,cc=new D,ns=class{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.col=[],this.idx=[]}quad(t,e,i,s,r){cc.set(i[0],i[1],i[2]).transformDirection(t);let o=cc.x,a=cc.y,c=cc.z,l=this.pos.length/3;for(let T=0;T<4;T++)is.set(e[T][0],e[T][1],e[T][2]).applyMatrix4(t),this.pos.push(is.x,is.y,is.z),this.nrm.push(o,a,c),this.uv.push(s[T][0],s[T][1]),this.col.push(r[0],r[1],r[2]);let h=this.pos,f=l*3,d=h[f+3]-h[f],u=h[f+4]-h[f+1],p=h[f+5]-h[f+2],g=h[f+6]-h[f],A=h[f+7]-h[f+1],m=h[f+8]-h[f+2],x=u*m-p*A,v=p*g-d*m,_=d*A-u*g;x*o+v*a+_*c<0?this.idx.push(l,l+2,l+1,l,l+3,l+2):this.idx.push(l,l+1,l+2,l,l+2,l+3)}geometry(){let t=new pe;return t.setAttribute("position",new Jt(this.pos,3)),t.setAttribute("normal",new Jt(this.nrm,3)),t.setAttribute("uv",new Jt(this.uv,2)),t.setAttribute("color",new Jt(this.col,3)),t.setIndex(this.idx),this.pos=this.nrm=this.uv=this.col=this.idx=[],t}};function Ds(n,t,e,i,s,r,o){let{u0:a,u1:c,v0:l,v1:h,y0:f,y1:d}=e,u=(g,A)=>o?[g/dp,A/Ap]:[0,0],p=o?o.roof:[0,0];n.quad(t,[[c,f,l],[c,f,h],[c,d,h],[c,d,l]],[1,0,0],[u(l,f),u(h,f),u(h,d),u(l,d)],r),n.quad(t,[[a,f,h],[a,f,l],[a,d,l],[a,d,h]],[-1,0,0],[u(h,f),u(l,f),u(l,d),u(h,d)],r),n.quad(t,[[a,f,h],[c,f,h],[c,d,h],[a,d,h]],[0,0,1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),n.quad(t,[[a,f,l],[c,f,l],[c,d,l],[a,d,l]],[0,0,-1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),f>i+1e-6&&n.quad(t,[[a,f,l],[c,f,l],[c,f,h],[a,f,h]],[0,-1,0],[p,p,p,p],r),d<s-1e-6&&n.quad(t,[[a,d,l],[c,d,l],[c,d,h],[a,d,h]],[0,1,0],[p,p,p,p],r)}function up(n){let t=document.createElement("canvas");t.width=96,t.height=144;let e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,96,144);let i=e.createLinearGradient(0,8,0,136);i.addColorStop(0,"#8fa9bc"),i.addColorStop(1,"#263a4a"),e.fillStyle=i,e.fillRect(8,8,80,128),e.fillStyle=n,e.fillRect(46,8,4,128),e.fillRect(8,90,80,4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(14,14,14,62);let s=new ve(t);return s.colorSpace=re,s.anisotropy=16,s}function C1(){let n=document.createElement("canvas");n.width=96,n.height=144;let t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,96,144);let e=t.createLinearGradient(0,8,0,136);e.addColorStop(0,"#ffd08a"),e.addColorStop(1,"#ffffff"),t.fillStyle=e,t.fillRect(8,8,80,128),t.fillStyle="#000",t.fillRect(46,8,4,128),t.fillRect(8,90,80,4);let i=new ve(n);return i.colorSpace=re,i.anisotropy=16,i}function qh(n){return new ee().makeTranslation(n.wx,n.base,n.wz).multiply(new ee().makeRotationY(-n.a))}function ui(n){let t=new It(n);return[t.r,t.g,t.b]}var Kh=class{constructor(){this.pos=[],this.col=[],this.idx=[]}quad(t,e,i){let s=this.pos.length/3;for(let r=0;r<4;r++)is.set(e[r][0],e[r][1],e[r][2]).applyMatrix4(t),this.pos.push(is.x,is.y,is.z),this.col.push(0,0,0,i[r]);this.idx.push(s,s+1,s+2,s,s+2,s+3)}geometry(){let t=new pe;return t.setAttribute("position",new Jt(this.pos,3)),t.setAttribute("color",new Jt(this.col,4)),t.setIndex(this.idx),t}};function xp(n){let t={},e=w=>(t[w]||(t[w]={B:new ns,style:n[_1[w]]}),t[w]),i=new ns,s=new ns,r=new ns,o=new ns,a=new ns,c=(w,b,I,W)=>{let $=Math.sin((w.wx+b)*12.9898+(w.wz+W)*78.233+I*37.719)*43758.5453;return $-Math.floor($)<.2},l=new Kh,h=.03,f=(w,b,I,W,$,U,F,C)=>{let V=Xh(b,w.hu,w.hv,1,1),G=qh(w);l.quad(G,[V.P(I,$,-h),V.P(W,$,-h),V.P(W,U,-h),V.P(I,U,-h)],[F,F,C,C])},d=pp(6006),u=["front","back","left","right"],p=ui(E1),g=ui(w1),A=ui("#ffffff"),m=(w,b,I,W,$,U,F,C,V)=>{C=C||d;let G=V&&V.nU||Math.max(1,Math.floor(2*b/3.6)),Q=V&&V.nV||Math.max(1,Math.floor(2*I/3.6)),K=qh(w),j=vp,lt=ui(F),Z=e(U),ct=u.map(Et=>Xh(Et,b,I,G,Q)),xt=ct.map(Et=>S1(Et,W,$,C));ct.forEach((Et,Mt)=>{for(let[Tt,zt,Ut,qt]of T1(Et.s0,Et.s1,W,$,xt[Mt]))Ds(Z.B,K,Ls(Et,Tt,zt,Ut,qt,0,j),W,$,lt,Z.style);for(let Tt of xt[Mt]){let zt=Et.P((Tt.a+Tt.b)/2,(Tt.c+Tt.d)/2,j);if((c(w,zt[0],zt[1],zt[2])?o:Tt.dark?r:s).quad(K,[Et.P(Tt.a,Tt.c,j),Et.P(Tt.b,Tt.c,j),Et.P(Tt.b,Tt.d,j),Et.P(Tt.a,Tt.d,j)],Et.nrm,[[0,0],[1,0],[1,1],[0,1]],A),Ds(i,K,Ls(Et,Tt.a-.12,Tt.b+.12,Tt.c-.12,Tt.c,-.14,.02),-1/0,1/0,p,null),Tt.ac&&Ds(i,K,Ls(Et,Tt.b-.95,Tt.b-.05,Tt.c-.78,Tt.c-.3,-.5,.02),-1/0,1/0,g,null),Tt.shutters){let qt=ui(Tt.shutters);for(let O of[Tt.a-.42,Tt.b+.04])Ds(i,K,Ls(Et,O,O+.38,Tt.c,Tt.d,-.06,.02),-1/0,1/0,qt,null)}}}),Z.B.quad(K,[[-b,$,-I],[b,$,-I],[b,$,I],[-b,$,I]],[0,1,0],[Z.style.roof,Z.style.roof,Z.style.roof,Z.style.roof],lt)},x=up(y1),v=up(b1),_=new ht({map:v,roughness:.3,metalness:.05,emissive:16758886,emissiveMap:C1(),emissiveIntensity:0,side:ye}),T=w=>new ht({map:w,roughness:.2,metalness:.1,envMap:Ao.texture,envMapIntensity:.9,side:ye}),P=w=>{let b=(I,W,$)=>{let U=new Lt(I,W);U.castShadow=$,U.receiveShadow=!0,w.add(U)};for(let I of Object.keys(t)){let W=t[I];W.B.idx.length&&b(W.B.geometry(),new ht({map:W.style.map,normalMap:W.style.normal,normalScale:new _t(1,1),vertexColors:!0,roughness:.85,side:ye}),!0)}if(i.idx.length&&b(i.geometry(),new ht({vertexColors:!0,roughness:.7,side:ye}),!0),s.idx.length&&b(s.geometry(),T(x),!1),r.idx.length&&b(r.geometry(),T(v),!1),o.idx.length&&b(o.geometry(),_,!1),a.idx.length&&b(a.geometry(),new ht({vertexColors:!0,roughness:.15,metalness:.35,envMap:Ao.texture,envMapIntensity:1,side:ye}),!1),l.idx.length){let I=new Lt(l.geometry(),new Te({vertexColors:!0,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));I.receiveShadow=!1,I.castShadow=!1,w.add(I)}},M=[ui("#6f98ad"),ui("#8fb6cc"),ui("#4f7488")];return{body:m,frame:(w,b,I,W,$)=>{let U=qh(w),F=ui("#2b333a"),C=ui("#6e7880");for(let V of u){let G=Xh(V,b,I,1,1),Q=V==="left"||V==="right"?I:b;G.s0=-Q,G.s1=Q;let K=[];for(let j=-Q;j<=Q+1e-6;j+=fp)K.push(j);K[K.length-1]<Q-.5&&K.push(Q);for(let j of K)Ds(i,U,Ls(G,j-.06,j+.06,W,$,-.14,.02),-1/0,1/0,F,null);for(let j=W+Ge;j<=$+1e-6;j+=Ge)Ds(i,U,Ls(G,-Q,Q,j-.12,j+.12,-.22,.02),-1/0,1/0,C,null);for(let j=0;j+1<K.length;j++){let lt=K[j]+.07,Z=K[j+1]-.07;if(!(Z<=lt))for(let ct=W;ct+Ge<=$+1e-6;ct+=Ge){let xt=Math.abs(Math.sin(K[j]*12.9898+ct*78.233+b*3.1))*3,Et=M[Math.min(2,Math.floor(xt))];Ds(a,U,Ls(G,lt,Z,ct+1,ct+Ge-.12,-.08,-.04),-1/0,1/0,Et,null)}}}},shadeFace:f,build:P,litMat:_}}function jh(n,t,e,i,s,r,o,a,c,l,h){if(!n.walls)return mo(t,e,i,s,r,0,o,l,c,h);n.walls.body(wp(t),(i-e)/2,(r-s)/2,0,o,a,c)}function wp(n){return{wx:n.position.x,base:n.position.y,wz:n.position.z,a:-n.rotation.y}}var P1=new ne(1,1,1);function uc(n,t=1,e=1){let i=new ve(n);return i.wrapS=i.wrapT=vn,i.repeat.set(t,e),i.colorSpace=re,i.anisotropy=16,i}function R1(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function Zh(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wn(n,t,e,i,s,r,o,a,c=!0){let l=new Lt(P1,a);return l.scale.set(e-t,o-r,s-i),l.position.set((t+e)/2,(r+o)/2,(i+s)/2),l.castShadow=c,l.receiveShadow=!0,n.add(l),l}function $h(n,t,e,i,s,r,o){let a=new Lt(new Ce(r,r,s-i,8),o);return a.position.set(t,(i+s)/2,e),a.castShadow=!0,n.add(a),a}function B1(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=Zh(11);e.fillStyle="#b9b2a6",e.fillRect(0,0,256,256);for(let s=0;s*8<256;s++){let r=s%2?11:0;for(let o=-r;o<256;o+=23){let a=i();e.fillStyle=`rgb(${Math.round(150+a*40)},${Math.round(70+a*20)},${Math.round(52+a*14)})`,e.fillRect(o+1,s*8+1,21,6)}}for(let s=0;s<30;s++){let r=i()*256,o=4+i()*10,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(40,36,30,0.18)"),a.addColorStop(1,"rgba(40,36,30,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}return uc(t)}function L1(){let e=document.createElement("canvas");e.width=128,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);return s.addColorStop(0,"#7aa0b8"),s.addColorStop(1,"#2b4256"),i.fillStyle=s,i.fillRect(0,0,128,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.moveTo(20,0),i.lineTo(60,0),i.lineTo(20,216),i.lineTo(-20,216),i.fill(),i.fillStyle="#c4cbd1",i.fillRect(0,0,6,256),i.fillRect(122,0,6,256),i.fillRect(0,222,128,34),uc(e)}function D1(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),s=Zh(23);for(let r=0;r<128;r+=16){let o=i.createLinearGradient(r,0,r+16,0);o.addColorStop(0,"#7d868e"),o.addColorStop(.5,"#d2d9df"),o.addColorStop(1,"#7d868e"),i.fillStyle=o,i.fillRect(r,0,16,128)}for(let r=0;r<14;r++)i.fillStyle=`rgba(150,80,40,${.12+s()*.14})`,i.fillRect(s()*128,128*.4+s()*128*.6,3+s()*5,128*.6);return uc(e)}function I1(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=Zh(37);e.fillStyle="#c2b59b",e.fillRect(0,0,256,256);for(let s=0;s<26;s++){let r=i()*256,o=6+i()*16,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(70,60,45,0.2)"),a.addColorStop(1,"rgba(70,60,45,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}e.fillStyle="rgba(60,70,60,0.22)",e.fillRect(0,216,256,40);for(let s=0;s<6;s++)e.fillStyle="#9d5a44",e.fillRect(i()*256,i()*256,14+i()*26,10+i()*22);e.strokeStyle="rgba(50,40,30,0.5)",e.lineWidth=1.5;for(let s=0;s<6;s++){e.beginPath();let r=i()*256,o=i()*256;e.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*30,o+=8+i()*10,e.lineTo(r,o);e.stroke()}return uc(t)}function Ep(n){return{brick:new ht({map:B1(),roughness:.9}),glass:new ht({map:L1(),roughness:.25,metalness:.2}),corrugated:new ht({map:D1(),roughness:.55,metalness:.35}),oldPlaster:new ht({map:I1(),roughness:.95}),facade:n,steel:new ht({color:7041657,roughness:.5,metalness:.5}),roofSheet:new ht({color:12173510,roughness:.7,metalness:0}),dark:new ht({color:2042419,roughness:.3,metalness:.2}),door:new ht({color:3877408,roughness:.6}),trim:new ht({color:15854560,roughness:.7}),parapet:new ht({color:13222580,roughness:.8}),stairHead:new ht({color:14275267,roughness:.8}),roofTile:new ht({color:8149576,roughness:.8}),sign:new ht({color:16765562,emissive:16758858,emissiveIntensity:.9})}}function go(n){if(!n.front)return null;let[t,e]=n.front,i=n.x1-n.x0,s=n.z1-n.z0,r=(n.x0+n.x1)/2+t*i/2,o=(n.z0+n.z1)/2+e*s/2;return{cx:r,cz:o,dx:t,dz:e,w:i,d:s,slab:(l,h,f,d,u,p,g,A)=>{let m=Math.min(u,p),x=Math.max(u,p),v=Math.min(l,h),_=Math.max(l,h),T=t!==0?[r+t*m,r+t*x]:[r+v,r+_],P=t!==0?[o+v,o+_]:[o+e*m,o+e*x];return wn(A,Math.min(...T),Math.max(...T),Math.min(...P),Math.max(...P),f,d,g)},at:(l,h)=>t!==0?[r+t*h,o+l]:[r+l,o+e*h]}}function hc(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=.45,h=.9;if(wn(n,s,r,o,o+l,c,c+h,t.parapet),wn(n,s,r,a-l,a,c,c+h,t.parapet),wn(n,s,s+l,o,a,c,c+h,t.parapet),wn(n,r-l,r,o,a,c,c+h,t.parapet),r-s>8&&a-o>8){let f=s+(r-s)*(.5+i()*.25),d=o+1.6;wn(n,f,f+2.4,d,d+2.8,c,c+2.6,t.stairHead),wn(n,f+.8,f+1.6,d+2.8,d+2.86,c,c+2.1,t.door,!1),wn(n,s+2,s+3.6,a-3.2,a-1.8,c,c+1.1,t.steel),wn(n,r-4.5,r-2.9,a-3.2,a-1.8,c,c+1.1,t.steel)}}function tu(n,t,e){if(e){e.slab(-.9,.9,0,.25,0,.12,t.trim,n),e.slab(-1,-.8,0,2.7,0,.14,t.trim,n),e.slab(.8,1,0,2.7,0,.14,t.trim,n),e.slab(-1,1,2.7,2.95,0,.14,t.trim,n),e.slab(-.8,.8,.25,2.7,-.25,.02,t.door,n),e.slab(-1.5,1.5,3.05,3.25,0,1.3,t.dark,n);for(let i of[-1.35,1.35]){let[s,r]=e.at(i,1.25);$h(n,s,r,0,3.05,.07,t.steel)}}}var Mp=[16777215,11064524,15127206,11782374,13686492];function U1(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=Mp[Math.abs(Math.round(s*7+o*13))%Mp.length];mo(n,s,r,o,a,0,c,t.styles.curtain,f,.2,.35),t.walls&&t.walls.frame(wp(n),(r-s)/2,(a-o)/2,0,c);let d=c;c>=30?(wn(n,s+3,r-3,o+3,a-3,c,c+5,t.steel),d=c+5,hc(n,t,{x0:s+3,x1:r-3,z0:o+3,z1:a-3,h:d},i)):hc(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i),wn(n,s+l*.3,s+l*.3+4,o+h*.4,o+h*.4+3,d,d+2.4,t.steel),tu(n,t,go(e))}function z1(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;jh(t,n,s,r,o,a,c,"plaster",15854560,t.styles.plaster,.85),hc(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let f=go(e);if(f){f.slab(-l/2+2,l/2-2,c-2.6,c+1.8,0,.35,t.sign,n),f.slab(-l/2+1,l/2-1,4.5,4.8,0,2.4,t.trim,n);for(let d of[-5,-2,2,5]){let[u,p]=f.at(d,2.2);$h(n,u,p,0,4.5,.22,t.trim)}tu(n,t,f)}}function F1(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=new ht({map:R1(t.corrugated.map,Math.max(1,l/1.6),1),color:[16777215,12109004,14272931][Math.floor(i()*3)],roughness:.55,metalness:.35});wn(n,s,r,o,a,0,c,f);let d=new Pe;d.moveTo(-l/2-.6,0),d.lineTo(l/2+.6,0),d.lineTo(0,2.4),d.closePath();let u=new Lt(new yn(d,{depth:h,bevelEnabled:!1}),t.roofSheet);u.position.set((s+r)/2,c,o),u.castShadow=!0,u.receiveShadow=!0,n.add(u);let p=go(e);if(p)for(let g of[-l/4,l/4])p.slab(g-1.8,g+1.8,0,3.8,-.1,.05,t.dark,n);$h(n,s+l*.3,o+h*.4,c,c+3.5,.25,t.steel)}function H1(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s;jh(t,n,s,r,o,a,c,"commercial",16777215,t.styles.commercial,.7),hc(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let h=go(e);if(!h)return;let f=new ht({color:[13840175,2001125,4431943,16485376][Math.floor(i()*4)],roughness:.6});h.slab(-l/2+1,l/2-1,.4,6,0,.15,t.dark,n),h.slab(-l/2+.5,l/2-.5,6.4,7.6,0,1.4,t.trim,n),h.slab(-l/2+1,l/2-1,8,9.6,0,.25,f,n);for(let d=-l/2+1;d<l/2-1;d+=6)h.slab(d,d+.6,0,9,0,.5,t.trim,n)}function N1(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;jh(t,n,s,r,o,a,c,"colonial",16777215,t.styles.colonial,.95),wn(n,s,r,o,o+.4,c,c+.8,t.parapet),i()<.6&&wn(n,s+l*.5,r,a-.4,a,c,c+.8,t.parapet);for(let f=3.2;f<c-.5;f+=3.2)wn(n,r,r+1.1,o+2,o+6,f,f+.12,t.steel),wn(n,r+1.05,r+1.1,o+2,o+6,f,f+1,t.steel,!1);tu(n,t,go(e))}function yp(n,t,e,i,s){e==="office"?U1(n,t,i,s):e==="hotel"?z1(n,t,i,s):e==="shopping"?H1(n,t,i,s):e==="industrial"?F1(n,t,i,s):e==="old"&&N1(n,t,i,s)}var vo={value:0},eu=`
vec2 waveSlope(vec2 p, float t, vec2 d, float k, float a, float s) {
  return d * (k * a * cos(k * dot(d, p) + s * t));
}
vec2 waterSlope(vec2 p, float t) {
  return waveSlope(p, t, normalize(vec2(0.92, 0.39)), 2.6, 0.030, 0.9)
       + waveSlope(p, t, normalize(vec2(-0.45, 0.89)), 3.9, 0.018, 1.1)
       + waveSlope(p, t, normalize(vec2(0.20, -0.98)), 6.0, 0.010, 1.6)
       + waveSlope(p, t, normalize(vec2(-0.80, -0.60)), 9.5, 0.006, 2.1)
       + waveSlope(p, t, normalize(vec2(0.60, 0.80)), 16.0, 0.0022, 2.8)
       + waveSlope(p, t, normalize(vec2(-0.30, -0.95)), 22.0, 0.0014, 3.4);
}`,O1=40,Sp=[];function k1(n){let t=n.getPoints(16),e=1/0,i=1/0,s=-1/0,r=-1/0;for(let o of t)e=Math.min(e,o.x),s=Math.max(s,o.x),i=Math.min(i,o.y),r=Math.max(r,o.y);return{minX:e,minY:i,w:s-e||1,h:r-i||1,pts:t}}function G1(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o.y>e!=a.y>e&&t<(a.x-o.x)*(e-o.y)/(a.y-o.y)+o.x&&(i=!i)}return i}function V1(n,t,e,i){let s=i.x-e.x,r=i.y-e.y,o=s*s+r*r||1,a=Math.max(0,Math.min(1,((n-e.x)*s+(t-e.y)*r)/o));return Math.hypot(e.x+s*a-n,e.y+r*a-t)}function Q1(n){let{pts:t}=n,e=192,i=Math.max(4,Math.round(e*n.h/n.w)),s=new Float32Array(e*i),r=.001;for(let c=0;c<i;c++)for(let l=0;l<e;l++){let h=n.minX+(l+.5)/e*n.w,f=n.minY+(c+.5)/i*n.h,d=-1;if(G1(t,h,f)){d=1/0;for(let u=0;u<t.length;u++)d=Math.min(d,V1(h,f,t[u],t[(u+1)%t.length]));r=Math.max(r,d)}s[c*e+l]=d}let o=new Uint8Array(e*i*4);for(let c=0;c<e*i;c++){let l=s[c];o[c*4]=l<0?0:Math.min(l,2)/2*255,o[c*4+1]=l<0?0:l/r*255,o[c*4+3]=255}let a=new Ms(o,e,i,zn);return a.magFilter=a.minFilter=on,a.wrapS=a.wrapT=Un,a.needsUpdate=!0,a}function bp({color:n,field:t,transmission:e,depth:i}){let s=e>0,r=new fr({color:n,roughness:.03,metalness:0,ior:1.33,specularIntensity:1,transmission:e,thickness:i,transparent:!s,opacity:.82,attenuationColor:new It(.3,.75,.9),attenuationDistance:.9,thicknessMap:s?t:null});return r.userData.keepChannels=!0,r.onBeforeCompile=o=>{o.uniforms.uWaterTime=vo,o.uniforms.uField={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWaterXZ;
varying vec2 vWaterUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWaterXZ = (modelMatrix * vec4(transformed, 1.0)).xz;
  vWaterUv = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWaterTime;
uniform sampler2D uField;
varying vec2 vWaterXZ;
varying vec2 vWaterUv;
`+eu).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec2 ws = waterSlope(vWaterXZ, uWaterTime);
  normal = normalize((viewMatrix * vec4(normalize(vec3(-ws.x, 1.0, -ws.y)), 0.0)).xyz);
  // foam: white where the water meets the edge, and on the steepest crests
  float edgeM = texture2D(uField, vWaterUv).r * 2.0;   // metres to the edge
  float churn = 0.5 + 0.5 * sin(vWaterXZ.x * 9.0 + uWaterTime * 1.7) * sin(vWaterXZ.y * 7.0 - uWaterTime * 1.3);
  float shore = (1.0 - smoothstep(0.05, 0.45, edgeM)) * smoothstep(0.25, 0.8, churn + 0.35);
  float crest = smoothstep(0.12, 0.24, length(ws)) * 0.35;
  float foamAmt = clamp(shore + crest, 0.0, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(0.82, 0.9, 0.94) * foamAmt * 0.3;`)},r.customProgramCacheKey=()=>s?"water-near":"water-far",r}function nu(n,{color:t=14676984,depth:e=1.5,x:i=0,y:s=.11,z:r=0}={}){let o=k1(n),a=new Hn(n),c=a.attributes.position,l=new Float32Array(c.count*2);for(let p=0;p<c.count;p++)l[p*2]=(c.getX(p)-o.minX)/o.w,l[p*2+1]=(c.getY(p)-o.minY)/o.h;a.setAttribute("uv",new Le(l,2));let h=Q1(o),f=bp({color:t,field:h,transmission:.95,depth:e}),d=bp({color:t,field:h,transmission:0,depth:e}),u=new Lt(a,d);return u.rotation.x=-Math.PI/2,u.position.set(i,s,r),u.receiveShadow=!0,u.userData.waterLOD={near:f,far:d},Sp.push(u),u}var _p=new D;function Tp(n){for(let t of Sp)t.getWorldPosition(_p),t.material=_p.distanceTo(n.position)<O1?t.userData.waterLOD.near:t.userData.waterLOD.far}var ou=[];for(let n=1;n<=5;n++)for(let t=0;t<=10;t++)ou.push([n,t]);var br={x:210,z:137},W1={x0:69,x1:351,z0:-111.5,z1:531,t:.6,h:1.6},iu=[{side:"W",at:-30,name:"CARNESIA"},{side:"S",at:90,name:"ZINNIA"},{side:"S",at:270,name:"PAEONIA"}],Cp=-2;function fc(n,t,e){let i=[],s=n;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))r>s&&i.push([s,r]),s=Math.max(s,o);return s<t&&i.push([s,t]),i}function su(n,t,e){let i=new Pe;return i.moveTo(-n+e,-t),i.lineTo(n-e,-t),i.quadraticCurveTo(n,-t,n,-t+e),i.lineTo(n,t-e),i.quadraticCurveTo(n,t,n-e,t),i.lineTo(-n+e,t),i.quadraticCurveTo(-n,t,-n,t-e),i.lineTo(-n,-t+e),i.quadraticCurveTo(-n,-t,-n+e,-t),i}function xo(n,t,e,i=0){for(let s=0;s<e;s++){let r=i+s/e*Math.PI*2;s===0?n.moveTo(Math.cos(r)*t,Math.sin(r)*t):n.lineTo(Math.cos(r)*t,Math.sin(r)*t)}return n.closePath(),n}function ru(n,t,e,i){for(let s=0;s<i*2;s++){let r=Math.PI/2+s/(i*2)*Math.PI*2,o=s%2===0?t:e;s===0?n.moveTo(Math.cos(r)*o,Math.sin(r)*o):n.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function dc(n,t){let e=14+t,i=4+t,s=18+t;return n.moveTo(-e,-i),n.lineTo(e,-i),n.bezierCurveTo(e+2.5,-i,s,-i*.55,s,0),n.bezierCurveTo(s,i*.55,e+2.5,i,e,i),n.lineTo(-e,i),n.bezierCurveTo(-e-2.5,i,-s,i*.55,-s,0),n.bezierCurveTo(-s,-i*.55,-e-2.5,-i,-e,-i),n}function Pp(n,t,e,i){let s=(h,f,d,u)=>{let p=[];for(let g=0;g<=6;g++){let A=d+(u-d)*g/6;p.push([h+e*Math.cos(A),f+e*Math.sin(A)])}return p},r=s(n-e,-t+e,-Math.PI/2,0),o=s(n-e,t-e,0,Math.PI/2),a=s(-n+e,t-e,Math.PI/2,Math.PI),c=s(-n+e,-t+e,Math.PI,1.5*Math.PI),l=i>0?[[i,t],[-i,t]]:[];return[...r,...o,...l,...a,...c]}function Y1(n,t,e,i,s,r){let o=Pp(n,t,e,s),a=Pp(n-i,t-i,Math.max(.4,e-i),s),c=o.length,l=a.length,h=o.findIndex(A=>A[0]===s&&A[1]===t),f=(h+1)%c,d=a.findIndex(A=>A[0]===s&&A[1]===t-i),u=(d+1)%l,p=[];for(let A=f;p.push(o[A]),A!==h;A=(A+1)%c);for(let A=d;p.push(a[A]),A!==u;A=(A-1+l)%l);let g=r>0?-1:1;return new Pe(p.map(([A,m])=>new _t(A,g*m)))}function Rp(n,t){let{STEP:e,INSET:i,solids:s,trees:r,TREE:o,addBox:a,tiled:c,facade:l,grassMat:h,glassDark:f,lampMat:d}=t,u=new ht({color:15722194,roughness:.75}),p=new ht({color:14732196,roughness:.8,side:ye}),g=new ht({color:9076595,roughness:.8}),A=new ht({color:10508346,roughness:.7}),m=new ht({color:15328474,roughness:.35}),x=new ht({color:15854296,roughness:.6}),v=new ht({color:15854296,roughness:.6,side:ye}),_=new ht({color:14275005,roughness:.9}),T=new ht({color:4157344,roughness:.7}),P=new ht({color:16053492,roughness:.6}),M=new ht({color:14864282,roughness:1}),R=new ht({color:9080726,roughness:.5,metalness:.6}),w=new ht({color:14242639,roughness:.6}),b=new ht({color:15777856,roughness:.6}),I=new ht({color:14275267,roughness:.85}),W=new ht({color:13220250,roughness:.85}),$=new ne(2.2,.22,1.1),U=new Ce(.42,.46,5.5,8),F=new ee,C=new _e,V=new D(0,1,0),G=new D(1,1,1),Q=new Pe;Q.moveTo(-.6,0),Q.lineTo(.6,0),Q.lineTo(.6,1.6),Q.absarc(0,1.6,.6,0,Math.PI,!1),Q.lineTo(-.6,0);let K=new Hn(Q),j=new ht({color:5063222,roughness:.95,side:ye}),lt=()=>{let E=document.createElement("canvas");E.width=E.height=64;let N=E.getContext("2d");N.fillStyle="#1f8fbf",N.fillRect(0,0,64,64),N.strokeStyle="#9ad9ee",N.lineWidth=2;for(let it=0;it<=64;it+=8)N.beginPath(),N.moveTo(it,0),N.lineTo(it,64),N.moveTo(0,it),N.lineTo(64,it),N.stroke();let J=new ve(E);return J.colorSpace=re,J.wrapS=J.wrapT=vn,new ht({map:J,roughness:.12,metalness:.05})},Z=(E,N,J,it,mt,nt)=>{let z=new Lt(new He(N-E,it-J),mt);z.rotation.x=-Math.PI/2,z.position.set((E+N)/2,nt,(J+it)/2),z.receiveShadow=!0,n.add(z);let at=[[E,J],[N,J],[N,it],[E,it]];return mt===h?sc(at):Oh(at),z},ct=(E,N,J,it,mt,nt)=>{let z=new Lt(new Hn(E),mt);return z.rotation.x=nt?-Math.PI/2:Math.PI/2,z.position.set(N,J,it),z.receiveShadow=!0,n.add(z),nt&&mt!==h&&Oh(E.getPoints(12).map(at=>[N+at.x,it-at.y])),z},xt=(E,N,J,it,mt,nt,z)=>{let at=new Lt(new ne(N-E,it-J,nt-mt),z);return at.position.set((E+N)/2,(J+it)/2,(mt+nt)/2),at.castShadow=!0,at.receiveShadow=!0,n.add(at),at},Et=(E,N,J,it,mt)=>{s.push({x0:E,x1:N,z0:J,z1:it,h:mt})},Mt=(E,N,J,it)=>Z(E,N,J,it,h,.05),Tt=(E,N,J,it)=>Z(E,N,J,it,_,.06),zt=(E,N)=>{o.neem.push([E,N]),r.push({x:E,z:N,r:.5})},Ut=(E,N,J,it,mt,nt)=>{a(E,N,J,it,mt,nt),s.push({x0:E,x1:N,z0:J,z1:it,h:mt})},qt=[],O=(E,N)=>{qt.push([E,N])},gt=(E,N)=>({x0:e*E+i,x1:e*(E+1)-i,z0:e*(N+Cp)+i,z1:e*(N+Cp+1)-i}),At=(E,N,J,it,mt,nt,z,at)=>{let ft=Math.max(.1,Math.min(z,(N-E)/2-.1,(it-J)/2-.1)),Bt=new Pe;Bt.moveTo(E+ft,J),Bt.lineTo(N-ft,J),Bt.lineTo(N,J+ft),Bt.lineTo(N,it-ft),Bt.lineTo(N-ft,it),Bt.lineTo(E+ft,it),Bt.lineTo(E,it-ft),Bt.lineTo(E,J+ft);let yt=new Lt(new yn(Bt,{depth:nt-mt,bevelEnabled:!1}),at);return yt.rotation.x=Math.PI/2,yt.position.y=nt,yt.castShadow=!0,yt.receiveShadow=!0,n.add(yt),yt},Pt=(E,N,J,it,mt,nt,z)=>{At(E,N,J,it,0,mt,1.2,nt),s.push({x0:E,x1:N,z0:J,z1:it,h:mt}),z&&At(E-.3,N+.3,J-.3,it+.3,mt-1,mt,1.5,f)},pt=[14205853,15128764,13809034,13483942],Wt=2,Ot=(E,N,J,it,mt,nt={})=>{let z=pt[Math.floor(Math.abs(E*7.3+J*3.1))%pt.length],at=new ht({map:c(l,1/3.5,1/3.2),color:z,roughness:.85});At(E,N,J,it,0,mt,Wt,at),s.push({x0:E,x1:N,z0:J,z1:it,h:mt});let ft=Math.max(.1,Math.min(Wt,(N-E)/2-.1,(it-J)/2-.1)),Bt=E+ft,yt=N-ft,kt=J+ft,Yt=it-ft,le=[],me=Math.max(1,Math.floor((yt-Bt)/3.4)),ce=Math.max(1,Math.floor((Yt-kt)/3.4));for(let X=0;X<me;X++){let dt=Bt+(X+.5)*(yt-Bt)/me;le.push([dt,J-.05,Math.PI],[dt,it+.05,0])}for(let X=0;X<ce;X++){let dt=kt+(X+.5)*(Yt-kt)/ce;le.push([E-.05,dt,-Math.PI/2],[N+.05,dt,Math.PI/2])}let we=new fe(K,j,le.length);le.forEach(([X,dt,ut],vt)=>{C.setFromAxisAngle(V,ut),F.compose(new D(X,.4,dt),C,G),we.setMatrixAt(vt,F)}),we.receiveShadow=!0,n.add(we),At(E-.5,N+.5,J-.5,it+.5,mt,mt+.55,Wt+.5,u),At(E-.3,N+.3,J-.3,it+.3,mt-1,mt,Wt+.3,f);let ue=[],Qe=nt.floors||33,sn=mt/Qe,ze=Math.max(1,Math.floor((yt-Bt)/3.5)),Me=Math.max(1,Math.floor((Yt-kt)/3.5));for(let X=1;X<Qe;X++){let dt=X*sn+.2;for(let ut=0;ut<ze;ut++){let vt=Bt+(ut+.5)*(yt-Bt)/ze;ue.push([vt,dt,J-.55,0],[vt,dt,it+.55,0])}for(let ut=0;ut<Me;ut++){let vt=kt+(ut+.5)*(Yt-kt)/Me;ue.push([E-.55,dt,vt,Math.PI/2],[N+.55,dt,vt,Math.PI/2])}}if(nt.balconies!==!1){let X=new fe($,u,ue.length);ue.forEach(([dt,ut,vt,y],k)=>{C.setFromAxisAngle(V,y),F.compose(new D(dt,ut,vt),C,G),X.setMatrixAt(k,F)}),X.castShadow=!0,n.add(X)}At(E+.4,N-.4,J+.4,it-.4,mt,mt+1.6,Wt-.4,g);let Oe=(N-E)*.25,L=(it-J)*.25;At(E+Oe,N-Oe,J+L,it-L,mt+1.6,mt+5.1,1.2,A)},B=(E,N,J,it,mt,nt,z,at,ft,Bt,yt)=>{let kt=new Lt(new yn(Y1(J,it,mt,nt,z,ft),{depth:at,bevelEnabled:!1,curveSegments:1}),yt);kt.rotation.x=-Math.PI/2,kt.position.set(E,0,N),kt.castShadow=!0,kt.receiveShadow=!0,n.add(kt),ct(su(J,it,mt),E,at,N,g,!0);let Yt=Math.max(.4,mt-nt);ct(su(J-nt,it-nt,Yt),E,.08,N,m,!0),ct(su(J-nt,it-nt,Yt),E,Bt,N,v,!1);let le=N-ft*(it-nt-1);xt(E-1.3,E+1.3,0,.9,le-.35,le+.35,u),Et(E-1.3,E+1.3,le-.35,le+.35,.9),Et(E-J,E-J+nt,N-it+mt,N+it-mt,at),Et(E+J-nt,E+J,N-it+mt,N+it-mt,at);let[me,ce,we,ue]=ft>0?[N+it-nt,N+it,N-it,N-it+nt]:[N-it,N-it+nt,N+it-nt,N+it];Et(E-J+mt,E-z,me,ce,at),Et(E+z,E+J-mt,me,ce,at),Et(E-J+mt,E+J-mt,we,ue,at);for(let Qe of[-1,1])for(let sn of[-1,1])r.push({x:E+Qe*(J-mt),z:N+sn*(it-mt),r:mt})},S=(E,N,J,it)=>{Z(E,N,J,it,T,.06);let mt=(z,at,ft,Bt)=>Z(z,at,ft,Bt,P,.075),nt=.12;mt(E,N,J,J+nt),mt(E,N,it-nt,it),mt(E,E+nt,J,it),mt(N-nt,N,J,it),mt((E+N)/2-nt/2,(E+N)/2+nt/2,J,it)},et=(E,N)=>{xt(E-1.6,E+1.6,2.2,2.4,N-.06,N+.06,R);for(let it of[-1.5,1.5])xt(it-.06,it+.06,0,2.4,N-.06,N+.06,R);for(let it of[-.6,.6])xt(E+it-.05,E+it+.05,1,2.2,N-.02,N+.02,b);xt(E+4,E+4.6,0,1.5,N-.5,N+.5,w);let J=new Lt(new ne(.9,.1,3.2),b);J.position.set(E+3,.9,N),J.rotation.z=-.5,J.castShadow=!0,n.add(J)};for(let[E,N]of ou){let J=gt(E,N);Z(J.x0,J.x1,J.z0,J.z1,h,.03)}let ot=W1,St=[-60,0,60,120,180,240,300,360,420,480],wt=[120,180,240,300],Qt=St.map(E=>[E-6,E+6]),Ht=wt.map(E=>[E-6,E+6]),Vt=iu.filter(E=>E.side==="W").map(E=>[E.at-7,E.at+7]),$t=iu.filter(E=>E.side==="S").map(E=>[E.at-7,E.at+7]);for(let[E,N]of fc(ot.z0,ot.z1,[...Qt,...Vt]))Ut(ot.x0,ot.x0+ot.t,E,N,ot.h,u);for(let[E,N]of fc(ot.z0,ot.z1,Qt))Ut(ot.x1-ot.t,ot.x1,E,N,ot.h,u);for(let[E,N]of fc(ot.x0,ot.x1,Ht))Ut(E,N,ot.z0,ot.z0+ot.t,ot.h,u);for(let[E,N]of fc(ot.x0,ot.x1,[...Ht,...$t]))Ut(E,N,ot.z1-ot.t,ot.z1,ot.h,u);let ae=E=>{let N=E.at,J=document.createElement("canvas");J.width=1024,J.height=256;let it=J.getContext("2d");it.fillStyle="#efe2c4",it.fillRect(0,0,1024,256),it.fillStyle="#7a5630",it.textAlign="center",it.textBaseline="middle",it.font="bold 70px serif",it.fillText("PRATEEK GRAND",512,72),it.font="italic bold 120px serif",it.fillText(E.name,512,186);let mt=new ve(J);mt.colorSpace=re;let nt=new ht({map:mt,roughness:.6,side:ye});if(E.side==="W"){let yt=ot.x0+ot.t,kt=yt+4;xt(yt,kt,0,5.5,N-7,N-2,p),Et(yt,kt,N-7,N-2,5.5),xt(yt,kt,0,5.5,N+2,N+7,p),Et(yt,kt,N+2,N+7,5.5),xt(yt,kt,5.5,7.2,N-5,N+5,p),xt(yt-.2,kt+.3,7.2,7.5,N-5.4,N+5.4,A);for(let le of[N-5.6,N-2.4,N+2.4,N+5.6]){let me=new Lt(U,x);me.position.set(yt-.5,2.75,le),me.castShadow=!0,n.add(me),r.push({x:yt-.5,z:le,r:.42})}let Yt=new Lt(new He(8,2),nt);Yt.position.set(yt-.05,6.35,N),Yt.rotation.y=-Math.PI/2,n.add(Yt);return}let z=E.side==="N",at=z?ot.z0+ot.t:ot.z1-ot.t-4,ft=at+4;xt(N-7,N-2,0,5.5,at,ft,p),Et(N-7,N-2,at,ft,5.5),xt(N+2,N+7,0,5.5,at,ft,p),Et(N+2,N+7,at,ft,5.5),xt(N-5,N+5,5.5,7.2,at+.4,ft,p),xt(N-5.4,N+5.4,7.2,7.5,at+.2,ft+.3,A);for(let yt of[N-5.6,N-2.4,N+2.4,N+5.6]){let kt=new Lt(U,x),Yt=z?at-.5:ft+.5;kt.position.set(yt,2.75,Yt),kt.castShadow=!0,n.add(kt),r.push({x:yt,z:Yt,r:.42})}let Bt=new Lt(new He(8,2),nt);Bt.position.set(N,6.35,z?at-.05:ft+.05),Bt.rotation.y=z?Math.PI:0,n.add(Bt)};for(let E of iu)ae(E);{let E=gt(1,0);Pt(E.x0+2,E.x1-2,E.z0+2,E.z1-2,18,I,!0),O(E.x0+1,E.z1-1)}{let E=gt(2,0);Pt(E.x0+2,E.x1-2,E.z0+2,E.z1-2,18,I,!0),O(E.x0+1,E.z1-1)}{let E=gt(2,10);for(let N=0;N<3;N++)xt(E.x0+6,E.x1-6,0,.3*(N+1),E.z0+2+N*2,E.z0+4+N*2,u);zt(E.x0+6,E.z0+14),zt(E.x1-6,E.z0+14),O(E.x0+2,E.z0+14)}{let E=gt(2,4),N=document.createElement("canvas");N.width=N.height=256;let J=N.getContext("2d"),it=["#d94a3d","#2f7fc1","#f0c040","#3f9c5a"];for(let Bt=0;Bt<8;Bt++)for(let yt=0;yt<8;yt++)J.fillStyle=it[(Bt+yt)%4],J.fillRect(Bt*32,yt*32,32,32);let mt=new ve(N);mt.colorSpace=re,Z(E.x0+4,E.x0+18,E.z0+6,E.z0+18,new ht({map:mt,roughness:.9}),.07);let nt=new ht({color:3112897,roughness:.6}),z=E.x0+11,at=E.z0+12;xt(z-2,z+2,0,1.5,at-2,at+2,w),xt(z-2.4,z+2.4,1.5,1.7,at-2.4,at+2.4,nt),xt(z-.8,z+.8,0,1.7,at-2.5,at-2.3,b);let ft=new Lt(new ne(3.4,.08,.8),b);ft.position.set(z+3.6,.85,at),ft.rotation.z=-.42,ft.castShadow=!0,n.add(ft),et(E.x1-9,E.z0+12),zt(E.x0+4,E.z1-4),zt(E.x1-4,E.z1-4),O(E.x1-2,E.z1-2)}{let E=gt(3,0);Pt(E.x0+2,E.x1-2,E.z0+2,E.z1-2,18,I,!0),O(E.x0+1,E.z1-1)}{let E=gt(3,4),N=xo(new Pe,5.2,8,Math.PI/8);N.holes.push(xo(new ci,4.2,8,Math.PI/8)),ct(N,br.x,.07,br.z,_,!0),zt(E.x0+6,E.z0+6),zt(E.x1-6,E.z0+6),zt(E.x0+6,E.z1-6),zt(E.x1-6,E.z1-6),O(br.x-7,br.z),O(br.x+7,br.z-4)}{let E=gt(3,2),N=E.x0+20;B(N,E.z0+6.5,19.5,5.5,1.2,.5,1,9,1,4,u);{let rt=E.z0+6.5,bt=new Te({color:16769712});for(let Rt of[-12,-4,4,12])for(let Dt of[-2.2,2.2]){let Gt=new Lt(new $r(.2,10),bt);Gt.rotation.x=Math.PI/2,Gt.position.set(N+Rt,3.97,rt+Dt),n.add(Gt)}let Ft=new Ts(16767398,22,18,2);Ft.position.set(N,3.2,rt),n.add(Ft)}let J=(rt,bt,Ft)=>{let Rt=new fe(rt,bt,Ft.length);Ft.forEach(([Dt,Gt,oe,te=0],jt)=>{C.setFromAxisAngle(V,te),F.compose(new D(Dt,Gt,oe),C,G),Rt.setMatrixAt(jt,F)}),Rt.castShadow=!0,Rt.receiveShadow=!0,n.add(Rt)},it=new ht({color:10701359,roughness:.75,side:ye});((rt,bt,Ft,Rt,Dt,Gt)=>{let oe=Rt-Ft,te=(rt+bt)/2,jt=(Ft+Rt)/2,Ee=Math.max(0,(bt-rt)/2-oe/2),de=[rt,Dt,Ft],Xt=[bt,Dt,Ft],rs=[bt,Dt,Rt],Ie=[rt,Dt,Rt],Gn=[te-Ee,Gt,jt],os=[te+Ee,Gt,jt],fi=new pe;fi.setAttribute("position",new Jt([de,Xt,os,de,os,Gn,rs,Ie,Gn,rs,Gn,os,Ie,de,Gn,Xt,rs,os].flat(),3)),fi.computeVertexNormals();let as=new Lt(fi,it);as.castShadow=!0,as.receiveShadow=!0,n.add(as)})(214,230,E.z0+.5,E.z0+12.5,9,12.6);let nt=new Pe;nt.moveTo(-1,0),nt.lineTo(1,0),nt.lineTo(1,4),nt.absarc(0,4,1,0,Math.PI,!1),nt.lineTo(-1,0),J(new Hn(nt),f,[[N+7,1,E.z0+12.04],[N+13,1,E.z0+12.04]]);let z=E.z0+14,at=1.2,ft=4.2,Bt=E.x0+.6,yt=E.x1-.6,kt=[];for(let rt=-4;rt<=4;rt++)kt.push(N+4*rt);let Yt=new Pe;Yt.moveTo(Bt,0),Yt.lineTo(yt,0),Yt.lineTo(yt,ft),Yt.lineTo(Bt,ft),Yt.lineTo(Bt,0);for(let rt of kt){let bt=new ci,Ft=1.1,Rt=2.6;bt.moveTo(rt-Ft,.15),bt.lineTo(rt-Ft,Rt),bt.absarc(rt,Rt,Ft,Math.PI,0,!0),bt.lineTo(rt+Ft,.15),bt.closePath(),Yt.holes.push(bt)}let le=new Lt(new yn(Yt,{depth:at,bevelEnabled:!1,curveSegments:12}),u);le.position.z=z,le.castShadow=!0,le.receiveShadow=!0,n.add(le);let me=[[Bt,kt[0]-1.1]];for(let rt=0;rt+1<kt.length;rt++)me.push([kt[rt]+1.1,kt[rt+1]-1.1]);me.push([kt[kt.length-1]+1.1,yt]);for(let[rt,bt]of me)Et(rt,bt,z,z+at,ft);xt(Bt,yt,ft,ft+.12,z-.05,z+at+.1,u);let ce=[];for(let rt=Bt+.2;rt<=yt-.2;rt+=.4)ce.push([rt,ft+.57,z+at/2]);J(new ne(.14,.9,.14),u,ce),xt(Bt,yt,ft+.95,ft+1.07,z-.02,z+at+.02,u),J(new Hn(ru(new Pe,.55,.36,4)),g,kt.slice(0,-1).map(rt=>[rt+2,3.2,z+at+.02]));let we=document.createElement("canvas");we.width=1024,we.height=56;let ue=we.getContext("2d");ue.fillStyle="#efe6d2",ue.fillRect(0,0,1024,56),ue.fillStyle="#4b3b2c",ue.font="bold 34px serif",ue.textAlign="center",ue.textBaseline="middle",ue.fillText("THE CLUB - Cabanas & Pergolas",512,29);let Qe=new ve(we);Qe.colorSpace=re;let sn=new Lt(new He(7.2,.4),new ht({map:Qe,roughness:.6}));sn.position.set(N,3.95,z+at+.03),n.add(sn),Tt(E.x0+4,E.x1-4,E.z0+12,E.z1-4);let ze=E.x0+6,Me=E.x0+34,Oe=E.z0+17,L=E.z0+25,X={x:(ze+Me)/2,z:(Oe+L)/2},dt=new Lt(new Hn(dc(new Pe,0)),lt());dt.rotation.x=-Math.PI/2,dt.position.set(X.x,.09,X.z),dt.receiveShadow=!0,n.add(dt),n.add(nu(dc(new Pe,0),{x:X.x,y:.11,z:X.z}));let ut=dc(new Pe,.4);ut.holes.push(dc(new ci,0));let vt=new Lt(new yn(ut,{depth:.12,bevelEnabled:!1,curveSegments:12}),u);vt.rotation.x=-Math.PI/2,vt.position.set(X.x,0,X.z),vt.castShadow=!0,vt.receiveShadow=!0,n.add(vt);let y=L+.6;xt(ze,Me,.95,1,y-.02,y+.02,R);let k=[];for(let rt=ze;rt<=Me;rt+=2)k.push([rt,.475,y]);J(new ne(.05,.95,.05),R,k);let H=new ht({color:14104363,roughness:.6}),Y=[196.5,199.5,202.5,217.5,220.5,223.5].map(rt=>[rt,0,L+2.2]);J(new ne(.6,.38,1),H,Y.map(([rt,,bt])=>[rt,.19,bt])),J(new ne(.6,.08,1.2),H,Y.map(([rt,,bt])=>[rt,.42,bt])),J(new ne(.6,.6,.08),H,Y.map(([rt,,bt])=>[rt,.76,bt-.56]));let q=new ht({color:4160826,roughness:.9}),st=[198,204,216,222];J(new Ce(.5,.45,.6,8),u,st.map(rt=>[rt,.3,45.5])),J(new Ce(.05,.05,1.3,6),g,st.map(rt=>[rt,1.25,45.5])),J(new Fa(.55,2,7),q,st.map(rt=>[rt,2,45.5])),Mt(E.x0+6,E.x1-6,E.z1-4,E.z1-2),zt(E.x0+3,E.z1-3),zt(E.x1-3,E.z1-3),O(E.x0+4,E.z1-4),O(E.x1-4,E.z1-4)}{let E=gt(3,2),N=(H,Y,q)=>{let st=new fe(H,Y,q.length);q.forEach(([rt,bt,Ft,Rt=0,Dt=0],Gt)=>{C.setFromEuler(new ai(Rt,Dt,0,"YXZ")),F.compose(new D(rt,bt,Ft),C,G),st.setMatrixAt(Gt,F)}),st.castShadow=!0,st.receiveShadow=!0,n.add(st)},J=new ht({color:2961976,roughness:.5,metalness:.5}),it=new ht({color:1382170,roughness:.9}),mt=document.createElement("canvas");mt.width=256,mt.height=256;let nt=mt.getContext("2d");for(let H=0;H<8;H++)nt.fillStyle=["#b87f4c","#a8703f","#c08c57"][H%3],nt.fillRect(0,H*32,256,32);nt.fillStyle="rgba(60,35,15,0.35)";for(let H=0;H<8;H++)nt.fillRect(0,H*32,256,2),nt.fillRect(H*97%256,H*32,2,32);let z=new ve(mt);z.colorSpace=re;let at=new Lt(new He(13.5,9),new ht({map:z,roughness:.6}));at.rotation.x=-Math.PI/2,at.position.set(198.25,.1,16.5),at.receiveShadow=!0,n.add(at);let ft=new Lt(new He(12.5,2.4),new ht({color:15923193,metalness:.5,roughness:.06,envMapIntensity:2}));ft.position.set(198.25,1.9,11.56),n.add(ft);let Bt=new ht({color:5988712,roughness:.5,metalness:.6});N(new ne(12.5,.08,.5),Bt,[[198.25,.5,12.2],[198.25,1,12.2]]);let yt=[];for(let H=192.4;H<=204.2;H+=.42)yt.push([H,.63,12.2]),yt.push([H,1.13,12.2]);N(new ne(.36,.18,.18),it,yt);let kt=14.5,Yt=[193.2,195.7,198.2,200.7];N(new ne(.9,.22,2),J,Yt.map(H=>[H,.2,kt])),N(new ne(.78,.04,1.7),it,Yt.map(H=>[H,.33,kt+.05])),N(new ne(.1,1.2,.1),J,Yt.flatMap(H=>[[H-.36,.8,kt-1.1],[H+.36,.8,kt-1.1]])),N(new ne(.7,.4,.1),it,Yt.map(H=>[H,1.35,kt-1.1])),Yt.forEach(H=>Et(H-.5,H+.5,kt-1,kt+1,1.4));let le=[193.5,197,200.5];N(new ne(.4,.35,1),J,le.map(H=>[H,.18,18.6])),N(new ne(.5,.12,1.2),it,le.map(H=>[H,.5,18.6])),le.forEach(H=>Et(H-.3,H+.3,18,19.2,.6)),N(new ne(.1,2.4,.1),J,[[202.9,1.2,19.4],[204.1,1.2,19.4]]),N(new ne(.42,1.2,.24),it,[[203.5,.6,19.4]]),Et(202.6,204.4,19,19.8,2.4);let me=new Te({color:16769712});N(new ne(12.5,.1,.45),me,[[198.25,3.9,13],[198.25,3.9,20]]);let ce=[];for(let H of[193,198,203])for(let Y of[13.5,16.5,19.5])ce.push([H,3.985,Y,Math.PI/2,0]);N(new $r(.16,8),me,ce);let we=new Ts(16767398,30,16,2);we.position.set(198.25,3.4,16.5),n.add(we);let ue=new Lt(new He(14.5,3.4),new ht({color:3361114,roughness:.1,metalness:.3}));ue.position.set(198.5,2.5,22.04),n.add(ue),N(new ne(.1,3.4,.06),u,[191.8,194.8,197.8,200.8,203.8].map(H=>[H,2.5,22.07]));let Qe=new ht({color:9426672,roughness:.2});N(new Hn(ru(new Pe,1,.5,8)),Qe,[[203,.096,31,-Math.PI/2,0],[217,.096,31,-Math.PI/2,0]]),N(new ne(27.6,.01,.1),new ht({color:15267064,roughness:.4}),[29,31,33].map(H=>[210,.095,H]));let sn=new Lt(new ne(28,.85,.02),new ht({color:13625845,transparent:!0,opacity:.22,roughness:.05,metalness:.2}));sn.position.set(210,.52,35.6),n.add(sn);let ze=document.createElement("canvas");ze.width=ze.height=512;let Me=ze.getContext("2d");Me.fillStyle="#d8c7a4",Me.fillRect(0,0,512,512);let Oe=(H,Y,q)=>{Me.beginPath();for(let st=0;st<16;st++){let rt=Math.PI/2+st/16*Math.PI*2,bt=st%2===0?H:Y,Ft=256+Math.cos(rt)*bt,Rt=256+Math.sin(rt)*bt;st===0?Me.moveTo(Ft,Rt):Me.lineTo(Ft,Rt)}Me.closePath(),q?Me.fill():Me.stroke()};Me.fillStyle="#c9ad84",Oe(250,150,!0),Me.strokeStyle="#7a5a3a",Me.lineWidth=8,Oe(250,150,!1),Oe(190,114,!1),Me.fillStyle="#b08a5e",Oe(120,72,!0);let L=new ve(ze);L.colorSpace=re,L.repeat.set(1/7.2,1/7.2),L.offset.set(.5,.5);let X=new Lt(new Hn(ru(new Pe,3.6,2.16,8)),new ht({map:L,roughness:.7}));X.rotation.x=-Math.PI/2,X.position.set(210,.075,41),X.receiveShadow=!0,n.add(X);let dt=[[192.3,39.5],[228.3,39.5],[195.5,43.5],[224.5,43.5]];N(new Ce(.18,.28,6,8),new ht({color:9071178,roughness:.9}),dt.map(([H,Y])=>[H,3,Y]));let ut=[];for(let[H,Y]of dt)for(let q=0;q<7;q++){let st=q/7*Math.PI*2,rt=.5,bt=Math.cos(rt)*Math.sin(st),Ft=-Math.sin(rt),Rt=Math.cos(rt)*Math.cos(st);ut.push([H+bt*1.6,6.2+Ft*1.6,Y+Rt*1.6,rt,st])}let vt=new Pe;vt.moveTo(0,-1.6),vt.bezierCurveTo(.45,-.7,.45,.7,0,1.6),vt.bezierCurveTo(-.45,.7,-.45,-.7,0,-1.6);let y=new Hn(vt);y.rotateX(-Math.PI/2),N(y,new ht({color:4160826,roughness:.8,side:ye}),ut);let k=new ht({color:3107636,roughness:.9});N(new ne(.8,.9,8.5),k,[[190.8,.45,31]]),N(new ne(32,.9,.8),k,[[210,.45,47.6]])}let Ct=[[5,6,26],[5,7,28],[3,9,26],[4,6,28],[1,9,28],[1,7,26],[2,8,26],[3,8,28],[4,8,26]],be=[[3,1],[2,1],[1,2],[1,3],[1,4],[4,5],[5,5],[4,4],[4,3],[4,2],[3,3],[2,3]],he=(E,N)=>Ct.find(([J,it])=>J===E&&it===N),se=(E,N)=>be.some(([J,it])=>J===E&&it===N);{let E=gt(4,0);Tt(270-1.2,270+1.2,ot.z0+ot.t+4,E.z1),Mt(E.x0,E.x1,E.z0,E.z1),n.add(nu(xo(new Pe,3.5,8,Math.PI/8),{x:270,y:.11,z:E.z0+24}));let N=xo(new Pe,3.9,8,Math.PI/8);N.holes.push(xo(new ci,3.5,8,Math.PI/8));let J=new Lt(new yn(N,{depth:.3,bevelEnabled:!1}),u);J.rotation.x=-Math.PI/2,J.position.set(270,0,E.z0+24),J.castShadow=!0,J.receiveShadow=!0,n.add(J),zt(E.x0+5,E.z0+9),zt(E.x1-5,E.z0+9),zt(E.x0+5,E.z1-5),zt(E.x1-5,E.z1-5),O(265,E.z0+6),O(275,E.z0+6)}{let E=gt(1,10);Mt(E.x0,E.x1,E.z0,E.z1),Tt(90-1.2,90+1.2,E.z0,ot.z1-ot.t-4),zt(E.x0+5,E.z0+5),zt(E.x1-5,E.z0+5),zt(E.x0+5,E.z1-5),zt(E.x1-5,E.z1-5),O(E.x1-2,E.z1-2)}{let E=gt(4,7);Tt(E.x0+4,E.x1-4,E.z0+4,E.z1-4),zt(E.x0+3,E.z1-3),zt(E.x1-3,E.z1-3),O(E.x0+2,E.z0+2)}{let E=gt(2,9);S(E.x0+12,E.x0+28,E.z0+10,E.z0+22),zt(E.x0+4,E.z0+4),zt(E.x1-4,E.z1-4),zt(E.x1-4,E.z0+4),O(E.x0+2,E.z1-2),O(E.x1-2,E.z0+2)}{let E=gt(5,0);Pt(E.x0+2,E.x1-2,E.z0+2,E.z1-2,12,u,!0),O(E.x0+1,E.z1-1)}{let E=gt(5,9);Pt(E.x0+2,E.x1-2,E.z0+2,E.z0+26,9,W,!1),Mt(E.x0,E.x1,E.z0+27,E.z1),zt(E.x0+4,E.z1-4),zt(E.x1-4,E.z1-4),O(E.x0+2,E.z1-2)}{let E=gt(5,8);Pt(E.x0+6,E.x1-6,E.z0+6,E.z1-6,8,u,!1),O(E.x1-2,E.z1-2)}for(let[E,N]of[[[1,5],[2,5]],[[1,6],[2,6]],[[3,5],[3,6]]]){let J=gt(...E),it=gt(...N),mt=Math.min(J.x0,it.x0)+8,nt=Math.max(J.x1,it.x1)-8,z=Math.min(J.z0,it.z0)+8,at=Math.max(J.z1,it.z1)-8,ft=[26,27,28][(E[0]+E[1])%3];Ot(mt,nt,z,at,ft*3.1,{floors:ft}),zt(J.x0+4,J.z0+4),O(J.x0+2,J.z1-2)}let Kt=new Set(["1,0","2,0","3,0","2,10","2,4","3,2","3,4","4,0","1,10","4,7","2,9","4,9","5,0","5,9","5,8","1,5","2,5","1,6","2,6","3,5","3,6"]);for(let[E,N]of ou){if(Kt.has(`${E},${N}`))continue;let J=gt(E,N),it=he(E,N);if(it||se(E,N)){let mt=it?it[2]:[26,27,28][(E+N)%3];Ot(J.x0+8,J.x1-8,J.z0+8,J.z1-8,mt*3.1,{floors:mt}),zt(J.x0+4,J.z0+4),zt(J.x1-4,J.z1-4),O(J.x0+2,J.z1-2)}else zt(J.x0+5,J.z0+5),zt(J.x1-5,J.z1-5),O(J.x0+2,J.z1-2)}{let E=gt(4,9),N=(E.x0+E.x1)/2,J=E.z0+9.94,it=J+20.12;Z(N-1.52,N+1.52,J,it,new ht({color:14073996,roughness:1}),.07);for(let mt of[J+1.22,it-1.22])Z(N-1.6,N+1.6,mt-.04,mt+.04,P,.08);zt(E.x0+5,E.z0+5),zt(E.x1-5,E.z1-5),O(E.x0+2,E.z1-2)}{let E={"C-1":[[3,1]],"C-2":[[2,1]],"C-3":[[1,2]],"C-4":[[1,3]],"C-5":[[1,4]],"C-6":[[1,5],[2,5]],"C-7":[[1,6],[2,6]],"C-8":[[3,5],[3,6]],"C-9":[[4,5]],"C-10":[[5,5]],"C-11":[[4,4]],"C-12":[[4,3]],"C-13":[[4,2]],"C-14":[[3,3]],"C-15":[[2,3]],"P-1":[[4,8]],"P-2":[[3,8]],"P-3":[[2,8]],"P-4":[[1,7]],"P-5":[[1,9]],"P-6":[[3,9]],"P-7":[[4,6]],"P-8":[[5,6]],"P-9":[[5,7]]},N=new ht({color:4086382,roughness:.15,metalness:.3}),J=new ht({color:11570490,roughness:.4,metalness:.6});for(let[it,mt]of Object.entries(E)){let nt=mt.map(([Me,Oe])=>gt(Me,Oe)),z=Math.min(...nt.map(Me=>Me.x0))+8,at=Math.max(...nt.map(Me=>Me.x1))-8,ft=Math.max(...nt.map(Me=>Me.z1))-8,Bt=(z+at)/2,yt=ft+2.5,kt=new Lt(new ne(14,6.4,5),N);kt.position.set(Bt,3.2,yt),kt.castShadow=!0,kt.receiveShadow=!0,n.add(kt),Et(Bt-7,Bt+7,ft,ft+5,6.4);for(let Me of[-6.4,6.4]){let Oe=new Lt(new Ce(.4,.4,6.8,10),u);Oe.position.set(Bt+Me,3.4,yt+2.2),Oe.castShadow=!0,n.add(Oe)}let Yt=new Lt(new ne(15,.5,6),u);Yt.position.set(Bt,7.05,yt+.5),Yt.castShadow=!0,Yt.receiveShadow=!0,n.add(Yt);let le=Bt+9.2,me=new Lt(new Ce(.07,.07,3.5,6),R);me.position.set(le,1.75,yt),me.castShadow=!0,n.add(me);let ce=new Lt(new ne(2.6,.06,.06),R);ce.position.set(le+1.3,3.47,yt),n.add(ce);let we=document.createElement("canvas");we.width=512,we.height=192;let ue=we.getContext("2d");ue.fillStyle="#1b1f25",ue.fillRect(0,0,512,192),ue.strokeStyle="#e9c46a",ue.lineWidth=10,ue.strokeRect(5,5,502,182),ue.fillStyle="#d9d2bf",ue.textAlign="center",ue.textBaseline="middle",ue.font="bold 34px sans-serif",ue.fillText(it[0]==="C"?"CARNESIA":"PAEONIA",256,56),ue.fillStyle="#ffffff",ue.font="bold 84px sans-serif",ue.fillText(it,256,130);let Qe=new ve(we);Qe.colorSpace=re;let sn=new ht({map:Qe,roughness:.5}),ze=new Lt(new ne(2.4,.9,.08),[J,J,J,J,sn,sn]);ze.position.set(le+1.2,2.95,yt),ze.castShadow=!0,n.add(ze)}}if(qt.length){let E=qt.length,N=new fe(new Ce(.07,.09,4.2,6),R,E),J=new fe(new ne(.8,.18,.35),d,E);qt.forEach(([it,mt],nt)=>{F.makeTranslation(it,2.1,mt),N.setMatrixAt(nt,F),F.makeTranslation(it,4.3,mt),J.setMatrixAt(nt,F)}),N.castShadow=!0,J.castShadow=!0,n.add(N,J)}}var Ac=7.3,X1=3.2,q1=.3,K1=20;function J1(){let n=new Ce(q1,X1,Ac,K1,1,!0);n.translate(0,Ac/2,0);let t=n.attributes.position,e=new Float32Array(t.count*4);for(let i=0;i<t.count;i++){let s=Math.min(1,Math.max(0,t.getY(i)/Ac));e[i*4]=1,e[i*4+1]=.85,e[i*4+2]=.55,e[i*4+3]=.5*s*s}return n.setAttribute("color",new Le(e,4)),n}function j1(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,230,170,1)"),e.addColorStop(.2,"rgba(255,200,120,0.6)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new ve(n);return i.colorSpace=re,i}function Bp(n,t){let e=Math.max(1,t.length),i=new Te({vertexColors:!0,transparent:!0,opacity:0,blending:xs,depthWrite:!1,side:Xe}),s=new Te({map:j1(),transparent:!0,opacity:0,blending:xs,depthWrite:!1}),r=new fe(J1(),i,e),o=new fe(new He(2.6,2.6),s,e);o.instanceMatrix.setUsage(Wa),r.frustumCulled=o.frustumCulled=!1,r.count=o.count=t.length,r.visible=o.visible=!1;let a=new hn;t.forEach(([l,h,f],d)=>{a.position.set(l,h,f),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,n.add(r,o);let c=t.map(([l,h,f])=>new D(l,h+Ac,f));return{setNight(l){i.opacity=.9*l,s.opacity=l,r.visible=o.visible=l>.02},draw(l){o.visible&&(c.forEach((h,f)=>{a.position.copy(h),a.lookAt(l.position),a.updateMatrix(),o.setMatrixAt(f,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}var Mo=class n extends Lt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new cn;let i=this,s=e.color!==void 0?new It(e.color):new It(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ti,f=new D,d=new D,u=new D,p=new ee,g=new D(0,0,-1),A=new Be,m=new D,x=new D,v=new Be,_=new ee,T=this.camera,P=new ln(r,o,{samples:l,type:Tn}),M=new Ze({name:c.name!==void 0?c.name:"unspecified",uniforms:yi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=P.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=_,this.material=M,this.onBeforeRender=function(R,w,b){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(b.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,u),m.dot(f)>0)return;m.reflect(f).negate(),m.add(d),p.extractRotation(b.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(u),x.subVectors(d,g),x.reflect(f).negate(),x.add(d),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(f),T.lookAt(x),T.far=b.far,T.updateMatrixWorld(),T.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(T.matrixWorldInverse),A.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=T.projectionMatrix;v.x=(Math.sign(A.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(A.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],A.multiplyScalar(2/A.dot(v)),I.elements[2]=A.x,I.elements[6]=A.y,I.elements[10]=A.z+1-a,I.elements[14]=A.w,i.visible=!1;let W=R.getRenderTarget(),$=R.xr.enabled,U=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(P),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(w,T),R.xr.enabled=$,R.shadowMap.autoUpdate=U,R.setRenderTarget(W);let F=b.viewport;F!==void 0&&R.state.viewport(F),i.visible=!0},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),i.material.dispose()}}};Mo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var pc=16,Lp=2.4,Z1=.03,$1={name:"WetPuddle",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},opacity:{value:0},time:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float fade;
    varying vec4 vUv;
    varying float vFade;
    varying vec2 vXZ;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vFade = fade;
      vXZ = (modelMatrix * vec4(position, 1.0)).xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float opacity;
    uniform float time;
    varying vec4 vUv;
    varying float vFade;
    varying vec2 vXZ;
    ${eu}
    void main() {
      vec2 ws = waterSlope(vXZ, time);
      vec4 uv = vUv;
      uv.xy += ws * 0.06 * uv.w;   // a small push of the reflection by the waves' slope
      vec4 base = texture2DProj(tDiffuse, uv);
      gl_FragColor = vec4(base.rgb * color, vFade * opacity);
    }`};function Dp(n,t){let e=[],i=[],s=[];t.forEach(([l,h])=>{let f=e.length/3;e.push(l,-h,0),i.push(1);for(let d=0;d<pc;d++){let u=d/pc*Math.PI*2;e.push(l+Math.cos(u)*Lp,-h+Math.sin(u)*Lp,0),i.push(0)}for(let d=0;d<pc;d++)s.push(f,f+1+d,f+1+(d+1)%pc)});let r=new pe;r.setAttribute("position",new Jt(e,3)),r.setAttribute("fade",new Jt(i,1)),r.setIndex(s);let o=new Mo(r,{textureWidth:512,textureHeight:512,multisample:0,color:10465988,clipBias:.003,shader:$1});o.rotation.x=-Math.PI/2,o.position.y=Z1,o.material.transparent=!0,o.material.depthWrite=!1,o.material.side=ye,o.visible=!1,n.add(o);let a=0,c=o.onBeforeRender;return o.onBeforeRender=function(l,h,f){o.material.uniforms.time.value=vo.value,a++&1||c.call(this,l,h,f)},{setNight(l){o.visible=l>.02,o.material.uniforms.opacity.value=.75*l}}}function Up(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new pe,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Ip(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][d]);let p=Ip(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Ip(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new Le(o,e,i);return s!==void 0&&(c.gpuType=s),c}var au=new D(0,1,0);function tb(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function zp(n,t,e=3,i=1){let s=tb(n),r=[],o=(a,c,l,h,f,d)=>{let u=new Ce(f,h,l,10,1,!0);if(u.translate(0,l/2,0),u.applyMatrix4(new ee().compose(a,new _e().setFromUnitVectors(au,c),new D(1,1,1))),r.push(u.toNonIndexed()),d===0||l<.35)return;let p=2+Math.floor(s()*2);for(let g=0;g<p;g++){let A=.45+.55*s(),m=a.clone().addScaledVector(c,l*A),x=new D(s()-.5,s()-.5,s()-.5).cross(c);x.lengthSq()<1e-6&&(x=new D(1,0,0).cross(c)),x.normalize();let v=c.clone().applyAxisAngle(x,.35+.5*s()).lerp(au,.12).normalize(),T=(h+(f-h)*A)*.7;o(m,v,l*(.6+.2*s()),T,T*.55,d-1)}};return o(new D(0,0,0),au,t,.3*i,.22*i,e),Up(r)}var nn=1024,Ke=512;function eb(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Fp(){let n=document.createElement("canvas");return n.width=n.height=nn,n}function lu(n,t,e,i){let s=[n],r=[t];n-e<0&&s.push(n+nn),n+e>nn&&s.push(n-nn),t-e<0&&r.push(t+nn),t+e>nn&&r.push(t-nn);for(let o of s)for(let a of r)i(o,a)}var Hp=(n,t)=>`rgba(${Math.round(n[0])},${Math.round(n[1])},${Math.round(n[2])},${t})`;function cu(n,t,e,i,s,r){lu(t,e,i,(o,a)=>{let c=n.createRadialGradient(o,a,0,o,a,i);c.addColorStop(0,Hp(s,r)),c.addColorStop(1,Hp(s,0)),n.fillStyle=c,n.fillRect(o-i,a-i,i*2,i*2)})}function nb(n){let t=document.createElement("canvas");t.width=t.height=Ke;let e=t.getContext("2d");e.drawImage(n,0,0,Ke,Ke);let i=e.getImageData(0,0,Ke,Ke).data,s=new Float32Array(Ke*Ke);for(let r=0;r<Ke*Ke;r++)s[r]=(.3*i[r*4]+.59*i[r*4+1]+.11*i[r*4+2])/255;return s}function ib(n,t){let e=document.createElement("canvas");e.width=e.height=Ke;let i=e.getContext("2d"),s=i.createImageData(Ke,Ke),r=(o,a)=>n[(a+Ke)%Ke*Ke+(o+Ke)%Ke];for(let o=0;o<Ke;o++)for(let a=0;a<Ke;a++){let c=-(r(a+1,o)-r(a-1,o))*t,l=(r(a,o+1)-r(a,o-1))*t,h=Math.hypot(c,l,1),f=(o*Ke+a)*4;s.data[f]=(c/h*.5+.5)*255,s.data[f+1]=(l/h*.5+.5)*255,s.data[f+2]=(1/h*.5+.5)*255,s.data[f+3]=255}return i.putImageData(s,0,0),e}function sb(n,t){let e=eb(41);n.fillStyle="rgb(74,78,85)",n.fillRect(0,0,nn,nn);for(let s=0;s<70;s++)cu(n,e()*nn,e()*nn,40+e()*140,e()<.5?[40,43,48]:[100,104,110],.18+e()*.12);let i=[];for(let s=0;s<12;s++){let r=e()*nn,o=e()*nn,a=30+e()*50;i.push([r,o,a]),cu(n,r,o,a,[22,24,28],.5)}for(let s=0;s<9e3;s++){let r=60+e()*90,o=1+e()*3;n.fillStyle=`rgb(${r},${r},${r})`,lu(e()*nn,e()*nn,o,(a,c)=>{n.beginPath(),n.arc(a,c,o,0,Math.PI*2),n.fill()})}t.fillStyle="rgb(224,224,224)",t.fillRect(0,0,nn,nn);for(let[s,r,o]of i)cu(t,s,r,o*1.5,[90,90,90],.9);for(let s=0;s<4e3;s++){let r=200+e()*55;t.fillStyle=`rgb(${r},${r},${r})`,lu(e()*nn,e()*nn,2,(o,a)=>t.fillRect(o-1.5,a-1.5,3,3))}}var rb={asphalt:[sb,4]};function Np(n,t,e){let[i,s]=rb[n],r=Fp(),o=Fp();i(r.getContext("2d"),o.getContext("2d"));let a=new ve(r);a.colorSpace=re;let c=new ve(ib(nb(r),s)),l=new ve(o);for(let h of[a,c,l])h.wrapS=h.wrapT=vn,h.repeat.set(t,e),h.anisotropy=16;return{map:a,normalMap:c,roughnessMap:l}}var ab=60,mc=440;var Wp=13228259,Yn={lampMat:null,shopGlowMat:null},Ne={L:null};function Xn(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=[],Pn=[],Op=[15919832,13220250,10135218,11885130,14275267,14926723,9417640,10978682,7307153],kp=[16777215,15984860,15127485],Gp={old:[["old",.35],["shopping",.2],["house",.2],["apartment",.25]],core:[["office",.45],["hotel",.15],["shopping",.15],["apartment",.25]],market:[["shopping",.3],["old",.15],["apartment",.35],["house",.2]],residential:[["house",.4],["apartment",.5],["shopping",.1]],industrial:[["industrial",.6],["old",.2],["shopping",.2]]};function Vp(n,t,e=1,i=1){let s=document.createElement("canvas");s.width=s.height=n,t(s.getContext("2d"),n);let r=new ve(s);return r.wrapS=r.wrapT=vn,r.repeat.set(e,i),r.colorSpace=re,r.anisotropy=16,r}function cb(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function lb(n,t){let s=new He(1200,1200,240,240);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let a=0;a<r.count;a++)r.setY(a,Zt(r.getX(a),r.getZ(a)));s.computeVertexNormals();let o=new Lt(s,t);o.receiveShadow=!0,n.add(o)}function Yp(n){let t=cA();Ne.L=t;let e=Xn(20260612),i=new ne(1,1,1),s=new ee,r=new ee,o=new D(0,1,0),a=(L,X,dt)=>{let ut=Math.cos(L.a),vt=Math.sin(L.a);return{x:L.wx+X*ut-dt*vt,z:L.wz+X*vt+dt*ut}},c=(L,X,dt,ut,vt,y,k,H=!0)=>{let Y=new Lt(i,k);return Y.scale.set(dt-X,y,vt-ut),Y.position.set((X+dt)/2,y/2,(ut+vt)/2),Y.castShadow=H,Y.receiveShadow=!0,L.add(Y),Y},l=(L,X,dt,ut,vt,y)=>{let k=(X+dt)/2,H=(ut+vt)/2,Y=a(L,k,H),q=[a(L,X,ut),a(L,dt,ut),a(L,dt,vt),a(L,X,vt)],st=q.map(bt=>bt.x),rt=q.map(bt=>bt.z);Rn.push({cx:Y.x,cz:Y.z,hu:(dt-X)/2,hv:(vt-ut)/2,a:L.a,h:y,x0:Math.min(...st),x1:Math.max(...st),z0:Math.min(...rt),z1:Math.max(...rt)})},h=Np("asphalt",1,1),f=Vp(128,(L,X)=>{L.fillStyle="#ffffff",L.fillRect(0,0,X,X),L.fillStyle="#c9c9c9",L.fillRect(0,X-6,X,6);let dt=26,ut=22,vt=76,y=62,k=L.createLinearGradient(0,ut,0,ut+y);k.addColorStop(0,"#3e5a72"),k.addColorStop(1,"#16222e"),L.fillStyle="#e8e8e8",L.fillRect(dt-4,ut-4,vt+8,y+8),L.fillStyle=k,L.fillRect(dt,ut,vt,y),L.fillStyle="rgba(255,255,255,0.18)",L.fillRect(dt+6,ut+4,18,y-8),L.fillStyle="#d9d9d9",L.fillRect(dt-6,ut+y+4,vt+12,4)},1,1),{ground:d,grass:u}=bA(t),p=new ht({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1}),g=new Te({color:15913546}),A=Uh(new ht({color:7031339,roughness:1})),m=[3112250,4033087,2780724].map(L=>new ht({color:L,roughness:.9,flatShading:!0})),x=new ht({color:16053492,roughness:.7}),v=new ht({color:13840175,roughness:.6}),_=new ht({color:2902622,roughness:.2,metalness:.3}),T=new ht({color:15527148,roughness:.9}),P=new ht({color:13883355,roughness:.8}),M=new ht({color:15722194,roughness:.75}),R=new ht({color:9076595,roughness:.8}),w=new ht({color:15328474,roughness:.35}),b=new ht({color:15854296,roughness:.6}),I=document.createElement("canvas");I.width=256,I.height=128;let W=I.getContext("2d");W.fillStyle="#ffffff",W.fillRect(0,6,256,14),W.fillRect(0,106,256,14);for(let L=4;L<256;L+=16)W.fillRect(L,20,5,86);let $=new ve(I);$.colorSpace=re;let U=new ht({map:$,alphaTest:.5,side:ye,roughness:.6}),F=new ht({color:10508346,roughness:.7});lb(n,d);let C=uA(n,t,{asphalt:p,kerb:P,paint:g,zebra:T});ip(n,t);let V=C.lampSpots.filter(([L,X])=>t.inside(L,X,0));V.forEach(([L,X])=>Pn.push({x:L,z:X,r:.25}));let G=new fe(new Ce(.1,.14,7.5,16),new ht({color:3817286,roughness:.5,metalness:.6}),Math.max(1,V.length)),Q=new ht({color:16774358,emissive:16771504,emissiveIntensity:.4});Yn.lampMat=Q;let K=new fe(new ne(.8,.18,.35),Q,Math.max(1,V.length));V.forEach(([L,X],dt)=>{let ut=Zt(L,X);s.makeTranslation(L,ut+3.75,X),G.setMatrixAt(dt,s),s.makeTranslation(L,ut+7.3,X),K.setMatrixAt(dt,s)}),G.castShadow=!0,K.castShadow=!0,n.add(G,K),Yn.lampBeams=Bp(n,V.map(([L,X])=>[L,Zt(L,X),X])),Yn.puddles=Dp(n,V.filter(([L,X])=>Zt(L,X)===0));let j=document.createElement("canvas");j.width=j.height=128;let lt=j.getContext("2d"),Z=lt.createRadialGradient(64,64,0,64,64,64);Z.addColorStop(0,"rgba(255,214,150,1)"),Z.addColorStop(.5,"rgba(255,200,120,0.35)"),Z.addColorStop(1,"rgba(255,200,120,0)"),lt.fillStyle=Z,lt.fillRect(0,0,128,128);let ct=new ve(j);ct.colorSpace=re;let xt=new Te({map:ct,transparent:!0,depthWrite:!1,blending:xs,opacity:0});Yn.poolMat=xt;let Et=new He(1,1);Et.rotateX(-Math.PI/2);let Mt=new fe(Et,xt,Math.max(1,V.length));V.forEach(([L,X],dt)=>{s.compose(new D(L,Zt(L,X)+.07,X),new _e,new D(14,1,14)),Mt.setMatrixAt(dt,s)}),n.add(Mt);let Tt={neem:[],cone:[],umbrella:[]};Rp(n,{STEP:ab,INSET:10,solids:Rn,trees:Pn,TREE:Tt,addBox:(L,X,dt,ut,vt,y,k=!0)=>{let H=new Lt(i,y);return H.scale.set(X-L,vt,ut-dt),H.position.set((L+X)/2,vt/2,(dt+ut)/2),H.castShadow=k,H.receiveShadow=!0,n.add(H),H},tiled:cb,facade:f,grassMat:u,glassDark:_,lampMat:Q});for(let[L,X]of C.treeSpots){if(!t.inside(L,X,4))continue;let dt=e();Tt[dt<.5?"neem":dt<.8?"cone":"umbrella"].push([L,X]),Pn.push({x:L,z:X,r:.5})}let zt=new ht({color:16742938,roughness:.8,side:ye}),Ut={tanks:[],acs:[],signs:[],stalls:[]},qt=[],O=[],gt=[],At=[],Pt=[],pt=[],Wt=(L,X,dt,ut,vt)=>{for(let y of[-L.hv,L.hv]){let k=a(L,0,y+Math.sign(y)*(ut/2-.02));vt.push([k.x,X,k.z,-L.a,2*L.hu,dt,ut])}for(let y of[-L.hu,L.hu]){let k=a(L,y+Math.sign(y)*(ut/2-.02),0);vt.push([k.x,X,k.z,Math.PI/2-L.a,2*L.hv,dt,ut])}},Ot=[],B=[],S=(L,X,dt,ut,vt,y,k,H,Y)=>{let q=a(L,X,dt);Ot.push([q.x,ut,q.z,vt,y,k,H,Y])},et={front:(L,X,dt)=>a(L,X,-L.hv-dt),back:(L,X,dt)=>a(L,X,L.hv+dt),left:(L,X,dt)=>a(L,-L.hu-dt,X),right:(L,X,dt)=>a(L,L.hu+dt,X)},ot=(L,X,dt,ut,vt,y,k,H,Y)=>{let q=et[X](L,dt,ut),st=X==="front"||X==="back";Pt.push([q.x,vt,q.z,st?-L.a:Math.PI/2-L.a,y,k,H,Y])},St=[11840926,10854289,12893613],wt=[3883592,3093819,3883592],Qt=(L,X,dt,ut,vt,y,k)=>{let H=St[Math.floor(k()*St.length)],Y=wt[Math.floor(k()*wt.length)];ot(L,X,dt,y/2,ut,vt,.2,y,H),ot(L,X,dt-vt/2+.05,y/2,ut+.55,.1,.9,y,H),ot(L,X,dt+vt/2-.05,y/2,ut+.55,.1,.9,y,H),ot(L,X,dt-vt*.3,y*.35,ut-.21,.22,.22,y*.7,H),ot(L,X,dt+vt*.3,y*.35,ut-.21,.22,.22,y*.7,H),Kt.shadeFace(L,X,dt-vt/2,dt+vt/2,ut-L.base+.1,ut-L.base+.9,.4,0);let q=et[X](L,dt,y-.04),st=X==="front"||X==="back";pt.push([q.x,ut+.55,q.z,st?-L.a:Math.PI/2-L.a,vt,.9,Y])},Ht=(L,X,dt,ut)=>{for(let vt of[-1,1])for(let y of[-1,1]){let k=a(L,vt*L.hu,y*L.hv);Pt.push([k.x,(X+dt)/2,k.z,-L.a,.8,dt-X,.8,ut])}},Vt=(L,X,dt,ut,vt,y=!1)=>{let{hu:k,hv:H}=X,Y=X.base+ut;if(dt==="apartment"&&vt()<.3){let bt=(vt()*2-1)*(k-3.2);y||mo(L,bt-2,bt+2,-H-1.2,-H,0,ut-.5,se.styles.barePlaster,16777215,.85)}if(vt()<(dt==="old"?.4:.35)){B.push([X.wx,Y,X.wz,-X.a-Math.PI/2,2*H,Math.min(4,H*.5),2*k]);return}let q=.35,st=.9,rt=13222580;if(dt==="apartment"&&(S(X,0,H-q/2,Y+st/2,-X.a,2*k,st,q,rt),S(X,0,-H+q/2,Y+st/2,-X.a,2*k,st,q,rt),S(X,k-q/2,0,Y+st/2,Math.PI/2-X.a,2*H,st,q,rt),S(X,-k+q/2,0,Y+st/2,Math.PI/2-X.a,2*H,st,q,rt)),vt()<.5){let bt=(vt()*2-1)*(k-3),Ft=(vt()*2-1)*(H-3);S(X,bt,Ft,Y+1.3,-X.a,2.6,2.6,2.6,14275267)}dt==="apartment"&&ut>=24&&vt()<.5&&S(X,0,0,Y+2.5,-X.a,Math.max(2,2*k-7),5,Math.max(2,2*H-7),13617078)},$t=[12597547,3050327,15105570,2912176,15921906],ae=[["SHARMA MEDICAL","#c62828","#ffffff"],["GUPTA SWEETS","#ef6c00","#4e1d00"],["NEW STAR TAILORS","#2e7d32","#ffffff"],["MOBILE & REPAIR","#1565c0","#ffffff"],["KRISHNA DHABA","#f9a825","#3e2000"],["SHIV CHAI","#5d4037","#ffd54f"],["PHOTOSTAT","#f5f5f5","#111111"],["HAIR CUT SALON","#6a1b9a","#ffffff"],["COMPUTER CLASSES","#00838f","#ffffff"],["DR. AGARWAL CLINIC","#ffffff","#1565c0"]],Ct=(L,X,dt)=>{let ut=document.createElement("canvas");ut.width=512,ut.height=180;let vt=ut.getContext("2d");vt.fillStyle=X,vt.fillRect(0,0,512,180),vt.fillStyle=dt,vt.textAlign="center",vt.textBaseline="middle";let y=96;for(vt.font=`bold ${y}px sans-serif`;vt.measureText(L).width>480&&y>24;)y-=4,vt.font=`bold ${y}px sans-serif`;vt.fillText(L,256,92);let k=new ve(ut);return k.colorSpace=re,k},be=L=>{let X=he(L);c(X,-7.5,7.5,-7.5,7.5,.8,w),c(X,-3.5,3.5,6,8.5,.4,w),c(X,-5,5,-5,5,5,M),l(L,-5,5,-5,5,L.base+5);for(let y=0;y<8;y++){let k=y*Math.PI/4,H=Math.cos(k)*6.4,Y=Math.sin(k)*6.4,q=new Lt(new Ce(.4,.45,5.5,10),b);q.position.set(H,2.75,Y),q.castShadow=!0,X.add(q);let st=a(L,H,Y);Pn.push({x:st.x,z:st.z,r:.5})}let dt=new Lt(new Cn(4.2,28,14,0,Math.PI*2,0,Math.PI/2),M);dt.position.set(0,5,0),dt.castShadow=!0,X.add(dt);let ut=new Lt(new Ce(.05,.05,3,6),R);ut.position.set(0,10.7,0),X.add(ut);let vt=new Lt(new He(1.4,.9),zt);vt.position.set(.75,11.6,0),X.add(vt)},he=L=>{let X=new fn;return X.position.set(L.wx,L.base,L.wz),X.rotation.y=-L.a,n.add(X),X},se=Ep(f);se.styles=gp();let Kt=xp(se.styles);se.walls=Kt;let E=Xn(5150),N=Xn(7331),J=Xn(4417);for(let L of t.lots){let X=Math.cos(L.a),dt=Math.sin(L.a);L.wx=L.ox+L.cu*X-L.cv*dt,L.wz=L.oz+L.cu*dt+L.cv*X;let ut=[[-L.hu,-L.hv],[L.hu,-L.hv],[L.hu,L.hv],[-L.hu,L.hv]].map(([vt,y])=>a(L,vt,y));L.base=Math.min(Zt(L.wx,L.wz),...ut.map(vt=>Zt(vt.x,vt.z)))}for(let L of t.lots){if(L.kind==="hospital"){let Rt=he(L),Dt=en.half;c(Rt,-Dt,Dt,-Dt,Dt,en.h,x),c(Rt,-2,2,-Dt-.25,-Dt+.05,3,v,!1),c(Rt,-.8,.8,-Dt-.3,-Dt+.1,6,v,!1),l(L,-Dt,Dt,-Dt,Dt,L.base+en.h);continue}if(L.kind==="temple"){be(L);continue}if(L.park){let Rt=he(L),Dt=new He(L.hu*2,L.hv*2,Math.ceil(L.hu),Math.ceil(L.hv));Dt.rotateX(-Math.PI/2);let Gt=Dt.attributes.position;for(let te=0;te<Gt.count;te++){let jt=a(L,Gt.getX(te),Gt.getZ(te));Gt.setY(te,Zt(jt.x,jt.z)-L.base+.04)}Dt.computeVertexNormals();let oe=new Lt(Dt,u);oe.receiveShadow=!0,Rt.add(oe),sc([[-L.hu,-L.hv],[L.hu,-L.hv],[L.hu,L.hv],[-L.hu,L.hv]].map(([te,jt])=>{let Ee=a(L,te,jt);return[Ee.x,Ee.z]}));for(let te=0;te<7;te++){let jt=(e()*2-1)*(L.hu-3),Ee=(e()*2-1)*(L.hv-3),de=a(L,jt,Ee);Tt.neem.push([de.x,de.z]),Pn.push({x:de.x,z:de.z,r:.5})}continue}let X=Gp[L.district]||Gp.residential,dt=e(),ut=X[X.length-1][0],vt=0;for(let[Rt,Dt]of X)if(vt+=Dt,dt<vt){ut=Rt;break}let y=L.hu,k=L.hv,H=ut==="house"?6+Math.floor(e()*3)*1.5:ut==="office"?36+Math.floor(e()*5)*6:ut==="hotel"?24+Math.floor(e()*3)*3:ut==="shopping"?10+Math.floor(e()*2)*2:ut==="industrial"?7+Math.floor(e()*2)*1.5:ut==="old"?13+Math.floor(e()*2)*3:8+Math.floor(e()*9)*4,Y=he(L),q=[0,-1],st=ut==="apartment"&&H>=24&&y>5&&k>5&&J()<.5,rt=st?Ge*Math.floor((H-2*Ge)/Ge):H,bt=st?{...L,hu:y-2.2,hv:k-2.2}:L;if(ut!=="house"&&ut!=="apartment"){if(yp(Y,se,ut,{x0:-y,x1:y,z0:-k,z1:k,h:H,front:q},E),ut==="hotel"||ut==="old")for(let Rt=1;Rt*Ge<H-1;Rt++)Wt(L,L.base+Rt*Ge,.22,.3,gt);ut==="hotel"&&Wt(L,L.base+H-.45,.9,.36,At)}else{let Rt=Op[Math.floor(e()*Op.length)],Dt=N()<.4,Gt=Dt?kp[Math.floor(N()*kp.length)]:Rt,oe={nU:Math.max(1,Math.floor(2*y/4)),nV:Math.max(1,Math.floor(2*k/4))};if(Kt.body(L,y,k,0,rt,Dt?"brick":"plaster",Gt,J,oe),st&&Kt.body(L,bt.hu,bt.hv,rt,H,Dt?"brick":"plaster",Gt,J,oe),ut==="apartment"){Wt(bt,L.base+H-.45,.9,.36,At);for(let te=1;te*Ge<H-1;te++)Wt(te*Ge>rt?bt:L,L.base+te*Ge,.22,.3,gt)}if(ut==="house"){let te=2*y,jt=new Pe;jt.moveTo(-te/2-.6,0),jt.lineTo(te/2+.6,0),jt.lineTo(0,3.2),jt.closePath();let Ee=new Lt(new yn(jt,{depth:2*k,bevelEnabled:!1}),F);Ee.position.set(0,H,-k),Ee.castShadow=!0,Ee.receiveShadow=!0,Y.add(Ee)}}if(l(L,-y,y,-k,k,L.base+H),ut==="apartment"){let Rt=[14998731,14275784,15788760][Math.floor(J()*3)];if(Ht(L,L.base,L.base+(st?rt:H),Rt),st&&Ht(bt,L.base+rt,L.base+H,Rt),J()<.4){let oe=st?rt:H,te=J()<.5?-1:1;ot(L,"front",te*(y-1),.12,L.base+oe/2,.14,oe,.14,10133668)}let Dt=Math.max(1,Math.floor(2*y/4)),Gt=Math.max(1,Math.floor(2*k/4));for(let oe=1;oe*Ge<H-1;oe++){let te=L.base+oe*Ge,jt=st&&oe*Ge>rt?bt:L;for(let Ee=0;Ee<Dt;Ee++)if(e()<.3){let de=-jt.hu+(Ee+.5)*2*jt.hu/Dt,Xt=Math.min(3.2,2*jt.hu/Dt-.8);Xt>=1.6&&(Qt(jt,"front",de,te,Xt,1.3,J),Qt(jt,"back",de,te,Xt,1.3,J))}for(let Ee=0;Ee<Gt;Ee++)if(e()<.3){let de=-jt.hv+(Ee+.5)*2*jt.hv/Gt,Xt=Math.min(3.2,2*jt.hv/Gt-.8);Xt>=1.6&&(Qt(jt,"left",de,te,Xt,1.3,J),Qt(jt,"right",de,te,Xt,1.3,J))}}e()<.6&&O.push({lot:L,u:0,w:Math.min(12,2*y-2),c:Math.floor(e()*$t.length),base:L.base})}if((ut==="apartment"||ut==="old")&&Vt(Y,bt,ut,H,N,st),ut!=="house"&&qt.push({lot:st?bt:L,y:L.base+H}),e()<.6){let Rt=a(L,-y+2+e()*(2*y-4),-k+2+e()*(2*k-4));Ut.tanks.push([Rt.x,L.base+H,Rt.z,e()<.5?0:1])}for(let Rt=1;Rt*3.2<H-2;Rt++)if(e()<.3){let Dt=Math.floor(e()*4),Gt=L.base+Rt*3.2+1.6,oe,te,jt;Dt===0?(oe=-y+1+e()*(2*y-2),te=-k-.25,jt=0):Dt===1?(oe=-y+1+e()*(2*y-2),te=k+.25,jt=0):Dt===2?(oe=-y-.25,te=-k+1+e()*(2*k-2),jt=Math.PI/2):(oe=y+.25,te=-k+1+e()*(2*k-2),jt=Math.PI/2);let Ee=a(L,oe,te);Ut.acs.push([Ee.x,Gt,Ee.z,jt-L.a])}if((ut==="apartment"||ut==="shopping"||ut==="old"||ut==="house")&&e()<.55){let Rt=a(L,(e()*2-1)*(y-1.5),-k-.1);Ut.signs.push([Rt.x,Rt.z,Math.min(12,2*y-2),Math.floor(e()*ae.length),L.base+3.5,Math.PI-L.a])}if(e()<.2){let Rt=a(L,(e()*2-1)*(y-3),-k-2.2);Ut.stalls.push([Rt.x,Rt.z,-L.a])}}let it=new ht({color:2902622,roughness:.2,metalness:.3,emissive:16758886,emissiveIntensity:0,emissiveMap:Vp(64,(L,X)=>{L.fillStyle="#ffffff",L.fillRect(0,0,X,X),L.fillStyle="#202020",L.fillRect(0,0,X,X*.06),L.fillRect(0,X*.94,X,X*.06),L.fillRect(0,0,X*.05,X),L.fillRect(X*.95,0,X*.05,X)})});Yn.shopGlowMat=it;let mt=new fe(i,it,Math.max(1,O.length)),nt=new fe(i,new ht({color:16777215,roughness:.8}),Math.max(1,O.length)),z=new _e;if(O.forEach((L,X)=>{let dt=a(L.lot,L.u,-L.lot.hv-.12),ut=a(L.lot,L.u,-L.lot.hv-.7);z.setFromAxisAngle(o,-L.lot.a),s.compose(new D(dt.x,L.base+1.1,dt.z),z,new D(L.w,2.2,.1)),mt.setMatrixAt(X,s),s.compose(new D(ut.x,L.base+2.4,ut.z),z,new D(L.w+.4,.12,1.2)),nt.setMatrixAt(X,s),nt.setColorAt(X,new It($t[L.c]))}),mt.castShadow=!0,nt.castShadow=!0,n.add(mt,nt),Kt.build(n),Yn.windowMat=Kt.litMat,np(n,t,O),ep(n,qt),Pt.length){let L=new fe(i,new ht({color:16777215,roughness:.8}),Pt.length);Pt.forEach(([X,dt,ut,vt,y,k,H,Y],q)=>{z.setFromAxisAngle(o,vt),s.compose(new D(X,dt,ut),z,new D(y,k,H)),L.setMatrixAt(q,s),L.setColorAt(q,new It(Y))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(pt.length){let L=new fe(new He(1,1),U,pt.length);pt.forEach(([X,dt,ut,vt,y,k,H],Y)=>{z.setFromAxisAngle(o,vt),s.compose(new D(X,dt,ut),z,new D(y,k,1)),L.setMatrixAt(Y,s),L.setColorAt(Y,new It(H))}),L.receiveShadow=!0,n.add(L)}let at=(L,X)=>{if(!L.length)return;let dt=new fe(i,X,L.length);L.forEach(([ut,vt,y,k,H,Y,q],st)=>{z.setFromAxisAngle(o,k),s.compose(new D(ut,vt,y),z,new D(H,Y,q)),dt.setMatrixAt(st,s)}),dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt)};if(at(gt,new ht({color:15130573,roughness:.85})),at(At,new ht({color:13879990,roughness:.8})),Ot.length){let L=new fe(i,new ht({color:16777215,roughness:.85}),Ot.length);Ot.forEach(([X,dt,ut,vt,y,k,H,Y],q)=>{z.setFromAxisAngle(o,vt),s.compose(new D(X,dt,ut),z,new D(y,k,H)),L.setMatrixAt(q,s),L.setColorAt(q,new It(Y))}),L.castShadow=!0,L.receiveShadow=!0,n.add(L)}if(B.length){let L=new Pe;L.moveTo(-.5,0),L.lineTo(.5,0),L.lineTo(0,1),L.closePath();let X=new yn(L,{depth:1,bevelEnabled:!1});X.translate(0,0,-.5);let dt=new fe(X,F,B.length);B.forEach(([ut,vt,y,k,H,Y,q],st)=>{z.setFromAxisAngle(o,k),s.compose(new D(ut,vt,y),z,new D(H,Y,q)),dt.setMatrixAt(st,s)}),dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt)}let ft={neem:{trunk:3.6,crown:7.4,r:[4.2,3.3,4.2],blobs:5,lump:1.73,girth:1.5,w:3.6,h:3.6,palette:["#2f7d3a","#3d8a3f","#2a6e34","#4a9a3e","#5aa84a"]},cone:{trunk:1.8,crown:5.8,r:[1.6,4,1.6],blobs:4,lump:1.65,girth:1.2,w:2,h:3.4,palette:["#245c2e","#1f5227","#2b6a36","#1a4a24"]},umbrella:{trunk:3,crown:6.6,r:[5,1.6,5],blobs:5,lump:1.78,girth:1.4,w:3.4,h:3.4,palette:["#2f7d3a","#3d8a3f","#4a9a3e"],flowers:["#d9542b","#e8762d","#c0392b","#f0a040"]}},Bt=Xn(5577),yt=[[1,1,1],[.9,1.08,.82],[.78,.95,.8],[1.06,1,.8],[.95,.86,.72],[.84,1,.9]],kt=new _e,Yt=new ai,le=new D(1,1,1),me={neem:11,cone:22,umbrella:33},ce=3,we=Xn(9911),ue=Uh(new ht({color:16777215,roughness:.8}),{leaf:!0});for(let L of["neem","cone","umbrella"]){let X=ft[L],dt=Tt[L];if(!dt.length)continue;let ut=X.palette.map(st=>new It(st)),vt=dt.map(()=>({sc:.78+Bt()*.5,tint:yt[Math.floor(Bt()*yt.length)],f:Math.floor(Bt()*ce)})),y=new Array(ce).fill(0);vt.forEach(st=>{y[st.f]++});let k=[];for(let st=0;st<ce;st++){let rt=new fe(zp(me[L]*10+st,X.crown*.7,3,X.girth),A,Math.max(1,y[st]));rt.count=y[st],rt.castShadow=!0,n.add(rt),k.push(rt)}let H=dt.length*X.blobs,Y=[0,1].map(st=>{let rt=Cs(st?"canopyB":"canopyA"),bt=new Float32Array(H*3);rt.setAttribute("aBase",new ws(bt,3));let Ft=new fe(rt,ue,H);return Ft.count=0,Ft.castShadow=!0,Ft.receiveShadow=!0,n.add(Ft),{m:Ft,base:bt,n:0}}),q=new Array(ce).fill(0);dt.forEach(([st,rt],bt)=>{let Ft=Zt(st,rt),{sc:Rt,tint:Dt,f:Gt}=vt[bt];r.compose(new D(st,Ft,rt),new _e,new D(Rt,Rt,Rt)),k[Gt].setMatrixAt(q[Gt]++,r);let oe=X.w*.5*X.lump*Rt;for(let te=0;te<X.blobs;te++){let jt=Math.acos(2*e()-1),Ee=2*Math.PI*e(),de=.45+.5*e();Yt.set(e()*.4-.2,e()*Math.PI*2,e()*.4-.2);let Xt=Y[e()<.5?0:1];r.compose(new D(st+X.r[0]*de*Rt*Math.sin(jt)*Math.cos(Ee),Ft+X.crown*Rt+X.r[1]*de*Rt*Math.cos(jt),rt+X.r[2]*de*Rt*Math.sin(jt)*Math.sin(Ee)),kt.setFromEuler(Yt),new D(oe,oe,oe)),Xt.m.setMatrixAt(Xt.n,r),Xt.m.setColorAt(Xt.n,new It(Dt[0],Dt[1],Dt[2]).multiply(ut[Math.floor(we()*ut.length)])),Xt.base[Xt.n*3]=st,Xt.base[Xt.n*3+1]=Ft,Xt.base[Xt.n*3+2]=rt,Xt.n++}}),k.forEach(st=>{st.instanceMatrix.needsUpdate=!0});for(let st of Y)st.m.count=st.n,st.m.instanceMatrix.needsUpdate=!0,st.m.instanceColor&&(st.m.instanceColor.needsUpdate=!0),st.m.geometry.attributes.aBase.needsUpdate=!0}let Qe=new fe(new Ce(1.3,1.3,2.2,10),new ht({color:16777215,roughness:.55,metalness:.05}),Math.max(1,Ut.tanks.length));Ut.tanks.forEach(([L,X,dt,ut],vt)=>{s.makeTranslation(L,X+1.1,dt),Qe.setMatrixAt(vt,s),Qe.setColorAt(vt,new It(ut?2829099:3043248))}),Qe.castShadow=!0,n.add(Qe);let sn=new fe(new ne(.9,.6,.5),new ht({color:15001578,roughness:.6}),Math.max(1,Ut.acs.length));Ut.acs.forEach(([L,X,dt,ut],vt)=>{z.setFromAxisAngle(o,ut),s.compose(new D(L,X,dt),z,new D(1,1,1)),sn.setMatrixAt(vt,s)}),sn.castShadow=!0,n.add(sn),ae.forEach(([L,X,dt],ut)=>{let vt=Ut.signs.filter(k=>k[3]===ut);if(!vt.length)return;let y=new fe(new He(1,1),new ht({map:Ct(L,X,dt),roughness:.7}),vt.length);vt.forEach(([k,H,Y,,q,st],rt)=>{z.setFromAxisAngle(o,st),s.compose(new D(k,q+0,H),z,new D(Y,1.8,1)),y.setMatrixAt(rt,s)}),n.add(y)});let ze=new fe(new ne(1.6,1.3,2.2),new ht({color:10133670,roughness:.5,metalness:.3}),Math.max(1,Ut.stalls.length)),Me=new fe(new ne(2,.1,2.6),new ht({color:16777215,roughness:.8}),Math.max(1,Ut.stalls.length)),Oe=[12597547,3050327,15921906];return Ut.stalls.forEach(([L,X,dt],ut)=>{let vt=Zt(L,X);z.setFromAxisAngle(o,dt),s.compose(new D(L,vt+.65,X),z,new D(1,1,1)),ze.setMatrixAt(ut,s),s.compose(new D(L,vt+2.25,X),z,new D(1,1,1)),Me.setMatrixAt(ut,s),Me.setColorAt(ut,new It(Oe[ut%Oe.length])),Pn.push({x:L,z:X,r:.9})}),ze.castShadow=!0,Me.castShadow=!0,n.add(ze,Me),HA(n,{solids:Rn,trees:Pn,roads:fA(t)}),WA(n,{solids:Rn,trees:Pn}),JA(n,[...Pn.map(L=>[L.x,L.z,1+3*L.r,1+3*L.r]),...Ut.stalls.map(([L,X])=>[L,X,3.4,3.8])]),{hospital:en,spawn:ao,start:oA,signs:Ut.signs.map(L=>[L[0],L[1]])}}function Ti(n,t,e){let i=!1;for(let s of Rn)if(!(e>=s.h))if(s.a===void 0){let r=Math.max(s.x0,Math.min(n.x,s.x1)),o=Math.max(s.z0,Math.min(n.z,s.z1)),a=n.x-r,c=n.z-o,l=a*a+c*c;if(l>=t*t)continue;if(i=!0,l>1e-9){let h=Math.sqrt(l),f=(t-h)/h;n.x+=a*f,n.z+=c*f}else{let h=n.x-s.x0,f=s.x1-n.x,d=n.z-s.z0,u=s.z1-n.z,p=Math.min(h,f,d,u);p===h?n.x=s.x0-t:p===f?n.x=s.x1+t:p===d?n.z=s.z0-t:n.z=s.z1+t}}else{let r=Math.cos(s.a),o=Math.sin(s.a),a=n.x-s.cx,c=n.z-s.cz,l=a*r+c*o,h=-a*o+c*r,f=Math.max(-s.hu,Math.min(l,s.hu)),d=Math.max(-s.hv,Math.min(h,s.hv)),u=l-f,p=h-d,g=u*u+p*p;if(g>=t*t)continue;i=!0;let A,m;if(g>1e-9){let x=Math.sqrt(g),v=(t-x)/x;A=l+u*v,m=h+p*v}else{let x=l+s.hu,v=s.hu-l,_=h+s.hv,T=s.hv-h,P=Math.min(x,v,_,T);A=l,m=h,P===x?A=-s.hu-t:P===v?A=s.hu+t:P===_?m=-s.hv-t:m=s.hv+t}n.x=s.cx+A*r-m*o,n.z=s.cz+A*o+m*r}for(let s of Pn){let r=n.x-s.x,o=n.z-s.z,a=s.r+t,c=r*r+o*o;if(c>=a*a||c<1e-9)continue;let l=Math.sqrt(c),h=(a-l)/l;n.x+=r*h,n.z+=o*h,i=!0}return Ne.L?Ne.L.clamp(n,3):(n.x=Math.max(-mc,Math.min(mc,n.x)),n.z=Math.max(-mc,Math.min(mc,n.z))),i}function Qp(n,t,e){let i={x:n,z:t};return Ti(i,e,Zt(n,t)),Math.hypot(i.x-n,i.z-t)<.02}function Xp(n,t,e=.6){if(Qp(n,t,e))return{x:n,z:t};for(let i=1.5;i<=200;i+=1.5){let s=Math.max(8,Math.round(2*Math.PI*i/1.5));for(let r=0;r<s;r++){let o=r/s*Math.PI*2,a=n+Math.cos(o)*i,c=t+Math.sin(o)*i;if(Qp(a,c,e))return{x:a,z:c}}}return null}var _r=1024,wo=512;function hb(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function qp(n){let t=document.createElement("canvas");t.width=_r,t.height=wo;let e=t.getContext("2d"),i=hb(2026),s=wo/2,r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#04070e"),r.addColorStop(.5,"#0d1830"),r.addColorStop(1,"#4a3a30"),e.fillStyle=r,e.fillRect(0,0,_r,s);let o=e.createLinearGradient(0,s,0,wo);o.addColorStop(0,"#2c2824"),o.addColorStop(1,"#080808"),e.fillStyle=o,e.fillRect(0,s,_r,wo-s);for(let d=0;d<520;d++){let u=i()<.12;e.fillStyle=`rgba(255,255,255,${.35+i()*.65})`,e.fillRect(i()*_r,i()*s*.7,u?2:1,u?2:1)}e.globalCompositeOperation="lighter";for(let d=0;d<460;d++){let u=i()*_r,p=s-4-i()*70,g=3+i()*20,m=i()<.8?"255,190,110":"190,215,255",x=e.createRadialGradient(u,p,0,u,p,g);x.addColorStop(0,`rgba(${m},${.45+i()*.55})`),x.addColorStop(1,`rgba(${m},0)`),e.fillStyle=x,e.fillRect(u-g,p-g,g*2,g*2)}let a=_r*.3,c=wo*.16,l=34,h=e.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,"rgba(255,250,235,1)"),h.addColorStop(.45,"rgba(230,236,255,0.9)"),h.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=h,e.fillRect(a-l,c-l,l*2,l*2),e.globalCompositeOperation="source-over";let f=new ve(t);return f.mapping=Yr,f.colorSpace=re,new Xi(n).fromEquirectangular(f).texture}var Kp=1024,gc=45,hu=120,ub=24,fb=9,vc={day:16773596,dusk:16757370,night:9414358},Sr={day:13624309,night:2373458,ground:7170655,groundNight:2040358},uu={day:14673642,night:1712690,dusk:15116426},Jp=n=>Math.min(1,Math.max(0,n)),Tr=new It;function jp(n){let t=Math.PI*(n-6)/12;return new D(Math.cos(t),Math.sin(t),.45).normalize()}function Zp(n,t,e,i){let s=new Na(Sr.day,Sr.ground,.8);n.add(s);let r=new ka(vc.day,2.2);r.castShadow=!0,r.shadow.mapSize.set(Kp,Kp),Object.assign(r.shadow.camera,{left:-gc,right:gc,top:gc,bottom:-gc,near:1,far:320}),r.shadow.camera.layers.enable(1),r.shadow.bias=-5e-4,r.shadow.normalBias=.03,n.add(r,r.target);let o=fb,a=jp(o),c=n.environment,l=qp(t),h=!1,f=u=>{u!==h&&(h=u,n.environment=u?l:c)},d=()=>{a=jp(o);let u=a.y,p=Jp((u+.05)/.2),g=Jp(1-Math.max(u,0)/.4);r.color.set(vc.day).lerp(Tr.set(vc.dusk),g).lerp(Tr.set(vc.night),1-p),r.intensity=2.2*p,s.intensity=.22+(.8-.22)*p,s.color.set(Sr.night).lerp(Tr.set(Sr.day),p),s.groundColor.set(Sr.groundNight).lerp(Tr.set(Sr.ground),p),n.fog&&n.fog.color.set(uu.night).lerp(Tr.set(uu.day),p).lerp(Tr.set(uu.dusk),g*p*.5),e.setLight({dir:a,day:p,warm:g,sunColor:r.color,fogColor:n.fog?n.fog.color:null}),f(p<(h?.45:.3)),i.lampMat&&(i.lampMat.emissiveIntensity=.4+(1-p)*2.6),i.shopGlowMat&&(i.shopGlowMat.emissiveIntensity=(1-p)*.9),i.carLampMat&&(i.carLampMat.emissiveIntensity=.5+(1-p)*1.4),i.lampBeams&&i.lampBeams.setNight(1-p),i.puddles&&i.puddles.setNight(1-p),i.windowMat&&(i.windowMat.emissiveIntensity=(1-p)*1.3),i.poolMat&&(i.poolMat.opacity=(1-p)*.6),t.toneMappingExposure=1.05+(1-p)*.12};return d(),{tick(u){o=(o+u*24/(ub*60))%24,d(),e.tick(u)},follow(u,p){r.target.position.set(u,0,p),r.position.set(u+a.x*hu,a.y*hu,p+a.z*hu)},setHour(u){o=(u%24+24)%24,d()},getHour(){return o},sun:r}}function $p(n){let t=new Set;n.traverse(e=>{if(e.material)for(let i of Array.isArray(e.material)?e.material:[e.material])!i.isMeshStandardMaterial||t.has(i)||(t.add(i),i.metalness>=.4?i.envMapIntensity=1.1:i.roughness<=.35?i.envMapIntensity=.9:i.envMapIntensity=.3)})}var fu={};function Eo(n,t,e,i,s){if(fu[n])return fu[n];let r=document.createElement("canvas");r.width=r.height=t,e(r.getContext("2d"),t);let o=new ve(r);return o.wrapS=o.wrapT=vn,o.repeat.set(i,s),o.colorSpace=re,o.anisotropy=16,fu[n]=o,o}function pu(){return Eo("fabric",128,(n,t)=>{n.fillStyle="#f2f2f2",n.fillRect(0,0,t,t);let e=t/16;for(let i=0;i<16;i++){let s=i%2===0?.5:.22;n.fillStyle=`rgba(190,190,190,${s})`,n.fillRect(i*e,0,e*.5,t),n.fillStyle=`rgba(176,176,176,${s*.5})`,n.fillRect(0,i*e+e*.5,t,e*.5)}},6,6)}function tm(){return Eo("paint",256,(n,t)=>{n.fillStyle="#f4f4f4",n.fillRect(0,0,t,t);let e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<2600;s++){let r=226+Math.floor(i()*30);n.fillStyle=`rgba(${r},${r},${r},0.5)`,n.beginPath(),n.arc(i()*t,i()*t,.6+i()*1.6,0,Math.PI*2),n.fill()}},3,3)}function em(){return Eo("glass",256,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#ffffff"),e.addColorStop(1,"#7d8e97"),n.fillStyle=e,n.fillRect(0,0,t,t),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.moveTo(t*.14,0),n.lineTo(t*.3,0),n.lineTo(t*.06,t),n.lineTo(-t*.1,t),n.closePath(),n.fill(),n.beginPath(),n.moveTo(t*.5,0),n.lineTo(t*.56,0),n.lineTo(t*.42,t),n.lineTo(t*.36,t),n.closePath(),n.fill()},1,1)}function nm(){return Eo("rim",256,(n,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,t,t),n.fillStyle="#7f858c";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()},1,1)}var du={};function Is(n,t,e,i){if(du[n])return du[n];let s=new ve(i());return s.wrapS=s.wrapT=vn,s.repeat.set(t,e),s.anisotropy=16,du[n]=s,s}function yo(n,t){let e=document.createElement("canvas");return e.width=e.height=n,t(e.getContext("2d"),n),e}function im(n){let t=n.width,e=n.getContext("2d").getImageData(0,0,t,t).data,i=new Float32Array(t*t);for(let s=0;s<t*t;s++)i[s]=e[s*4]/255;return i}function xc(n,t,e){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d"),r=s.createImageData(n,n),o=(a,c)=>t[(c+n)%n*n+(a+n)%n];for(let a=0;a<n;a++)for(let c=0;c<n;c++){let l=-(o(c+1,a)-o(c-1,a))*e,h=(o(c,a+1)-o(c,a-1))*e,f=Math.hypot(l,h,1),d=(a*n+c)*4;r.data[d]=(l/f*.5+.5)*255,r.data[d+1]=(h/f*.5+.5)*255,r.data[d+2]=(1/f*.5+.5)*255,r.data[d+3]=255}return s.putImageData(r,0,0),i}function db(n,t,e,i){return yo(n,s=>{let r=s.createImageData(n,n),o=i;for(let a=0;a<n*n;a++){o=o*16807%2147483647;let c=t+o/2147483647*(e-t);r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=c,r.data[a*4+3]=255}s.putImageData(r,0,0)})}function mu(){return Is("fabricNormal",6,6,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.25*Math.sin(2*Math.PI*16*i/128)+.25*Math.sin(2*Math.PI*16*e/128);return xc(128,t,2.5)})}function sm(){return Is("paintNormal",3,3,()=>{let n=yo(256,(t,e)=>{t.fillStyle="#808080",t.fillRect(0,0,e,e);let i=11,s=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){let o=s()*e,a=s()*e,c=3+s()*5,l=t.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,"#ffffff"),l.addColorStop(1,"rgba(128,128,128,0)"),t.fillStyle=l,t.fillRect(o-c,a-c,c*2,c*2)}});return xc(256,im(n),.6)})}function rm(){return Is("paintRough",3,3,()=>db(256,215,255,23))}function om(){return Is("rimMetal",1,1,()=>yo(256,(n,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,t,t),n.fillStyle="#8a8a8a";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()}))}function am(){return Is("treadNormal",1,1,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.5*Math.sin(2*Math.PI*6*e/128);return xc(128,t,2)})}function gu(){return Eo("lens",64,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#202020"),e.addColorStop(.5,"#ffffff"),e.addColorStop(1,"#202020"),n.fillStyle=e,n.fillRect(0,0,t,t)},1,1)}var vu={stone:{S:128,rep:5,strength:1.4,dots:[900,2,7,31],rough:[200,255],metal:[255,255]},paint:{S:128,rep:3,strength:.6,dots:[1400,3,8,11],rough:[215,255],metal:[255,255]},metal:{S:128,rep:2,strength:.25,dots:[500,1,3,7],rough:[150,255],metal:[235,255]},glass:{S:128,rep:2,strength:.15,dots:[200,6,14,5],rough:[255,255],metal:[255,255]},foliage:{S:128,rep:4,strength:.9,dots:[700,2,5,19],rough:[230,255],metal:[255,255]},wood:{S:128,rep:2,strength:1.2,grain:!0,rough:[220,255],metal:[255,255]}},Au={};function Ab(n,t,e,i,s){let r=yo(n,o=>{o.fillStyle="#808080",o.fillRect(0,0,n,n);let a=s,c=()=>(a=a*16807%2147483647)/2147483647;for(let l=0;l<t;l++){let h=c()*n,f=c()*n,d=e+c()*(i-e),u=o.createRadialGradient(h,f,0,h,f,d);u.addColorStop(0,"#ffffff"),u.addColorStop(1,"rgba(128,128,128,0)"),o.fillStyle=u,o.fillRect(h-d,f-d,d*2,d*2)}});return im(r)}function pb(n){let t=new Float32Array(n*n);for(let e=0;e<n;e++)for(let i=0;i<n;i++)t[e*n+i]=.5+.5*Math.sin(2*Math.PI*(6*i/n+.12*Math.sin(2*Math.PI*2*e/n)));return t}function cm(n){if(!Au[n]){let t=vu[n];Au[n]=t.grain?pb(t.S):Ab(t.S,...t.dots)}return Au[n]}function mb(n){let t=vu[n],e=t.S,i=cm(n);return yo(e,s=>{let r=s.createImageData(e,e);for(let o=0;o<e*e;o++)r.data[o*4]=255,r.data[o*4+1]=t.rough[0]+(t.rough[1]-t.rough[0])*i[o],r.data[o*4+2]=t.metal[0]+(t.metal[1]-t.metal[0])*i[o],r.data[o*4+3]=255;s.putImageData(r,0,0)})}function gb(n){let t=vu[n];return{normal:Is(`pbr-n-${n}`,t.rep,t.rep,()=>xc(t.S,cm(n),t.strength)),orm:Is(`pbr-o-${n}`,t.rep,t.rep,()=>mb(n))}}function vb(n){let t=n.color,e=.2126*t.r+.7152*t.g+.0722*t.b;return n.metalness>=.4?"metal":n.emissive&&n.emissive.getHex()!==0||n.transparent||n.opacity<1||n.roughness<=.12?"glass":t.g>t.r*1.5&&t.g>t.b*1.5&&t.g>.04?"foliage":t.r>t.g*1.3&&t.g>t.b*1.1&&t.r>t.b*2.2&&e<.14?"wood":n.roughness<=.45?"paint":"stone"}function Cr(n){let t=new Set;n.traverse(e=>{let i=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of i){if(!s||t.has(s)||!s.isMeshStandardMaterial||(t.add(s),s.userData.keepChannels||s.normalMap||s.roughnessMap||s.metalnessMap))continue;let r=gb(vb(s));s.normalMap=r.normal,s.roughnessMap=r.orm,s.metalnessMap=r.orm,s.needsUpdate=!0}})}var xu=26,lm=8,Mu=1.8,xb=2.8,wc=[12597547,2388387,15844367,1999945,8207512,14673641,2899536,15105570],Mb=n=>new fr({color:n,map:tm(),normalMap:sm(),normalScale:new _t(.3,.3),roughnessMap:rm(),roughness:.34,metalness:.15,clearcoat:1,clearcoatRoughness:.1}),wb=new ht({color:3822950,map:em(),roughness:.08,metalness:.6}),Eb=new ht({color:1381653,normalMap:am(),normalScale:new _t(.7,.7),roughness:.9}),yb=new ht({color:12107462,map:nm(),metalnessMap:om(),roughness:.3,metalness:.8}),pm=new ht({color:16774064,emissive:16773280,emissiveMap:gu(),emissiveIntensity:1.6}),bb=new ht({color:7998476,emissive:16719904,emissiveMap:gu(),emissiveIntensity:1.1}),hm=new ht({color:2105376,roughness:.7}),Mc=null;function um(n,t,e){let i=t-2*e,s=new yn(n,{depth:i,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:8,curveSegments:24});return s.translate(0,0,-i/2),s.rotateY(-Math.PI/2),s}function mm(){if(Mc)return Mc;let n=new Pe;n.moveTo(-2.1,.36),n.lineTo(-2.1,.72),n.quadraticCurveTo(-2.1,.98,-1.8,1),n.lineTo(1.55,1),n.quadraticCurveTo(2.1,.94,2.1,.62),n.lineTo(2.1,.36),n.quadraticCurveTo(2.1,.22,1.96,.22),n.lineTo(-1.96,.22),n.quadraticCurveTo(-2.1,.22,-2.1,.36);let t=new Pe;return t.moveTo(-1.25,.94),t.quadraticCurveTo(-.95,1.5,-.5,1.52),t.lineTo(.45,1.52),t.quadraticCurveTo(.95,1.48,1.22,.94),t.lineTo(-1.25,.94),Mc={body:um(n,1.9,.08),cabin:um(t,1.6,.08),tyre:(()=>{let e=new Ce(.4,.4,.3,48);return e.rotateZ(Math.PI/2),e})(),rim:(()=>{let e=new Ce(.22,.22,.32,36);return e.rotateZ(Math.PI/2),e})(),bumper:(()=>{let e=new ys(.11,1.5,8,24);return e.rotateZ(Math.PI/2),e})(),bar:(()=>{let e=new ys(.1,.9,8,24);return e.rotateZ(Math.PI/2),e})(),dome:new Cn(.15,28,20)},Mc}var gm=64,fm=[[-.95,.4,-1.3],[.95,.4,-1.3],[-.95,.4,1.3],[.95,.4,1.3]],_b=[{geo:"tyre",mat:Eb,at:fm,scale:[1,1,1]},{geo:"rim",mat:yb,at:fm,scale:[1,1,1]},{geo:"bumper",mat:hm,at:[[0,.36,2.12],[0,.36,-2.12]],scale:[1,1,1]},{geo:"dome",mat:hm,at:[[-.98,1.02,.5],[.98,1.02,.5]],scale:[.6,.8,1.3]},{geo:"dome",mat:pm,at:[[-.62,.7,2.1],[.62,.7,2.1]],scale:[2,.6,.45]},{geo:"dome",mat:bb,at:[[-.62,.74,-2.1],[.62,.74,-2.1]],scale:[2,.6,.45]}],bo=null;function Sb(n){if(Yn.carLampMat=pm,bo)return;let t=mm();bo=_b.map(e=>{let i=new fe(t[e.geo],e.mat,gm*e.at.length);i.instanceMatrix.setUsage(Wa),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,n.add(i);let s=e.at.map(([r,o,a])=>new ee().compose(new D(r,o,a),new _e,new D(...e.scale)));return{mesh:i,local:s}})}var dm=new ee,Am=new ee;function vm(n){if(!bo)return;let t=Math.min(n.length,gm);for(let e=0;e<t;e++){let i=n[e];i.g.updateMatrix(),dm.copy(i.g.matrix);for(let s of bo){let r=s.local.length;for(let o=0;o<r;o++)Am.multiplyMatrices(dm,s.local[o]),s.mesh.setMatrixAt(e*r+o,Am)}}for(let e of bo)e.mesh.count=t*e.local.length,e.mesh.instanceMatrix.needsUpdate=!0}function Tb(n,t){let e=mm(),i=new fn,s=(o,a,c,l,h,f=1,d=1,u=1)=>{let p=new Lt(o,a);return p.position.set(c,l,h),p.scale.set(f,d,u),p.castShadow=!0,p.receiveShadow=!0,i.add(p),p},r=Mb(n);if(s(e.body,r,0,0,0),s(e.cabin,[wb,r],0,0,0),t){s(e.bar,new ht({color:16777215,roughness:.4}),0,1.6,-.1);let o=s(e.dome,new Te({color:16722731}),-.35,1.68,-.1,1.2,.8,1.2),a=s(e.dome,new Te({color:2845695}),.35,1.68,-.1,1.2,.8,1.2);i.userData.lights=[o,a]}return Cr(i),i.add(ac(4.6,2.5)),i}function wu(n,t,e,i,s,r){let o=t==="police";Sb(n);let a=Tb(o?1845299:r,o);n.add(a);let c={g:a,kind:t,x:e,z:i,h:s,v:0,hp:100,colour:r,fireCd:0,stuck:0,unstick:0,lane:0,flicker:0,p:null,s:0,dir:1,cruise:9,off:!1};return Us(c),c}function Us(n){n.g.position.set(n.x,Zt(n.x,n.z),n.z),n.g.rotation.y=n.h}function xm(n,t,e,i,s){e>0?n.v+=e*12*(1-Math.max(n.v,0)/xu)*t:e<0?n.v>.5?n.v-=16*-e*t:n.v=Math.max(-lm,n.v-6*-e*t):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),3*t),s&&(n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),14*t)),n.v=Math.max(-lm,Math.min(xu,n.v));let r=Math.min(1,Math.abs(n.v)/7)*(1-.4*Math.min(1,Math.abs(n.v)/xu)),o=n.v<0?-1:1;n.h-=i*2.4*r*o*(s?1.5:1)*t,n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let a={x:n.x,z:n.z};Ti(a,Mu,0)&&(n.x=a.x,n.z=a.z,n.v*=.25)}function Mm(n,t){for(let e of t){if(e===n)continue;let i=n.x-e.x,s=n.z-e.z,r=Math.hypot(i,s),o=Mu*2-.4;if(r<o&&r>1e-6){let a=(o-r)/r;n.x+=i*a*.5,n.z+=s*a*.5,e.x-=i*a*.5,e.z-=s*a*.5,n.v*=.6}}}function Eu(n,t,e){if(e.a===void 0)return n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1;let i=Math.cos(e.a),s=Math.sin(e.a),r=n-e.cx,o=t-e.cz;return Math.abs(r*i+o*s)<e.hu&&Math.abs(-r*s+o*i)<e.hv}function yu(n,t,e,i){for(let r=1;r<24;r++){let o=r/24,a=n+(e-n)*o,c=t+(i-t)*o;for(let l of Rn)if(l.h>1.5&&Eu(a,c,l))return!0}return!1}function bu(n){let t=Ne.L.pointOn(n.p,n.s),e=xb*n.dir,i=-t.tz*e,s=t.tx*e;n.x=t.x+i,n.z=t.z+s,n.h=Math.atan2(t.tx*n.dir,t.tz*n.dir)}function wm(n,t,e,i){let s=Ne.L;n.s+=n.dir*t;for(let r=0;r<4&&(n.s>n.p.len||n.s<0);r++){let o=n.s>n.p.len?1:-1,a=o>0?n.s-n.p.len:-n.s,c=o>0?n.p.b:n.p.a,l=s.nodes[c].out.filter(u=>u!==n.p.id);if(!l.length){n.dir=-n.dir,n.s=o>0?n.p.len-a:a;continue}let h=l[Math.floor(e()*l.length)];if(i){let u=1/0;for(let p of l){let g=s.pieces[p],A=g.a===c?s.nodes[g.b]:s.nodes[g.a],m=Math.hypot(A.x-i.x,A.z-i.z);m<u&&(u=m,h=p)}}let f=s.pieces[h],d=f.a===c?1:-1;n.p=f,n.dir=d,n.s=d>0?a:f.len-a}n.s=Math.max(0,Math.min(n.p.len,n.s)),bu(n)}function Em(n,t,e,i){let s=!1;for(let o of e){if(o===n||o.p!==n.p||o.dir!==n.dir)continue;let a=(o.s-n.s)*n.dir;if(a>0&&a<9){s=!0;break}}let r=s?0:n.cruise;n.v+=Math.max(-10*t,Math.min(10*t,r-n.v)),wm(n,n.v*t,i,null)}var Cb=n=>Math.atan2(Math.sin(n),Math.cos(n));function ym(n,t,e,i,s){let r=e-n.x,o=i-n.z,a=Math.hypot(r,o);if(a<34&&!yu(n.x,n.z,e,i)){n.off=!0;let l=Math.atan2(r,o),h=Cb(l-n.h);n.h+=Math.max(-2.5*t,Math.min(2.5*t,h));let f=a>10?14:0;n.v=f,n.x+=Math.sin(n.h)*f*t,n.z+=Math.cos(n.h)*f*t;let d={x:n.x,z:n.z};return Ti(d,Mu,0)&&(n.x=d.x,n.z=d.z),{shoot:a<34,d:a}}if(n.off||!n.p){let l=Ne.L.nearestRoad(n.x,n.z);n.p=l.piece,n.s=l.s,n.off=!1;let h=Ne.L.pointOn(n.p,n.s);n.dir=h.tx*Math.sin(n.h)+h.tz*Math.cos(n.h)>=0?1:-1}return n.cruise=15,n.v+=Math.max(-12*t,Math.min(12*t,n.cruise-n.v)),wm(n,n.v*t,s,{x:e,z:i}),{shoot:!1,d:a}}function bm(n,t,e,i,s,r){let o=Ne.L;for(let a=0;a<t;a++){let c=o.pieces[Math.floor(r()*o.pieces.length)],l=r()*c.len,h=o.pointOn(c,l);if(Math.hypot(h.x-i,h.z-s)<60)continue;let f=wu(n,"traffic",h.x,h.z,0,wc[Math.floor(r()*wc.length)]);f.p=c,f.s=l,f.dir=r()<.5?1:-1,f.cruise=7+r()*5,bu(f),Us(f),e.push(f)}}function _m(n,t,e,i,s,r){let o=Ne.L,a=0;for(let c=s.filter(l=>l.kind==="police").length;c<i&&a<400;a++){let l=o.pieces[Math.floor(r()*o.pieces.length)],h=r()*l.len,f=o.pointOn(l,h),d=Math.hypot(f.x-t,f.z-e);if(d<60||d>80)continue;let u=wu(n,"police",f.x,f.z,0,0);u.p=l,u.s=h;let p=(t-f.x)*f.tx+(e-f.z)*f.tz;u.dir=p>=0?1:-1,u.cruise=15,bu(u),Us(u),s.push(u),c++}}function Sm(n,t,e,i){let s=Ne.L;for(let r=0,o=0;r<t&&o<2e3;o++){let a=s.pieces[Math.floor(i()*s.pieces.length)];if(a.len<30)continue;let c=12+i()*(a.len-24),l=s.pointOn(a,c),f=(i()<.5?1:-1)*(a.w/2-1.8),d=l.x-l.tz*f,u=l.z+l.tx*f,p=wu(n,"parked",d,u,Math.atan2(l.tx,l.tz)+(i()<.5?0:Math.PI),wc[Math.floor(i()*wc.length)]);e.push(p),r++}}var Pb=2,Rb=20,Tm=1.9,Bb=6.2,Cm=60,Lb=100,Db=[12597547,2719929,2600544,15844367,9323693,15528177,3426654,15105570],Ib=[2899536,8359053,1976110,6111287,3754411],Ub=[15843965,14724201,13010498,9262372,16767916],zb={w:.1,hgt:.125,d:.1,jaw:.2,chin:.02,nose:.02,brow:.01,face:{ve:.53,vc:.9,vch:.17,ucx:.5},hl:.05},Fb={shoulder:.15,chest:.155,waist:.13,hip:.15,thigh:.072,arm:.046,depth:.7},Hb=.3,Nb={1:{shirt:9215142,pants:2831426,skin:7029552,hair:1314316,hairStyle:"curly",sleeve:"short",head:{w:.098,hgt:.127,d:.1,jaw:.16,chin:.02,nose:.02,brow:.012,face:{ve:.52,vc:.93,vch:.12,ucx:.43},hl:.05},build:{shoulder:.15,chest:.145,waist:.12,hip:.14,thigh:.066,arm:.042,depth:.62}},2:{shirt:9313068,pants:9313068,skin:14262394,hair:1314832,hairStyle:"long",dress:"gown",sleeve:"short",head:{w:.092,hgt:.131,d:.096,jaw:.3,chin:.04,nose:.02,brow:.008,face:{ve:.46,vc:.9,vch:.13,ucx:.5},hl:.07},build:{shoulder:.14,chest:.14,waist:.105,hip:.145,thigh:.062,arm:.038,depth:.6}},3:{shirt:5909538,pants:5909538,skin:10250831,hair:854538,hairStyle:"longCurly",dress:"mini",sleeve:"short",head:{w:.108,hgt:.126,d:.104,jaw:.14,chin:.02,nose:.03,brow:.015,face:{ve:.52,vc:.86,vch:.2,ucx:.44},hl:.05},build:{shoulder:.17,chest:.18,waist:.16,hip:.2,thigh:.082,arm:.05,depth:.8}},4:{shirt:15790058,pants:3104670,skin:13209451,hair:1315860,hairStyle:"short",jacket:12565684,sleeve:"long",head:{w:.1,hgt:.13,d:.1,jaw:.3,chin:.04,nose:.03,brow:.018,face:{ve:.77,vc:.94,vch:.3,ucx:.3},hl:.075},build:{shoulder:.165,chest:.155,waist:.125,hip:.15,thigh:.072,arm:.046,depth:.66}}},Ob=[1776411,3877404,8018486,2763306,12092939];function Rm(n,t,e,i=0){let s=(r,o,a,c,l,h)=>Math.exp(-(((r-a)/l)**2+((o-c)/h)**2));for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=Math.max(0,-a),h=1-t.jaw*l*l,f=o*t.w*e*h,d=a*t.hgt*e,u=c*t.d*e*(1-.4*t.jaw*l*l);if(c>0&&(u+=c*(t.chin*s(o,a,0,-.85,.35,.22)+t.nose*s(o,a,0,-.15,.12,.3)+t.brow*s(o,a,0,.3,.5,.12))),i&&u>.02){let p=i*(1+.5*o*o),A=.9+.1*Math.min(1,Math.max(0,(d-(p-.03))/.05));f*=A,d*=A,u*=A}n.setXYZ(r,f,d,u)}n.needsUpdate=!0}function kb(n,t){return n>=.05?t.ve+(t.vc-t.ve)*(n-.05)/.95:t.ve+(t.ve-t.vch)*(n-.05)/1.05}function Gb(n){let t=new Cn(1,84,56),e=t.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s);e.getZ(s)>-.02?(i[2*s]=n.face.ucx+Hb*r,i[2*s+1]=kb(o,n.face)):(i[2*s]=r<0?.02:.98,i[2*s+1]=.5)}return Rm(e,n,1),t.setAttribute("uv",new Le(i,2)),t.computeVertexNormals(),t}function Vb(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=new ve(i);r.colorSpace=re;let o="#"+t.toString(16).padStart(6,"0");if((()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let c=h=>h*e,l=h=>(1-h)*e;s.fillStyle="#1b1b1b";for(let h of[.38,.62])s.beginPath(),s.ellipse(c(h),l(.53),e*.04,e*.025,0,0,Math.PI*2),s.fill();s.strokeStyle="#7a2e2e",s.lineWidth=e*.03,s.lineCap="round",s.beginPath(),s.arc(c(.5),l(.36),e*.1,.25,Math.PI-.25),s.stroke(),r.needsUpdate=!0})(),n){let c=new Image;c.onload=()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let l=document.createElement("canvas");l.width=l.height=e;let h=l.getContext("2d");h.drawImage(c,0,0,e,e),h.globalCompositeOperation="destination-in";let f=h.createRadialGradient(e/2,e/2,e*.27,e/2,e/2,e*.45);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(.6,"rgba(0,0,0,0.85)"),f.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=f,h.fillRect(0,0,e,e),s.drawImage(l,0,0),r.needsUpdate=!0},c.onerror=()=>{},c.src=n}return r}function Pm(n){let t=n.shoulder,e=n.chest,i=n.waist,s=n.hip;return[[0,.93],[s,.93],[s*1.03,.99],[i,1.07],[i*.98,1.13],[e,1.24],[e*1.02,1.33],[t,1.42],[t*.6,1.49],[0,1.5]].map(([r,o])=>new _t(r,o))}function _u(n,t=null){let e={...zb,...n.head},i={...Fb,...n.build},s=n.hairStyle||(n.long?n.curly?"longCurly":"long":n.curly?"curly":"short"),r=new fn,o=(C,V=.8)=>new ht({color:C,roughness:V}),a=C=>new ht({color:C,map:pu(),normalMap:mu(),normalScale:new _t(.5,.5),roughness:.85}),c=(C,V,G,Q,K,j)=>{let lt=new Lt(C,V);return lt.position.set(Q,K,j),lt.castShadow=!0,(G||r).add(lt),lt},l=(C,V,G,Q,K,j,lt,Z,ct)=>{let xt=c(new Cn(C,28,20),V,ct,G,Q,K);return xt.scale.set(j,lt,Z),xt},h=(C,V,G,Q,K,j,lt)=>c(new ys(C,V,8,24),G,lt,Q,K,j),f=o(n.skin),d=a(n.shirt),u=a(n.pants),p=o(n.hair,.55),g=o(1907997,.5),A=n.jacket!==void 0?a(n.jacket):d,m=i.hip*.6,x=new fn,v=new fn;x.position.set(-m,.92,0),v.position.set(m,.92,0),r.add(x,v);let _=i.thigh/.072;if(n.dress!=="gown"){let C=n.dress==="mini"?f:u;for(let V of[x,v])c(lo("leg"),C,V,0,0,0).scale.set(_,1,_)}for(let C of[x,v])c(lo("shoe"),g,C,0,0,0);if(n.dress||l(i.hip*1.02,u,0,.9,0,1,.75,i.depth*.9),c(new qi(Pm(i),40),d,null,0,0,0).scale.z=i.depth,n.jacket!==void 0){let C=Pm(i).slice(1,-2).map(V=>new _t(V.x*1.07+.01,V.y));c(new qi(C,40),A,null,0,0,0).scale.z=i.depth*1.06}c(new Ce(.05,.055,.12,24),f,null,0,1.56,0);let T=i.hip/.15,P=new ht({color:n.shirt,map:pu(),normalMap:mu(),normalScale:new _t(.5,.5),roughness:.75,side:ye});if(n.dress==="mini"){let C=[[.15,.98],[.19,.9],[.23,.74],[.26,.6]].map(([V,G])=>new _t(V*T,G));c(new qi(C,40),P,null,0,0,0).scale.z=i.depth*1.02}else if(n.dress==="gown"){let C=[[.15,.98],[.19,.9],[.2,.8],[.25,.55],[.31,.3],[.36,.1],[.37,.05]].map(([V,G])=>new _t(V*T,G));c(new qi(C,40),P,null,0,0,0).scale.z=i.depth*1.02}let M=new fn;M.position.set(0,1.68,0),r.add(M);let R=new ht({map:Vb(t,n.skin,t?512:256),roughness:.85,envMapIntensity:.3}),w=new Lt(Gb(e),R);w.castShadow=!0,M.add(w),l(.026,f,-e.w-.002,0,0,.5,1,.8,M),l(.026,f,e.w+.002,0,0,.5,1,.8,M);let b=new Cn(1,72,48,0,Math.PI*2,0,Math.PI*.62);Rm(b.attributes.position,e,1.07,e.hl),b.computeVertexNormals();let I=new Lt(b,p);if(I.castShadow=!0,M.add(I),s==="curly"||s==="longCurly"){let V=Math.PI*(3-Math.sqrt(5));for(let G=0;G<34;G++){let Q=.3+G/34*1.85,K=G*V,j=Math.sin(Q)*Math.cos(K),lt=Math.cos(Q),Z=Math.sin(Q)*Math.sin(K);Z>.15&&lt<.7||c(new Cn(.028+.005*(G%3),20,14),p,M,j*e.w*1.1,lt*e.hgt*1.08,Z*e.d*1.1)}}if(s==="long"&&h(.072,.5,p,0,-.3,-.1,M),s==="longCurly")for(let C=0;C<9;C++)for(let V of[-1,1])c(new Cn(.046,20,14),p,M,V*.07,-.08-C*.042,-.1-C%2*.02);let W=i.shoulder+.035,$=new fn,U=new fn;$.position.set(-W,1.42,0),U.position.set(W,1.42,0),r.add($,U);let F=i.arm/.046;for(let C of[$,U])n.sleeve==="short"?(l(i.arm+.012,A,0,0,0,1,1,1,C),h(i.arm+.012,.12,A,0,-.1,0,C),h(i.arm,.3,f,0,-.31,0,C),l(i.arm+.004,f,0,-.52,.01,.85,1.1,.7,C)):(c(lo("sleeve"),A,C,0,0,0).scale.set(F,1,F),c(lo("hand"),f,C,0,0,0).scale.set(F,1,F));return r.userData={legL:x,legR:v,armL:$,armR:U,head:M},Cr(r),r.add(ac(.8,.6)),r}function Bm(n,t,e){let i=Xn(777),s=u=>u[Math.floor(i()*u.length)],r=[];function o(u,p,g,A){let m=Ne.L.pointOn(u,p),x=g*(u.w/2+Pb);return{x:m.x-m.tz*x,z:m.z+m.tx*x,pc:u,s:p,side:g,dir:A}}function a(u,p,g){let A=Ne.L;for(let m=0;m<40;m++){let x=A.pieces[Math.floor(i()*A.pieces.length)],v=i()*x.len,_=A.pointOn(x,v);if(Math.hypot(_.x-u,_.z-p)>=g)return o(x,v,i()<.5?-1:1,i()<.5?-1:1)}return o(A.pieces[0],0,1,1)}function c(u,p){if(u.s+=u.dir*p,u.s<0||u.s>u.pc.len){let A=u.s>u.pc.len?1:-1,m=A>0?u.s-u.pc.len:-u.s,x=Ne.L.next(u.pc,A,i);u.pc=x.piece,u.dir=x.dir,u.s=x.dir>0?m:x.piece.len-m}u.s=Math.max(0,Math.min(u.pc.len,u.s));let g=o(u.pc,u.s,u.side,u.dir);u.x=g.x,u.z=g.z}function l(u,p){u.x=p.x,u.z=p.z,u.pc=p.pc,u.s=p.s,u.side=p.side,u.dir=p.dir,u.hp=u.friend?Lb:Cm,u.alive=!0,u.state="walk",u.timer=8+i()*12,u.fall=0,u.root.visible=!0,u.root.rotation.x=0,u.root.position.set(u.x,Zt(u.x,u.z),u.z)}function h(u,p,g,A){let m=Ne.L;for(let x=0;x<60;x++){let v=i()*Math.PI*2,_=g+i()*(A-g),T=m.nearestRoad(u+Math.cos(v)*_,p+Math.sin(v)*_);if(!T)continue;let P=o(T.piece,T.s,i()<.5?-1:1,i()<.5?-1:1);if(!m.inside(P.x,P.z,3))continue;let M=Math.hypot(P.x-u,P.z-p);if(M>=g&&M<=A&&!yu(P.x,P.z,u,p))return P}return a(u,p,g)}function f(u,p){let g=s(Ub),A=p?t[u]:null,m=i(),x=p?Nb[u]:{shirt:s(Db),pants:s(Ib),skin:g,hair:s(Ob),hairStyle:m<.3?"long":m<.55?"curly":"short",sleeve:i()<.5?"short":"long",build:{shoulder:.13+i()*.04,chest:.135+i()*.04,waist:.1+i()*.04,hip:.13+i()*.04,thigh:.06+i()*.02,arm:.04+i()*.01,depth:.6+i()*.15}},v=_u(x,A);p||v.scale.setScalar(.9+i()*.12),n.add(v);let _={root:v,friend:p,idx:u,name:p?e[u]:null,speed:p?Tm+.2:Tm+i()*.4,phase:i()*6};return l(_,a(0,0,0)),r.push(_),_}for(let u=1;u<5;u++)f(u,!0);for(let u=0;u<Rb;u++)f(-1,!1);function d(u,p,g){l(u,a(p,g,70))}return{list:r,update(u,p,g){for(let A of r){if(!A.alive){A.fall=Math.min(1,A.fall+u*2.5),A.root.rotation.x=-Math.PI/2*A.fall,A.root.position.y=Zt(A.x,A.z)+.2*A.fall,A.timer-=u,A.timer<=0&&d(A,p,g);continue}if(A.moving=!0,A.state==="follow"){let _=p-A.x,T=g-A.z,P=Math.hypot(_,T);if(A.fT=(A.fT||0)+u,A.fT>3){if(A.fBestD!==void 0&&P>A.fBestD-1&&P>2.5||P>30){let R=h(p,g,12,22);A.x=R.x,A.z=R.z,A.pc=R.pc,A.s=R.s,A.side=R.side,A.dir=R.dir,_=p-A.x,T=g-A.z,P=Math.hypot(_,T)}A.fBestD=P,A.fT=0}if(A.moving=P>2.5,A.moving){let M=Math.min((P>8?6:3.4)*u,P);A.x+=_/P*M,A.z+=T/P*M}A.root.rotation.y=Math.atan2(_,T)}else if(A.state==="flee"){let _=A.x-p,T=A.z-g,P=Math.hypot(_,T)||1,M=Bb*u;A.x+=_/P*M,A.z+=T/P*M,A.root.rotation.y=Math.atan2(_,T),A.timer-=u,A.timer<=0&&d(A,p,g)}else{A.timer-=u,A.timer<=0&&(A.dir=-A.dir,A.timer=8+i()*12),c(A,A.speed*u);let _=Ne.L.pointOn(A.pc,A.s);A.root.rotation.y=Math.atan2(_.tx*A.dir,_.tz*A.dir)}Ti(A,.35,0)&&A.state==="walk"&&(A.dir=-A.dir),A.root.position.set(A.x,Zt(A.x,A.z),A.z),A.phase+=u*A.speed*6;let x=A.root.userData,v=Math.sin(A.phase)*.6*(A.moving?1:0);x.legL.rotation.x=v,x.legR.rotation.x=-v,x.armL.rotation.x=-v*.7,x.armR.rotation.x=v*.7}},witnesses(u,p,g){let A=0;for(let m of r)!m.alive||m.state==="flee"||m.state==="follow"||Math.hypot(m.x-u,m.z-p)<=g&&(m.state="flee",m.timer=12,A++);return A},runOver(u,p,g,A=!1){let m=0;for(let x of r)x.alive&&(x.state==="follow"&&A||Math.hypot(x.x-u,x.z-p)<g+.4&&(x.alive=!1,x.hp=0,x.fall=0,x.timer=14,m++));return m},shoot(u,p,g,A,m,x,v){let _=null;for(let T of r){if(!T.alive)continue;let P=Zt(T.x,T.z),M=P+1,R=T.x-u,w=M-p,b=T.z-g,I=R*A+w*m+b*x;if(I<0||I>v)continue;let W=u+A*I-T.x,$=p+m*I-M,U=g+x*I-T.z;if(Math.hypot(W,$,U)>.5)continue;let C=p+m*I>P+1.4;(!_||I<_.dist)&&(_={person:T,dist:I,head:C})}return _},hurt(u,p,g){return u.alive?(u.hp-=g?Cm*3:p,u.hp<=0?(u.alive=!1,u.hp=0,u.fall=0,u.timer=14,!0):(u.state="flee",u.timer=12,!1)):!1},callFriend(u,p,g){let A=r.find(m=>m.friend&&m.idx===u);if(!A||!A.alive)return!1;if(A.state!=="follow"){let m=h(p,g,30,50);A.x=m.x,A.z=m.z,A.pc=m.pc,A.s=m.s,A.side=m.side,A.dir=m.dir,A.state="follow",A.fBestD=void 0,A.fT=0}return!0},dismissAll(){for(let u of r)u.friend&&u.state==="follow"&&(u.state="walk",u.timer=10)}}}var Lm=260,Dm=[12038307,10985876,12894131,10395809,11837316,9279649,13814459,8358033,11055800];function Im(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d");i.fillStyle=n,i.fillRect(0,0,64,64),i.fillStyle=t;for(let r=4;r<64;r+=8)for(let o=3;o<64;o+=8)i.fillRect(o,r,4,4);let s=new ve(e);return s.colorSpace=re,s}function Um(n){let t=Xn(90817),e=new ne(1,1,1),i=[];for(let u=0;u<Lm;u++){let p=u/Lm*Math.PI*2+(t()-.5)*.03,g=465+t()*70+12*Math.sin(p*3),A=Math.cos(p)*g,m=Math.sin(p)*g,x=16+t()*30,v=14+t()*26,_=12+t()*t()*60;t()<.12&&(_=60+t()*50),t()<.03&&(_=120+t()*60);let T=-p+(t()-.5)*.4,P=Dm[Math.floor(t()*Dm.length)],M=_>40&&t()<.35,R=_>25&&t()<.45,w=_>60&&t()<.5,b=3+t()*5,I=8+t()*14;i.push({x:A,z:m,w:x,d:v,h:_,turn:T,colour:P,glassy:M,crown:R,spire:w,ch:b,sh:I,base:Zt(A,m)-1})}let s=new ht({map:Im("#ffffff","rgba(40,56,72,0.55)"),roughness:.85,fog:!0}),r=new ht({map:Im("#6f96ad","rgba(205,225,235,0.55)"),roughness:.3,metalness:.2,fog:!0}),o=new ht({color:14275525,roughness:.8,fog:!0}),a=new ht({color:5857386,roughness:.5,metalness:.4,fog:!0}),c=new _e,l=new ee,h=new D(0,1,0),f=(u,p,g,A,m)=>{if(!u.length)return null;let x=new fe(e,p,u.length);return x.name=m,x.castShadow=!1,x.receiveShadow=!1,u.forEach((v,_)=>{let[T,P]=g(v);c.setFromAxisAngle(h,v.turn),l.compose(T,c,P),x.setMatrixAt(_,l),A&&x.setColorAt(_,new It(A(v)))}),x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),n.add(x),x},d=D;return f(i.filter(u=>!u.glassy),s,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],u=>u.colour,"skyline"),f(i.filter(u=>u.glassy),r,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],null,"skyline-glass"),f(i.filter(u=>u.crown),o,u=>[new d(u.x,u.base+u.h+u.ch/2,u.z),new d(u.w*.6,u.ch,u.d*.6)],null,"skyline-crown"),f(i.filter(u=>u.spire),a,u=>[new d(u.x,u.base+u.h+(u.crown?u.ch:0)+u.sh/2,u.z),new d(.5,u.sh,.5)],null,"skyline-spire"),n.getObjectByName("skyline")}var Ec=new Set,Ci=new Set,bn={sx:0,sy:0,fire:!1,jump:!1,run:!1},Su=0,Tu=0;window.addEventListener("keydown",n=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),Ec.add(n.code),!n.repeat&&(n.code==="KeyE"&&Ci.add("act"),n.code==="KeyR"&&Ci.add("reload"),n.code==="KeyQ"&&Ci.add("phone"),n.code==="Space"&&Ci.add("jump"))});window.addEventListener("keyup",n=>Ec.delete(n.code));window.addEventListener("blur",()=>Ec.clear());function zm(){let n=i=>Ec.has(i),t=Math.max(-1,Math.min(1,(n("KeyD")?1:0)-(n("KeyA")?1:0)+bn.sx)),e=Math.max(-1,Math.min(1,(n("KeyW")?1:0)-(n("KeyS")?1:0)+bn.sy));return{sx:t,sy:e,turn:(n("ArrowRight")?1:0)-(n("ArrowLeft")?1:0),tilt:(n("ArrowDown")?1:0)-(n("ArrowUp")?1:0),fire:n("KeyF")||bn.fire,brake:n("Space")||bn.jump,run:n("ShiftLeft")||n("ShiftRight")||bn.run}}function Pr(n){return Ci.has(n)?(Ci.delete(n),!0):!1}function Cu(){let n={dx:Su,dy:Tu};return Su=0,Tu=0,n}var _o=(n,t,e)=>{n.addEventListener("pointerdown",s=>{s.preventDefault(),n.classList.add("on"),t();try{n.setPointerCapture(s.pointerId)}catch(r){}});let i=s=>{s.preventDefault(),n.classList.remove("on"),e()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)};function Fm(){let n=t=>document.getElementById(t);_o(n("btn-fire"),()=>{bn.fire=!0},()=>{bn.fire=!1}),_o(n("btn-jump"),()=>{bn.jump=!0,Ci.add("jump")},()=>{bn.jump=!1}),_o(n("btn-run"),()=>{bn.run=!0},()=>{bn.run=!1}),_o(n("btn-act"),()=>{Ci.add("act")},()=>{}),_o(n("btn-reload"),()=>{Ci.add("reload")},()=>{})}function Hm(n,t){let i=null,s=0,r=0,o=c=>{if(c.pointerId!==i)return;let l=c.clientX-s,h=c.clientY-r,f=Math.hypot(l,h),d=f>55?55/f:1;l*=d,h*=d,t.style.transform=`translate(${l}px, ${h}px)`,bn.sx=l/55,bn.sy=-h/55};n.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId;let l=n.getBoundingClientRect();s=l.left+l.width/2,r=l.top+l.height/2,o(c);try{n.setPointerCapture(i)}catch(h){}}),n.addEventListener("pointermove",o);let a=c=>{c.pointerId===i&&(i=null,bn.sx=0,bn.sy=0,t.style.transform="translate(0px, 0px)")};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}function Nm(n,t){let e=null;n.addEventListener("pointerdown",i=>{let s=performance.now();e&&s-e.t<350&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<30?(e=null,t()):e={t:s,x:i.clientX,y:i.clientY}})}function Om(n){let t=null,e=0,i=0;n.addEventListener("pointerdown",r=>{r.preventDefault(),t=r.pointerId,e=r.clientX,i=r.clientY;try{n.setPointerCapture(t)}catch(o){}}),n.addEventListener("pointermove",r=>{r.pointerId===t&&(Su+=r.clientX-e,Tu+=r.clientY-i,e=r.clientX,i=r.clientY)});let s=r=>{r.pointerId===t&&(t=null)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var yc=70;function km(n){let t=n.getContext("2d"),e=n.width,i=e/2,s=i/yc;return function(o,a,c){t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,i-1,0,Math.PI*2),t.clip(),t.fillStyle="#20252b",t.fillRect(0,0,e,e);let l=[Math.sin(o.camYaw),Math.cos(o.camYaw)],h=[-Math.cos(o.camYaw),Math.sin(o.camYaw)];t.setTransform(s*h[0],-s*l[0],s*h[1],-s*l[1],i,i),t.translate(-o.x,-o.z);let f=yc+12,d=Ne.L;t.lineCap="butt",t.lineJoin="round";for(let u of["road","centre"])for(let p of d.pieces){let g=p.pts[0];if(!(Math.abs(g.x-o.x)>f+p.len&&Math.abs(g.z-o.z)>f+p.len)){if(u==="road")t.strokeStyle="#3b3f45",t.lineWidth=p.w;else{if(p.cls!=="avenue")continue;t.strokeStyle="#f2d24a",t.lineWidth=.35}t.beginPath(),t.moveTo(p.pts[0].x,p.pts[0].z);for(let A=1;A<p.pts.length;A++)t.lineTo(p.pts[A].x,p.pts[A].z);t.stroke()}}for(let u of Rn)if(u.a===void 0){if(Math.abs(u.x0-o.x)>f+30||Math.abs(u.z0-o.z)>f+30)continue;t.fillStyle=u.h===en.h?"#f4f4f4":"#7b838c",t.fillRect(u.x0,u.z0,u.x1-u.x0,u.z1-u.z0)}else{if(Math.abs(u.cx-o.x)>f+30||Math.abs(u.cz-o.z)>f+30)continue;t.save(),t.translate(u.cx,u.cz),t.rotate(u.a),t.fillStyle=u.h===en.h?"#f4f4f4":"#7b838c",t.fillRect(-u.hu,-u.hv,u.hu*2,u.hv*2),t.restore()}for(let u of a)Math.hypot(u.x-o.x,u.z-o.z)>yc+10||(t.save(),t.translate(u.x,u.z),t.rotate(-u.h),t.fillStyle=u.kind==="player"?"#52e07a":u.kind==="police"?"#ff4d4d":"#b0b8c0",t.fillRect(-1,-2.2,2,4.4),t.restore());for(let u of c)u.alive&&(Math.hypot(u.x-o.x,u.z-o.z)>yc+10||(t.fillStyle=u.friend?"#5aa0ff":"#e2e7ec",t.beginPath(),t.arc(u.x,u.z,1.1,0,Math.PI*2),t.fill()));t.restore(),t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(45,212,255,0.8)",t.lineWidth=2,t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(i,i-9),t.lineTo(i+6,i+6),t.lineTo(i-6,i+6),t.closePath(),t.fill()}}var Qb=2,Gm=3.5,Vm=1.1,Wb=10,qn={off:"#171c21",ground:"#20252b",edge:"#4a5560",society:"#26372c",road:"#3b3f45",avenue:"#f2d24a",tree:"#2f5a3a",low:"#6b737b",mid:"#7f8891",tall:"#98a2ab",hospital:"#f4f4f4"};function Qm(n,t){n.beginPath(),t.forEach((e,i)=>i?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.stroke()}function Yb(){let n=Ne.L.bounds,t=12,e=n.x0-t,i=n.z0-t,s=n.x1-n.x0+2*t,r=n.z1-n.z0+2*t,o=Math.min(Qb,2048/Math.max(s,r)),a=document.createElement("canvas");a.width=Math.ceil(s*o),a.height=Math.ceil(r*o);let c=a.getContext("2d");c.setTransform(o,0,0,o,-e*o,-i*o),c.lineJoin="round",c.fillStyle=qn.off,c.fillRect(e,i,s,r),c.beginPath(),Ne.L.outline.forEach((f,d)=>d?c.lineTo(f.x,f.z):c.moveTo(f.x,f.z)),c.closePath(),c.fillStyle=qn.ground,c.fill(),c.lineWidth=2,c.strokeStyle=qn.edge,c.stroke();let l=co;c.fillStyle=qn.society,c.fillRect(l.x0,l.z0,l.x1-l.x0,l.z1-l.z0),c.lineCap="butt";let h=Ne.L.pieces;c.strokeStyle=qn.road;for(let f of h)c.lineWidth=f.w,Qm(c,f.pts);c.strokeStyle=qn.avenue,c.lineWidth=.4;for(let f of h)f.cls==="avenue"&&Qm(c,f.pts);c.fillStyle=qn.tree;for(let f of Pn)c.beginPath(),c.arc(f.x,f.z,Math.max(1.8,f.r*2.4),0,Math.PI*2),c.fill();for(let f of Rn)c.fillStyle=f.h===en.h?qn.hospital:f.h>=40?qn.tall:f.h>=12?qn.mid:qn.low,f.a===void 0?c.fillRect(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0):(c.save(),c.translate(f.cx,f.cz),c.rotate(f.a),c.fillRect(-f.hu,-f.hv,f.hu*2,f.hv*2),c.restore());return{canvas:a,X0:e,Z0:i,Wm:s,Hm:r}}function Wm(n,t,e=()=>{}){let i=t.getContext("2d"),s={cx:0,cz:0,z:Vm},r=new Map,o=n.querySelector("#fm-hint"),a=n.querySelector("#fm-sel"),c=null,l=!1,h=1,f=1,d=1,u=.2,p=null,g=0,A=null,m=null;function x(){d=Math.min(window.devicePixelRatio||1,2),h=window.innerWidth,f=window.innerHeight,t.width=Math.round(h*d),t.height=Math.round(f*d),c&&(u=Math.min(h/c.Wm,f/c.Hm)*.95)}function v(){let C=Ne.L.bounds;s.cx=Math.min(C.x1,Math.max(C.x0,s.cx)),s.cz=Math.min(C.z1,Math.max(C.z0,s.cz))}function _(C,V,G){let Q=Math.min(Gm,Math.max(u,C)),K=s.cx+(V-h/2)/s.z,j=s.cz+(G-f/2)/s.z;s.z=Q,s.cx=K-(V-h/2)/Q,s.cz=j-(G-f/2)/Q,v()}let T=C=>{let V=t.getBoundingClientRect();return{x:C.clientX-V.left,y:C.clientY-V.top}};function P(){let[C,V]=[...r.values()];return{d:Math.hypot(C.x-V.x,C.y-V.y),x:(C.x+V.x)/2,y:(C.y+V.y)/2}}function M(){o.classList.toggle("hidden",!!A),a.classList.toggle("hidden",!A)}function R(C){A={x:s.cx+(C.x-h/2)/s.z,z:s.cz+(C.y-f/2)/s.z},M()}function w(){A=null,M()}M(),t.addEventListener("pointerdown",C=>{try{t.setPointerCapture(C.pointerId)}catch(G){}let V=T(C);r.set(C.pointerId,V),r.size===1?m={id:C.pointerId,x:V.x,y:V.y,moved:!1}:m&&(m.moved=!0),r.size===2&&(g=P().d)}),t.addEventListener("pointermove",C=>{let V=r.get(C.pointerId);if(!V)return;let G=T(C);if(r.set(C.pointerId,G),m&&m.id===C.pointerId&&Math.hypot(G.x-m.x,G.y-m.y)>Wb&&(m.moved=!0),r.size===1)s.cx-=(G.x-V.x)/s.z,s.cz-=(G.y-V.y)/s.z,v();else if(r.size===2){let Q=P();g>0&&Q.d>0&&_(s.z*Q.d/g,Q.x,Q.y),g=Q.d}});let b=(C,V)=>{let G=V&&m&&m.id===C.pointerId&&!m.moved&&r.size===1;r.delete(C.pointerId),g=r.size===2?P().d:0,r.size===0&&(m=null),G&&R(T(C))};t.addEventListener("pointerup",C=>b(C,!0)),t.addEventListener("pointercancel",C=>b(C,!1)),t.addEventListener("wheel",C=>{C.preventDefault();let V=T(C);_(s.z*(C.deltaY<0?1.15:1/1.15),V.x,V.y)},{passive:!1});function I(C){c||(c=Yb()),p=C,x(),s.z=Math.min(Gm,Math.max(u,Vm)),s.cx=C.x,s.cz=C.z,v(),w(),l=!0,n.classList.remove("hidden")}function W(){l=!1,r.clear(),m=null,w(),n.classList.add("hidden")}n.querySelector("#fm-close").addEventListener("click",W),n.querySelector("#fm-in").addEventListener("click",()=>_(s.z*1.5,h/2,f/2)),n.querySelector("#fm-out").addEventListener("click",()=>_(s.z/1.5,h/2,f/2)),n.querySelector("#fm-me").addEventListener("click",()=>{p&&(s.cx=p.x,s.cz=p.z,v())}),n.querySelector("#fm-cancel").addEventListener("click",w),n.querySelector("#fm-tp").addEventListener("click",()=>{if(!A)return;let C=A;W(),e(C.x,C.z)}),window.addEventListener("keydown",C=>{l&&C.code==="Escape"&&W()}),window.addEventListener("resize",()=>{l&&(x(),v())});function $(C,V,G,Q,K){C.lineWidth=3,C.strokeStyle="rgba(5,8,11,0.9)",C.strokeText(V,G,Q),C.fillStyle=K,C.fillText(V,G,Q)}function U(C,V,G,Q,K){C.beginPath(),C.arc(V,G,Q,0,Math.PI*2),C.fillStyle=K,C.fill(),C.lineWidth=1.5,C.strokeStyle="#05080b",C.stroke()}function F(C,V,G){if(!l||!c)return;let Q=s.z,K=Mt=>h/2+(Mt-s.cx)*Q,j=Mt=>f/2+(Mt-s.cz)*Q;i.setTransform(d,0,0,d,0,0),i.fillStyle=qn.off,i.fillRect(0,0,h,f),i.setTransform(d*Q,0,0,d*Q,d*(h/2-s.cx*Q),d*(f/2-s.cz*Q)),i.imageSmoothingEnabled=!0,i.drawImage(c.canvas,c.X0,c.Z0,c.Wm,c.Hm),i.setTransform(d,0,0,d,0,0),i.font="bold 12px monospace",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";let lt=co;$(i,"SOCIETY",K((lt.x0+lt.x1)/2),j((lt.z0+lt.z1)/2),"#7ff0a6"),$(i,"HOSPITAL",K(en.x),j(en.z)-18,"#ffffff");for(let Mt of V)Mt.kind==="police"&&U(i,K(Mt.x),j(Mt.z),4.5,"#ff4d4d");for(let Mt of G)Mt.alive&&Mt.friend&&U(i,K(Mt.x),j(Mt.z),4,"#5aa0ff");if(A){let Mt=K(A.x),Tt=j(A.z);i.strokeStyle="#ffd166",i.lineWidth=2.5,i.beginPath(),i.arc(Mt,Tt,11,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(Mt-19,Tt),i.lineTo(Mt-7,Tt),i.moveTo(Mt+7,Tt),i.lineTo(Mt+19,Tt),i.moveTo(Mt,Tt-19),i.lineTo(Mt,Tt-7),i.moveTo(Mt,Tt+7),i.lineTo(Mt,Tt+19),i.stroke(),$(i,Math.round(Math.hypot(A.x-C.x,A.z-C.z))+" m",Mt,Tt-28,"#ffd166")}let Z=K(C.x),ct=j(C.z),xt=Math.sin(C.camYaw),Et=Math.cos(C.camYaw);i.beginPath(),i.arc(Z,ct,16,0,Math.PI*2),i.fillStyle="rgba(45,212,255,0.25)",i.fill(),i.save(),i.translate(Z,ct),i.rotate(Math.atan2(Et,xt)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,7),i.lineTo(-4,0),i.lineTo(-7,-7),i.closePath(),i.fillStyle="#ffffff",i.strokeStyle="#05080b",i.lineWidth=2,i.fill(),i.stroke(),i.restore()}return{open:I,close:W,isOpen:()=>l,draw:F,state:()=>({open:l,cx:s.cx,cz:s.cz,z:s.z,zMin:u,sel:A})}}var bc=class extends ur{constructor(t=null){super();let e=new ne;e.deleteAttribute("uv");let i=new ht({side:Xe}),s=new ht,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new Ts(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Lt(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Lt(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Lt(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Lt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let f=new Lt(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new Lt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let u=new Lt(e,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new Lt(e,Rr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let g=new Lt(e,Rr(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let A=new Lt(e,Rr(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);let m=new Lt(e,Rr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let x=new Lt(e,Rr(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let v=new Lt(e,Rr(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(n){let t=new Te;return t.color.setScalar(n),t}function Ym({contacts:n,faces:t,onCall:e,onDone:i}){let s=x=>document.getElementById(x),r=s("phone"),o=s("ph-list"),a=s("ph-call"),c=s("ph-who"),l=s("ph-status"),h=null,f=0,d=null,u=!1;for(let x of n){let v=document.createElement("div");v.className="ph-row";let _=document.createElement("div");_.className="ph-av",t[x.idx]?_.style.backgroundImage=`url("${t[x.idx]}")`:_.textContent=x.name[0];let T=document.createElement("div");T.className="ph-name",T.textContent=x.name;let P=document.createElement("button");P.className="ph-call-btn",P.textContent="CALL",P.addEventListener("click",()=>A(x)),v.append(_,T,P),o.appendChild(v)}function p(){h=null,d=null,a.classList.add("hidden"),o.classList.remove("hidden")}function g(x,v){o.classList.add("hidden"),a.classList.remove("hidden"),c.textContent=x.name,l.textContent=v}function A(x){h||(d=x,h="ringing",f=0,g(x,"Calling..."))}function m(x){if(h){if(f+=x,h==="ringing"&&f>2.2)u=!!e(d.idx),h="talk",f=0,l.textContent=u?'"'+d.line+'"':d.name+" is not picking up";else if(h==="talk"&&f>2.6){let v=d.name;p(),r.classList.add("hidden"),i(v,u)}}}return{update:m,open(){r.classList.remove("hidden")},close(){r.classList.add("hidden")},toggle(){r.classList.toggle("hidden")},hangUp(){h&&p()},isCalling(){return!!h},bind(){s("ph-close").addEventListener("click",()=>r.classList.add("hidden")),s("ph-end").addEventListener("click",()=>p())}}}var Xm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xb=new hr(-1,1,1,-1,0,1),Pu=class extends pe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},qb=new Pu,Pi=class{constructor(t){this._mesh=new Lt(qb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _c=class extends On{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yi.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var So=class extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sc=class extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Tc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new _t);this._width=i.width,this._height=i.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _c(Xm),this.copyPass.material.blending=ri,this.clock=new Ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(o instanceof So?i=!0:o instanceof Sc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cc=class extends On{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var qm={name:"AfterimageShader",uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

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

		}`};var Pc=class extends On{constructor(t=.96){super(),this.shader=qm,this.uniforms=yi.clone(this.shader.uniforms),this.uniforms.damp.value=t,this.textureComp=new ln(window.innerWidth,window.innerHeight,{magFilter:Ye,type:Tn}),this.textureOld=new ln(window.innerWidth,window.innerHeight,{magFilter:Ye,type:Tn}),this.compFsMaterial=new Ze({uniforms:this.uniforms,vertexShader:this.shader.vertexShader,fragmentShader:this.shader.fragmentShader}),this.compFsQuad=new Pi(this.compFsMaterial),this.copyFsMaterial=new Te,this.copyFsQuad=new Pi(this.copyFsMaterial)}render(t,e,i){this.uniforms.tOld.value=this.textureOld.texture,this.uniforms.tNew.value=i.texture,t.setRenderTarget(this.textureComp),this.compFsQuad.render(t),this.copyFsQuad.material.map=this.textureComp.texture,this.renderToScreen?(t.setRenderTarget(null),this.copyFsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.copyFsQuad.render(t));let s=this.textureOld;this.textureOld=this.textureComp,this.textureComp=s}setSize(t,e){this.textureComp.setSize(t,e),this.textureOld.setSize(t,e)}dispose(){this.textureComp.dispose(),this.textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this.compFsQuad.dispose(),this.copyFsQuad.dispose()}};var Km={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rc=class extends On{constructor(){super();let t=Km;this.uniforms=yi.clone(t.uniforms),this.material=new Ha({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ah?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Jm(n,t,e){let i=new ln(1,1,{samples:4,type:Tn}),s=new Tc(n,i);s.setPixelRatio(n.getPixelRatio()),s.addPass(new Cc(t,e));let r=new Pc(0);s.addPass(r),s.addPass(new Rc);let o=0;return{setSize(a,c){s.setPixelRatio(n.getPixelRatio()),s.setSize(a,c)},setAmount(a){o=a,r.uniforms.damp.value=a},render(){o>0?s.render():n.render(t,e)}}}var Bn=null,Ri=null,Ru=null,jm=!1,Br=!1,To=null,Co=null,Zm=.7;function Po(){if(Bn)return Bn;if(jm)return null;jm=!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Bn=new n}catch(e){return null}Ri=Bn.createGain(),Ri.gain.value=Br?0:Zm,Ri.connect(Bn.destination),Ru=Bn.createBuffer(1,Math.floor(Bn.sampleRate*.6),Bn.sampleRate);let t=Ru.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return Bn}document.addEventListener("visibilitychange",()=>{Bn&&(document.hidden?Bn.suspend().catch(()=>{}):Bn.resume().catch(()=>{}))});function Bc(){let n=Po();n&&n.state==="suspended"&&n.resume().catch(()=>{})}function Ro(n,t,e,i,s){let r=Po();if(!r)return;let o=r.currentTime,a=r.createOscillator(),c=r.createGain();a.type=n,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+i),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+i),a.connect(c),c.connect(Ri),a.start(o),a.stop(o+i+.02)}function Bu(n,t,e){let i=Po();if(!i)return;let s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter(),a=i.createGain();r.buffer=Ru,o.type="lowpass",o.frequency.value=n,a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(Ri),r.start(s,Math.random()*.2),r.stop(s+t+.02)}function Lu(n=1){Bu(2200,.12,.5*n),Ro("sine",160,45,.18,.7*n)}function $m(){Ro("sine",140,40,.3,.8),Bu(500,.15,.25)}function t0(){Ro("triangle",700,1300,.14,.18)}function e0(){Bu(700,.45,.6),Ro("sine",90,30,.35,.6)}function Du(n){Ro("square",n?520:780,n?780:520,.06,.1)}function Bo(n){let t=Po();if(t){if(n&&!To){let e=t.createOscillator(),i=t.createOscillator(),s=t.createGain(),r=t.createGain();e.type="triangle",e.frequency.value=820,i.frequency.value=.9,s.gain.value=240,i.connect(s),s.connect(e.frequency),r.gain.value=.06,e.connect(r),r.connect(Ri),e.start(),i.start(),To={o:e,lfo:i,g:r}}else if(!n&&To){let{o:e,lfo:i,g:s}=To;To=null,s.gain.setTargetAtTime(0,t.currentTime,.05),e.stop(t.currentTime+.3),i.stop(t.currentTime+.3)}}}function Lo(n,t){let e=Po();if(!e)return;if(t&&!Co){let s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",r.type="lowpass",r.frequency.value=500,o.gain.value=0,s.connect(r),r.connect(o),o.connect(Ri),s.start(),Co={o:s,g:o}}if(!Co)return;let i=e.currentTime;Co.o.frequency.setTargetAtTime(38+Math.min(40,n)*2.2,i,.1),Co.g.gain.setTargetAtTime(t?.035+Math.min(.03,n*.002):0,i,.1)}function n0(){return Br}function i0(){return Br=!Br,Bn&&Ri&&Ri.gain.setTargetAtTime(Br?0:Zm,Bn.currentTime,.05),Br}var Ve=n=>document.getElementById(n),Kb=2600,Jb=n=>new Promise(t=>setTimeout(t,n)),Kn="boot",Uu=!1,Lc={play(){},pause(){},resume(){}},o0=()=>Kn==="boot"||Kn==="title";function a0(){let n=n0()?"SOUND OFF":"SOUND ON";for(let t of["title-sound","pause-sound"])Ve(t).textContent=n;Ve("btn-mute-label").textContent=n}function Iu(){i0(),a0()}function c0(){let n=Math.max(0,Kb-performance.now());setTimeout(()=>{Kn==="boot"&&(Kn="title",Ve("boot").classList.add("off"),Ve("title").classList.remove("off"))},n)}function l0(){Kn="play",Uu=!1;for(let n of["title","pause","howto"])Ve(n).classList.add("off")}async function jb(){Kn!=="title"||Uu||(Uu=!0,Bc(),Ve("fade").classList.add("on"),await Jb(450),Lc.play(),Ve("fade").classList.remove("on"))}function h0(){Kn==="play"&&(Kn="pause",Lo(0,!1),Bo(!1),Lc.pause(),Ve("pause").classList.remove("off"))}function u0(){if(Kn==="pause"){Kn="play";for(let n of["pause","howto"])Ve(n).classList.add("off");Lc.resume()}}function r0(){Kn==="play"?h0():Kn==="pause"&&u0()}function f0(n){Lc=n,a0(),Ve("btn-play").addEventListener("click",jb),Ve("title-howto").addEventListener("click",()=>Ve("howto").classList.remove("off")),Ve("pause-howto").addEventListener("click",()=>Ve("howto").classList.remove("off")),Ve("howto-back").addEventListener("click",()=>Ve("howto").classList.add("off")),Ve("title-sound").addEventListener("click",Iu),Ve("pause-sound").addEventListener("click",Iu),Ve("btn-resume").addEventListener("click",u0),Ve("btn-mute").addEventListener("pointerdown",t=>{t.preventDefault(),Iu()}),Ve("btn-pause").addEventListener("pointerdown",t=>{t.preventDefault(),r0()}),document.addEventListener("keydown",t=>{(t.key==="Escape"||t.key==="p"||t.key==="P")&&r0()}),document.addEventListener("visibilitychange",()=>{document.hidden&&h0()})}var je=n=>document.getElementById(n),Zb=4.2,$b=7.6,d0=1.8,Do=15,zu=1.4,t_=.13,Fu=130,e_=.8,n_=9,i_=window.FACE_NAMES||["YOU","B2","PARI","SITARA","RUDRANSH"],s_=[{idx:1,name:"B2",line:"yo, where you at?"},{idx:2,name:"PARI",line:"come get me, I'm bored"},{idx:3,name:"SITARA",line:"I'm close, on my way"},{idx:4,name:"RUDRANSH",line:"bro, wait up, coming"}],Gu=window.FACE_PHOTOS||[];var Jn=new Jr({canvas:je("gl"),antialias:!0}),Nu=Math.min(window.devicePixelRatio||1,2),Bi=Nu;Jn.setPixelRatio(Bi);Jn.shadowMap.enabled=!0;Jn.shadowMap.type=dh;Jn.toneMapping=ro;Jn.toneMappingExposure=1.05;var An=new ur;An.fog=new Ba(Wp,190,680);An.environment=new Xi(Jn).fromScene(new bc,.04).texture;var Ln=new cn(60,1,.1,1e3);Ln.layers.enable(1);var Ou=Jm(Jn,An,Ln);function Vu(){Jn.setSize(window.innerWidth,window.innerHeight,!1),Ou.setSize(window.innerWidth,window.innerHeight),Ln.aspect=window.innerWidth/window.innerHeight,Ln.updateProjectionMatrix()}window.addEventListener("resize",Vu);Vu();var zo=Yp(An),Qu=sp(An),A0=Qu.mesh;Um(An);var Fo=Zp(An,Jn,Qu,Yn);Cr(An);$p(An);qA(An,Rn);var kn=Bm(An,Gu,i_),r_=14724201,Dr=_u({shirt:2976991,pants:2899536,skin:r_,hair:1776411,curly:!1,long:!1,sleeve:"long"},Gu[0]||null);Dr.scale.setScalar(1.7/1.81);An.add(Dr);var Je=[],Io=Xn(4242);Sm(An,16,Je,Io);bm(An,8,Je,zo.start.x,zo.start.z,Io);var tt={x:zo.start.x,z:zo.start.z,h:0,y:0,vy:0,hp:100,ammo:Do,reload:0,fireCd:0,inCar:null,dead:0,lastHurt:-99,kills:0,camYaw:0},un={yaw:0,pitch:.35},E0=!1,Hu=0,Dc=0,ss=!1,ii=0,dn=0,Hc=-99,p0=-99,zc=0,Uo=0,m0=0,o_=km(je("minimap")),y0=()=>{ss&&!Li.isOpen()&&Li.open(tt)},Li=Wm(je("fullmap"),je("fm-canvas"),(n,t)=>a_(n,t));Nm(je("minimap"),y0);je("btn-map").addEventListener("pointerdown",n=>{n.preventDefault(),y0()});function a_(n,t){let e=tt.inCar,i=Xp(n,t,e?1.6:.6);if(!i){Di("NO ROOM THERE",2);return}tt.x=i.x,tt.z=i.z,tt.y=0,tt.vy=0,e&&(e.x=i.x,e.z=i.z,e.v=0),Di("TELEPORTED",2)}var b0=new pe,Nc=new jr(b0,new Es({color:16773536}));Nc.visible=!1;An.add(Nc);var Wu=n=>[Math.sin(n),Math.cos(n)],_0=n=>[-Math.cos(n),Math.sin(n)],g0=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*Math.min(1,e);function Di(n,t=2.5){let e=je("banner");e.textContent=n,e.style.opacity="1",Uo=t;let i=je("feed"),s=document.createElement("div");for(s.className="fe",s.textContent=n,i.appendChild(s);i.children.length>4;)i.removeChild(i.firstChild);zc=4}function S0(n){dn=Math.min(5,dn+n),Hc=ii}function ku(){for(let n of Je)n.kind==="police"&&(n.expire=6)}function c_(n,t,e,i,s){let r=Math.hypot(e,i)||1,o=e/r,a=i/r;for(let c=.5;c<s;c+=.5){let l=n+o*c,h=t+a*c;for(let f of Rn)if(f.h>1&&Eu(l,h,f))return c}return s}function l_(n,t,e,i,s,r,o){b0.setFromPoints([new D(n,t,e),new D(n+i*o,t+s*o,e+r*o)]),Nc.visible=!0,Fc=.06}var Fc=0;function T0(){tt.ammo--,tt.fireCd=t_,Lu();let n=Math.cos(un.pitch),t=Math.sin(un.pitch),[e,i]=Wu(un.yaw),s=e*n,r=-t,o=i*n,a=Zt(tt.x,tt.z)+(tt.inCar?1.2:1.45),c=tt.x,l=tt.z,h=c_(c,l,s,o,Fu),f=kn.shoot(c,a,l,s,r,o,Math.min(Fu,h));l_(c,a,l,s,r,o,f?f.dist:Math.min(Fu,h)),kn.witnesses(tt.x,tt.z,25)>0&&ii-p0>2&&(p0=ii,S0(1),Di("WITNESSED!",1.5)),f&&kn.hurt(f.person,60,f.head)&&(tt.kills++,t0(),Di(f.person.friend?f.person.name+" DOWN":"DOWN",1.2))}function C0(){tt.hp=0,tt.dead=3.5,Bo(!1),Lo(0,!1),tt.inCar&&(tt.inCar.kind="parked",tt.inCar.v=0,tt.inCar=null),dn=0,ku(),kn.dismissAll(),Ho.hangUp(),je("banner").style.opacity="1",je("banner").textContent="WASTED",Uo=3.5}function P0(n){tt.dead>0||($m(),tt.hp-=n,tt.lastHurt=ii,tt.hp<=0&&C0())}function Yu(n){let t=null,e=n;for(let i of Je){if(i.kind==="police"||i.kind==="player")continue;let s=Math.hypot(i.x-tt.x,i.z-tt.z);s<e&&(t=i,e=s)}return t}function R0(n){n.kind="player",tt.inCar=n,tt.y=0,tt.vy=0,Du(!0),Di("IN CAR",1.2)}function h_(){let n=tt.inCar,[t,e]=_0(n.h);n.kind="parked",n.v=0,tt.inCar=null,Du(!1),tt.x=n.x+t*2.4,tt.z=n.z+e*2.4,Ti(tt,.4,Zt(tt.x,tt.z))}function B0(n){Fo.tick(n),ii+=n,Pr("phone")&&Ho.toggle();let t=zm(),e=Cu();if(un.yaw-=t.turn*2.4*n+e.dx*.006,un.pitch=Math.max(-1.45,Math.min(1.5,un.pitch+t.tilt*1.2*n+e.dy*.004)),tt.dead>0)tt.dead-=n,tt.dead<=0&&(tt.x=ao.x,tt.z=ao.z,tt.y=0,tt.hp=100,tt.ammo=Do,tt.dead=0,je("banner").style.opacity="0",Di("Taken to the hospital",2));else if(tt.inCar){let i=tt.inCar;Math.abs(t.turn)<.01&&Math.abs(e.dx)<.01&&(un.yaw=g0(un.yaw,i.h,1.5*n)),xm(i,n,t.sy,t.sx,t.brake),Mm(i,Je),Us(i),tt.x=i.x,tt.z=i.z,tt.h=i.h,Pr("act")&&h_()}else{let[i,s]=Wu(un.yaw),[r,o]=_0(un.yaw),a=r*t.sx+i*t.sy,c=o*t.sx+s*t.sy,l=Math.min(1,Math.hypot(t.sx,t.sy)),h=Math.hypot(a,c);if(l>.05&&h>0){let f=(t.run?$b:Zb)*l*n;tt.x+=a/h*f,tt.z+=c/h*f,tt.h=g0(tt.h,Math.atan2(a,c),12*n)}if(l>.05&&(tt.phase=(tt.phase||0)+n*(t.run?14:9)),Pr("jump")&&tt.y<=0&&(tt.vy=7),tt.vy-=20*n,tt.y=Math.max(0,tt.y+tt.vy*n),tt.y===0&&(tt.vy=0),Ti(tt,.4,Zt(tt.x,tt.z)+tt.y),Pr("act")){let f=Yu(4.5);f&&R0(f)}}tt.inCar&&(tt.x=tt.inCar.x,tt.z=tt.inCar.z),tt.reload>0&&(tt.reload-=n,tt.reload<=0&&(tt.ammo=Do)),Pr("reload")&&tt.ammo<Do&&tt.reload<=0&&tt.dead<=0&&(tt.reload=zu),tt.fireCd-=n,t.fire&&tt.dead<=0&&tt.reload<=0&&tt.fireCd<=0&&(tt.ammo>0?T0():tt.reload=zu),tt.ammo===0&&tt.reload<=0&&tt.dead<=0&&(tt.reload=zu);for(let i of Je)if(i.kind==="traffic"&&(Em(i,n,Je,Io),Us(i)),i.kind==="player"&&Math.abs(i.v)>4){let s=kn.runOver(i.x,i.z,d0,!1);s&&(tt.kills+=s,S0(1),e0(),Di("HIT AND RUN",1.5))}else i.kind!=="player"&&Math.abs(i.v)>4&&kn.runOver(i.x,i.z,d0,!0);for(let i=Je.length-1;i>=0;i--){let s=Je[i];if(s.kind!=="police")continue;let r=ym(s,n,tt.x,tt.z,Io);Us(s),s.fireCd-=n,r.shoot&&s.fireCd<=0&&tt.dead<=0&&(s.fireCd=e_,Lu(.4),Math.random()<.3+.06*dn&&P0(n_)),s.expire!==void 0?(s.expire-=n,s.expire<=0&&v0(i)):r.d>170&&v0(i)}if(dn===0&&ku(),Bo(dn>0&&tt.dead<=0),dn>0&&ii-m0>1&&tt.dead<=0){let i=Math.min(4,dn);Je.filter(s=>s.kind==="police").length<i&&_m(An,tt.x,tt.z,i,Je,Io),m0=ii}if(dn>0&&ii-Hc>20&&(dn--,Hc=ii-10,dn===0&&ku()),tt.dead<=0&&tt.hp<100){let i=Math.hypot(tt.x-en.x,tt.z-en.z)<16;(i||ii-tt.lastHurt>8)&&(tt.hp=Math.min(100,tt.hp+(i?20:6)*n))}Lo(tt.inCar?Math.abs(tt.inCar.v):0,!!tt.inCar&&tt.dead<=0),kn.update(n,tt.x,tt.z),Ho.update(n),f_(n)}function v0(n){let t=Je[n];An.remove(t.g),Je.splice(n,1)}function u_(){if(o0()){let x=performance.now()/1e3*.035;Ln.position.set(Math.cos(x)*300,190,Math.sin(x)*300),Ln.lookAt(0,0,0),Fo.follow(0,0),A0.position.copy(Ln.position);return}let n=tt.inCar,t=tt.x,e=tt.z,i=Zt(t,e)+(n?1.2:tt.y+1.6),s=n?9:5.2,r=Math.cos(un.pitch),o=Math.sin(un.pitch),[a,c]=Wu(un.yaw),l=Math.max(0,Math.min(1,-un.pitch/.9)),h=s-(s-(n?4:0))*l,f=t,d=i+.4,u=e,p=f-a*r*h,g=u-c*r*h,A=Zt(t,e)+.35+(n?1.65*l:0),m=Math.max(A,d+o*h);Ln.position.set(p,m,g),Ln.lookAt(p+a*r,m-o,g+c*r),E0=!n&&h<1.2,Fo.follow(tt.x,tt.z),A0.position.copy(Ln.position),tt.camYaw=un.yaw}var x0=-1,M0=-1;function Lr(n,t,e){let i=je(n);i[e]!==t&&(i[e]=t,i.textContent=t)}function f_(n){Uo>0&&(Uo-=n,Uo<=0&&(je("banner").style.opacity="0")),zc>0&&(zc-=n,zc<=0&&(je("feed").innerHTML="")),Fc>0&&(Fc-=n,Fc<=0&&(Nc.visible=!1)),dn!==x0&&(x0=dn,Lr("stars","\u2605".repeat(dn)+"\u2606".repeat(5-dn),"_t"));let t=Math.round(tt.hp);t!==M0&&(M0=t,je("hpfill").style.width=t+"%");let e=tt.reload>0?"RELOADING":tt.ammo+" / "+Do;Lr("ammo",e,"_t");let i=tt.inCar?Math.round(Math.abs(tt.inCar.v)*3.6)+" km/h":"";Lr("speed",i,"_t");let s="";tt.dead>0?s="":tt.inCar?s="E  GET OUT":Yu(4.5)&&(s="E  GET IN"),Lr("prompt",s,"_t"),Lr("kills","KO "+tt.kills,"_t")}var Ic=0,Uc=0;function d_(n){Ic=n<24?Ic+1:0,Uc=n>50?Uc+1:0;let t=Bi;Ic>=4&&Bi>1?(t=Math.max(1,Bi-.25),Ic=0):Uc>=8&&Bi<Nu&&(t=Math.min(Nu,Bi+.25),Uc=0),t!==Bi&&(Bi=t,Jn.setPixelRatio(Bi),Vu())}function L0(n){requestAnimationFrame(L0),vo.value=n/1e3;let t=(n-w0)/1e3,e=Math.min(.05,t);if(w0=n,Hu++,Dc+=t,Dc>=.5){let r=Hu/Dc;Lr("fps",Math.round(r)+" FPS","_fps"),Hu=0,Dc=0,d_(r)}ss&&!Li.isOpen()?B0(e):Cu(),u_(),NA(Ln.position,n/1e3,{x:tt.x,z:tt.z,dt:t}),Tp(Ln),vm(Je),Yn.lampBeams&&Yn.lampBeams.draw(Ln),Li.isOpen()?Li.draw(tt,Je,kn.list):(Qu.updateEnv(Jn,Ln.position,e),Ou.setAmount(tt.inCar&&tt.dead<=0?Math.min(1,Math.max(0,(Math.abs(tt.inCar.v)-12)/14))*.78:0),Ou.render(),ss&&o_(tt,Je,kn.list)),Dr.visible=!tt.inCar&&tt.dead<=0&&!E0,Dr.position.set(tt.x,Zt(tt.x,tt.z)+tt.y,tt.z),Dr.rotation.y=tt.h;let i=Dr.userData,s=tt.phase&&tt.y===0?Math.sin(tt.phase)*.6:0;i.legL.rotation.x=s,i.legR.rotation.x=-s,i.armL.rotation.x=-s*.7,i.armR.rotation.x=s*.7}var w0=performance.now();requestAnimationFrame(L0);function D0(){Bc(),ss=!0,l0(),je("hud").classList.remove("hidden"),Di("Welcome to Prateek Finest",2)}f0({play:D0,pause:()=>{ss=!1},resume:()=>{ss=!0}});Fm();Hm(je("stick"),je("knob"));Om(je("look"));var Ho=Ym({contacts:s_,faces:Gu,onCall:n=>kn.callFriend(n,tt.x,tt.z),onDone:(n,t)=>Di(t?n+" is on the way":n+" is not around",2.5)});Ho.bind();je("btn-phone").addEventListener("pointerdown",n=>{n.preventDefault(),Ho.open()});c0();window.city={start:D0,advance(n){let t=Math.round(n*60);for(let e=0;e<t;e++)B0(1/60)},state(){let n=Je.filter(t=>t.kind==="police").length;return{running:ss,inCar:!!tt.inCar,carKind:tt.inCar?tt.inCar.kind:null,hp:Math.round(tt.hp),dead:tt.dead>0,stars:dn,ammo:tt.ammo,reloading:tt.reload>0,kills:tt.kills,x:tt.x,z:tt.z,h:tt.h,yaw:un.yaw,pitch:un.pitch,carV:tt.inCar?tt.inCar.v:0,police:n,alive:kn.list.filter(t=>t.alive).length,people:kn.list.length,cars:Je.length}},debug:{P:tt,cam:un,cars:Je,people:kn,trees:Pn,renderer:Jn,lighting:Fo,groundY:Zt,setHour(n){Fo.setHour(n)},signs:zo.signs,setStars(n){dn=n,Hc=ii},openMap(){ss&&Li.open(tt)},closeMap(){Li.close()},mapOpen:()=>Li.isOpen(),mapState:()=>Li.state(),clearPolice(){for(let n of Je)n.kind==="police"&&(n.expire=.01)},teleport(n,t,e){tt.inCar?(tt.inCar.x=n,tt.inCar.z=t,e!==void 0&&(tt.inCar.h=e)):(tt.x=n,tt.z=t,e!==void 0&&(tt.h=e))},nearestCar:n=>Yu(n),getIn(n){R0(n)},hurtPlayer:P0,killHp(){tt.hp=0,C0()},fire:T0}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

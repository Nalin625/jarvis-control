(()=>{var ih="160";var ag=0,zu=1,cg=2;var vd=1,sh=2,gi=3,oi=0,Ye=1,we=2;var ri=0,Ks=1,ms=2,Ou=3,Fu=4,lg=5,hs=100,hg=101,ug=102,Hu=103,Bu=104,fg=200,dg=201,pg=202,mg=203,ml=204,gl=205,gg=206,xg=207,_g=208,vg=209,yg=210,Mg=211,Eg=212,Sg=213,wg=214,bg=0,Tg=1,Ag=2,oa=3,Rg=4,Cg=5,Pg=6,Ig=7,yd=0,Lg=1,Dg=2,Hi=0,rh=1,oh=2,ah=3,eo=4,Ug=5,ch=6;var Md=300,tr=301,er=302,kr=303,xl=304,Oa=306,_n=1e3,Dn=1001,_l=1002,qe=1003,ku=1004;var Lc=1005;var on=1006,Ng=1007;var _i=1008;var Bi=1009,zg=1010,Og=1011,lh=1012,Ed=1013,Oi=1014,Fi=1015,An=1016,Sd=1017,wd=1018,fs=1020,Fg=1021,Un=1023,Hg=1024,Bg=1025,ds=1026,nr=1027,kg=1028,bd=1029,Gg=1030,Td=1031,Ad=1033,Dc=33776,Uc=33777,Nc=33778,zc=33779,Gu=35840,Vu=35841,Wu=35842,Xu=35843,Rd=36196,qu=37492,Yu=37496,Zu=37808,$u=37809,Ju=37810,Ku=37811,ju=37812,Qu=37813,tf=37814,ef=37815,nf=37816,sf=37817,rf=37818,of=37819,af=37820,cf=37821,Oc=36492,lf=36494,hf=36495,Vg=36283,uf=36284,ff=36285,df=36286;var aa=2300,ca=2301,Fc=2302,pf=2400,mf=2401,gf=2402;var Cd=3e3,ps=3001,Wg=3200,Xg=3201,Pd=0,qg=1,Tn="",ie="srgb",vi="srgb-linear",hh="display-p3",Fa="display-p3-linear",la="linear",Re="srgb",ha="rec709",ua="p3";var Ps=7680;var xf=519,Yg=512,Zg=513,$g=514,Id=515,Jg=516,Kg=517,jg=518,Qg=519,_f=35044,Ha=35048;var vf="300 es",vl=1035,xi=2e3,fa=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,yl=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function an(n,t,e){return Math.max(t,Math.min(e,n))}function tx(n,t){return(n%t+t)%t}function Bc(n,t,e){return(1-e)*n+e*t}function yf(n){return(n&n-1)===0&&n!==0}function Ml(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],_=s[4],E=s[7],A=s[2],T=s[5],M=s[8];return r[0]=o*x+a*v+c*A,r[3]=o*p+a*_+c*T,r[6]=o*m+a*E+c*M,r[1]=l*x+h*v+f*A,r[4]=l*p+h*_+f*T,r[7]=l*m+h*E+f*M,r[2]=d*x+u*v+g*A,r[5]=d*p+u*_+g*T,r[8]=d*m+u*E+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new ge;function Ld(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ex(){let n=da("canvas");return n.style.display="block",n}var Mf={};function Or(n){n in Mf||(Mf[n]=!0,console.warn(n))}var Ef=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sf=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lo={[vi]:{transfer:la,primaries:ha,toReference:n=>n,fromReference:n=>n},[ie]:{transfer:Re,primaries:ha,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Fa]:{transfer:la,primaries:ua,toReference:n=>n.applyMatrix3(Sf),fromReference:n=>n.applyMatrix3(Ef)},[hh]:{transfer:Re,primaries:ua,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Sf),fromReference:n=>n.applyMatrix3(Ef).convertLinearToSRGB()}},nx=new Set([vi,Fa]),be={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!nx.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Lo[t].toReference,s=Lo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Lo[n].primaries},getTransfer:function(n){return n===Tn?la:Lo[n].transfer}};function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,pa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=da("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(js(e[i]/255)*255):e[i]=js(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ix=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=cr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sx=0,Nn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Dn,s=Dn,r=on,o=_i,a=Un,c=Bi,l=n.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=cr(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ps?ie:Tn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ie?ps:Cd}set encoding(t){Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ps?ie:Tn}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Md;Nn.DEFAULT_ANISOTROPY=1;var Ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,E=(u+1)/2,A=(m+1)/2,T=(h+d)/4,M=(f+x)/4,C=(g+p)/4;return _>E&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=M/i):E>A?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=M/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends Gi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ps?ie:Tn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends El{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ga=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sl=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let p=1-a,m=c*d+l*u+h*g+f*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,m*v);p=Math.sin(p*T)/A,a=Math.sin(a*T)/A}let E=a*v;if(c=c*p+d*E,l=l*p+u*E,h=h*p+g*E,f=f*p+x*E,p===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new D,wf=new Pe,yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),Uo.subVectors(this.max,Pr),Ls.subVectors(t.a,Pr),Ds.subVectors(t.b,Pr),Us.subVectors(t.c,Pr),Li.subVectors(Ds,Ls),Di.subVectors(Us,Ds),rs.subVectors(Ls,Us);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-rs.z,rs.y,Li.z,0,-Li.x,Di.z,0,-Di.x,rs.z,0,-rs.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-rs.y,rs.x,0];return!Xc(e,Ls,Ds,Us,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Xc(e,Ls,Ds,Us,Uo))?!1:(No.crossVectors(Li,Di),e=[No.x,No.y,No.z],Xc(e,Ls,Ds,Us,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,Do=new yi,Ls=new D,Ds=new D,Us=new D,Li=new D,Di=new D,rs=new D,Pr=new D,Uo=new D,No=new D,os=new D;function Xc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rx=new yi,Ir=new D,qc=new D,Vi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(qc)),this.expandByPoint(Ir.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new D,Yc=new D,zo=new D,Ui=new D,Zc=new D,Oo=new D,$c=new D,xa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Ui.dot(this.direction),c=-Ui.dot(zo),l=Ui.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yc).addScaledVector(zo,d),u}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){Zc.subVectors(e,t),Oo.subVectors(i,t),$c.crossVectors(Zc,Oo);let o=this.direction.dot($c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(Oo.crossVectors(Ui,Oo));if(c<0)return null;let l=a*this.direction.dot(Zc.cross(Ui));if(l<0||c+l>o)return null;let h=-a*Ui.dot($c);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ox,t,ax)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ni.crossVectors(i,In),Ni.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ni.crossVectors(i,In)),Ni.normalize(),Fo.crossVectors(In,Ni),s[0]=Ni.x,s[4]=Fo.x,s[8]=In.x,s[1]=Ni.y,s[5]=Fo.y,s[9]=In.y,s[2]=Ni.z,s[6]=Fo.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],_=i[7],E=i[11],A=i[15],T=s[0],M=s[4],C=s[8],y=s[12],S=s[1],N=s[5],X=s[9],Q=s[13],L=s[2],z=s[6],P=s[10],W=s[14],G=s[3],V=s[7],Y=s[11],K=s[15];return r[0]=o*T+a*S+c*L+l*G,r[4]=o*M+a*N+c*z+l*V,r[8]=o*C+a*X+c*P+l*Y,r[12]=o*y+a*Q+c*W+l*K,r[1]=h*T+f*S+d*L+u*G,r[5]=h*M+f*N+d*z+u*V,r[9]=h*C+f*X+d*P+u*Y,r[13]=h*y+f*Q+d*W+u*K,r[2]=g*T+x*S+p*L+m*G,r[6]=g*M+x*N+p*z+m*V,r[10]=g*C+x*X+p*P+m*Y,r[14]=g*y+x*Q+p*W+m*K,r[3]=v*T+_*S+E*L+A*G,r[7]=v*M+_*N+E*z+A*V,r[11]=v*C+_*X+E*P+A*Y,r[15]=v*y+_*Q+E*W+A*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=f*p*l-x*d*l+x*c*u-a*p*u-f*c*m+a*d*m,_=g*d*l-h*p*l-g*c*u+o*p*u+h*c*m-o*d*m,E=h*x*l-g*f*l+g*a*u-o*x*u-h*a*m+o*f*m,A=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,T=e*v+i*_+s*E+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return t[0]=v*M,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*m-i*d*m)*M,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*M,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*M,t[4]=_*M,t[5]=(h*p*r-g*d*r+g*s*u-e*p*u-h*s*m+e*d*m)*M,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*M,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*M,t[8]=E*M,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*m-e*f*m)*M,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*M,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*M,t[12]=A*M,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*p+e*f*p)*M,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*M,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,x=o*h,p=o*f,m=a*f,v=c*l,_=c*h,E=c*f,A=i.x,T=i.y,M=i.z;return s[0]=(1-(x+m))*A,s[1]=(u+E)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(u-E)*T,s[5]=(1-(d+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+_)*M,s[9]=(p-v)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let l=1/r,h=1/o,f=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=xi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),u,g;if(a===xi)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=xi){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),d=(e+t)*l,u=(i+s)*h,g,x;if(a===xi)g=(o+r)*f,x=-2*f;else if(a===fa)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new D,jn=new re,ox=new D(0,0,0),ax=new D(1,1,1),Ni=new D,Fo=new D,In=new D,bf=new re,Tf=new Pe,ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cx=0,Af=new D,zs=new Pe,di=new re,Ho=new D,Lr=new D,lx=new D,hx=new Pe,Rf=new D(1,0,0),Cf=new D(0,1,0),Pf=new D(0,0,1),ux={type:"added"},fx={type:"removed"},hn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ai,i=new Pe,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ge}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Rf,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rf,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Lr,Ho,this.up):di.lookAt(Ho,Lr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(di),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ux)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new D(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new D,pi=new D,Jc=new D,mi=new D,Os=new D,Fs=new D,If=new D,Kc=new D,jc=new D,Qc=new D,Bo=!1,Ys=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),pi.subVectors(i,e),Jc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(pi),c=Qn.dot(Jc),l=pi.dot(pi),h=pi.dot(Jc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(t,e,i,s,r,o,a,c){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),pi.subVectors(t,e),Qn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Qn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,i),Fs.subVectors(r,i),Kc.subVectors(t,i);let c=Os.dot(Kc),l=Fs.dot(Kc);if(c<=0&&l<=0)return e.copy(i);jc.subVectors(t,s);let h=Os.dot(jc),f=Fs.dot(jc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Os,o);Qc.subVectors(t,r);let u=Os.dot(Qc),g=Fs.dot(Qc);if(g>=0&&u<=g)return e.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Fs,a);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return If.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(If,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Os,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=tx(t,1),e=an(e,0,1),i=an(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=tl(o,r,t+1/3),this.g=tl(o,r,t),this.b=tl(o,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ie){let i=Dd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Gc(t.r),this.g=Gc(t.g),this.b=Gc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ie){return be.fromWorkingColorSpace(xn.copy(this),t),Math.round(an(xn.r*255,0,255))*65536+Math.round(an(xn.g*255,0,255))*256+Math.round(an(xn.b*255,0,255))}getHexString(t=ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ie){be.fromWorkingColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(ko);let i=Bc(zi.h,ko.h,e),s=Bc(zi.s,ko.s,e),r=Bc(zi.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new zt;zt.NAMES=Dd;var dx=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Ks,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==gl&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ie=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new D,Go=new yt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_f,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_f&&(t.usage=this.usage),t}};var va=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ya=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}};var px=0,Vn=new re,el=new hn,Hs=new D,Ln=new yi,Dr=new yi,rn=new D,ye=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?ya:va)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Ln.min,Dr.min),Ln.expandByPoint(rn),rn.addVectors(Ln.max,Dr.max),Ln.expandByPoint(rn)):(Ln.expandByPoint(Dr.min),Ln.expandByPoint(Dr.max))}Ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Hs.fromBufferAttribute(t,l),rn.add(Hs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new D,h[S]=new D;let f=new D,d=new D,u=new D,g=new yt,x=new yt,p=new yt,m=new D,v=new D;function _(S,N,X){f.fromArray(s,S*3),d.fromArray(s,N*3),u.fromArray(s,X*3),g.fromArray(o,S*2),x.fromArray(o,N*2),p.fromArray(o,X*2),d.sub(f),u.sub(f),x.sub(g),p.sub(g);let Q=1/(x.x*p.y-p.x*x.y);isFinite(Q)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-x.y).multiplyScalar(Q),v.copy(u).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(Q),l[S].add(m),l[N].add(m),l[X].add(m),h[S].add(v),h[N].add(v),h[X].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let S=0,N=E.length;S<N;++S){let X=E[S],Q=X.start,L=X.count;for(let z=Q,P=Q+L;z<P;z+=3)_(i[z+0],i[z+1],i[z+2])}let A=new D,T=new D,M=new D,C=new D;function y(S){M.fromArray(r,S*3),C.copy(M);let N=l[S];A.copy(N),A.sub(M.multiplyScalar(M.dot(N))).normalize(),T.crossVectors(C,N);let Q=T.dot(h[S])<0?-1:1;c[S*4]=A.x,c[S*4+1]=A.y,c[S*4+2]=A.z,c[S*4+3]=Q}for(let S=0,N=E.length;S<N;++S){let X=E[S],Q=X.start,L=X.count;for(let z=Q,P=Q+L;z<P;z+=3)y(i[z+0]),y(i[z+1]),y(i[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new Ge(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new re,as=new xa,Vo=new Vi,Df=new D,Bs=new D,ks=new D,Gs=new D,nl=new D,Wo=new D,Xo=new yt,qo=new yt,Yo=new yt,Uf=new D,Nf=new D,zf=new D,Zo=new D,$o=new D,Lt=class extends hn{constructor(t=new ye,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(nl.fromBufferAttribute(f,t),o?Wo.addScaledVector(nl,h):Wo.addScaledVector(nl.sub(e),h))}e.add(Wo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Vo.containsPoint(as.origin)===!1&&(as.intersectSphere(Vo,Df)===null||as.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),as.copy(t.ray).applyMatrix4(Lf),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),_=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=v,A=_;E<A;E+=3){let T=a.getX(E),M=a.getX(E+1),C=a.getX(E+2);s=Jo(this,m,t,i,l,h,f,T,M,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),_=a.getX(p+1),E=a.getX(p+2);s=Jo(this,o,t,i,l,h,f,v,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),_=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let E=v,A=_;E<A;E+=3){let T=E,M=E+1,C=E+2;s=Jo(this,m,t,i,l,h,f,T,M,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=p,_=p+1,E=p+2;s=Jo(this,o,t,i,l,h,f,v,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function mx(n,t,e,i,s,r,o,a){let c;if(t.side===Ye?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;$o.copy(a),$o.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($o);return l<e.near||l>e.far?null:{distance:l,point:$o.clone(),object:n}}function Jo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Bs),n.getVertexPosition(c,ks),n.getVertexPosition(l,Gs);let h=mx(n,t,e,i,Bs,ks,Gs,Zo);if(h){s&&(Xo.fromBufferAttribute(s,a),qo.fromBufferAttribute(s,c),Yo.fromBufferAttribute(s,l),h.uv=Ys.getInterpolation(Zo,Bs,ks,Gs,Xo,qo,Yo,new yt)),r&&(Xo.fromBufferAttribute(r,a),qo.fromBufferAttribute(r,c),Yo.fromBufferAttribute(r,l),h.uv1=Ys.getInterpolation(Zo,Bs,ks,Gs,Xo,qo,Yo,new yt),h.uv2=h.uv1),o&&(Uf.fromBufferAttribute(o,a),Nf.fromBufferAttribute(o,c),zf.fromBufferAttribute(o,l),h.normal=Ys.getInterpolation(Zo,Bs,ks,Gs,Uf,Nf,zf,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ys.getNormal(Bs,ks,Gs,f.normal),h.face=f}return h}var Qt=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function g(x,p,m,v,_,E,A,T,M,C,y){let S=E/M,N=A/C,X=E/2,Q=A/2,L=T/2,z=M+1,P=C+1,W=0,G=0,V=new D;for(let Y=0;Y<P;Y++){let K=Y*N-Q;for(let pt=0;pt<z;pt++){let j=pt*S-X;V[x]=j*v,V[p]=K*_,V[m]=L,l.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[m]=T>0?1:-1,h.push(V.x,V.y,V.z),f.push(pt/M),f.push(1-Y/C),W+=1}}for(let Y=0;Y<C;Y++)for(let K=0;K<M;K++){let pt=d+K+z*Y,j=d+K+z*(Y+1),ct=d+(K+1)+z*(Y+1),vt=d+(K+1)+z*Y;c.push(pt,j,vt),c.push(j,ct,vt),G+=6}a.addGroup(u,G,y),u+=G,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=ir(n[e]);for(let s in i)t[s]=i[s]}return t}function gx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ud(n){return n.getRenderTarget()===null?n.outputColorSpace:be.workingColorSpace}var Mi={clone:ir,merge:En},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ma=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends Ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Ws=1,Gr=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Vs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new cn(Vs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new cn(Vs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new cn(Vs,Ws,t,e);a.layers=this.layers,this.add(a);let c=new cn(Vs,Ws,t,e);c.layers=this.layers,this.add(c);let l=new cn(Vs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ea=class extends Nn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ps?ie:Tn),this.texture=new Ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ri});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=on),new Gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},il=new D,vx=new D,yx=new ge,ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=il.subVectors(i,e).cross(vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(il),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yx.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Vi,Ko=new D,Wr=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],g=s[9],x=s[10],p=s[11],m=s[12],v=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-r,d-l,p-u,E-m).normalize(),i[1].setComponents(c+r,d+l,p+u,E+m).normalize(),i[2].setComponents(c+o,d+h,p+g,E+v).normalize(),i[3].setComponents(c-o,d-h,p-g,E-v).normalize(),i[4].setComponents(c-a,d-f,p-x,E-_).normalize(),e===xi)i[5].setComponents(c+a,d+f,p+x,E+_).normalize();else if(e===fa)i[5].setComponents(a,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mx(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let f=l.array,d=l.usage,u=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,f){let d=h.array,u=h._updateRange,g=h.updateRanges;if(n.bindBuffer(f,l),u.count===-1&&g.length===0&&n.bufferSubData(f,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];e?n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var ke=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let _=0;_<l;_++){let E=_*f-r;g.push(E,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,E=v+l*(m+1),A=v+1+l*(m+1),T=v+1+l*m;u.push(_,E,T),u.push(E,A,T)}this.setIndex(u),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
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
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Px=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xx=`#define PI 3.141592653589793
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
} // validated`,qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yx=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`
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
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,M_=`struct PhysicalMaterial {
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
}`,E_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Ex,alphahash_pars_fragment:Sx,alphamap_fragment:wx,alphamap_pars_fragment:bx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Px,batching_vertex:Ix,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Ux,iridescence_fragment:Nx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:Gx,color_pars_vertex:Vx,color_vertex:Wx,common:Xx,cube_uv_reflection_fragment:qx,defaultnormal_vertex:Yx,displacementmap_pars_vertex:Zx,displacementmap_vertex:$x,emissivemap_fragment:Jx,emissivemap_pars_fragment:Kx,colorspace_fragment:jx,colorspace_pars_fragment:Qx,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:m_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:c_,gradientmap_pars_fragment:l_,lightmap_fragment:h_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:d_,lights_pars_begin:p_,lights_toon_fragment:g_,lights_toon_pars_fragment:x_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:y_,lights_physical_pars_fragment:M_,lights_fragment_begin:E_,lights_fragment_maps:S_,lights_fragment_end:w_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:I_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:U_,morphcolor_vertex:N_,morphnormal_vertex:z_,morphtarget_pars_vertex:O_,morphtarget_vertex:F_,normal_fragment_begin:H_,normal_fragment_maps:B_,normal_pars_fragment:k_,normal_pars_vertex:G_,normal_vertex:V_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:Z_,opaque_fragment:$_,packing:J_,premultiplied_alpha_fragment:K_,project_vertex:j_,dithering_fragment:Q_,dithering_pars_fragment:tv,roughnessmap_fragment:ev,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:_v,uv_vertex:vv,worldpos_vertex:yv,background_vert:Mv,background_frag:Ev,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:bv,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Pv,equirect_vert:Iv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:zv,meshlambert_vert:Ov,meshlambert_frag:Fv,meshmatcap_vert:Hv,meshmatcap_frag:Bv,meshnormal_vert:kv,meshnormal_frag:Gv,meshphong_vert:Vv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Zv,points_vert:$v,points_frag:Jv,shadow_vert:Kv,shadow_frag:jv,sprite_vert:Qv,sprite_frag:ty},Ft={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},si={basic:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:En([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:En([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:En([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:En([Ft.points,Ft.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:En([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:En([Ft.common,Ft.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:En([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:En([Ft.sprite,Ft.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:En([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:En([Ft.lights,Ft.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};si.physical={uniforms:En([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var jo={r:0,b:0,g:0};function ey(n,t,e,i,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(p,m){let v=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Oa)?(h===void 0&&(h=new Lt(new Qt(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:ir(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,(f!==_||d!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Lt(new ke(2,2),new je({name:"BackgroundMaterial",uniforms:ir(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(jo,Ud(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function ny(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function f(L,z,P,W,G){let V=!1;if(o){let Y=x(W,P,z);l!==Y&&(l=Y,u(l.object)),V=m(L,W,P,G),V&&v(L,W,P,G)}else{let Y=z.wireframe===!0;(l.geometry!==W.id||l.program!==P.id||l.wireframe!==Y)&&(l.geometry=W.id,l.program=P.id,l.wireframe=Y,V=!0)}G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,C(L,z,P,W),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,z,P){let W=P.wireframe===!0,G=a[L.id];G===void 0&&(G={},a[L.id]=G);let V=G[z.id];V===void 0&&(V={},G[z.id]=V);let Y=V[W];return Y===void 0&&(Y=p(d()),V[W]=Y),Y}function p(L){let z=[],P=[],W=[];for(let G=0;G<s;G++)z[G]=0,P[G]=0,W[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:W,object:L,attributes:{},index:null}}function m(L,z,P,W){let G=l.attributes,V=z.attributes,Y=0,K=P.getAttributes();for(let pt in K)if(K[pt].location>=0){let ct=G[pt],vt=V[pt];if(vt===void 0&&(pt==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),pt==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;Y++}return l.attributesNum!==Y||l.index!==W}function v(L,z,P,W){let G={},V=z.attributes,Y=0,K=P.getAttributes();for(let pt in K)if(K[pt].location>=0){let ct=V[pt];ct===void 0&&(pt==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),pt==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),G[pt]=vt,Y++}l.attributes=G,l.attributesNum=Y,l.index=W}function _(){let L=l.newAttributes;for(let z=0,P=L.length;z<P;z++)L[z]=0}function E(L){A(L,0)}function A(L,z){let P=l.newAttributes,W=l.enabledAttributes,G=l.attributeDivisors;P[L]=1,W[L]===0&&(n.enableVertexAttribArray(L),W[L]=1),G[L]!==z&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,z),G[L]=z)}function T(){let L=l.newAttributes,z=l.enabledAttributes;for(let P=0,W=z.length;P<W;P++)z[P]!==L[P]&&(n.disableVertexAttribArray(P),z[P]=0)}function M(L,z,P,W,G,V,Y){Y===!0?n.vertexAttribIPointer(L,z,P,G,V):n.vertexAttribPointer(L,z,P,W,G,V)}function C(L,z,P,W){if(i.isWebGL2===!1&&(L.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let G=W.attributes,V=P.getAttributes(),Y=z.defaultAttributeValues;for(let K in V){let pt=V[K];if(pt.location>=0){let j=G[K];if(j===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ct=j.normalized,vt=j.itemSize,St=e.get(j);if(St===void 0)continue;let Mt=St.buffer,At=St.type,Ut=St.bytesPerElement,Nt=i.isWebGL2===!0&&(At===n.INT||At===n.UNSIGNED_INT||j.gpuType===Ed);if(j.isInterleavedBufferAttribute){let Zt=j.data,B=Zt.stride,xt=j.offset;if(Zt.isInstancedInterleavedBuffer){for(let dt=0;dt<pt.locationSize;dt++)A(pt.location+dt,Zt.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let dt=0;dt<pt.locationSize;dt++)E(pt.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let dt=0;dt<pt.locationSize;dt++)M(pt.location+dt,vt/pt.locationSize,At,ct,B*Ut,(xt+vt/pt.locationSize*dt)*Ut,Nt)}else{if(j.isInstancedBufferAttribute){for(let Zt=0;Zt<pt.locationSize;Zt++)A(pt.location+Zt,j.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Zt=0;Zt<pt.locationSize;Zt++)E(pt.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let Zt=0;Zt<pt.locationSize;Zt++)M(pt.location+Zt,vt/pt.locationSize,At,ct,vt*Ut,vt/pt.locationSize*Zt*Ut,Nt)}}else if(Y!==void 0){let ct=Y[K];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(pt.location,ct);break;case 3:n.vertexAttrib3fv(pt.location,ct);break;case 4:n.vertexAttrib4fv(pt.location,ct);break;default:n.vertexAttrib1fv(pt.location,ct)}}}}T()}function y(){X();for(let L in a){let z=a[L];for(let P in z){let W=z[P];for(let G in W)g(W[G].object),delete W[G];delete z[P]}delete a[L]}}function S(L){if(a[L.id]===void 0)return;let z=a[L.id];for(let P in z){let W=z[P];for(let G in W)g(W[G].object),delete W[G];delete z[P]}delete a[L.id]}function N(L){for(let z in a){let P=a[z];if(P[L.id]===void 0)continue;let W=P[L.id];for(let G in W)g(W[G].object),delete W[G];delete P[L.id]}}function X(){Q(),h=!0,l!==c&&(l=c,u(l.object))}function Q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:X,resetDefaultState:Q,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:E,disableUnusedAttributes:T}}function iy(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(h[g],f[g]);else{u.multiDrawArraysWEBGL(r,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function sy(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=o||t.has("OES_texture_float"),A=_&&E,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:A,maxSamples:T}}function ry(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ti,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,_=v*4,E=m.clippingState||null;c.value=E,E=h(g,d,_,u);for(let A=0;A!==_;++A)E[A]=e[A];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,E=u;_!==x;++_,E+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function oy(n){let t=new WeakMap;function e(o,a){return a===kr?o.mapping=tr:a===xl&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kr||a===xl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vr(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var sr=class extends Ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,Of=[.125,.215,.35,.446,.526,.582],us=20,sl=new sr,Ff=new zt,rl=null,ol=0,al=0,ls=(1+Math.sqrt(5))/2,Xs=1/ls,Hf=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ls,Xs),new D(0,ls,-Xs),new D(Xs,0,ls),new D(-Xs,0,ls),new D(ls,Xs,0),new D(-ls,Xs,0)],Xi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rl,ol,al),t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:An,format:Un,colorSpace:vi,depthBuffer:!1},s=Bf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(r)),this._blurMaterial=cy(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,sl)}_sceneToCubeUV(t,e,i,s){let a=new cn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ff),h.toneMapping=Hi,h.autoClear=!1;let u=new Ie({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Lt(new Qt,u),x=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,x=!0):(u.color.copy(Ff),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;Qo(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hf[(s-1)%Hf.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Lt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*us-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):us;p>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${us}`);let m=[],v=0;for(let M=0;M<us;++M){let C=M/x,y=Math.exp(-C*C/2);m.push(y),M===0?v+=y:M<p&&(v+=2*y)}for(let M=0;M<m.length;M++)m[M]=m[M]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let E=this._sizeLods[s],A=3*E*(s>_-Zs?s-_+Zs:0),T=4*(this._cubeSize-E);Qo(e,A,T,3*E,2*E),c.setRenderTarget(e),c.render(f,sl)}};function ay(n){let t=[],e=[],i=[],s=n,r=n-Zs+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zs?c=Of[o-n+Zs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*u),_=new Float32Array(p*g*u),E=new Float32Array(m*g*u);for(let T=0;T<u;T++){let M=T%3*2/3-1,C=T>2?0:-1,y=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];v.set(y,x*g*T),_.set(d,p*g*T);let S=[T,T,T,T,T,T];E.set(S,m*g*T)}let A=new ye;A.setAttribute("position",new Ge(v,x)),A.setAttribute("uv",new Ge(_,p)),A.setAttribute("faceIndex",new Ge(E,m)),t.push(A),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bf(n,t,e){let i=new ln(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cy(n,t,e){let i=new Float32Array(us),s=new D(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function kf(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Gf(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function ly(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===kr||c===xl,h=c===tr||c===er;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Xi(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Xi(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function hy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function uy(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,E=v.length;_<E;_+=3){let A=v[_+0],T=v[_+1],M=v[_+2];d.push(A,T,T,M,M,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,E=v.length/3-1;_<E;_+=3){let A=_+0,T=_+1,M=_+2;d.push(A,T,T,M,M,A)}}else return;let p=new(Ld(d)?ya:va)(d,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function fy(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){n.drawElements(r,g,a,u*c),e.update(g,r,1)}function f(u,g,x){if(x===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,u*c,x),e.update(g,r,x)}function d(u,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(u[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,u,0,x);let m=0;for(let v=0;v<x;v++)m+=g[v];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function dy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function py(n,t){return n[0]-t[0]}function my(n,t){return Math.abs(t[1])-Math.abs(n[1])}function gy(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ce,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],M=h.morphAttributes.color||[],C=0;v===!0&&(C=1),_===!0&&(C=2),E===!0&&(C=3);let y=h.attributes.position.count*C,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*S*4*g),X=new ga(N,y,S,g);X.type=Fi,X.needsUpdate=!0;let Q=C*4;for(let z=0;z<g;z++){let P=A[z],W=T[z],G=M[z],V=y*S*4*z;for(let Y=0;Y<P.count;Y++){let K=Y*Q;v===!0&&(o.fromBufferAttribute(P,Y),N[V+K+0]=o.x,N[V+K+1]=o.y,N[V+K+2]=o.z,N[V+K+3]=0),_===!0&&(o.fromBufferAttribute(W,Y),N[V+K+4]=o.x,N[V+K+5]=o.y,N[V+K+6]=o.z,N[V+K+7]=0),E===!0&&(o.fromBufferAttribute(G,Y),N[V+K+8]=o.x,N[V+K+9]=o.y,N[V+K+10]=o.z,N[V+K+11]=G.itemSize===4?o.w:1)}}x={count:g,texture:X,size:new yt(y,S)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let v=0;v<d.length;v++)p+=d[v];let m=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let u=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<u;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(my);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(py);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let E=a[_],A=E[0],T=E[1];A!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),p&&h.getAttribute("morphNormal"+_)!==p[A]&&h.setAttribute("morphNormal"+_,p[A]),s[_]=T,m+=T):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",v),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function xy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Sa=class extends Nn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:ds,h!==ds&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ds&&(i=Oi),i===void 0&&h===nr&&(i=fs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zd=new Nn,Od=new Sa(1,1);Od.compareFunction=Id;var Fd=new ga,Hd=new Sl,Bd=new Ea,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ba(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function Ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),tn(e,i)}}function Sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),tn(e,i)}}function wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),tn(e,i)}}function by(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function Cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Od:zd;e.setTexture2D(t||r,s)}function Uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function Ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bd,s)}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fd,s)}function Oy(n){switch(n){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return My;case 35674:return Ey;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return zy}}function Fy(n,t){n.uniform1fv(this.addr,t)}function Hy(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function By(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function ky(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Gy(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vy(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wy(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xy(n,t){n.uniform1iv(this.addr,t)}function qy(n,t){n.uniform2iv(this.addr,t)}function Yy(n,t){n.uniform3iv(this.addr,t)}function Zy(n,t){n.uniform4iv(this.addr,t)}function $y(n,t){n.uniform1uiv(this.addr,t)}function Jy(n,t){n.uniform2uiv(this.addr,t)}function Ky(n,t){n.uniform3uiv(this.addr,t)}function jy(n,t){n.uniform4uiv(this.addr,t)}function Qy(n,t,e){let i=this.cache,s=t.length,r=Ba(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zd,r[o])}function tM(n,t,e){let i=this.cache,s=t.length,r=Ba(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hd,r[o])}function eM(n,t,e){let i=this.cache,s=t.length,r=Ba(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bd,r[o])}function nM(n,t,e){let i=this.cache,s=t.length,r=Ba(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function iM(n){switch(n){case 5126:return Fy;case 35664:return Hy;case 35665:return By;case 35666:return ky;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return $y;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}var wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iM(e.type)}},Tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},cl=/(\w+)(\])?(\[|\.)?/g;function Zf(n,t){n.seq.push(t),n.map[t.id]=t}function sM(n,t,e){let i=n.name,s=i.length;for(cl.lastIndex=0;;){let r=cl.exec(i),o=cl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(e,l===void 0?new wl(a,n,t):new bl(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Tl(a),Zf(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $f(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rM=37297,oM=0;function aM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function cM(n){let t=be.getPrimaries(be.workingColorSpace),e=be.getPrimaries(n),i;switch(t===e?i="":t===ua&&e===ha?i="LinearDisplayP3ToLinearSRGB":t===ha&&e===ua&&(i="LinearSRGBToLinearDisplayP3"),n){case vi:case Fa:return[i,"LinearTransferOETF"];case ie:case hh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Jf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+aM(n.getShaderSource(t),o)}else return s}function lM(n,t){let e=cM(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function hM(n,t){let e;switch(t){case rh:e="Linear";break;case oh:e="Reinhard";break;case ah:e="OptimizedCineon";break;case eo:e="ACESFilmic";break;case ch:e="AgX";break;case Ug:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function uM(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function fM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function dM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $s(n){return n!==""}function Kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(n){return n.replace(mM,xM)}var gM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function xM(n,t){let e=fe[t];if(e===void 0){let i=gM.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(_M,vM)}function vM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function MM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function EM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function SM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yd:t="ENVMAP_BLENDING_MULTIPLY";break;case Lg:t="ENVMAP_BLENDING_MIX";break;case Dg:t="ENVMAP_BLENDING_ADD";break}return t}function wM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function bM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=yM(e),l=MM(e),h=EM(e),f=SM(e),d=wM(e),u=e.isWebGL2?"":uM(e),g=fM(e),x=dM(r),p=s.createProgram(),m,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($s).join(`
`),m.length>0&&(m+=`
`),v=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($s).join(`
`),v.length>0&&(v+=`
`)):(m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),v=[u,td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),o=Al(o),o=Kf(o,e),o=jf(o,e),a=Al(a),a=Kf(a,e),a=jf(a,e),o=Qf(o),a=Qf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+m+o,A=_+v+a,T=$f(s,s.VERTEX_SHADER,E),M=$f(s,s.FRAGMENT_SHADER,A);s.attachShader(p,T),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(X){if(n.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(M).trim(),P=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,M);else{let G=Jf(s,T,"vertex"),V=Jf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+G+`
`+V)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(L===""||z==="")&&(W=!1);W&&(X.diagnostics={runnable:P,programLog:Q,vertexShader:{log:L,prefix:m},fragmentShader:{log:z,prefix:v}})}s.deleteShader(T),s.deleteShader(M),y=new Qs(s,p),S=pM(s,p)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,rM)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=M,this}var TM=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cl(t),e.set(t,i)),i}},Cl=class{constructor(t){this.id=TM++,this.code=t,this.usedTimes=0}};function AM(n,t,e,i,s,r,o){let a=new _a,c=new Rl,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function p(y,S,N,X,Q){let L=X.fog,z=Q.geometry,P=y.isMeshStandardMaterial?X.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),G=W&&W.mapping===Oa?W.image.height:null,V=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=Y!==void 0?Y.length:0,pt=0;z.morphAttributes.position!==void 0&&(pt=1),z.morphAttributes.normal!==void 0&&(pt=2),z.morphAttributes.color!==void 0&&(pt=3);let j,ct,vt,St;if(V){let pe=si[V];j=pe.vertexShader,ct=pe.fragmentShader}else j=y.vertexShader,ct=y.fragmentShader,c.update(y),vt=c.getVertexShaderID(y),St=c.getFragmentShaderID(y);let Mt=n.getRenderTarget(),At=Q.isInstancedMesh===!0,Ut=Q.isBatchedMesh===!0,Nt=!!y.map,Zt=!!y.matcap,B=!!W,xt=!!y.aoMap,dt=!!y.lightMap,Ct=!!y.bumpMap,mt=!!y.normalMap,Xt=!!y.displacementMap,Ht=!!y.emissiveMap,I=!!y.metalnessMap,R=!!y.roughnessMap,et=y.anisotropy>0,rt=y.clearcoat>0,bt=y.iridescence>0,Et=y.sheen>0,Wt=y.transmission>0,Ot=et&&!!y.anisotropyMap,Vt=rt&&!!y.clearcoatMap,Kt=rt&&!!y.clearcoatNormalMap,ae=rt&&!!y.clearcoatRoughnessMap,Rt=bt&&!!y.iridescenceMap,Se=bt&&!!y.iridescenceThicknessMap,he=Et&&!!y.sheenColorMap,ee=Et&&!!y.sheenRoughnessMap,$t=!!y.specularMap,w=!!y.specularColorMap,H=!!y.specularIntensityMap,$=Wt&&!!y.transmissionMap,it=Wt&&!!y.thicknessMap,gt=!!y.gradientMap,nt=!!y.alphaMap,O=y.alphaTest>0,ot=!!y.alphaHash,ht=!!y.extensions,It=!!z.attributes.uv1,wt=!!z.attributes.uv2,Bt=!!z.attributes.uv3,qt=Hi;return y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(qt=n.toneMapping),{isWebGL2:h,shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:j,fragmentShader:ct,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Ut,instancing:At,instancingColor:At&&Q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:vi,map:Nt,matcap:Zt,envMap:B,envMapMode:B&&W.mapping,envMapCubeUVHeight:G,aoMap:xt,lightMap:dt,bumpMap:Ct,normalMap:mt,displacementMap:d&&Xt,emissiveMap:Ht,normalMapObjectSpace:mt&&y.normalMapType===qg,normalMapTangentSpace:mt&&y.normalMapType===Pd,metalnessMap:I,roughnessMap:R,anisotropy:et,anisotropyMap:Ot,clearcoat:rt,clearcoatMap:Vt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ae,iridescence:bt,iridescenceMap:Rt,iridescenceThicknessMap:Se,sheen:Et,sheenColorMap:he,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:w,specularIntensityMap:H,transmission:Wt,transmissionMap:$,thicknessMap:it,gradientMap:gt,opaque:y.transparent===!1&&y.blending===Ks,alphaMap:nt,alphaTest:O,alphaHash:ot,combine:y.combine,mapUv:Nt&&x(y.map.channel),aoMapUv:xt&&x(y.aoMap.channel),lightMapUv:dt&&x(y.lightMap.channel),bumpMapUv:Ct&&x(y.bumpMap.channel),normalMapUv:mt&&x(y.normalMap.channel),displacementMapUv:Xt&&x(y.displacementMap.channel),emissiveMapUv:Ht&&x(y.emissiveMap.channel),metalnessMapUv:I&&x(y.metalnessMap.channel),roughnessMapUv:R&&x(y.roughnessMap.channel),anisotropyMapUv:Ot&&x(y.anisotropyMap.channel),clearcoatMapUv:Vt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(y.sheenRoughnessMap.channel),specularMapUv:$t&&x(y.specularMap.channel),specularColorMapUv:w&&x(y.specularColorMap.channel),specularIntensityMapUv:H&&x(y.specularIntensityMap.channel),transmissionMapUv:$&&x(y.transmissionMap.channel),thicknessMapUv:it&&x(y.thicknessMap.channel),alphaMapUv:nt&&x(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(mt||et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:wt,vertexUv3s:Bt,pointsUvs:Q.isPoints===!0&&!!z.attributes.uv&&(Nt||nt),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Nt&&y.map.isVideoTexture===!0&&be.getTransfer(y.map.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===we,flipSided:y.side===Ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ht&&y.extensions.derivatives===!0,extensionFragDepth:ht&&y.extensions.fragDepth===!0,extensionDrawBuffers:ht&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(S,y),_(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function E(y){let S=g[y.type],N;if(S){let X=si[S];N=Mi.clone(X.uniforms)}else N=y.uniforms;return N}function A(y,S){let N;for(let X=0,Q=l.length;X<Q;X++){let L=l[X];if(L.cacheKey===S){N=L,++N.usedTimes;break}}return N===void 0&&(N=new bM(n,S,y,r),l.push(N)),N}function T(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function M(y){c.remove(y)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:A,releaseProgram:T,releaseShaderCache:M,programs:l,dispose:C}}function RM(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function CM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ed(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,u,g,x,p){let m=o(f,d,u,g,x,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,g,x,p){let m=o(f,d,u,g,x,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||CM),i.length>1&&i.sort(d||ed),s.length>1&&s.sort(d||ed)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function PM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nd,n.set(i,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function IM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function LM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DM=0;function UM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function NM(n,t){let e=new IM,i=LM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new re,a=new re;function c(h,f){let d=0,u=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let x=0,p=0,m=0,v=0,_=0,E=0,A=0,T=0,M=0,C=0,y=0;h.sort(UM);let S=f===!0?Math.PI:1;for(let X=0,Q=h.length;X<Q;X++){let L=h[X],z=L.color,P=L.intensity,W=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=z.r*P*S,u+=z.g*P*S,g+=z.b*P*S;else if(L.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(L.sh.coefficients[V],P);y++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let Y=L.shadow,K=i.get(L);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,s.directionalShadow[x]=K,s.directionalShadowMap[x]=G,s.directionalShadowMatrix[x]=L.shadow.matrix,E++}s.directional[x]=V,x++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(z).multiplyScalar(P*S),V.distance=W,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,s.spot[m]=V;let Y=L.shadow;if(L.map&&(s.spotLightMap[M]=L.map,M++,Y.updateMatrices(L),L.castShadow&&C++),s.spotLightMatrix[m]=Y.matrix,L.castShadow){let K=i.get(L);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,s.spotShadow[m]=K,s.spotShadowMap[m]=G,T++}m++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(z).multiplyScalar(P),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=V,v++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*S),V.distance=L.distance,V.decay=L.decay,L.castShadow){let Y=L.shadow,K=i.get(L);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,s.pointShadow[p]=K,s.pointShadowMap[p]=G,s.pointShadowMatrix[p]=L.shadow.matrix,A++}s.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(P*S),V.groundColor.copy(L.groundColor).multiplyScalar(P*S),s.hemi[_]=V,_++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==x||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==v||N.hemiLength!==_||N.numDirectionalShadows!==E||N.numPointShadows!==A||N.numSpotShadows!==T||N.numSpotMaps!==M||N.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=v,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=T+M-C,s.spotLightMap.length=M,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=y,N.directionalLength=x,N.pointLength=p,N.spotLength=m,N.rectAreaLength=v,N.hemiLength=_,N.numDirectionalShadows=E,N.numPointShadows=A,N.numSpotShadows=T,N.numSpotMaps=M,N.numLightProbes=y,s.version=DM++)}function l(h,f){let d=0,u=0,g=0,x=0,p=0,m=f.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let E=h[v];if(E.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(E.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(E.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let A=s.point[u];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function id(n,t){let e=new NM(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zM(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new id(n,t),e.set(r,[c])):o>=a.length?(c=new id(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Pl=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FM=`uniform sampler2D shadow_pass;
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
}`;function HM(n,t,e){let i=new Wr,s=new yt,r=new yt,o=new Ce,a=new Pl({depthPacking:Xg}),c=new Il,l={},h=e.maxTextureSize,f={[oi]:Ye,[Ye]:oi,[we]:we},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:OM,fragmentShader:FM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let m=this.type;this.render=function(T,M,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),X=n.state;X.setBlending(ri),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Q=m!==gi&&this.type===gi,L=m===gi&&this.type!==gi;for(let z=0,P=T.length;z<P;z++){let W=T[z],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let V=G.getFrameExtents();if(s.multiply(V),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,G.mapSize.y=r.y)),G.map===null||Q===!0||L===!0){let K=this.type!==gi?{minFilter:qe,magFilter:qe}:{};G.map!==null&&G.map.dispose(),G.map=new ln(s.x,s.y,K),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let Y=G.getViewportCount();for(let K=0;K<Y;K++){let pt=G.getViewport(K);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),X.viewport(o),G.updateMatrices(W,K),i=G.getFrustum(),E(M,C,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===gi&&v(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,N)};function v(T,M){let C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(M,null,C,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(M,null,C,u,x,null)}function _(T,M,C,y){let S=null,N=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)S=N;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let X=S.uuid,Q=M.uuid,L=l[X];L===void 0&&(L={},l[X]=L);let z=L[Q];z===void 0&&(z=S.clone(),L[Q]=z,M.addEventListener("dispose",A)),S=z}if(S.visible=M.visible,S.wireframe=M.wireframe,y===gi?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:f[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=n.properties.get(S);X.light=C}return S}function E(T,M,C,y,S){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===gi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let Q=t.update(T),L=T.material;if(Array.isArray(L)){let z=Q.groups;for(let P=0,W=z.length;P<W;P++){let G=z[P],V=L[G.materialIndex];if(V&&V.visible){let Y=_(T,V,y,S);T.onBeforeShadow(n,T,M,C,Q,Y,G),n.renderBufferDirect(C,null,Q,Y,T,G),T.onAfterShadow(n,T,M,C,Q,Y,G)}}}else if(L.visible){let z=_(T,L,y,S);T.onBeforeShadow(n,T,M,C,Q,z,null),n.renderBufferDirect(C,null,Q,z,T,null),T.onAfterShadow(n,T,M,C,Q,z,null)}}let X=T.children;for(let Q=0,L=X.length;Q<L;Q++)E(X[Q],M,C,y,S)}function A(T){T.target.removeEventListener("dispose",A);for(let C in l){let y=l[C],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function BM(n,t,e){let i=e.isWebGL2;function s(){let O=!1,ot=new Ce,ht=null,It=new Ce(0,0,0,0);return{setMask:function(wt){ht!==wt&&!O&&(n.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){O=wt},setClear:function(wt,Bt,qt,le,pe){pe===!0&&(wt*=le,Bt*=le,qt*=le),ot.set(wt,Bt,qt,le),It.equals(ot)===!1&&(n.clearColor(wt,Bt,qt,le),It.copy(ot))},reset:function(){O=!1,ht=null,It.set(-1,0,0,0)}}}function r(){let O=!1,ot=null,ht=null,It=null;return{setTest:function(wt){wt?Ut(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(wt){ot!==wt&&!O&&(n.depthMask(wt),ot=wt)},setFunc:function(wt){if(ht!==wt){switch(wt){case bg:n.depthFunc(n.NEVER);break;case Tg:n.depthFunc(n.ALWAYS);break;case Ag:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case Rg:n.depthFunc(n.EQUAL);break;case Cg:n.depthFunc(n.GEQUAL);break;case Pg:n.depthFunc(n.GREATER);break;case Ig:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){O=wt},setClear:function(wt){It!==wt&&(n.clearDepth(wt),It=wt)},reset:function(){O=!1,ot=null,ht=null,It=null}}}function o(){let O=!1,ot=null,ht=null,It=null,wt=null,Bt=null,qt=null,le=null,pe=null;return{setTest:function(ce){O||(ce?Ut(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(ce){ot!==ce&&!O&&(n.stencilMask(ce),ot=ce)},setFunc:function(ce,Me,ue){(ht!==ce||It!==Me||wt!==ue)&&(n.stencilFunc(ce,Me,ue),ht=ce,It=Me,wt=ue)},setOp:function(ce,Me,ue){(Bt!==ce||qt!==Me||le!==ue)&&(n.stencilOp(ce,Me,ue),Bt=ce,qt=Me,le=ue)},setLocked:function(ce){O=ce},setClear:function(ce){pe!==ce&&(n.clearStencil(ce),pe=ce)},reset:function(){O=!1,ot=null,ht=null,It=null,wt=null,Bt=null,qt=null,le=null,pe=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},u={},g=new WeakMap,x=[],p=null,m=!1,v=null,_=null,E=null,A=null,T=null,M=null,C=null,y=new zt(0,0,0),S=0,N=!1,X=null,Q=null,L=null,z=null,P=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=V>=2);let K=null,pt={},j=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),vt=new Ce().fromArray(j),St=new Ce().fromArray(ct);function Mt(O,ot,ht,It){let wt=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(O,Bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<ht;qt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(ot,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(ot+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Bt}let At={};At[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(At[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ut(n.DEPTH_TEST),c.setFunc(oa),Ht(!1),I(zu),Ut(n.CULL_FACE),mt(ri);function Ut(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function Nt(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function Zt(O,ot){return u[O]!==ot?(n.bindFramebuffer(O,ot),u[O]=ot,i&&(O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot)),!0):!1}function B(O,ot){let ht=x,It=!1;if(O)if(ht=g.get(ot),ht===void 0&&(ht=[],g.set(ot,ht)),O.isWebGLMultipleRenderTargets){let wt=O.texture;if(ht.length!==wt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,qt=wt.length;Bt<qt;Bt++)ht[Bt]=n.COLOR_ATTACHMENT0+Bt;ht.length=wt.length,It=!0}}else ht[0]!==n.COLOR_ATTACHMENT0&&(ht[0]=n.COLOR_ATTACHMENT0,It=!0);else ht[0]!==n.BACK&&(ht[0]=n.BACK,It=!0);It&&(e.isWebGL2?n.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function xt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let dt={[hs]:n.FUNC_ADD,[hg]:n.FUNC_SUBTRACT,[ug]:n.FUNC_REVERSE_SUBTRACT};if(i)dt[Hu]=n.MIN,dt[Bu]=n.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(dt[Hu]=O.MIN_EXT,dt[Bu]=O.MAX_EXT)}let Ct={[fg]:n.ZERO,[dg]:n.ONE,[pg]:n.SRC_COLOR,[ml]:n.SRC_ALPHA,[yg]:n.SRC_ALPHA_SATURATE,[_g]:n.DST_COLOR,[gg]:n.DST_ALPHA,[mg]:n.ONE_MINUS_SRC_COLOR,[gl]:n.ONE_MINUS_SRC_ALPHA,[vg]:n.ONE_MINUS_DST_COLOR,[xg]:n.ONE_MINUS_DST_ALPHA,[Mg]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Sg]:n.CONSTANT_ALPHA,[wg]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(O,ot,ht,It,wt,Bt,qt,le,pe,ce){if(O===ri){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(Ut(n.BLEND),m=!0),O!==lg){if(O!==v||ce!==N){if((_!==hs||T!==hs)&&(n.blendEquation(n.FUNC_ADD),_=hs,T=hs),ce)switch(O){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFunc(n.ONE,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,A=null,M=null,C=null,y.set(0,0,0),S=0,v=O,N=ce}return}wt=wt||ot,Bt=Bt||ht,qt=qt||It,(ot!==_||wt!==T)&&(n.blendEquationSeparate(dt[ot],dt[wt]),_=ot,T=wt),(ht!==E||It!==A||Bt!==M||qt!==C)&&(n.blendFuncSeparate(Ct[ht],Ct[It],Ct[Bt],Ct[qt]),E=ht,A=It,M=Bt,C=qt),(le.equals(y)===!1||pe!==S)&&(n.blendColor(le.r,le.g,le.b,pe),y.copy(le),S=pe),v=O,N=!1}function Xt(O,ot){O.side===we?Nt(n.CULL_FACE):Ut(n.CULL_FACE);let ht=O.side===Ye;ot&&(ht=!ht),Ht(ht),O.blending===Ks&&O.transparent===!1?mt(ri):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let It=O.stencilWrite;l.setTest(It),It&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ut(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(O){X!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),X=O)}function I(O){O!==ag?(Ut(n.CULL_FACE),O!==Q&&(O===zu?n.cullFace(n.BACK):O===cg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),Q=O}function R(O){O!==L&&(G&&n.lineWidth(O),L=O)}function et(O,ot,ht){O?(Ut(n.POLYGON_OFFSET_FILL),(z!==ot||P!==ht)&&(n.polygonOffset(ot,ht),z=ot,P=ht)):Nt(n.POLYGON_OFFSET_FILL)}function rt(O){O?Ut(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function bt(O){O===void 0&&(O=n.TEXTURE0+W-1),K!==O&&(n.activeTexture(O),K=O)}function Et(O,ot,ht){ht===void 0&&(K===null?ht=n.TEXTURE0+W-1:ht=K);let It=pt[ht];It===void 0&&(It={type:void 0,texture:void 0},pt[ht]=It),(It.type!==O||It.texture!==ot)&&(K!==ht&&(n.activeTexture(ht),K=ht),n.bindTexture(O,ot||At[O]),It.type=O,It.texture=ot)}function Wt(){let O=pt[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function w(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(O){vt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),vt.copy(O))}function $(O){St.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),St.copy(O))}function it(O,ot){let ht=f.get(ot);ht===void 0&&(ht=new WeakMap,f.set(ot,ht));let It=ht.get(O);It===void 0&&(It=n.getUniformBlockIndex(ot,O.name),ht.set(O,It))}function gt(O,ot){let It=f.get(ot).get(O);h.get(ot)!==It&&(n.uniformBlockBinding(ot,It,O.__bindingPointIndex),h.set(ot,It))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},K=null,pt={},u={},g=new WeakMap,x=[],p=null,m=!1,v=null,_=null,E=null,A=null,T=null,M=null,C=null,y=new zt(0,0,0),S=0,N=!1,X=null,Q=null,L=null,z=null,P=null,vt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ut,disable:Nt,bindFramebuffer:Zt,drawBuffers:B,useProgram:xt,setBlending:mt,setMaterial:Xt,setFlipSided:Ht,setCullFace:I,setLineWidth:R,setPolygonOffset:et,setScissorTest:rt,activeTexture:bt,bindTexture:Et,unbindTexture:Wt,compressedTexImage2D:Ot,compressedTexImage3D:Vt,texImage2D:$t,texImage3D:w,updateUBOMapping:it,uniformBlockBinding:gt,texStorage2D:he,texStorage3D:ee,texSubImage2D:Kt,texSubImage3D:ae,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Se,scissor:H,viewport:$,reset:nt}}function kM(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function g(I,R){return u?new OffscreenCanvas(I,R):da("canvas")}function x(I,R,et,rt){let bt=1;if((I.width>rt||I.height>rt)&&(bt=rt/Math.max(I.width,I.height)),bt<1||R===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap){let Et=R?Ml:Math.floor,Wt=Et(bt*I.width),Ot=Et(bt*I.height);f===void 0&&(f=g(Wt,Ot));let Vt=et?g(Wt,Ot):f;return Vt.width=Wt,Vt.height=Ot,Vt.getContext("2d").drawImage(I,0,0,Wt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Wt+"x"+Ot+")."),Vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function p(I){return yf(I.width)&&yf(I.height)}function m(I){return a?!1:I.wrapS!==Dn||I.wrapT!==Dn||I.minFilter!==qe&&I.minFilter!==on}function v(I,R){return I.generateMipmaps&&R&&I.minFilter!==qe&&I.minFilter!==on}function _(I){n.generateMipmap(I)}function E(I,R,et,rt,bt=!1){if(a===!1)return R;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et=R;if(R===n.RED&&(et===n.FLOAT&&(Et=n.R32F),et===n.HALF_FLOAT&&(Et=n.R16F),et===n.UNSIGNED_BYTE&&(Et=n.R8)),R===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(Et=n.R8UI),et===n.UNSIGNED_SHORT&&(Et=n.R16UI),et===n.UNSIGNED_INT&&(Et=n.R32UI),et===n.BYTE&&(Et=n.R8I),et===n.SHORT&&(Et=n.R16I),et===n.INT&&(Et=n.R32I)),R===n.RG&&(et===n.FLOAT&&(Et=n.RG32F),et===n.HALF_FLOAT&&(Et=n.RG16F),et===n.UNSIGNED_BYTE&&(Et=n.RG8)),R===n.RGBA){let Wt=bt?la:be.getTransfer(rt);et===n.FLOAT&&(Et=n.RGBA32F),et===n.HALF_FLOAT&&(Et=n.RGBA16F),et===n.UNSIGNED_BYTE&&(Et=Wt===Re?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function A(I,R,et){return v(I,et)===!0||I.isFramebufferTexture&&I.minFilter!==qe&&I.minFilter!==on?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function T(I){return I===qe||I===ku||I===Lc?n.NEAREST:n.LINEAR}function M(I){let R=I.target;R.removeEventListener("dispose",M),y(R),R.isVideoTexture&&h.delete(R)}function C(I){let R=I.target;R.removeEventListener("dispose",C),N(R)}function y(I){let R=i.get(I);if(R.__webglInit===void 0)return;let et=I.source,rt=d.get(et);if(rt){let bt=rt[R.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&S(I),Object.keys(rt).length===0&&d.delete(et)}i.remove(I)}function S(I){let R=i.get(I);n.deleteTexture(R.__webglTexture);let et=I.source,rt=d.get(et);delete rt[R.__cacheKey],o.memory.textures--}function N(I){let R=I.texture,et=i.get(I),rt=i.get(R);if(rt.__webglTexture!==void 0&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(et.__webglFramebuffer[bt]))for(let Et=0;Et<et.__webglFramebuffer[bt].length;Et++)n.deleteFramebuffer(et.__webglFramebuffer[bt][Et]);else n.deleteFramebuffer(et.__webglFramebuffer[bt]);et.__webglDepthbuffer&&n.deleteRenderbuffer(et.__webglDepthbuffer[bt])}else{if(Array.isArray(et.__webglFramebuffer))for(let bt=0;bt<et.__webglFramebuffer.length;bt++)n.deleteFramebuffer(et.__webglFramebuffer[bt]);else n.deleteFramebuffer(et.__webglFramebuffer);if(et.__webglDepthbuffer&&n.deleteRenderbuffer(et.__webglDepthbuffer),et.__webglMultisampledFramebuffer&&n.deleteFramebuffer(et.__webglMultisampledFramebuffer),et.__webglColorRenderbuffer)for(let bt=0;bt<et.__webglColorRenderbuffer.length;bt++)et.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(et.__webglColorRenderbuffer[bt]);et.__webglDepthRenderbuffer&&n.deleteRenderbuffer(et.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let bt=0,Et=R.length;bt<Et;bt++){let Wt=i.get(R[bt]);Wt.__webglTexture&&(n.deleteTexture(Wt.__webglTexture),o.memory.textures--),i.remove(R[bt])}i.remove(R),i.remove(I)}let X=0;function Q(){X=0}function L(){let I=X;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function z(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function P(I,R){let et=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){let rt=I.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(et,I,R);return}}e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+R)}function W(I,R){let et=i.get(I);if(I.version>0&&et.__version!==I.version){vt(et,I,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+R)}function G(I,R){let et=i.get(I);if(I.version>0&&et.__version!==I.version){vt(et,I,R);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+R)}function V(I,R){let et=i.get(I);if(I.version>0&&et.__version!==I.version){St(et,I,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+R)}let Y={[_n]:n.REPEAT,[Dn]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},K={[qe]:n.NEAREST,[ku]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Ng]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},pt={[Yg]:n.NEVER,[Qg]:n.ALWAYS,[Zg]:n.LESS,[Id]:n.LEQUAL,[$g]:n.EQUAL,[jg]:n.GEQUAL,[Jg]:n.GREATER,[Kg]:n.NOTEQUAL};function j(I,R,et){if(et?(n.texParameteri(I,n.TEXTURE_WRAP_S,Y[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,K[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,K[R.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(R.wrapS!==Dn||R.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,T(R.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,T(R.minFilter)),R.minFilter!==qe&&R.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,pt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(R.magFilter===qe||R.minFilter!==Lc&&R.minFilter!==_i||R.type===Fi&&t.has("OES_texture_float_linear")===!1||a===!1&&R.type===An&&t.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||i.get(R).__currentAnisotropy)&&(n.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy)}}function ct(I,R){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",M));let rt=R.source,bt=d.get(rt);bt===void 0&&(bt={},d.set(rt,bt));let Et=z(R);if(Et!==I.__cacheKey){bt[Et]===void 0&&(bt[Et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),bt[Et].usedTimes++;let Wt=bt[I.__cacheKey];Wt!==void 0&&(bt[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(R)),I.__cacheKey=Et,I.__webglTexture=bt[Et].texture}return et}function vt(I,R,et){let rt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(rt=n.TEXTURE_3D);let bt=ct(I,R),Et=R.source;e.bindTexture(rt,I.__webglTexture,n.TEXTURE0+et);let Wt=i.get(Et);if(Et.version!==Wt.__version||bt===!0){e.activeTexture(n.TEXTURE0+et);let Ot=be.getPrimaries(be.workingColorSpace),Vt=R.colorSpace===Tn?null:be.getPrimaries(R.colorSpace),Kt=R.colorSpace===Tn||Ot===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ae=m(R)&&p(R.image)===!1,Rt=x(R.image,ae,!1,s.maxTextureSize);Rt=Ht(R,Rt);let Se=p(Rt)||a,he=r.convert(R.format,R.colorSpace),ee=r.convert(R.type),$t=E(R.internalFormat,he,ee,R.colorSpace,R.isVideoTexture);j(rt,R,Se);let w,H=R.mipmaps,$=a&&R.isVideoTexture!==!0&&$t!==Rd,it=Wt.__version===void 0||bt===!0,gt=A(R,Rt,Se);if(R.isDepthTexture)$t=n.DEPTH_COMPONENT,a?R.type===Fi?$t=n.DEPTH_COMPONENT32F:R.type===Oi?$t=n.DEPTH_COMPONENT24:R.type===fs?$t=n.DEPTH24_STENCIL8:$t=n.DEPTH_COMPONENT16:R.type===Fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===ds&&$t===n.DEPTH_COMPONENT&&R.type!==lh&&R.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=Oi,ee=r.convert(R.type)),R.format===nr&&$t===n.DEPTH_COMPONENT&&($t=n.DEPTH_STENCIL,R.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=fs,ee=r.convert(R.type))),it&&($?e.texStorage2D(n.TEXTURE_2D,1,$t,Rt.width,Rt.height):e.texImage2D(n.TEXTURE_2D,0,$t,Rt.width,Rt.height,0,he,ee,null));else if(R.isDataTexture)if(H.length>0&&Se){$&&it&&e.texStorage2D(n.TEXTURE_2D,gt,$t,H[0].width,H[0].height);for(let nt=0,O=H.length;nt<O;nt++)w=H[nt],$?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,w.width,w.height,he,ee,w.data):e.texImage2D(n.TEXTURE_2D,nt,$t,w.width,w.height,0,he,ee,w.data);R.generateMipmaps=!1}else $?(it&&e.texStorage2D(n.TEXTURE_2D,gt,$t,Rt.width,Rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt.width,Rt.height,he,ee,Rt.data)):e.texImage2D(n.TEXTURE_2D,0,$t,Rt.width,Rt.height,0,he,ee,Rt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){$&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,$t,H[0].width,H[0].height,Rt.depth);for(let nt=0,O=H.length;nt<O;nt++)w=H[nt],R.format!==Un?he!==null?$?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,w.width,w.height,Rt.depth,he,w.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,$t,w.width,w.height,Rt.depth,0,w.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,w.width,w.height,Rt.depth,he,ee,w.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,$t,w.width,w.height,Rt.depth,0,he,ee,w.data)}else{$&&it&&e.texStorage2D(n.TEXTURE_2D,gt,$t,H[0].width,H[0].height);for(let nt=0,O=H.length;nt<O;nt++)w=H[nt],R.format!==Un?he!==null?$?e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,w.width,w.height,he,w.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,$t,w.width,w.height,0,w.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,w.width,w.height,he,ee,w.data):e.texImage2D(n.TEXTURE_2D,nt,$t,w.width,w.height,0,he,ee,w.data)}else if(R.isDataArrayTexture)$?(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,$t,Rt.width,Rt.height,Rt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,he,ee,Rt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,Rt.width,Rt.height,Rt.depth,0,he,ee,Rt.data);else if(R.isData3DTexture)$?(it&&e.texStorage3D(n.TEXTURE_3D,gt,$t,Rt.width,Rt.height,Rt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,he,ee,Rt.data)):e.texImage3D(n.TEXTURE_3D,0,$t,Rt.width,Rt.height,Rt.depth,0,he,ee,Rt.data);else if(R.isFramebufferTexture){if(it)if($)e.texStorage2D(n.TEXTURE_2D,gt,$t,Rt.width,Rt.height);else{let nt=Rt.width,O=Rt.height;for(let ot=0;ot<gt;ot++)e.texImage2D(n.TEXTURE_2D,ot,$t,nt,O,0,he,ee,null),nt>>=1,O>>=1}}else if(H.length>0&&Se){$&&it&&e.texStorage2D(n.TEXTURE_2D,gt,$t,H[0].width,H[0].height);for(let nt=0,O=H.length;nt<O;nt++)w=H[nt],$?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,he,ee,w):e.texImage2D(n.TEXTURE_2D,nt,$t,he,ee,w);R.generateMipmaps=!1}else $?(it&&e.texStorage2D(n.TEXTURE_2D,gt,$t,Rt.width,Rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,he,ee,Rt)):e.texImage2D(n.TEXTURE_2D,0,$t,he,ee,Rt);v(R,Se)&&_(rt),Wt.__version=Et.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function St(I,R,et){if(R.image.length!==6)return;let rt=ct(I,R),bt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+et);let Et=i.get(bt);if(bt.version!==Et.__version||rt===!0){e.activeTexture(n.TEXTURE0+et);let Wt=be.getPrimaries(be.workingColorSpace),Ot=R.colorSpace===Tn?null:be.getPrimaries(R.colorSpace),Vt=R.colorSpace===Tn||Wt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Kt=R.isCompressedTexture||R.image[0].isCompressedTexture,ae=R.image[0]&&R.image[0].isDataTexture,Rt=[];for(let nt=0;nt<6;nt++)!Kt&&!ae?Rt[nt]=x(R.image[nt],!1,!0,s.maxCubemapSize):Rt[nt]=ae?R.image[nt].image:R.image[nt],Rt[nt]=Ht(R,Rt[nt]);let Se=Rt[0],he=p(Se)||a,ee=r.convert(R.format,R.colorSpace),$t=r.convert(R.type),w=E(R.internalFormat,ee,$t,R.colorSpace),H=a&&R.isVideoTexture!==!0,$=Et.__version===void 0||rt===!0,it=A(R,Se,he);j(n.TEXTURE_CUBE_MAP,R,he);let gt;if(Kt){H&&$&&e.texStorage2D(n.TEXTURE_CUBE_MAP,it,w,Se.width,Se.height);for(let nt=0;nt<6;nt++){gt=Rt[nt].mipmaps;for(let O=0;O<gt.length;O++){let ot=gt[O];R.format!==Un?ee!==null?H?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O,0,0,ot.width,ot.height,ee,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O,w,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O,0,0,ot.width,ot.height,ee,$t,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O,w,ot.width,ot.height,0,ee,$t,ot.data)}}}else{gt=R.mipmaps,H&&$&&(gt.length>0&&it++,e.texStorage2D(n.TEXTURE_CUBE_MAP,it,w,Rt[0].width,Rt[0].height));for(let nt=0;nt<6;nt++)if(ae){H?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Rt[nt].width,Rt[nt].height,ee,$t,Rt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,w,Rt[nt].width,Rt[nt].height,0,ee,$t,Rt[nt].data);for(let O=0;O<gt.length;O++){let ht=gt[O].image[nt].image;H?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O+1,0,0,ht.width,ht.height,ee,$t,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O+1,w,ht.width,ht.height,0,ee,$t,ht.data)}}else{H?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ee,$t,Rt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,w,ee,$t,Rt[nt]);for(let O=0;O<gt.length;O++){let ot=gt[O];H?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O+1,0,0,ee,$t,ot.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,O+1,w,ee,$t,ot.image[nt])}}}v(R,he)&&_(n.TEXTURE_CUBE_MAP),Et.__version=bt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Mt(I,R,et,rt,bt,Et){let Wt=r.convert(et.format,et.colorSpace),Ot=r.convert(et.type),Vt=E(et.internalFormat,Wt,Ot,et.colorSpace);if(!i.get(R).__hasExternalTextures){let ae=Math.max(1,R.width>>Et),Rt=Math.max(1,R.height>>Et);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,Et,Vt,ae,Rt,R.depth,0,Wt,Ot,null):e.texImage2D(bt,Et,Vt,ae,Rt,0,Wt,Ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),mt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,bt,i.get(et).__webglTexture,0,Ct(R)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,bt,i.get(et).__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(I,R,et){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer&&!R.stencilBuffer){let rt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(et||mt(R)){let bt=R.depthTexture;bt&&bt.isDepthTexture&&(bt.type===Fi?rt=n.DEPTH_COMPONENT32F:bt.type===Oi&&(rt=n.DEPTH_COMPONENT24));let Et=Ct(R);mt(R)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,rt,R.width,R.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,rt,R.width,R.height)}else n.renderbufferStorage(n.RENDERBUFFER,rt,R.width,R.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(R.depthBuffer&&R.stencilBuffer){let rt=Ct(R);et&&mt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,R.width,R.height):mt(R)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let rt=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let bt=0;bt<rt.length;bt++){let Et=rt[bt],Wt=r.convert(Et.format,Et.colorSpace),Ot=r.convert(Et.type),Vt=E(Et.internalFormat,Wt,Ot,Et.colorSpace),Kt=Ct(R);et&&mt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Vt,R.width,R.height):mt(R)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Vt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),P(R.depthTexture,0);let rt=i.get(R.depthTexture).__webglTexture,bt=Ct(R);if(R.depthTexture.format===ds)mt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,bt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(R.depthTexture.format===nr)mt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,bt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Nt(I){let R=i.get(I),et=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");Ut(R.__webglFramebuffer,I)}else if(et){R.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[rt]),R.__webglDepthbuffer[rt]=n.createRenderbuffer(),At(R.__webglDepthbuffer[rt],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=n.createRenderbuffer(),At(R.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(I,R,et){let rt=i.get(I);R!==void 0&&Mt(rt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Nt(I)}function B(I){let R=I.texture,et=i.get(I),rt=i.get(R);I.addEventListener("dispose",C),I.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=R.version,o.memory.textures++);let bt=I.isWebGLCubeRenderTarget===!0,Et=I.isWebGLMultipleRenderTargets===!0,Wt=p(I)||a;if(bt){et.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(a&&R.mipmaps&&R.mipmaps.length>0){et.__webglFramebuffer[Ot]=[];for(let Vt=0;Vt<R.mipmaps.length;Vt++)et.__webglFramebuffer[Ot][Vt]=n.createFramebuffer()}else et.__webglFramebuffer[Ot]=n.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ot=0;Ot<R.mipmaps.length;Ot++)et.__webglFramebuffer[Ot]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Et)if(s.drawBuffers){let Ot=I.texture;for(let Vt=0,Kt=Ot.length;Vt<Kt;Vt++){let ae=i.get(Ot[Vt]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&mt(I)===!1){let Ot=Et?R:[R];et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Vt=0;Vt<Ot.length;Vt++){let Kt=Ot[Vt];et.__webglColorRenderbuffer[Vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Vt]);let ae=r.convert(Kt.format,Kt.colorSpace),Rt=r.convert(Kt.type),Se=E(Kt.internalFormat,ae,Rt,Kt.colorSpace,I.isXRRenderTarget===!0),he=Ct(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,et.__webglColorRenderbuffer[Vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),At(et.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),j(n.TEXTURE_CUBE_MAP,R,Wt);for(let Ot=0;Ot<6;Ot++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt(et.__webglFramebuffer[Ot][Vt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Vt);else Mt(et.__webglFramebuffer[Ot],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);v(R,Wt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){let Ot=I.texture;for(let Vt=0,Kt=Ot.length;Vt<Kt;Vt++){let ae=Ot[Vt],Rt=i.get(ae);e.bindTexture(n.TEXTURE_2D,Rt.__webglTexture),j(n.TEXTURE_2D,ae,Wt),Mt(et.__webglFramebuffer,I,ae,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,0),v(ae,Wt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let Ot=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?Ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ot,rt.__webglTexture),j(Ot,R,Wt),a&&R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt(et.__webglFramebuffer[Vt],I,R,n.COLOR_ATTACHMENT0,Ot,Vt);else Mt(et.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,Ot,0);v(R,Wt)&&_(Ot),e.unbindTexture()}I.depthBuffer&&Nt(I)}function xt(I){let R=p(I)||a,et=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let rt=0,bt=et.length;rt<bt;rt++){let Et=et[rt];if(v(Et,R)){let Wt=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ot=i.get(Et).__webglTexture;e.bindTexture(Wt,Ot),_(Wt),e.unbindTexture()}}}function dt(I){if(a&&I.samples>0&&mt(I)===!1){let R=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],et=I.width,rt=I.height,bt=n.COLOR_BUFFER_BIT,Et=[],Wt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(I),Vt=I.isWebGLMultipleRenderTargets===!0;if(Vt)for(let Kt=0;Kt<R.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Kt=0;Kt<R.length;Kt++){Et.push(n.COLOR_ATTACHMENT0+Kt),I.depthBuffer&&Et.push(Wt);let ae=Ot.__ignoreDepthValues!==void 0?Ot.__ignoreDepthValues:!1;if(ae===!1&&(I.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Vt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Kt]),ae===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Wt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Wt])),Vt){let Rt=i.get(R[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,et,rt,0,0,et,rt,bt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Vt)for(let Kt=0;Kt<R.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Kt]);let ae=i.get(R[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let R=i.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Xt(I){let R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Ht(I,R){let et=I.colorSpace,rt=I.format,bt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===vl||et!==vi&&et!==Tn&&(be.getTransfer(et)===Re?a===!1?t.has("EXT_sRGB")===!0&&rt===Un?(I.format=vl,I.minFilter=on,I.generateMipmaps=!1):R=pa.sRGBToLinear(R):(rt!==Un||bt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),R}this.allocateTextureUnit=L,this.resetTextureUnits=Q,this.setTexture2D=P,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Zt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=mt}function GM(n,t,e){let i=e.isWebGL2;function s(r,o=Tn){let a,c=be.getTransfer(o);if(r===Bi)return n.UNSIGNED_BYTE;if(r===Sd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===wd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===zg)return n.BYTE;if(r===Og)return n.SHORT;if(r===lh)return n.UNSIGNED_SHORT;if(r===Ed)return n.INT;if(r===Oi)return n.UNSIGNED_INT;if(r===Fi)return n.FLOAT;if(r===An)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fg)return n.ALPHA;if(r===Un)return n.RGBA;if(r===Hg)return n.LUMINANCE;if(r===Bg)return n.LUMINANCE_ALPHA;if(r===ds)return n.DEPTH_COMPONENT;if(r===nr)return n.DEPTH_STENCIL;if(r===vl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kg)return n.RED;if(r===bd)return n.RED_INTEGER;if(r===Gg)return n.RG;if(r===Td)return n.RG_INTEGER;if(r===Ad)return n.RGBA_INTEGER;if(r===Dc||r===Uc||r===Nc||r===zc)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Uc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gu||r===Vu||r===Wu||r===Xu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Gu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===qu||r===Yu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===qu)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Yu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Zu||r===$u||r===Ju||r===Ku||r===ju||r===Qu||r===tf||r===ef||r===nf||r===sf||r===rf||r===of||r===af||r===cf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Zu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$u)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ju)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ku)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ju)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qu)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===tf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ef)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===sf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===of)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===af)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===cf)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oc||r===lf||r===hf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Oc)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===lf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===hf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vg||r===uf||r===ff||r===df)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Oc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===uf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ff)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===df)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ll=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Dl=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=e.getContextAttributes(),p=null,m=null,v=[],_=[],E=new yt,A=null,T=new cn;T.layers.enable(1),T.viewport=new Ce;let M=new cn;M.layers.enable(2),M.viewport=new Ce;let C=[T,M],y=new Ll;y.layers.enable(1),y.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=v[j];return ct===void 0&&(ct=new Fr,v[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=v[j];return ct===void 0&&(ct=new Fr,v[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=v[j];return ct===void 0&&(ct=new Fr,v[j]=ct),ct.getHandSpace()};function X(j){let ct=_.indexOf(j.inputSource);if(ct===-1)return;let vt=v[ct];vt!==void 0&&(vt.update(j.inputSource,j.frame,l||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",L);for(let j=0;j<v.length;j++){let ct=_[j];ct!==null&&(_[j]=null,v[j].disconnect(ct))}S=null,N=null,t.setRenderTarget(p),u=null,d=null,f=null,s=null,m=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new ln(u.framebufferWidth,u.framebufferHeight,{format:Un,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ct=null,vt=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?nr:ds,vt=x.stencil?fs:Oi);let Mt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new ln(d.textureWidth,d.textureHeight,{format:Un,type:Bi,depthTexture:new Sa(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let At=t.properties.get(m);At.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(j){for(let ct=0;ct<j.removed.length;ct++){let vt=j.removed[ct],St=_.indexOf(vt);St>=0&&(_[St]=null,v[St].disconnect(vt))}for(let ct=0;ct<j.added.length;ct++){let vt=j.added[ct],St=_.indexOf(vt);if(St===-1){for(let At=0;At<v.length;At++)if(At>=_.length){_.push(vt),St=At;break}else if(_[At]===null){_[At]=vt,St=At;break}if(St===-1)break}let Mt=v[St];Mt&&Mt.connect(vt)}}let z=new D,P=new D;function W(j,ct,vt){z.setFromMatrixPosition(ct.matrixWorld),P.setFromMatrixPosition(vt.matrixWorld);let St=z.distanceTo(P),Mt=ct.projectionMatrix.elements,At=vt.projectionMatrix.elements,Ut=Mt[14]/(Mt[10]-1),Nt=Mt[14]/(Mt[10]+1),Zt=(Mt[9]+1)/Mt[5],B=(Mt[9]-1)/Mt[5],xt=(Mt[8]-1)/Mt[0],dt=(At[8]+1)/At[0],Ct=Ut*xt,mt=Ut*dt,Xt=St/(-xt+dt),Ht=Xt*-xt;ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(Xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let I=Ut+Xt,R=Nt+Xt,et=Ct-Ht,rt=mt+(St-Ht),bt=Zt*Nt/R*I,Et=B*Nt/R*I;j.projectionMatrix.makePerspective(et,rt,bt,Et,I,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function G(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;y.near=M.near=T.near=j.near,y.far=M.far=T.far=j.far,(S!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,N=y.far);let ct=j.parent,vt=y.cameras;G(y,ct);for(let St=0;St<vt.length;St++)G(vt[St],ct);vt.length===2?W(y,T,M):y.projectionMatrix.copy(T.projectionMatrix),V(j,y,ct)};function V(j,ct,vt){vt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=yl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)};let Y=null;function K(j,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(m,u.framebuffer),t.setRenderTarget(m));let St=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,St=!0);for(let Mt=0;Mt<vt.length;Mt++){let At=vt[Mt],Ut=null;if(u!==null)Ut=u.getViewport(At);else{let Zt=f.getViewSubImage(d,At);Ut=Zt.viewport,Mt===0&&(t.setRenderTargetTextures(m,Zt.colorTexture,d.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(m))}let Nt=C[Mt];Nt===void 0&&(Nt=new cn,Nt.layers.enable(Mt),Nt.viewport=new Ce,C[Mt]=Nt),Nt.matrix.fromArray(At.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(At.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Mt===0&&(y.matrix.copy(Nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),St===!0&&y.cameras.push(Nt)}}for(let vt=0;vt<v.length;vt++){let St=_[vt],Mt=v[vt];St!==null&&Mt!==void 0&&Mt.update(St,ct,l||o)}Y&&Y(j,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),g=null}let pt=new Nd;pt.setAnimationLoop(K),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}};function WM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ud(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XM(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let E=_.program;i.uniformBlockBinding(v,E)}function l(v,_){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",p));let A=_.program;i.updateUBOMapping(v,A);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let _=f();v.__bindingPointIndex=_;let E=n.createBuffer(),A=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],E=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,M=E.length;T<M;T++){let C=Array.isArray(E[T])?E[T]:[E[T]];for(let y=0,S=C.length;y<S;y++){let N=C[y];if(u(N,T,y,A)===!0){let X=N.__offset,Q=Array.isArray(N.value)?N.value:[N.value],L=0;for(let z=0;z<Q.length;z++){let P=Q[z],W=x(P);typeof P=="number"||typeof P=="boolean"?(N.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,X+L,N.__data)):P.isMatrix3?(N.__data[0]=P.elements[0],N.__data[1]=P.elements[1],N.__data[2]=P.elements[2],N.__data[3]=0,N.__data[4]=P.elements[3],N.__data[5]=P.elements[4],N.__data[6]=P.elements[5],N.__data[7]=0,N.__data[8]=P.elements[6],N.__data[9]=P.elements[7],N.__data[10]=P.elements[8],N.__data[11]=0):(P.toArray(N.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,E,A){let T=v.value,M=_+"_"+E;if(A[M]===void 0)return typeof T=="number"||typeof T=="boolean"?A[M]=T:A[M]=T.clone(),!0;{let C=A[M];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return A[M]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){let _=v.uniforms,E=0,A=16;for(let M=0,C=_.length;M<C;M++){let y=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,N=y.length;S<N;S++){let X=y[S],Q=Array.isArray(X.value)?X.value:[X.value];for(let L=0,z=Q.length;L<z;L++){let P=Q[L],W=x(P),G=E%A;G!==0&&A-G<W.boundary&&(E+=A-G),X.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=W.storage}}}let T=E%A;return T>0&&(E+=A-T),v.__size=E,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Xr=class{constructor(t={}){let{canvas:e=ex(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ie,this._useLegacyLights=!1,this.toneMapping=Hi,this.toneMappingExposure=1;let _=this,E=!1,A=0,T=0,M=null,C=-1,y=null,S=new Ce,N=new Ce,X=null,Q=new zt(0),L=0,z=e.width,P=e.height,W=1,G=null,V=null,Y=new Ce(0,0,z,P),K=new Ce(0,0,z,P),pt=!1,j=new Wr,ct=!1,vt=!1,St=null,Mt=new re,At=new yt,Ut=new D,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return M===null?W:1}let B=i;function xt(b,k){for(let F=0;F<b.length;F++){let Z=b[F],q=e.getContext(Z,k);if(q!==null)return q}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ih}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ot,!1),B===null){let k=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&k.shift(),B=xt(k,b),B===null)throw xt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let dt,Ct,mt,Xt,Ht,I,R,et,rt,bt,Et,Wt,Ot,Vt,Kt,ae,Rt,Se,he,ee,$t,w,H,$;function it(){dt=new hy(B),Ct=new sy(B,dt,t),dt.init(Ct),w=new GM(B,dt,Ct),mt=new BM(B,dt,Ct),Xt=new dy(B),Ht=new RM,I=new kM(B,dt,mt,Ht,Ct,w,Xt),R=new oy(_),et=new ly(_),rt=new Mx(B,Ct),H=new ny(B,dt,rt,Ct),bt=new uy(B,rt,Xt,H),Et=new xy(B,bt,rt,Xt),he=new gy(B,Ct,I),ae=new ry(Ht),Wt=new AM(_,R,et,dt,Ct,H,ae),Ot=new WM(_,Ht),Vt=new PM,Kt=new zM(dt,Ct),Se=new ey(_,R,et,mt,Et,d,c),Rt=new HM(_,Et,Ct),$=new XM(B,Xt,Ct,mt),ee=new iy(B,dt,Xt,Ct),$t=new fy(B,dt,Xt,Ct),Xt.programs=Wt.programs,_.capabilities=Ct,_.extensions=dt,_.properties=Ht,_.renderLists=Vt,_.shadowMap=Rt,_.state=mt,_.info=Xt}it();let gt=new Dl(_,B);this.xr=gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(z,P,!1))},this.getSize=function(b){return b.set(z,P)},this.setSize=function(b,k,F=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,P=k,e.width=Math.floor(b*W),e.height=Math.floor(k*W),F===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(z*W,P*W).floor()},this.setDrawingBufferSize=function(b,k,F){z=b,P=k,W=F,e.width=Math.floor(b*F),e.height=Math.floor(k*F),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(S)},this.getViewport=function(b){return b.copy(Y)},this.setViewport=function(b,k,F,Z){b.isVector4?Y.set(b.x,b.y,b.z,b.w):Y.set(b,k,F,Z),mt.viewport(S.copy(Y).multiplyScalar(W).floor())},this.getScissor=function(b){return b.copy(K)},this.setScissor=function(b,k,F,Z){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,k,F,Z),mt.scissor(N.copy(K).multiplyScalar(W).floor())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){mt.setScissorTest(pt=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){V=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(b=!0,k=!0,F=!0){let Z=0;if(b){let q=!1;if(M!==null){let at=M.texture.format;q=at===Ad||at===Td||at===bd}if(q){let at=M.texture.type,st=at===Bi||at===Oi||at===lh||at===fs||at===Sd||at===wd,Pt=Se.getClearColor(),kt=Se.getClearAlpha(),Tt=Pt.r,Dt=Pt.g,Gt=Pt.b;st?(u[0]=Tt,u[1]=Dt,u[2]=Gt,u[3]=kt,B.clearBufferuiv(B.COLOR,0,u)):(g[0]=Tt,g[1]=Dt,g[2]=Gt,g[3]=kt,B.clearBufferiv(B.COLOR,0,g))}else Z|=B.COLOR_BUFFER_BIT}k&&(Z|=B.DEPTH_BUFFER_BIT),F&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Vt.dispose(),Kt.dispose(),Ht.dispose(),R.dispose(),et.dispose(),Et.dispose(),H.dispose(),$.dispose(),Wt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",pe),gt.removeEventListener("sessionend",ce),St&&(St.dispose(),St=null),Me.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=Xt.autoReset,k=Rt.enabled,F=Rt.autoUpdate,Z=Rt.needsUpdate,q=Rt.type;it(),Xt.autoReset=b,Rt.enabled=k,Rt.autoUpdate=F,Rt.needsUpdate=Z,Rt.type=q}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){let k=b.target;k.removeEventListener("dispose",ht),It(k)}function It(b){wt(b),Ht.remove(b)}function wt(b){let k=Ht.get(b).programs;k!==void 0&&(k.forEach(function(F){Wt.releaseProgram(F)}),b.isShaderMaterial&&Wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,F,Z,q,at){k===null&&(k=Nt);let st=q.isMesh&&q.matrixWorld.determinant()<0,Pt=ft(b,k,F,Z,q);mt.setMaterial(Z,st);let kt=F.index,Tt=1;if(Z.wireframe===!0){if(kt=bt.getWireframeAttribute(F),kt===void 0)return;Tt=2}let Dt=F.drawRange,Gt=F.attributes.position,oe=Dt.start*Tt,jt=(Dt.start+Dt.count)*Tt;at!==null&&(oe=Math.max(oe,at.start*Tt),jt=Math.min(jt,(at.start+at.count)*Tt)),kt!==null?(oe=Math.max(oe,0),jt=Math.min(jt,kt.count)):Gt!=null&&(oe=Math.max(oe,0),jt=Math.min(jt,Gt.count));let Jt=jt-oe;if(Jt<0||Jt===1/0)return;H.setup(q,Z,Pt,F,kt);let ve,me=ee;if(kt!==null&&(ve=rt.get(kt),me=$t,me.setIndex(ve)),q.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*Zt()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(q.isLine){let se=Z.linewidth;se===void 0&&(se=1),mt.setLineWidth(se*Zt()),q.isLineSegments?me.setMode(B.LINES):q.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else q.isPoints?me.setMode(B.POINTS):q.isSprite&&me.setMode(B.TRIANGLES);if(q.isBatchedMesh)me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)me.renderInstances(oe,Jt,q.count);else if(F.isInstancedBufferGeometry){let se=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,es=Math.min(F.instanceCount,se);me.renderInstances(oe,Jt,es)}else me.render(oe,Jt)};function Bt(b,k,F){b.transparent===!0&&b.side===we&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Oe(b,k,F),b.side=oi,b.needsUpdate=!0,Oe(b,k,F),b.side=we):Oe(b,k,F)}this.compile=function(b,k,F=null){F===null&&(F=b),p=Kt.get(F),p.init(),v.push(p),F.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),b!==F&&b.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights(_._useLegacyLights);let Z=new Set;return b.traverse(function(q){let at=q.material;if(at)if(Array.isArray(at))for(let st=0;st<at.length;st++){let Pt=at[st];Bt(Pt,F,q),Z.add(Pt)}else Bt(at,F,q),Z.add(at)}),v.pop(),p=null,Z},this.compileAsync=function(b,k,F=null){let Z=this.compile(b,k,F);return new Promise(q=>{function at(){if(Z.forEach(function(st){Ht.get(st).currentProgram.isReady()&&Z.delete(st)}),Z.size===0){q(b);return}setTimeout(at,10)}dt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let qt=null;function le(b){qt&&qt(b)}function pe(){Me.stop()}function ce(){Me.start()}let Me=new Nd;Me.setAnimationLoop(le),typeof self!="undefined"&&Me.setContext(self),this.setAnimationLoop=function(b){qt=b,gt.setAnimationLoop(b),b===null?Me.stop():Me.start()},gt.addEventListener("sessionstart",pe),gt.addEventListener("sessionend",ce),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,k,M),p=Kt.get(b,v.length),p.init(),v.push(p),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Mt),vt=this.localClippingEnabled,ct=ae.init(this.clippingPlanes,vt),x=Vt.get(b,m.length),x.init(),m.push(x),ue(b,k,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(G,V),this.info.render.frame++,ct===!0&&ae.beginShadows();let F=p.state.shadowsArray;if(Rt.render(F,b,k),ct===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),Se.render(x,b),p.setupLights(_._useLegacyLights),k.isArrayCamera){let Z=k.cameras;for(let q=0,at=Z.length;q<at;q++){let st=Z[q];We(x,b,st,st.viewport)}}else We(x,b,k);M!==null&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),b.isScene===!0&&b.onAfterRender(_,b,k),H.resetDefaultState(),C=-1,y=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function ue(b,k,F,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){Z&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);let st=Et.update(b),Pt=b.material;Pt.visible&&x.push(b,st,Pt,F,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){let st=Et.update(b),Pt=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Ut.copy(st.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(Pt)){let kt=st.groups;for(let Tt=0,Dt=kt.length;Tt<Dt;Tt++){let Gt=kt[Tt],oe=Pt[Gt.materialIndex];oe&&oe.visible&&x.push(b,st,oe,F,Ut.z,Gt)}}else Pt.visible&&x.push(b,st,Pt,F,Ut.z,null)}}let at=b.children;for(let st=0,Pt=at.length;st<Pt;st++)ue(at[st],k,F,Z)}function We(b,k,F,Z){let q=b.opaque,at=b.transmissive,st=b.transparent;p.setupLightsView(F),ct===!0&&ae.setGlobalState(_.clippingPlanes,F),at.length>0&&sn(q,at,k,F),Z&&mt.viewport(S.copy(Z)),q.length>0&&Ue(q,k,F),at.length>0&&Ue(at,k,F),st.length>0&&Ue(st,k,F),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function sn(b,k,F,Z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let at=Ct.isWebGL2;St===null&&(St=new ln(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")?An:Bi,minFilter:_i,samples:at?4:0})),_.getDrawingBufferSize(At),at?St.setSize(At.x,At.y):St.setSize(Ml(At.x),Ml(At.y));let st=_.getRenderTarget();_.setRenderTarget(St),_.getClearColor(Q),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let Pt=_.toneMapping;_.toneMapping=Hi,Ue(b,F,Z),I.updateMultisampleRenderTarget(St),I.updateRenderTargetMipmap(St);let kt=!1;for(let Tt=0,Dt=k.length;Tt<Dt;Tt++){let Gt=k[Tt],oe=Gt.object,jt=Gt.geometry,Jt=Gt.material,ve=Gt.group;if(Jt.side===we&&oe.layers.test(Z.layers)){let me=Jt.side;Jt.side=Ye,Jt.needsUpdate=!0,_e(oe,F,Z,jt,Jt,ve),Jt.side=me,Jt.needsUpdate=!0,kt=!0}}kt===!0&&(I.updateMultisampleRenderTarget(St),I.updateRenderTargetMipmap(St)),_.setRenderTarget(st),_.setClearColor(Q,L),_.toneMapping=Pt}function Ue(b,k,F){let Z=k.isScene===!0?k.overrideMaterial:null;for(let q=0,at=b.length;q<at;q++){let st=b[q],Pt=st.object,kt=st.geometry,Tt=Z===null?st.material:Z,Dt=st.group;Pt.layers.test(F.layers)&&_e(Pt,k,F,kt,Tt,Dt)}}function _e(b,k,F,Z,q,at){b.onBeforeRender(_,k,F,Z,q,at),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(_,k,F,Z,b,at),q.transparent===!0&&q.side===we&&q.forceSinglePass===!1?(q.side=Ye,q.needsUpdate=!0,_.renderBufferDirect(F,k,Z,q,b,at),q.side=oi,q.needsUpdate=!0,_.renderBufferDirect(F,k,Z,q,b,at),q.side=we):_.renderBufferDirect(F,k,Z,q,b,at),b.onAfterRender(_,k,F,Z,q,at)}function Oe(b,k,F){k.isScene!==!0&&(k=Nt);let Z=Ht.get(b),q=p.state.lights,at=p.state.shadowsArray,st=q.state.version,Pt=Wt.getParameters(b,q.state,at,k,F),kt=Wt.getProgramCacheKey(Pt),Tt=Z.programs;Z.environment=b.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(b.isMeshStandardMaterial?et:R).get(b.envMap||Z.environment),Tt===void 0&&(b.addEventListener("dispose",ht),Tt=new Map,Z.programs=Tt);let Dt=Tt.get(kt);if(Dt!==void 0){if(Z.currentProgram===Dt&&Z.lightsStateVersion===st)return J(b,Pt),Dt}else Pt.uniforms=Wt.getUniforms(b),b.onBuild(F,Pt,_),b.onBeforeCompile(Pt,_),Dt=Wt.acquireProgram(Pt,kt),Tt.set(kt,Dt),Z.uniforms=Pt.uniforms;let Gt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Gt.clippingPlanes=ae.uniform),J(b,Pt),Z.needsLights=_t(b),Z.lightsStateVersion=st,Z.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=Dt,Z.uniformsList=null,Dt}function U(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Qs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function J(b,k){let F=Ht.get(b);F.outputColorSpace=k.outputColorSpace,F.batching=k.batching,F.instancing=k.instancing,F.instancingColor=k.instancingColor,F.skinning=k.skinning,F.morphTargets=k.morphTargets,F.morphNormals=k.morphNormals,F.morphColors=k.morphColors,F.morphTargetsCount=k.morphTargetsCount,F.numClippingPlanes=k.numClippingPlanes,F.numIntersection=k.numClipIntersection,F.vertexAlphas=k.vertexAlphas,F.vertexTangents=k.vertexTangents,F.toneMapping=k.toneMapping}function ft(b,k,F,Z,q){k.isScene!==!0&&(k=Nt),I.resetTextureUnits();let at=k.fog,st=Z.isMeshStandardMaterial?k.environment:null,Pt=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:vi,kt=(Z.isMeshStandardMaterial?et:R).get(Z.envMap||st),Tt=Z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Dt=!!F.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!F.morphAttributes.position,oe=!!F.morphAttributes.normal,jt=!!F.morphAttributes.color,Jt=Hi;Z.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Jt=_.toneMapping);let ve=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,me=ve!==void 0?ve.length:0,se=Ht.get(Z),es=p.state.lights;if(ct===!0&&(vt===!0||b!==y)){let Gn=b===y&&Z.id===C;ae.setState(Z,b,Gn)}let Le=!1;Z.version===se.__version?(se.needsLights&&se.lightsStateVersion!==es.state.version||se.outputColorSpace!==Pt||q.isBatchedMesh&&se.batching===!1||!q.isBatchedMesh&&se.batching===!0||q.isInstancedMesh&&se.instancing===!1||!q.isInstancedMesh&&se.instancing===!0||q.isSkinnedMesh&&se.skinning===!1||!q.isSkinnedMesh&&se.skinning===!0||q.isInstancedMesh&&se.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&se.instancingColor===!1&&q.instanceColor!==null||se.envMap!==kt||Z.fog===!0&&se.fog!==at||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ae.numPlanes||se.numIntersection!==ae.numIntersection)||se.vertexAlphas!==Tt||se.vertexTangents!==Dt||se.morphTargets!==Gt||se.morphNormals!==oe||se.morphColors!==jt||se.toneMapping!==Jt||Ct.isWebGL2===!0&&se.morphTargetsCount!==me)&&(Le=!0):(Le=!0,se.__version=Z.version);let kn=se.currentProgram;Le===!0&&(kn=Oe(Z,k,q));let ns=!1,hi=!1,is=!1,mn=kn.getUniforms(),ss=se.uniforms;if(mt.useProgram(kn.program)&&(ns=!0,hi=!0,is=!0),Z.id!==C&&(C=Z.id,hi=!0),ns||y!==b){mn.setValue(B,"projectionMatrix",b.projectionMatrix),mn.setValue(B,"viewMatrix",b.matrixWorldInverse);let Gn=mn.map.cameraPosition;Gn!==void 0&&Gn.setValue(B,Ut.setFromMatrixPosition(b.matrixWorld)),Ct.logarithmicDepthBuffer&&mn.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&mn.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,hi=!0,is=!0)}if(q.isSkinnedMesh){mn.setOptional(B,q,"bindMatrix"),mn.setOptional(B,q,"bindMatrixInverse");let Gn=q.skeleton;Gn&&(Ct.floatVertexTextures?(Gn.boneTexture===null&&Gn.computeBoneTexture(),mn.setValue(B,"boneTexture",Gn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(mn.setOptional(B,q,"batchingTexture"),mn.setValue(B,"batchingTexture",q._matricesTexture,I));let Pc=F.morphAttributes;if((Pc.position!==void 0||Pc.normal!==void 0||Pc.color!==void 0&&Ct.isWebGL2===!0)&&he.update(q,F,kn),(hi||se.receiveShadow!==q.receiveShadow)&&(se.receiveShadow=q.receiveShadow,mn.setValue(B,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ss.envMap.value=kt,ss.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),hi&&(mn.setValue(B,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&lt(ss,is),at&&Z.fog===!0&&Ot.refreshFogUniforms(ss,at),Ot.refreshMaterialUniforms(ss,Z,W,P,St),Qs.upload(B,U(se),ss,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qs.upload(B,U(se),ss,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&mn.setValue(B,"center",q.center),mn.setValue(B,"modelViewMatrix",q.modelViewMatrix),mn.setValue(B,"normalMatrix",q.normalMatrix),mn.setValue(B,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Gn=Z.uniformsGroups;for(let Ic=0,og=Gn.length;Ic<og;Ic++)if(Ct.isWebGL2){let Nu=Gn[Ic];$.update(Nu,kn),$.bind(Nu,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function lt(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function _t(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(b,k,F){Ht.get(b.texture).__webglTexture=k,Ht.get(b.depthTexture).__webglTexture=F;let Z=Ht.get(b);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=F===void 0,Z.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,k){let F=Ht.get(b);F.__webglFramebuffer=k,F.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,F=0){M=b,A=k,T=F;let Z=!0,q=null,at=!1,st=!1;if(b){let kt=Ht.get(b);kt.__useDefaultFramebuffer!==void 0?(mt.bindFramebuffer(B.FRAMEBUFFER,null),Z=!1):kt.__webglFramebuffer===void 0?I.setupRenderTarget(b):kt.__hasExternalTextures&&I.rebindTextures(b,Ht.get(b.texture).__webglTexture,Ht.get(b.depthTexture).__webglTexture);let Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(st=!0);let Dt=Ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[k])?q=Dt[k][F]:q=Dt[k],at=!0):Ct.isWebGL2&&b.samples>0&&I.useMultisampledRTT(b)===!1?q=Ht.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[F]:q=Dt,S.copy(b.viewport),N.copy(b.scissor),X=b.scissorTest}else S.copy(Y).multiplyScalar(W).floor(),N.copy(K).multiplyScalar(W).floor(),X=pt;if(mt.bindFramebuffer(B.FRAMEBUFFER,q)&&Ct.drawBuffers&&Z&&mt.drawBuffers(b,q),mt.viewport(S),mt.scissor(N),mt.setScissorTest(X),at){let kt=Ht.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,kt.__webglTexture,F)}else if(st){let kt=Ht.get(b.texture),Tt=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.__webglTexture,F||0,Tt)}C=-1},this.readRenderTargetPixels=function(b,k,F,Z,q,at,st){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&st!==void 0&&(Pt=Pt[st]),Pt){mt.bindFramebuffer(B.FRAMEBUFFER,Pt);try{let kt=b.texture,Tt=kt.format,Dt=kt.type;if(Tt!==Un&&w.convert(Tt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Dt===An&&(dt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&dt.has("EXT_color_buffer_float"));if(Dt!==Bi&&w.convert(Dt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===Fi&&(Ct.isWebGL2||dt.has("OES_texture_float")||dt.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&F>=0&&F<=b.height-q&&B.readPixels(k,F,Z,q,w.convert(Tt),w.convert(Dt),at)}finally{let kt=M!==null?Ht.get(M).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(b,k,F=0){let Z=Math.pow(2,-F),q=Math.floor(k.image.width*Z),at=Math.floor(k.image.height*Z);I.setTexture2D(k,0),B.copyTexSubImage2D(B.TEXTURE_2D,F,0,0,b.x,b.y,q,at),mt.unbindTexture()},this.copyTextureToTexture=function(b,k,F,Z=0){let q=k.image.width,at=k.image.height,st=w.convert(F.format),Pt=w.convert(F.type);I.setTexture2D(F,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment),k.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Z,b.x,b.y,q,at,st,Pt,k.image.data):k.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Z,b.x,b.y,k.mipmaps[0].width,k.mipmaps[0].height,st,k.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,Z,b.x,b.y,st,Pt,k.image),Z===0&&F.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),mt.unbindTexture()},this.copyTextureToTexture3D=function(b,k,F,Z,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let at=b.max.x-b.min.x+1,st=b.max.y-b.min.y+1,Pt=b.max.z-b.min.z+1,kt=w.convert(Z.format),Tt=w.convert(Z.type),Dt;if(Z.isData3DTexture)I.setTexture3D(Z,0),Dt=B.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)I.setTexture2DArray(Z,0),Dt=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let Gt=B.getParameter(B.UNPACK_ROW_LENGTH),oe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),jt=B.getParameter(B.UNPACK_SKIP_PIXELS),Jt=B.getParameter(B.UNPACK_SKIP_ROWS),ve=B.getParameter(B.UNPACK_SKIP_IMAGES),me=F.isCompressedTexture?F.mipmaps[q]:F.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,me.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,b.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,b.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,b.min.z),F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Dt,q,k.x,k.y,k.z,at,st,Pt,kt,Tt,me.data):F.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Dt,q,k.x,k.y,k.z,at,st,Pt,kt,me.data)):B.texSubImage3D(Dt,q,k.x,k.y,k.z,at,st,Pt,kt,Tt,me),B.pixelStorei(B.UNPACK_ROW_LENGTH,Gt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ve),q===0&&Z.generateMipmaps&&B.generateMipmap(Dt),mt.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?I.setTextureCube(b,0):b.isData3DTexture?I.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?I.setTexture2DArray(b,0):I.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){A=0,T=0,M=null,mt.reset(),H.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===hh?"display-p3":"srgb",e.unpackColorSpace=be.workingColorSpace===Fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ie?ps:Cd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ps?ie:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ul=class extends Xr{};Ul.prototype.isWebGL1Renderer=!0;var wa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var gs=class extends Nn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=qe,h=qe,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new re,sd=new re,ta=[],rd=new yi,qM=new re,Ur=new Lt,Nr=new Vi,de=class extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),rd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Nr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),sd.multiplyMatrices(i,qs),Ur.matrixWorld=sd,Ur.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let c=ta[o];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xs=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},od=new D,ad=new D,cd=new re,ll=new xa,ea=new Vi,Yr=class extends hn{constructor(t=new ye,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)od.fromBufferAttribute(e,s-1),ad.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=od.distanceTo(ad);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;cd.copy(s).invert(),ll.copy(t.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new D,h=new D,f=new D,d=new D,u=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=m,E=v-1;_<E;_+=u){let A=g.getX(_),T=g.getX(_+1);if(l.fromBufferAttribute(p,A),h.fromBufferAttribute(p,T),ll.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let C=t.ray.origin.distanceTo(d);C<t.near||C>t.far||e.push({distance:C,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let _=m,E=v-1;_<E;_+=u){if(l.fromBufferAttribute(p,_),h.fromBufferAttribute(p,_+1),ll.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},ld=new D,hd=new D,ba=class extends Yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(hd);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ee=class extends Nn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,c=new re;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(an(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new yt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Zr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var na=new D,hl=new fh,ul=new fh,fl=new fh,zl=class extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),l=na);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),hl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),ul.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),fl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ul.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),fl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(hl.calc(c),ul.calc(c),fl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ud(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function YM(n,t){let e=1-n;return e*e*t}function ZM(n,t){return 2*(1-n)*n*t}function $M(n,t){return n*n*t}function Hr(n,t,e,i){return YM(n,t)+ZM(n,e)+$M(n,i)}function JM(n,t){let e=1-n;return e*e*e*t}function KM(n,t){let e=1-n;return 3*e*e*n*t}function jM(n,t){return 3*(1-n)*n*n*t}function QM(n,t){return n*n*n*t}function Br(n,t,e,i,s){return JM(n,t)+KM(n,e)+jM(n,i)+QM(n,s)}var Ta=class extends Wn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends Wn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Wn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Wn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y),Hr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(ud(a,c.x,l.x,h.x,f.x),ud(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:zl,CubicBezierCurve:Ta,CubicBezierCurve3:Ol,EllipseCurve:Zr,LineCurve:Aa,LineCurve3:Fl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Hl,SplineCurve:Ca}),kl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},ci=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Aa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ra(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ta(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ca(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Zr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class n extends ye{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new D,d=new yt,u=new D,g=new D,x=new D,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-p,u.z=m*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,E=Math.sin(_),A=Math.cos(_);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*E,f.y=t[T].y,f.z=t[T].x*A,o.push(f.x,f.y,f.z),d.x=v/e,d.y=T/(t.length-1),a.push(d.x,d.y);let M=c[3*T+0]*E,C=c[3*T+1],y=c[3*T+0]*A;l.push(M,C,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let E=_+v*t.length,A=E,T=E+t.length,M=E+t.length+1,C=E+1;r.push(A,T,C),r.push(M,C,T)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},_s=class n extends qi{constructor(t=1,e=1,i=4,s=8){let r=new ci;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},$r=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function v(){let E=new D,A=new D,T=0,M=(e-t)/i;for(let C=0;C<=r;C++){let y=[],S=C/r,N=S*(e-t)+t;for(let X=0;X<=s;X++){let Q=X/s,L=Q*c+a,z=Math.sin(L),P=Math.cos(L);A.x=N*z,A.y=-S*i+p,A.z=N*P,f.push(A.x,A.y,A.z),E.set(z,M,P).normalize(),d.push(E.x,E.y,E.z),u.push(Q,1-S),y.push(g++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let S=x[y][C],N=x[y+1][C],X=x[y+1][C+1],Q=x[y][C+1];h.push(S,N,Q),h.push(N,X,Q),T+=6}l.addGroup(m,T,0),m+=T}function _(E){let A=g,T=new yt,M=new D,C=0,y=E===!0?t:e,S=E===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),g++;let N=g;for(let X=0;X<=s;X++){let L=X/s*c+a,z=Math.cos(L),P=Math.sin(L);M.x=y*P,M.y=p*S,M.z=y*z,f.push(M.x,M.y,M.z),d.push(0,S,0),T.x=z*.5+.5,T.y=P*.5*S+.5,u.push(T.x,T.y),g++}for(let X=0;X<s;X++){let Q=A+X,L=N+X;E===!0?h.push(L,L+1,Q):h.push(L+1,L,Q),C+=3}l.addGroup(m,C,E===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class n extends Te{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gl=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new D,E=new D,A=new D;for(let T=0;T<e.length;T+=3)u(e[T+0],_),u(e[T+1],E),u(e[T+2],A),c(_,E,A,v)}function c(v,_,E,A){let T=A+1,M=[];for(let C=0;C<=T;C++){M[C]=[];let y=v.clone().lerp(E,C/T),S=_.clone().lerp(E,C/T),N=T-C;for(let X=0;X<=N;X++)X===0&&C===T?M[C][X]=y:M[C][X]=y.clone().lerp(S,X/N)}for(let C=0;C<T;C++)for(let y=0;y<2*(T-C)-1;y++){let S=Math.floor(y/2);y%2===0?(d(M[C][S+1]),d(M[C+1][S]),d(M[C][S])):(d(M[C][S+1]),d(M[C+1][S+1]),d(M[C+1][S]))}}function l(v){let _=new D;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(v),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function h(){let v=new D;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let E=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(E,1-A)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let _=o[v+0],E=o[v+2],A=o[v+4],T=Math.max(_,E,A),M=Math.min(_,E,A);T>.9&&M<.1&&(_<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,_){let E=v*3;_.x=t[E+0],_.y=t[E+1],_.z=t[E+2]}function g(){let v=new D,_=new D,E=new D,A=new D,T=new yt,M=new yt,C=new yt;for(let y=0,S=0;y<r.length;y+=9,S+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),T.set(o[S+0],o[S+1]),M.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),A.copy(v).add(_).add(E).divideScalar(3);let N=p(A);x(T,S+0,v,N),x(M,S+2,_,N),x(C,S+4,E,N)}}function x(v,_,E,A){A<0&&v.x===1&&(o[_]=v.x-1),E.x===0&&E.z===0&&(o[_]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ae=class extends ci{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ci().fromJSON(s))}return this}},t1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(i&&(r=r1(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)f=n[g],d=n[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Jr(r,o,e,a,c,u,0),o}};function kd(n,t,e,i,s){let r,o;if(s===g1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=fd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=fd(r,n[r],n[r+1],o);return o&&ka(o,o.next)&&(jr(o),o=o.next),o}function vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ka(e,e.next)||Fe(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Jr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&h1(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?n1(n,i,s,r):e1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),jr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=i1(vs(n),t,e),Jr(n,t,e,i,s,r,2)):o===2&&s1(n,t,e,i,s,r):Jr(vs(n),t,e,i,s,r,1);break}}}function e1(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Js(s,a,r,c,o,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<f?h<d?h:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,m=Vl(u,g,t,e,i),v=Vl(x,p,t,e,i),_=n.prevZ,E=n.nextZ;for(;_&&_.z>=m&&E&&E.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Js(a,h,c,f,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=u&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Js(a,h,c,f,l,d,E.x,E.y)&&Fe(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Js(a,h,c,f,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=v;){if(E.x>=u&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Js(a,h,c,f,l,d,E.x,E.y)&&Fe(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function i1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ka(s,r)&&Gd(s,i,i.next,r)&&Kr(s,r)&&Kr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),jr(i),jr(i.next),i=n=r),i=i.next}while(i!==n);return vs(i)}function s1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d1(o,a)){let c=Vd(o,a);o=vs(o,o.next),c=vs(c,c.next),Jr(o,t,e,i,s,r,0),Jr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function r1(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=kd(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(f1(l));for(s.sort(o1),r=0;r<s.length;r++)e=a1(s[r],e);return e}function o1(n,t){return n.x-t.x}function a1(n,t){let e=c1(n,t);if(!e)return t;let i=Vd(e,n);return vs(i,i.next),vs(e,e.next)}function c1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Js(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Kr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&l1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function l1(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function h1(n,t,e,i){let s=n;do s.z===0&&(s.z=Vl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u1(s)}function u1(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Vl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function f1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Js(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function d1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!p1(n,t)&&(Kr(n,t)&&Kr(t,n)&&m1(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||ka(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ka(n,t){return n.x===t.x&&n.y===t.y}function Gd(n,t,e,i){let s=sa(Fe(n,t,e)),r=sa(Fe(n,t,i)),o=sa(Fe(e,i,n)),a=sa(Fe(e,i,t));return!!(s!==r&&o!==a||s===0&&ia(n,e,t)||r===0&&ia(n,i,t)||o===0&&ia(e,n,i)||a===0&&ia(e,t,i))}function ia(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sa(n){return n>0?1:n<0?-1:0}function p1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Gd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Kr(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function m1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vd(n,t){let e=new Wl(n.i,n.x,n.y),i=new Wl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fd(n,t,e,i){let s=new Wl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ki=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];dd(t),pd(i,t);let o=t.length;e.forEach(dd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,pd(i,e[c]);let a=t1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function dd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Sn=class n extends ye{constructor(t=new Ae([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:x1,_,E=!1,A,T,M,C;m&&(_=m.getSpacedPoints(h),E=!0,d=!1,A=m.computeFrenetFrames(h,!1),T=new D,M=new D,C=new D),d||(p=0,u=0,g=0,x=0);let y=a.extractPoints(l),S=y.shape,N=y.holes;if(!ki.isClockWise(S)){S=S.reverse();for(let B=0,xt=N.length;B<xt;B++){let dt=N[B];ki.isClockWise(dt)&&(N[B]=dt.reverse())}}let Q=ki.triangulateShape(S,N),L=S;for(let B=0,xt=N.length;B<xt;B++){let dt=N[B];S=S.concat(dt)}function z(B,xt,dt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(xt,dt)}let P=S.length,W=Q.length;function G(B,xt,dt){let Ct,mt,Xt,Ht=B.x-xt.x,I=B.y-xt.y,R=dt.x-B.x,et=dt.y-B.y,rt=Ht*Ht+I*I,bt=Ht*et-I*R;if(Math.abs(bt)>Number.EPSILON){let Et=Math.sqrt(rt),Wt=Math.sqrt(R*R+et*et),Ot=xt.x-I/Et,Vt=xt.y+Ht/Et,Kt=dt.x-et/Wt,ae=dt.y+R/Wt,Rt=((Kt-Ot)*et-(ae-Vt)*R)/(Ht*et-I*R);Ct=Ot+Ht*Rt-B.x,mt=Vt+I*Rt-B.y;let Se=Ct*Ct+mt*mt;if(Se<=2)return new yt(Ct,mt);Xt=Math.sqrt(Se/2)}else{let Et=!1;Ht>Number.EPSILON?R>Number.EPSILON&&(Et=!0):Ht<-Number.EPSILON?R<-Number.EPSILON&&(Et=!0):Math.sign(I)===Math.sign(et)&&(Et=!0),Et?(Ct=-I,mt=Ht,Xt=Math.sqrt(rt)):(Ct=Ht,mt=I,Xt=Math.sqrt(rt/2))}return new yt(Ct/Xt,mt/Xt)}let V=[];for(let B=0,xt=L.length,dt=xt-1,Ct=B+1;B<xt;B++,dt++,Ct++)dt===xt&&(dt=0),Ct===xt&&(Ct=0),V[B]=G(L[B],L[dt],L[Ct]);let Y=[],K,pt=V.concat();for(let B=0,xt=N.length;B<xt;B++){let dt=N[B];K=[];for(let Ct=0,mt=dt.length,Xt=mt-1,Ht=Ct+1;Ct<mt;Ct++,Xt++,Ht++)Xt===mt&&(Xt=0),Ht===mt&&(Ht=0),K[Ct]=G(dt[Ct],dt[Xt],dt[Ht]);Y.push(K),pt=pt.concat(K)}for(let B=0;B<p;B++){let xt=B/p,dt=u*Math.cos(xt*Math.PI/2),Ct=g*Math.sin(xt*Math.PI/2)+x;for(let mt=0,Xt=L.length;mt<Xt;mt++){let Ht=z(L[mt],V[mt],Ct);Mt(Ht.x,Ht.y,-dt)}for(let mt=0,Xt=N.length;mt<Xt;mt++){let Ht=N[mt];K=Y[mt];for(let I=0,R=Ht.length;I<R;I++){let et=z(Ht[I],K[I],Ct);Mt(et.x,et.y,-dt)}}}let j=g+x;for(let B=0;B<P;B++){let xt=d?z(S[B],pt[B],j):S[B];E?(M.copy(A.normals[0]).multiplyScalar(xt.x),T.copy(A.binormals[0]).multiplyScalar(xt.y),C.copy(_[0]).add(M).add(T),Mt(C.x,C.y,C.z)):Mt(xt.x,xt.y,0)}for(let B=1;B<=h;B++)for(let xt=0;xt<P;xt++){let dt=d?z(S[xt],pt[xt],j):S[xt];E?(M.copy(A.normals[B]).multiplyScalar(dt.x),T.copy(A.binormals[B]).multiplyScalar(dt.y),C.copy(_[B]).add(M).add(T),Mt(C.x,C.y,C.z)):Mt(dt.x,dt.y,f/h*B)}for(let B=p-1;B>=0;B--){let xt=B/p,dt=u*Math.cos(xt*Math.PI/2),Ct=g*Math.sin(xt*Math.PI/2)+x;for(let mt=0,Xt=L.length;mt<Xt;mt++){let Ht=z(L[mt],V[mt],Ct);Mt(Ht.x,Ht.y,f+dt)}for(let mt=0,Xt=N.length;mt<Xt;mt++){let Ht=N[mt];K=Y[mt];for(let I=0,R=Ht.length;I<R;I++){let et=z(Ht[I],K[I],Ct);E?Mt(et.x,et.y+_[h-1].y,_[h-1].x+dt):Mt(et.x,et.y,f+dt)}}}ct(),vt();function ct(){let B=s.length/3;if(d){let xt=0,dt=P*xt;for(let Ct=0;Ct<W;Ct++){let mt=Q[Ct];At(mt[2]+dt,mt[1]+dt,mt[0]+dt)}xt=h+p*2,dt=P*xt;for(let Ct=0;Ct<W;Ct++){let mt=Q[Ct];At(mt[0]+dt,mt[1]+dt,mt[2]+dt)}}else{for(let xt=0;xt<W;xt++){let dt=Q[xt];At(dt[2],dt[1],dt[0])}for(let xt=0;xt<W;xt++){let dt=Q[xt];At(dt[0]+P*h,dt[1]+P*h,dt[2]+P*h)}}i.addGroup(B,s.length/3-B,0)}function vt(){let B=s.length/3,xt=0;St(L,xt),xt+=L.length;for(let dt=0,Ct=N.length;dt<Ct;dt++){let mt=N[dt];St(mt,xt),xt+=mt.length}i.addGroup(B,s.length/3-B,1)}function St(B,xt){let dt=B.length;for(;--dt>=0;){let Ct=dt,mt=dt-1;mt<0&&(mt=B.length-1);for(let Xt=0,Ht=h+p*2;Xt<Ht;Xt++){let I=P*Xt,R=P*(Xt+1),et=xt+Ct+I,rt=xt+mt+I,bt=xt+mt+R,Et=xt+Ct+R;Ut(et,rt,bt,Et)}}}function Mt(B,xt,dt){c.push(B),c.push(xt),c.push(dt)}function At(B,xt,dt){Nt(B),Nt(xt),Nt(dt);let Ct=s.length/3,mt=v.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);Zt(mt[0]),Zt(mt[1]),Zt(mt[2])}function Ut(B,xt,dt,Ct){Nt(B),Nt(xt),Nt(Ct),Nt(xt),Nt(dt),Nt(Ct);let mt=s.length/3,Xt=v.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);Zt(Xt[0]),Zt(Xt[1]),Zt(Xt[3]),Zt(Xt[1]),Zt(Xt[2]),Zt(Xt[3])}function Nt(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function Zt(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new n(i,t.options)}},x1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-f),new yt(d,1-g),new yt(x,1-m)]:[new yt(a,1-c),new yt(h,1-f),new yt(u,1-g),new yt(p,1-m)]}};function _1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ia=class n extends Gl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zn=class n extends ye{constructor(t=new Ae([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function l(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,g=d.holes;ki.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];ki.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=ki.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],_=v[0]+f,E=v[1]+f,A=v[2]+f;i.push(_,E,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return v1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function v1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Rn=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new D,d=new D,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],_=m/i,E=0;m===0&&o===0?E=.5/e:m===i&&c===Math.PI&&(E=-.5/e);for(let A=0;A<=e;A++){let T=A/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(T+E,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],E=h[m][v],A=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&u.push(_,E,T),(m!==i-1||c<Math.PI)&&u.push(E,A,T)}this.setIndex(u),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},or=class extends ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function y1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=t,a=2*e-i;break;case gf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=t,c=2*i-e;break;case gf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-u)*p+(1.5+u)*x+.5*g,E=u*p-u*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[l+A]+_*o[c+A]+E*o[f+A];return r}},ql=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Yl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&y1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ca;var ys=class extends ei{};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=aa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ei{};Zl.prototype.ValueTypeName="color";var $l=class extends ei{};$l.prototype.ValueTypeName="number";var Jl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qr=class extends ei{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.DefaultInterpolation=ca;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ei{};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=aa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ei{};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},M1=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:M1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Da=class extends to{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dl=new re,md=new D,gd=new D,Ua=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xd=new re,zr=new D,pl=new D,th=class extends Ua{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),i.position.copy(zr),pl.copy(i.position),pl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(pl),i.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},Es=class extends to{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},eh=class extends Ua{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var za=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=_d();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function _d(){return(typeof performance=="undefined"?Date:performance).now()}var dh="\\[\\]\\.:\\/",E1=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",S1="[^"+dh.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",ph),b1=/(WCOD+)?/.source.replace("WCOD",S1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),R1=new RegExp("^"+w1+b1+T1+A1+"$"),C1=["material","materials","bones","map"],nh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=R1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=nh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ww=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);var en={x:30,z:30,half:10,h:16},io={x:30,z:46},Zd={x:210,z:137},$d={x0:-180,x1:60,z0:-180,z1:180},so={x0:60,x1:360,z0:-120,z1:540};function ur(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var mh=(n,t)=>Math.round(n*100)+","+Math.round(t*100),P1=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0};function I1(n){let t=n.slice().sort((r,o)=>r.x-o.x||r.z-o.z),e=(r,o,a)=>(o.x-r.x)*(a.z-r.z)-(o.z-r.z)*(a.x-r.x),i=[],s=[];for(let r of t){for(;i.length>=2&&e(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return i.pop(),s.pop(),i.concat(s)}function no(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=t*o.x+e*o.z-i,l=t*a.x+e*a.z-i;if(c<=0&&s.push(o),c<0&&l>0||c>0&&l<0){let h=c/(c-l);s.push({x:o.x+(a.x-o.x)*h,z:o.z+(a.z-o.z)*h})}}return s}function Wd(n,t,e,i,s){let r=n;return r=no(r,1,0,e),r=no(r,-1,0,-t),r=no(r,0,1,s),r=no(r,0,-1,-i),r}function Ga(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i.x*s.z-s.x*i.z}return t/2}function gh(n){let t=0,e=0;for(let i of n)t+=i.x,e+=i.z;return{x:t/n.length,z:e/n.length}}function _h(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s)||1;return(i*(e.z-n.z)-s*(e.x-n.x))/r}function Va(n,t,e=0){for(let i=0;i<n.length;i++)if(_h(n[i],n[(i+1)%n.length],t)<e)return!1;return!0}function L1(n,t,e){let i=-1e5,s=1e5;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],c=a.x-o.x,l=a.z-o.z,h=c*(t.z-o.z)-l*(t.x-o.x),f=c*e.z-l*e.x;if(Math.abs(f)<1e-12){if(h<0)return null;continue}let d=-h/f;f>0?i=Math.max(i,d):s=Math.min(s,d)}return s>i?[i,s]:null}function D1(n,t,e){for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=r.x-s.x,a=r.z-s.z,c=o*(t.z-s.z)-a*(t.x-s.x),l=o*e.z-a*e.x;if(Math.abs(c)<.01&&Math.abs(l)<1e-9)return!0}return!1}function Xd(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Math.hypot(n[e].x-n[e-1].x,n[e].z-n[e-1].z));return t}function qd(n,t,e){let i=n.length;e=Math.max(0,Math.min(t[i-1],e));let s=0,r=i-1;for(;r-s>1;){let u=s+r>>1;t[u]<=e?s=u:r=u}let o=n[s],a=n[Math.min(s+1,i-1)],c=t[Math.min(s+1,i-1)]-t[s]||1,l=(e-t[s])/c,h=a.x-o.x,f=a.z-o.z,d=Math.hypot(h,f)||1;return{x:o.x+h*l,z:o.z+f*l,tx:h/d,tz:f/d}}function Yd(n,t,e){let i={x:n[0].x,z:n[0].z,s:0,d:1/0};for(let s=0;s+1<n.length;s++){let r=n[s],o=n[s+1],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c||1,h=Math.max(0,Math.min(1,((e.x-r.x)*a+(e.z-r.z)*c)/l)),f=r.x+a*h,d=r.z+c*h,u=Math.hypot(e.x-f,e.z-d);u<i.d&&(i={x:f,z:d,s:t[s]+Math.hypot(f-r.x,d-r.z),d:u})}return i}function U1(n,t){let e=i=>Math.hypot(Math.max(i.x0-n,0,n-i.x1),Math.max(i.z0-t,0,t-i.z1));return Math.min(e($d),e(so))}var hr=null;function Wa(n,t){let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/2147483648-1}function xh(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Wa(e,i),l=Wa(e+1,i),h=Wa(e,i+1),f=Wa(e+1,i+1);return c+(l-c)*o+(h-c)*a+(c-l-h+f)*o*a}function N1(n,t){return 1*xh(n/60,t/60)+.4*xh(n/26+17.3,t/26-9.1)+.12*xh(n/13-3.7,t/13+21.4)}function z1(n,t){if(!hr||Math.hypot(n,t)<300)return 0;let e=1/0;for(let o=0;o<hr.length;o++)e=Math.min(e,_h(hr[o],hr[(o+1)%hr.length],{x:n,z:t}));let i=-e;if(i<=18)return 0;let s=Math.min(1,(i-18)/22);return s*s*(3-2*s)*N1(n,t)}function ne(n,t){let e=Math.max(0,Math.min(1,(U1(n,t)-20)/60)),i=e*e*(3-2*e);return(i<=0?0:(1.6*Math.sin(n*.0062+.7)*Math.cos(t*.0049+1.9)+1.1*Math.sin((n+t)*.0093+2.3)+.7*Math.cos((n-1.3*t)*.0117+.4))*i)+z1(n,t)}function Jd(n=20260612){let t=ur(n),e=[];for(let M=0;M<40;M++){let C=M/40*Math.PI*2+(t()-.5)*.08,y=395+30*Math.sin(3*C+1.3)+18*Math.sin(5*C+.4)+8*Math.sin(9*C+2.1);e.push({x:Math.cos(C)*y,z:Math.sin(C)*y})}let i=[[-180,-180],[60,-180],[60,180],[-180,180],[60,-120],[360,-120],[360,540],[60,540]];for(let[M,C]of i){let y=Math.hypot(M,C)||1;e.push({x:M+M/y*34,z:C+C/y*34})}let s=I1(e);hr=s;let r=1e4,o=[];for(let[M,C]of[[$d,"centre"],[so,"society"]])o.push({poly:Wd(s,M.x0,M.x1,M.z0,M.z1),pinned:C});let a=[[-r,-180,-r,r],[-180,60,180,r],[-180,60,-r,-180],[60,360,540,r],[60,360,-r,-120],[360,r,-r,r]];for(let M of a){let C=Wd(s,...M);if(C.length<3||Math.abs(Ga(C))<2e3)continue;let y=Math.abs(Ga(C)),S=Math.min(...C.map(P=>P.x)),N=Math.max(...C.map(P=>P.x)),X=Math.min(...C.map(P=>P.z)),Q=Math.max(...C.map(P=>P.z)),L=Math.max(1,Math.round(y/4e4)),z=[];for(let P=0;P<2e3&&z.length<L;P++){let W=S+t()*(N-S),G=X+t()*(Q-X);Va(C,{x:W,z:G},12)&&(z.some(V=>Math.hypot(V.x-W,V.z-G)<75)||z.push({x:W,z:G}))}z.length===0&&z.push(gh(C));for(let P=0;P<z.length;P++){let W=z[P],G=C;for(let V=0;V<z.length;V++){if(V===P)continue;let Y=z[V];if(G=no(G,Y.x-W.x,Y.z-W.z,(Y.x*Y.x+Y.z*Y.z-W.x*W.x-W.z*W.z)/2),G.length<3)break}G.length>=3&&Math.abs(Ga(G))>=4e3&&o.push({poly:G,pinned:null})}}o.forEach((M,C)=>{M.id=C});for(let M of o){let C=gh(M.poly);if(M.area=Math.abs(Ga(M.poly)),M.pinned)M.frame={ox:0,oz:0,a:0,s:60};else{let S=(t()-.5)*.7,N=50+t()*24,X=N/2;M.frame={ox:C.x-X*(Math.cos(S)-Math.sin(S)),oz:C.z-X*(Math.sin(S)+Math.cos(S)),a:S,s:N}}let y=Math.hypot(C.x,C.z);M.pinned==="centre"?M.district="old":M.pinned==="society"?M.district="society":y<230?M.district=t()<.4?"market":"core":y<330?M.district=t()<.5?"residential":"market":M.district=t()<.5?"industrial":"residential"}let c=M=>{let C=gh(M.poly);return Math.hypot(C.x,C.z)},l=o.filter(M=>!M.pinned).sort((M,C)=>c(M)-c(C));for(let M of l.slice(0,2))M.district="core";let h=[],f=new Set;for(let M of o)for(let C of M.poly){let y=mh(C.x,C.z);f.has(y)||(f.add(y),h.push(C))}let d=new Map,u=(M,C)=>{let y=mh(M.x,M.z),S=mh(C.x,C.z);return y<S?y+"|"+S:S+"|"+y};for(let M of o){M.arts=[];for(let C=0;C<M.poly.length;C++){let y=M.poly[C],S=M.poly[(C+1)%M.poly.length],N=Math.hypot(S.x-y.x,S.z-y.z),X=[];for(let L of h){let z=((L.x-y.x)*(S.x-y.x)+(L.z-y.z)*(S.z-y.z))/(N*N);if(z<=1e-6||z>=1-1e-6)continue;let P=y.x+(S.x-y.x)*z,W=y.z+(S.z-y.z)*z;Math.hypot(L.x-P,L.z-W)<.05&&X.push({t:z,p:L})}X.sort((L,z)=>L.t-z.t);let Q=[y,...X.map(L=>L.p),S];for(let L=0;L+1<Q.length;L++){let z=Q[L],P=Q[L+1],W=u(z,P);if(!d.has(W)){let G=Math.hypot(P.x-z.x,P.z-z.z),V=ur(P1(W)),Y=Math.max(1,Math.floor(G/30)),K=-(P.z-z.z)/G,pt=(P.x-z.x)/G,j=M.pinned?0:Math.min(2,G*.03),ct=[z];for(let vt=1;vt<Y;vt++){let St=vt/Y,Mt=(V()-.5)*2*j;ct.push({x:z.x+(P.x-z.x)*St+K*Mt,z:z.z+(P.z-z.z)*St+pt*Mt})}ct.push(P),d.set(W,{a:z,b:P,pts:ct,cum:Xd(ct),nodes:[]})}M.arts.push(d.get(W))}}}let g=[],x=new Map,p=(M,C)=>{let y=Math.floor(M/2),S=Math.floor(C/2);for(let Q=-1;Q<=1;Q++)for(let L=-1;L<=1;L++){let z=x.get(y+Q+","+(S+L));if(z){for(let P of z)if(Math.hypot(g[P].x-M,g[P].z-C)<1.2)return P}}let N=g.length;g.push({x:M,z:C,out:[]});let X=y+","+S;return x.has(X)||x.set(X,[]),x.get(X).push(N),N};for(let M of d.values())M.nodes.push({s:0,id:p(M.a.x,M.a.z)}),M.nodes.push({s:M.cum[M.cum.length-1],id:p(M.b.x,M.b.z)});let m=(M,C)=>{let y=qd(M.pts,M.cum,C),S=p(y.x,y.z);return M.nodes.some(N=>N.id===S)||M.nodes.push({s:C,id:S}),S},v=[];for(let M of o){if(M.pinned==="society")continue;let{ox:C,oz:y,a:S,s:N}=M.frame,X={x:Math.cos(S),z:Math.sin(S)},Q={x:-Math.sin(S),z:Math.cos(S)},L={x:C,z:y},z=Math.max(...M.poly.map(G=>Math.hypot(G.x-C,G.z-y)))+N,P=Math.ceil(z/N)+1,W=[];for(let G=-P;G<=P;G++)for(let V of["u","v"]){let Y=V==="u"?{x:L.x+G*N*X.x,z:L.z+G*N*X.z}:{x:L.x+G*N*Q.x,z:L.z+G*N*Q.z},K=V==="u"?Q:X;if(D1(M.poly,Y,K))continue;let pt=L1(M.poly,Y,K);!pt||pt[1]-pt[0]<30||W.push({fam:V,k:G,P0:Y,D:K,t0:pt[0],t1:pt[1],params:[]})}for(let G of W)for(let V of[G.t0,G.t1]){let Y={x:G.P0.x+G.D.x*V,z:G.P0.z+G.D.z*V},K=null;for(let pt of M.arts){let j=Yd(pt.pts,pt.cum,Y);(!K||j.d<K.nr.d)&&(K={art:pt,nr:j})}G.params.push({id:m(K.art,K.nr.s),t:0})}for(let G of W)for(let V of W){if(G.fam!=="u"||V.fam!=="v")continue;let Y=L.x+G.k*N*X.x+V.k*N*Q.x,K=L.z+G.k*N*X.z+V.k*N*Q.z,pt=V.k*N,j=G.k*N;if(pt<G.t0||pt>G.t1||j<V.t0||j>V.t1||!Va(M.poly,{x:Y,z:K},.5))continue;let ct=p(Y,K);G.params.push({id:ct,t:0}),V.params.push({id:ct,t:0})}for(let G of W){for(let Y of G.params){let K=g[Y.id];Y.t=(K.x-G.P0.x)*G.D.x+(K.z-G.P0.z)*G.D.z}G.params.sort((Y,K)=>Y.t-K.t);let V=[];for(let Y of G.params)(!V.length||V[V.length-1].id!==Y.id)&&V.push(Y);for(let Y=0;Y+1<V.length;Y++)v.push({a:V[Y].id,b:V[Y+1].id,cls:"street",pts:[g[V[Y].id],g[V[Y+1].id]]})}}for(let M of d.values()){M.nodes.sort((y,S)=>y.s-S.s);let C=[];for(let y of M.nodes)(!C.length||C[C.length-1].id!==y.id)&&C.push(y);for(let y=0;y+1<C.length;y++){let S=C[y].s,N=C[y+1].s,X=[g[C[y].id]];for(let Q=0;Q<M.pts.length;Q++)M.cum[Q]>S+.01&&M.cum[Q]<N-.01&&X.push(M.pts[Q]);X.push(g[C[y+1].id]),v.push({a:C[y].id,b:C[y+1].id,cls:"avenue",pts:X})}}let _=[];for(let M of v){if(M.a===M.b)continue;let C=M.pts.map(N=>({x:N.x,z:N.z})),y=Xd(C),S=y[y.length-1];S<1||_.push({id:_.length,a:M.a,b:M.b,cls:M.cls,pts:C,cum:y,len:S,w:M.cls==="avenue"?7*2:6*2})}for(let M of g)M.out=[];for(let M of _)g[M.a].out.push(M.id),g[M.b].out.push(M.id);let E=[];for(let M of o){if(M.pinned==="society")continue;let{ox:C,oz:y,a:S,s:N}=M.frame,X=Math.cos(S),Q=Math.sin(S),L=(G,V)=>({x:C+G*X-V*Q,z:y+G*Q+V*X}),z=(M.pinned?10:12)-.05,P=Math.max(...M.poly.map(G=>Math.hypot(G.x-C,G.z-y)))+N,W=Math.ceil(P/N)+1;for(let G=-W;G<W;G++)for(let V=-W;V<W;V++){let Y=G*N+10,K=(G+1)*N-10,pt=V*N+10,j=(V+1)*N-10,ct=!1;for(let Nt=0;Nt<12;Nt++){let B=[L(Y,pt),L(K,pt),L(K,j),L(Y,j)].map(xt=>!Va(M.poly,xt,z));if(!B.some(Boolean)){ct=!0;break}if(B[0]&&(Y+=2,pt+=2),B[1]&&(K-=2,pt+=2),B[2]&&(K-=2,j-=2),B[3]&&(Y+=2,j-=2),K-Y<14||j-pt<14)break}if(!ct)continue;if(M.pinned==="centre"&&G===0&&V===0){E.push({id:E.length,cell:M.id,district:"old",kind:"hospital",park:!1,ox:0,oz:0,a:0,cu:en.x,cv:en.z,hu:en.half,hv:en.half});continue}let vt=t(),St=!M.pinned&&t()<(M.district==="outer"||M.district==="residential"?.2:.1),Mt=(Y+K)/2,At=(pt+j)/2,Ut=St||vt<.5?[[Y,K,pt,j]]:vt<.75?[[Y,Mt-2,pt,j],[Mt+2,K,pt,j]]:[[Y,K,pt,At-2],[Y,K,At+2,j]];for(let[Nt,Zt,B,xt]of Ut)Zt-Nt<10||xt-B<10||E.push({id:E.length,cell:M.id,district:M.district,kind:St?"park":"lot",park:St,ox:C,oz:y,a:S,cu:(Nt+Zt)/2,cv:(B+xt)/2,hu:(Zt-Nt)/2,hv:(xt-B)/2})}}let A=0;for(let M of E){if(A>=2)break;M.district==="outer"&&!M.park&&M.hu>12&&M.hv>12&&(M.kind="temple",M.hu=8,M.hv=8,A++)}let T={x0:Math.min(...s.map(M=>M.x)),x1:Math.max(...s.map(M=>M.x)),z0:Math.min(...s.map(M=>M.z)),z1:Math.max(...s.map(M=>M.z))};return{seed:n,outline:s,bounds:T,cells:o,nodes:g,pieces:_,lots:E,pointOn(M,C){let y=qd(M.pts,M.cum,C);return{x:y.x,z:y.z,tx:y.tx,tz:y.tz}},nearestRoad(M,C,y){let S=null;for(let N of _){if(y&&!y(N))continue;let X=Yd(N.pts,N.cum,{x:M,z:C});(!S||X.d<S.d)&&(S={piece:N,s:X.s,d:X.d,x:X.x,z:X.z})}return S},next(M,C,y){let S=C>0?M.b:M.a,N=g[S].out.filter(z=>z!==M.id),X=N.length?N[Math.floor(y()*N.length)]:M.id,Q=_[X],L=Q.a===S?1:-1;return{piece:Q,dir:L,s:L>0?0:Q.len}},inside(M,C,y=0){return Va(s,{x:M,z:C},y)},clamp(M,C=3){for(let y=0;y<2;y++)for(let S=0;S<s.length;S++){let N=s[S],X=s[(S+1)%s.length],Q=_h(N,X,M);if(Q<C){let L=X.x-N.x,z=X.z-N.z,P=Math.hypot(L,z)||1;M.x+=-z/P*(C-Q),M.z+=L/P*(C-Q)}}return M},groundY:ne}}var O1=.16,Kd=.35,Yi=16,fr=9;function vh(){return{p:[],uv:[],idx:[],n:0}}function jd(n,t,e){let i=n.n;for(let s=0;s<t.length;s++)n.p.push(t[s][0],t[s][1],t[s][2],e[s][0],e[s][1],e[s][2]),n.uv.push(t[s][3],t[s][4],e[s][3],e[s][4]);for(let s=0;s+1<t.length;s++){let r=i+2*s,o=r+1,a=r+2,c=r+3;n.idx.push(r,a,o,o,a,c)}n.n+=2*t.length}function F1(n,t,e,i,s,r=18){let o=n.n;n.p.push(t,e,i),n.uv.push(t/Yi,i/Yi);for(let a=0;a<=r;a++){let c=a/r*Math.PI*2;n.p.push(t+Math.cos(c)*s,e,i+Math.sin(c)*s),n.uv.push((t+Math.cos(c)*s)/Yi,(i+Math.sin(c)*s)/Yi)}for(let a=0;a<r;a++)n.idx.push(o,o+2+a,o+1+a);n.n+=r+2}function yh(n){let t=new ye;return t.setAttribute("position",new Yt(n.p,3)),t.setAttribute("uv",new Yt(n.uv,2)),t.setIndex(n.idx),t.computeVertexNormals(),t}function Qd(n,t,e,i,s,r,o,a,c,l){n.push({x:t,y:e,z:i,nx:s,nz:r,tx:o,tz:a,sx:c,sy:l})}function tp(n,t,e){let i=vh(),s=vh(),r=vh(),o=[],a=[],c=[],l=[],h=[],f=6.9,d=A=>t.nodes[A].out.length>=3;for(let A of t.pieces){let T=A.w/2,M=Math.max(2,Math.ceil(A.len/2)),C=[];for(let z=0;z<=M;z++){let P=z/M*A.len,W=t.pointOn(A,P);C.push({x:W.x,z:W.z,tx:W.tx,tz:W.tz,s:P})}let y=[],S=[];for(let z of C){let P=-z.tz,W=z.tx,G=ne(z.x,z.z)+.03,V=z.x+P*T,Y=z.z+W*T,K=z.x-P*T,pt=z.z-W*T;y.push([V,G,Y,V/Yi,Y/Yi]),S.push([K,G,pt,K/Yi,pt/Yi])}jd(i,y,S);let N=d(A.a),X=d(A.b),Q=N?fr:0,L=A.len-(X?fr:0);if(L-Q>2){let z=Math.max(2,Math.ceil((L-Q)/2));for(let P of[1,-1]){let W=[],G=[];for(let V=0;V<=z;V++){let Y=Q+V/z*(L-Q),K=t.pointOn(A,Y),pt=-K.tz*P,j=K.tx*P,ct=ne(K.x,K.z)+O1;W.push([K.x+pt*T,ct,K.z+j*T,0,0]),G.push([K.x+pt*(T+Kd),ct,K.z+j*(T+Kd),1,0])}jd(s,W,G)}}if(A.cls==="avenue"&&A.len>24)for(let z=fr+2;z<A.len-fr-2;z+=8){let P=t.pointOn(A,z);Qd(o,P.x,ne(P.x,P.z)+.05,P.z,-P.tz,P.tx,P.tx,P.tz,.22,3)}if(A.len>40)for(let z=fr+12;z<A.len-fr-12;z+=26)for(let P of[1,-1]){let W=t.pointOn(A,z),G=T+2.2;l.push([W.x-W.tz*G*P,W.z+W.tx*G*P])}if(A.len>30)for(let z of[1,-1]){let P=T+2.2;for(let W=0;W+10<=A.len;W+=10){let G=t.pointOn(A,W),V=t.pointOn(A,W+10);h.push(G.x-G.tz*P*z,f+ne(G.x,G.z),G.z+G.tx*P*z,V.x-V.tz*P*z,f+ne(V.x,V.z),V.z+V.tx*P*z)}}}for(let A of t.nodes){if(!A.out.length)continue;let T=0;for(let M of A.out)T=Math.max(T,t.pieces[M].w/2);if(F1(r,A.x,ne(A.x,A.z)+.035,A.z,T+.3),!(A.out.length<3)){for(let M of A.out){let C=t.pieces[M],S=C.a===A.id?10:C.len-10;if(C.len<24)continue;let N=t.pointOn(C,S),X=C.w/2,Q=-N.tz,L=N.tx;for(let z=0;z<6;z++){let P=(z-2.5)*1.1,W=N.x+N.tx*P,G=N.z+N.tz*P;Qd(a,W,ne(W,G)+.04,G,Q,L,N.tx,N.tz,X*1.7,.55)}}for(let M of[-1,1])for(let C of[-1,1])c.push([A.x+M*7.6,A.z+C*7.6])}}let u=(A,T,M=!1)=>{let C=new Lt(A,T);return C.receiveShadow=!0,C.castShadow=M,n.add(C),C};u(yh(i),e.asphalt),u(yh(r),e.asphalt),u(yh(s),e.kerb,!0);let g=new ke(1,1),x=new Pe,p=new D,m=new D,v=new re,_=(A,T)=>{let M=new de(g,A,T.length);return T.forEach((C,y)=>{v.makeBasis(new D(C.nx,0,C.nz),new D(C.tx,0,C.tz),new D(0,1,0)),x.setFromRotationMatrix(v),p.set(C.x,C.y,C.z),m.set(C.sx,C.sy,1),v.compose(p,x,m),M.setMatrixAt(y,v)}),M.receiveShadow=!0,n.add(M),M};_(e.paint,o),_(e.zebra,a);let E=new ye;return E.setAttribute("position",new Yt(h,3)),n.add(new ba(E,new xs({color:1907997}))),{lampSpots:c,treeSpots:l}}var Mh=new Qt(1,1,1),Eh=new Te(1,1,1,20),ep=new ai,np=new Pe,ip=new re,H1=new D,B1=new D,k1=new zt,sp=.045;function Sh(n,t,e){return{x:n.wx+t*Math.cos(n.a)-e*Math.sin(n.a),z:n.wz+t*Math.sin(n.a)+e*Math.cos(n.a)}}function dr(n,t,e,i){if(!e.length)return;let s=new ut({color:16777215,roughness:.75}),r=new de(t,s,e.length);e.forEach((o,a)=>{ep.set(o.tilt||0,o.turn||0,0,"YXZ"),np.setFromEuler(ep),ip.compose(H1.set(o.p[0],o.p[1],o.p[2]),np,B1.set(o.s[0],o.s[1],o.s[2])),r.setMatrixAt(a,ip),r.setColorAt(a,k1.set(o.c))}),r.name=i,r.castShadow=!0,r.receiveShadow=!0,n.add(r)}function rp(n,t){let e=ur(7717),i=[],s=[],r=[],o=a=>a[Math.floor(e()*a.length)];for(let{lot:a,y:c}of t){let{hu:l,hv:h}=a,f=-a.a,d=u=>Sh(a,(e()*2-1)*(l-u),(e()*2-1)*(h-u));if(l>4&&h>4&&e()<.4){let u=d(2.5);i.push({p:[u.x,c+3.5,u.z],s:[.16,7,.16],c:12568011}),i.push({p:[u.x,c+6,u.z],turn:f+.4,s:[2.4,.08,.08],c:9081496}),i.push({p:[u.x,c+4.8,u.z],turn:f+.4,s:[1.7,.08,.08],c:9081496})}if(e()<.4){let u=d(2.5);i.push({p:[u.x,c+.8,u.z],s:[.12,1.6,.12],c:10133670}),r.push({p:[u.x,c+1.9,u.z],turn:e()*Math.PI*2,tilt:-.9,s:[.8,.07,.8],c:15330543})}if(e()<.3){let u=d(3);i.push({p:[u.x,c+.4,u.z],turn:f,s:[2.4,.8,1.4],c:7304314}),i.push({p:[u.x,c+1.4,u.z],turn:f,tilt:.5,s:[2.6,.1,1.4],c:1845814})}if(e()<.35){let u=d(2.5);i.push({p:[u.x,c+.35,u.z],turn:f,s:[1.3,.7,1.3],c:5988712}),s.push({p:[u.x,c+1.35,u.z],s:[.7,1.3,.7],c:o([15987697,4159672,2830132])})}if(e()<.3){let u=e()<.5,g=Math.min(8,2*(u?h:l)-3);if(g>2){let x=e()<.5?-1:1,p=e()*2-1,m=u?x*(l-1.2):p*(l-g/2-.5),v=u?p*(h-g/2-.5):x*(h-1.2),_=Sh(a,m,v);i.push({p:[_.x,c+.475,_.z],turn:f,s:u?[.05,.95,g]:[g,.95,.05],c:14672870})}}}dr(n,Mh,i,"roof-clutter"),dr(n,Eh,s,"roof-drums"),dr(n,Eh,r,"roof-dishes")}function op(n,t,e){let i=ur(8128),s=[],r=[],o=[],a=[3046706,7173243,1989288],c=[15909424,2781104,15262938],l=[12172995,11120822,13222576];for(let h of t.pieces){if(h.len<30)continue;let f=h.w/2;for(let d=0;d<Math.floor(h.len/40);d++){let u=12+i()*(h.len-24),g=i()<.5?-1:1,x=t.pointOn(h,u),p=-x.tz*g,m=x.tx*g,v=i();if(v<.5){let _=x.x+p*(f+1.1),E=x.z+m*(f+1.1);s.push({p:[_,ne(_,E)+.55,E],s:[.34,1.1,.34],c:a[Math.floor(i()*a.length)]})}else if(v<.72){let _=x.x+p*(f+3.4),E=x.z+m*(f+3.4);r.push({p:[_,ne(_,E)+1.4,E],turn:Math.atan2(-x.tz,x.tx),s:[4.5,2.8,.12],c:c[Math.floor(i()*c.length)]})}}}for(let h of e){if(i()>.4)continue;let f=Sh(h.lot,h.u,-h.lot.hv-.16);o.push({p:[f.x,h.base+1.1,f.z],turn:-h.lot.a,s:[h.w,2.2,.12],c:l[Math.floor(i()*l.length)]})}dr(n,Eh,s,"street-bins"),dr(n,Mh,r,"street-hoardings"),dr(n,Mh,o,"shop-shutters")}var wh=class{constructor(){this.p=[],this.c=[],this.i=[]}shape(t,e,i){let s=this.p.length/3;t.forEach((r,o)=>{this.p.push(r[0],r[1],r[2]),this.c.push(e[0],e[1],e[2],i[o])});for(let r=1;r+1<t.length;r++)this.i.push(s,s+r,s+r+1)}mesh(t){if(!this.i.length)return;let e=new ye;e.setAttribute("position",new Yt(this.p,3)),e.setAttribute("color",new Yt(this.c,4)),e.setIndex(this.i);let i=new Lt(e,new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));i.renderOrder=2,t.add(i)}};function Zi(n,t,e,i,s){let r=n.pointOn(t,e),o=r.x-r.tz*i*s,a=r.z+r.tx*i*s;return[o,ne(o,a)+sp,a]}function ap(n,t){let e=ur(9009),i=new wh,s=[8221282,13222836,6186608];for(let r of t.pieces){let o=r.w/2;for(let a of[1,-1]){let c=Math.max(2,Math.ceil(r.len/3));for(let l=0;l<c;l++){let h=r.len*l/c,f=r.len*(l+1)/c;i.shape([Zi(t,r,h,a,o-.45),Zi(t,r,h,a,o-.02),Zi(t,r,f,a,o-.02),Zi(t,r,f,a,o-.45)],[.1,.1,.12],[0,.35,.35,0])}for(let l=2;l<r.len-4.8;l+=2.4){if(e()<.35)continue;let h=s[Math.floor(e()*s.length)],f=.16+e()*.08;i.shape([Zi(t,r,l,a,o+.5),Zi(t,r,l,a,o+1.7),Zi(t,r,l+2.4,a,o+1.7),Zi(t,r,l+2.4,a,o+.5)],[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255],[f,f,f,f])}}for(let a=0;a<Math.floor(r.len/35);a++){let c=e()*r.len,l=(e()*2-1)*(o-2.2),h=1.2+e()*1.6,f=.9+e()*1.1,d=t.pointOn(r,c),u=[];for(let g=0;g<10;g++){let x=g/10*Math.PI*2,p=Math.cos(x)*h,m=Math.sin(x)*f+l,v=d.x+d.tx*p-d.tz*m,_=d.z+d.tz*p+d.tx*m;u.push([v,ne(v,_)+sp,_])}i.shape(u,[.12,.12,.13],u.map(()=>.22))}}i.mesh(n)}var G1=900,ro=new Vr(128,{generateMipmaps:!0,minFilter:_i}),ni={glow:16747069,glowStrength:1.1,band:.9,horizon:16751194,horizonMix:.75,zenith:4865390,zenithMix:.55,cloud:16748362,cloudMix:.8,cloudShade:7035518,cloudShadeMix:.6},V1=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,W1=`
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
}`;function cp(n){let t={uZenith:{value:new zt(2912194)},uHorizon:{value:new zt(14673642)},uGround:{value:new zt(8359794)},uSunCol:{value:new zt(16773596)},uSunDir:{value:new D(0,1,0)},uCloudLit:{value:new zt(16777215)},uCloudShade:{value:new zt(11845839)},uDay:{value:1},uNight:{value:0},uWarm:{value:0},uSunVis:{value:1},uTime:{value:0},uCover:{value:.5},uGlow:{value:new zt(ni.glow)},uGlowStrength:{value:ni.glowStrength},uBand:{value:ni.band}},e=new je({uniforms:t,vertexShader:V1,fragmentShader:W1,side:Ye,depthWrite:!1,fog:!1,toneMapped:!0}),i=new Lt(new Rn(G1,48,24),e);i.renderOrder=-1,i.frustumCulled=!1,i.name="sky",n.add(i),i.layers.set(1);let s=new Gr(1,2e3,ro);s.layers.set(1),n.add(s);let r=0,o=new zt(2912194),a=new zt(ni.zenith),c=new zt(725540),l=new zt(8359794),h=new zt(1777434),f=new zt(ni.horizon),d=new zt(16777215),u=new zt(ni.cloud),g=new zt(3885674),x=new zt(11845839),p=new zt(856608),m=new zt(ni.cloudShade);return{mesh:i,setLight({dir:v,sunColor:_,fogColor:E}){let A=t,T=v.y,M=N=>Math.min(1,Math.max(0,N)),C=M((T+.1)/.25),y=M(1-Math.abs(T)/.22),S=M(-T/.1);A.uSunDir.value.copy(v).normalize(),A.uDay.value=C,A.uNight.value=S,A.uWarm.value=y,A.uSunVis.value=M((T+.03)/.06),_&&A.uSunCol.value.copy(_),A.uZenith.value.copy(c).lerp(o,C).lerp(a,y*ni.zenithMix),E&&A.uHorizon.value.copy(E).lerp(f,y*ni.horizonMix),A.uGround.value.copy(h).lerp(l,C),A.uCloudLit.value.copy(g).lerp(d,C).lerp(u,y*ni.cloudMix),A.uCloudShade.value.copy(p).lerp(x,C).lerp(m,y*ni.cloudShadeMix)},tick(v){t.uTime.value+=v},updateEnv(v,_,E){r-=E,!(r>0)&&(r=.5,s.position.copy(_),s.update(v,n))}}}var gp=3.4,Be=3.2,pr=4,te=128,vn=pr*te,xp=pr*gp,_p=pr*Be;function vp(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function X1(){let n=document.createElement("canvas"),t=document.createElement("canvas");return n.width=n.height=t.width=t.height=vn,{ga:n.getContext("2d"),gh:t.getContext("2d")}}var yp=n=>{let t=Math.round(255*n);return`rgb(${t},${t},${t})`};function xe(n,t,e,i,s,r,o){i<=0||s<=0||(n.ga.fillStyle=r,n.ga.fillRect(t,e,i,s),n.gh.fillStyle=yp(o),n.gh.fillRect(t,e,i,s))}function oo(n,t,e,i,s){let r=n.ga.createLinearGradient(0,t,0,t+e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function Rh(n,t,e,i,s,r){xe(n,t-4,e-4,i+8,s+8,r.frame,.45),xe(n,t,e,i,s,oo(n,e,s,r.glassTop,r.glassBottom),.2),r.mullion&&xe(n,t+i/2-1.5,e,3,s,r.frame,.4),r.transom&&xe(n,t,e+s*.6,i,2.5,r.frame,.4),xe(n,t-7,e+s+4,i+14,5,r.stone,.95),xe(n,t-6,e+s+9,i+12,3,"#6b6459",.6),xe(n,t-6,e-10,i+12,4,r.stone,.9),r.shutters&&(xe(n,t-14,e-2,8,s+4,r.shutters,.7),xe(n,t+i+6,e-2,8,s+4,r.shutters,.7)),r.ac&&(xe(n,t+3,e+s-16,24,14,"#b9c0c6",.85),xe(n,t+5,e+s-9,20,2,"#6d757c",.9))}function qa(n,t,e,i,s){xe(n,t,e+te-7,te,7,i,.95),xe(n,t,e+te-7,te,2,s,1)}function q1(n,t,e,i){xe(n,t,e,te,te,oo(n,e,te,"#8fb6cc","#1b2d3b"),.2);let s=i();s<.35?xe(n,t,e,te,te,"rgba(255,255,255,0.12)",.2):s<.6&&xe(n,t,e,te,te,"rgba(0,0,0,0.18)",.2),i()<.2&&xe(n,t+5,e+12,te-10,30,"#d7d0bf",.22),i()<.06&&xe(n,t+20,e+34,44,28,"#f0c878",.2),xe(n,t,e+te-38,te,32,"#2a343c",.5),xe(n,t,e+te-38,te,2,"#8c979f",.6),xe(n,t,e,5,te,"#2b333a",.9),xe(n,t+te-5,e,5,te,"#2b333a",.9),xe(n,t,e+te-40,te,4,"#2b333a",.9),xe(n,t,e+te-6,te,6,"#6e7880",.92)}function lp(n,t,e,i,s=!1){let r=["#e8e1d0","#ddd4c0","#efe9db","#d6cdb9","#e4d8c2"][Math.floor(i()*5)];xe(n,t,e,te,te,r,.75);for(let o=0;o<2;o++)if(i()<.45){let a=t+i()*(te-14),c=5+i()*9;xe(n,a,e,c,te-8,oo(n,e,te,"rgba(70,60,44,0.22)","rgba(70,60,44,0)"),.75)}if(!s&&i()>.12){let o=i()<.55,a=o?48:36,c=o?60:50;Rh(n,t+(te-a)/2,e+24,a,c,{frame:i()<.5?"#f3efe6":"#3b4046",stone:"#ece6d8",glassTop:"#8fa9bc",glassBottom:"#2a3b4b",mullion:o&&i()<.6,shutters:!o&&i()<.25?"#4d6e5c":null,ac:i()<.15})}qa(n,t,e,"#cfc6b3","#f4efe4")}function hp(n,t,e,i,s=!1){xe(n,t,e,te,te,"#8e8478",.42);for(let r=0;r*8<te-8;r++){let o=r%2?8:0;for(let a=-o;a<te;a+=17){let c=i(),l=Math.max(0,a),h=Math.min(te,a+16),f=`rgb(${148+c*42|0},${68+c*22|0},${50+c*16|0})`;xe(n,t+l,e+r*8+1,h-l,6,f,.85)}}!s&&i()>.1&&Rh(n,t+(te-46)/2,e+24,46,58,{frame:"#e6e1d6",stone:"#d9cfbd",glassTop:"#6f8797",glassBottom:"#263540",mullion:i()<.5,ac:i()<.1}),qa(n,t,e,"#c7bba6","#ebe3d2")}function up(n,t,e,i,s=!1){xe(n,t,e,te,te,"#c4c9ce",.7);let r=t+9,o=e+8,a=te-18,c=te-36;if(!s){xe(n,r-3,o-3,a+6,c+6,"#4a5258",.45),xe(n,r,o,a,c,oo(n,o,c,"#a7c2d1","#2a3d4c"),.2);for(let l=1;l<3;l++)xe(n,r+a*l/3-1.5,o,3,c,"#4a5258",.4);xe(n,r,o+c*.55,a,2,"#4a5258",.4),xe(n,r,o+c+4,a,te-(o+c+4)-10,"#3e4850",.55)}qa(n,t,e,"#9aa1a8","#e3e6e9")}function fp(n,t,e,i,s=!1){let r=["#c8b898","#b9a886","#d4c4a3","#bfae92"][Math.floor(i()*4)];xe(n,t,e,te,te,r,.72),xe(n,t,e,te,26,oo(n,e,26,"rgba(55,46,34,0.32)","rgba(55,46,34,0)"),.7),i()<.35&&xe(n,t+i()*te*.6,e+te*.5+i()*te*.3,12+i()*18,10+i()*12,"rgba(80,95,80,0.28)",.6),i()<.3&&xe(n,t+i()*te*.7,e+i()*te*.5,10+i()*16,8+i()*14,"#9b8a70",.5),!s&&i()>.1&&Rh(n,t+(te-40)/2,e+20,40,84,{frame:"#e8e0cd",stone:"#d9cdb5",glassTop:"#7b8f8e",glassBottom:"#243033",shutters:"#3e5d4a"}),qa(n,t,e,"#9e907a","#d9cdb8")}function Y1(n){let t=n.getContext("2d").getImageData(0,0,vn,vn).data,e=document.createElement("canvas");e.width=e.height=vn;let i=e.getContext("2d"),s=i.createImageData(vn,vn),r=s.data,o=(c,l)=>t[((l+vn)%vn*vn+(c+vn)%vn)*4]/255,a=2.5;for(let c=0;c<vn;c++)for(let l=0;l<vn;l++){let h=-(o(l+1,c)-o(l-1,c))*a,f=(o(l,c+1)-o(l,c-1))*a,d=Math.sqrt(h*h+f*f+1),u=(c*vn+l)*4;r[u]=(h/d*.5+.5)*255,r[u+1]=(f/d*.5+.5)*255,r[u+2]=(.5/d+.5)*255,r[u+3]=255}return i.putImageData(s,0,0),e}function dp(n,t){let e=new Ee(n);return e.wrapS=e.wrapT=_n,t&&(e.colorSpace=ie),e.anisotropy=16,e}function Ei(n,t){let e=X1(),i=vp(t);for(let s=0;s<pr;s++)for(let r=0;r<pr;r++)n(e,r*te,(pr-1-s)*te,i);return e.ga.fillStyle="#77736c",e.ga.fillRect(0,0,12,12),e.gh.fillStyle=yp(.5),e.gh.fillRect(0,0,12,12),{map:dp(e.ga.canvas,!0),normal:dp(Y1(e.gh.canvas),!1),roof:[6/vn,1-6/vn]}}function Mp(){return{plaster:Ei(lp,101),brick:Ei(hp,202),commercial:Ei(up,303),colonial:Ei(fp,404),curtain:{...Ei(q1,505),env:ro.texture},bareColonial:Ei((n,t,e,i)=>fp(n,t,e,i,!0),333),bareCommercial:Ei((n,t,e,i)=>up(n,t,e,i,!0),444),barePlaster:Ei((n,t,e,i)=>lp(n,t,e,i,!0),111),bareBrick:Ei((n,t,e,i)=>hp(n,t,e,i,!0),222)}}function ao(n,t,e,i,s,r,o,a,c=16777215,l=.85,h=0){let f=e-t,d=s-i,u=o-r,g=new Qt(f,u,d);g.translate(0,u/2,0);let x=g.attributes.position,p=g.attributes.normal,m=g.attributes.uv;for(let E=0;E<x.count;E++){let A,T;if(Math.abs(p.getX(E))>.5)A=x.getZ(E)+d/2,T=x.getY(E);else if(Math.abs(p.getY(E))>.5){m.setXY(E,a.roof[0],a.roof[1]);continue}else A=x.getX(E)+f/2,T=x.getY(E);m.setXY(E,A/xp,T/_p)}m.needsUpdate=!0;let v=new ut({map:a.map,normalMap:a.normal,normalScale:new yt(1,1),color:c,roughness:l,metalness:h});a.env&&(v.envMap=a.env,v.envMapIntensity=1);let _=new Lt(g,v);return _.position.set((t+e)/2,r,(i+s)/2),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}var Ep=.35,Z1=.9,$1=1.8,J1=1.5,pp=["#4d6e5c","#3b5f7a","#8c3b2e","#e9e3d4"],K1="#c4cbd1",j1="#e6e0d2",Q1="#f3efe6",tE="#3b4046",eE={plaster:"barePlaster",brick:"bareBrick",colonial:"bareColonial",commercial:"bareCommercial"};function bh(n,t,e,i,s){let r=Ep;if(n==="front"||n==="back"){let c=2*t/i,l=n==="front";return{s0:-t,s1:t,count:i,sp:c,c:h=>-t+(h+.5)*c,P:l?(h,f,d)=>[h,f,-e+d]:(h,f,d)=>[h,f,e-d],nrm:l?[0,0,-1]:[0,0,1],floorMin:l?1:0}}let o=2*e/s,a=n==="left";return{s0:-(e-r),s1:e-r,count:s,sp:o,c:c=>-e+(c+.5)*o,P:a?(c,l,h)=>[-t+h,l,c]:(c,l,h)=>[t-h,l,c],nrm:a?[-1,0,0]:[1,0,0],floorMin:0}}function nE(n,t,e,i){let s=Math.min(J1,n.sp-1),r=[];if(s<.8)return r;for(let o=Math.max(n.floorMin,Math.ceil(t/Be-1e-6));o*Be+Be<=e+1e-6;o++){let a=o*Be,c=Z1*(.8+.3*i()),l=$1*(.85+.25*i()),h=a+c,f=Math.min(a+c+l,a+Be-.5);for(let d=0;d<n.count;d++){if(i()>=.85)continue;let u=n.c(d),g=s*(.75+.25*i()),x=i()<.5,p=i()<.12,m=i()<.2?pp[Math.floor(i()*pp.length)]:null;r.push({a:u-g/2,b:u+g/2,c:h,d:f,dark:x,ac:p,shutters:m})}}return r}function iE(n,t,e,i,s){let r=[e,i];for(let c of s)r.push(c.c,c.d);let o=[...new Set(r.filter(c=>c>=e&&c<=i))].sort((c,l)=>c-l),a=[];for(let c=0;c+1<o.length;c++){let l=o[c],h=o[c+1],f=(l+h)/2,d=s.filter(g=>g.c<=f&&g.d>=f).sort((g,x)=>g.a-x.a),u=n;for(let g of d)g.a>u+1e-6&&a.push([u,g.a,l,h]),u=Math.max(u,g.b);u<t-1e-6&&a.push([u,t,l,h])}return a}function Ss(n,t,e,i,s,r,o){let a=[];for(let f of[t,e])for(let d of[i,s])for(let u of[r,o])a.push(n.P(f,d,u));let c=a.map(f=>f[0]),l=a.map(f=>f[1]),h=a.map(f=>f[2]);return{u0:Math.min(...c),u1:Math.max(...c),y0:Math.min(...l),y1:Math.max(...l),v0:Math.min(...h),v1:Math.max(...h)}}var Ji=new D,Xa=new D,$i=class{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.col=[],this.idx=[]}quad(t,e,i,s,r){Xa.set(i[0],i[1],i[2]).transformDirection(t);let o=Xa.x,a=Xa.y,c=Xa.z,l=this.pos.length/3;for(let A=0;A<4;A++)Ji.set(e[A][0],e[A][1],e[A][2]).applyMatrix4(t),this.pos.push(Ji.x,Ji.y,Ji.z),this.nrm.push(o,a,c),this.uv.push(s[A][0],s[A][1]),this.col.push(r[0],r[1],r[2]);let h=this.pos,f=l*3,d=h[f+3]-h[f],u=h[f+4]-h[f+1],g=h[f+5]-h[f+2],x=h[f+6]-h[f],p=h[f+7]-h[f+1],m=h[f+8]-h[f+2],v=u*m-g*p,_=g*x-d*m,E=d*p-u*x;v*o+_*a+E*c<0?this.idx.push(l,l+2,l+1,l,l+3,l+2):this.idx.push(l,l+1,l+2,l,l+2,l+3)}geometry(){let t=new ye;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("normal",new Yt(this.nrm,3)),t.setAttribute("uv",new Yt(this.uv,2)),t.setAttribute("color",new Yt(this.col,3)),t.setIndex(this.idx),this.pos=this.nrm=this.uv=this.col=this.idx=[],t}};function ws(n,t,e,i,s,r,o){let{u0:a,u1:c,v0:l,v1:h,y0:f,y1:d}=e,u=(x,p)=>o?[x/xp,p/_p]:[0,0],g=o?o.roof:[0,0];n.quad(t,[[c,f,l],[c,f,h],[c,d,h],[c,d,l]],[1,0,0],[u(l,f),u(h,f),u(h,d),u(l,d)],r),n.quad(t,[[a,f,h],[a,f,l],[a,d,l],[a,d,h]],[-1,0,0],[u(h,f),u(l,f),u(l,d),u(h,d)],r),n.quad(t,[[a,f,h],[c,f,h],[c,d,h],[a,d,h]],[0,0,1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),n.quad(t,[[a,f,l],[c,f,l],[c,d,l],[a,d,l]],[0,0,-1],[u(a,f),u(c,f),u(c,d),u(a,d)],r),f>i+1e-6&&n.quad(t,[[a,f,l],[c,f,l],[c,f,h],[a,f,h]],[0,-1,0],[g,g,g,g],r),d<s-1e-6&&n.quad(t,[[a,d,l],[c,d,l],[c,d,h],[a,d,h]],[0,1,0],[g,g,g,g],r)}function mp(n){let t=document.createElement("canvas");t.width=96,t.height=144;let e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,96,144);let i=e.createLinearGradient(0,8,0,136);i.addColorStop(0,"#8fa9bc"),i.addColorStop(1,"#263a4a"),e.fillStyle=i,e.fillRect(8,8,80,128),e.fillStyle=n,e.fillRect(46,8,4,128),e.fillRect(8,90,80,4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(14,14,14,62);let s=new Ee(t);return s.colorSpace=ie,s.anisotropy=16,s}function sE(){let n=document.createElement("canvas");n.width=96,n.height=144;let t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,96,144);let e=t.createLinearGradient(0,8,0,136);e.addColorStop(0,"#ffd08a"),e.addColorStop(1,"#ffffff"),t.fillStyle=e,t.fillRect(8,8,80,128),t.fillStyle="#000",t.fillRect(46,8,4,128),t.fillRect(8,90,80,4);let i=new Ee(n);return i.colorSpace=ie,i.anisotropy=16,i}function Th(n){return new re().makeTranslation(n.wx,n.base,n.wz).multiply(new re().makeRotationY(-n.a))}function li(n){let t=new zt(n);return[t.r,t.g,t.b]}var Ah=class{constructor(){this.pos=[],this.col=[],this.idx=[]}quad(t,e,i){let s=this.pos.length/3;for(let r=0;r<4;r++)Ji.set(e[r][0],e[r][1],e[r][2]).applyMatrix4(t),this.pos.push(Ji.x,Ji.y,Ji.z),this.col.push(0,0,0,i[r]);this.idx.push(s,s+1,s+2,s,s+2,s+3)}geometry(){let t=new ye;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("color",new Yt(this.col,4)),t.setIndex(this.idx),t}};function Sp(n){let t={},e=y=>(t[y]||(t[y]={B:new $i,style:n[eE[y]]}),t[y]),i=new $i,s=new $i,r=new $i,o=new $i,a=new $i,c=(y,S,N,X)=>{let Q=Math.sin((y.wx+S)*12.9898+(y.wz+X)*78.233+N*37.719)*43758.5453;return Q-Math.floor(Q)<.2},l=new Ah,h=.03,f=(y,S,N,X,Q,L,z,P)=>{let W=bh(S,y.hu,y.hv,1,1),G=Th(y);l.quad(G,[W.P(N,Q,-h),W.P(X,Q,-h),W.P(X,L,-h),W.P(N,L,-h)],[z,z,P,P])},d=vp(6006),u=["front","back","left","right"],g=li(j1),x=li(K1),p=li("#ffffff"),m=(y,S,N,X,Q,L,z,P,W)=>{P=P||d;let G=W&&W.nU||Math.max(1,Math.floor(2*S/3.6)),V=W&&W.nV||Math.max(1,Math.floor(2*N/3.6)),Y=Th(y),K=Ep,pt=li(z),j=e(L),ct=u.map(St=>bh(St,S,N,G,V)),vt=ct.map(St=>nE(St,X,Q,P));ct.forEach((St,Mt)=>{for(let[At,Ut,Nt,Zt]of iE(St.s0,St.s1,X,Q,vt[Mt]))ws(j.B,Y,Ss(St,At,Ut,Nt,Zt,0,K),X,Q,pt,j.style);for(let At of vt[Mt]){let Ut=St.P((At.a+At.b)/2,(At.c+At.d)/2,K);if((c(y,Ut[0],Ut[1],Ut[2])?o:At.dark?r:s).quad(Y,[St.P(At.a,At.c,K),St.P(At.b,At.c,K),St.P(At.b,At.d,K),St.P(At.a,At.d,K)],St.nrm,[[0,0],[1,0],[1,1],[0,1]],p),ws(i,Y,Ss(St,At.a-.12,At.b+.12,At.c-.12,At.c,-.14,.02),-1/0,1/0,g,null),At.ac&&ws(i,Y,Ss(St,At.b-.95,At.b-.05,At.c-.78,At.c-.3,-.5,.02),-1/0,1/0,x,null),At.shutters){let Zt=li(At.shutters);for(let B of[At.a-.42,At.b+.04])ws(i,Y,Ss(St,B,B+.38,At.c,At.d,-.06,.02),-1/0,1/0,Zt,null)}}}),j.B.quad(Y,[[-S,Q,-N],[S,Q,-N],[S,Q,N],[-S,Q,N]],[0,1,0],[j.style.roof,j.style.roof,j.style.roof,j.style.roof],pt)},v=mp(Q1),_=mp(tE),E=new ut({map:_,roughness:.3,metalness:.05,emissive:16758886,emissiveMap:sE(),emissiveIntensity:0,side:we}),A=y=>new ut({map:y,roughness:.2,metalness:.1,envMap:ro.texture,envMapIntensity:.9,side:we}),T=y=>{let S=(N,X,Q)=>{let L=new Lt(N,X);L.castShadow=Q,L.receiveShadow=!0,y.add(L)};for(let N of Object.keys(t)){let X=t[N];X.B.idx.length&&S(X.B.geometry(),new ut({map:X.style.map,normalMap:X.style.normal,normalScale:new yt(1,1),vertexColors:!0,roughness:.85,side:we}),!0)}if(i.idx.length&&S(i.geometry(),new ut({vertexColors:!0,roughness:.7,side:we}),!0),s.idx.length&&S(s.geometry(),A(v),!1),r.idx.length&&S(r.geometry(),A(_),!1),o.idx.length&&S(o.geometry(),E,!1),a.idx.length&&S(a.geometry(),new ut({vertexColors:!0,roughness:.15,metalness:.35,envMap:ro.texture,envMapIntensity:1,side:we}),!1),l.idx.length){let N=new Lt(l.geometry(),new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));N.receiveShadow=!1,N.castShadow=!1,y.add(N)}},M=[li("#6f98ad"),li("#8fb6cc"),li("#4f7488")];return{body:m,frame:(y,S,N,X,Q)=>{let L=Th(y),z=li("#2b333a"),P=li("#6e7880");for(let W of u){let G=bh(W,S,N,1,1),V=W==="left"||W==="right"?N:S;G.s0=-V,G.s1=V;let Y=[];for(let K=-V;K<=V+1e-6;K+=gp)Y.push(K);Y[Y.length-1]<V-.5&&Y.push(V);for(let K of Y)ws(i,L,Ss(G,K-.06,K+.06,X,Q,-.14,.02),-1/0,1/0,z,null);for(let K=X+Be;K<=Q+1e-6;K+=Be)ws(i,L,Ss(G,-V,V,K-.12,K+.12,-.22,.02),-1/0,1/0,P,null);for(let K=0;K+1<Y.length;K++){let pt=Y[K]+.07,j=Y[K+1]-.07;if(!(j<=pt))for(let ct=X;ct+Be<=Q+1e-6;ct+=Be){let vt=Math.abs(Math.sin(Y[K]*12.9898+ct*78.233+S*3.1))*3,St=M[Math.min(2,Math.floor(vt))];ws(a,L,Ss(G,pt,j,ct+1,ct+Be-.12,-.08,-.04),-1/0,1/0,St,null)}}}},shadeFace:f,build:T,litMat:E}}function Ch(n,t,e,i,s,r,o,a,c,l,h){if(!n.walls)return ao(t,e,i,s,r,0,o,l,c,h);n.walls.body(bp(t),(i-e)/2,(r-s)/2,0,o,a,c)}function bp(n){return{wx:n.position.x,base:n.position.y,wz:n.position.z,a:-n.rotation.y}}var rE=new Qt(1,1,1);function Za(n,t=1,e=1){let i=new Ee(n);return i.wrapS=i.wrapT=_n,i.repeat.set(t,e),i.colorSpace=ie,i.anisotropy=16,i}function oE(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function Ph(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function yn(n,t,e,i,s,r,o,a,c=!0){let l=new Lt(rE,a);return l.scale.set(e-t,o-r,s-i),l.position.set((t+e)/2,(r+o)/2,(i+s)/2),l.castShadow=c,l.receiveShadow=!0,n.add(l),l}function Ih(n,t,e,i,s,r,o){let a=new Lt(new Te(r,r,s-i,8),o);return a.position.set(t,(i+s)/2,e),a.castShadow=!0,n.add(a),a}function aE(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=Ph(11);e.fillStyle="#b9b2a6",e.fillRect(0,0,256,256);for(let s=0;s*8<256;s++){let r=s%2?11:0;for(let o=-r;o<256;o+=23){let a=i();e.fillStyle=`rgb(${Math.round(150+a*40)},${Math.round(70+a*20)},${Math.round(52+a*14)})`,e.fillRect(o+1,s*8+1,21,6)}}for(let s=0;s<30;s++){let r=i()*256,o=4+i()*10,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(40,36,30,0.18)"),a.addColorStop(1,"rgba(40,36,30,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}return Za(t)}function cE(){let e=document.createElement("canvas");e.width=128,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);return s.addColorStop(0,"#7aa0b8"),s.addColorStop(1,"#2b4256"),i.fillStyle=s,i.fillRect(0,0,128,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.moveTo(20,0),i.lineTo(60,0),i.lineTo(20,216),i.lineTo(-20,216),i.fill(),i.fillStyle="#c4cbd1",i.fillRect(0,0,6,256),i.fillRect(122,0,6,256),i.fillRect(0,222,128,34),Za(e)}function lE(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),s=Ph(23);for(let r=0;r<128;r+=16){let o=i.createLinearGradient(r,0,r+16,0);o.addColorStop(0,"#7d868e"),o.addColorStop(.5,"#d2d9df"),o.addColorStop(1,"#7d868e"),i.fillStyle=o,i.fillRect(r,0,16,128)}for(let r=0;r<14;r++)i.fillStyle=`rgba(150,80,40,${.12+s()*.14})`,i.fillRect(s()*128,128*.4+s()*128*.6,3+s()*5,128*.6);return Za(e)}function hE(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=Ph(37);e.fillStyle="#c2b59b",e.fillRect(0,0,256,256);for(let s=0;s<26;s++){let r=i()*256,o=6+i()*16,a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(70,60,45,0.2)"),a.addColorStop(1,"rgba(70,60,45,0)"),e.fillStyle=a,e.fillRect(r,0,o,256)}e.fillStyle="rgba(60,70,60,0.22)",e.fillRect(0,216,256,40);for(let s=0;s<6;s++)e.fillStyle="#9d5a44",e.fillRect(i()*256,i()*256,14+i()*26,10+i()*22);e.strokeStyle="rgba(50,40,30,0.5)",e.lineWidth=1.5;for(let s=0;s<6;s++){e.beginPath();let r=i()*256,o=i()*256;e.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*30,o+=8+i()*10,e.lineTo(r,o);e.stroke()}return Za(t)}function Tp(n){return{brick:new ut({map:aE(),roughness:.9}),glass:new ut({map:cE(),roughness:.25,metalness:.2}),corrugated:new ut({map:lE(),roughness:.55,metalness:.35}),oldPlaster:new ut({map:hE(),roughness:.95}),facade:n,steel:new ut({color:7041657,roughness:.5,metalness:.5}),roofSheet:new ut({color:12173510,roughness:.7,metalness:0}),dark:new ut({color:2042419,roughness:.3,metalness:.2}),door:new ut({color:3877408,roughness:.6}),trim:new ut({color:15854560,roughness:.7}),parapet:new ut({color:13222580,roughness:.8}),stairHead:new ut({color:14275267,roughness:.8}),roofTile:new ut({color:8149576,roughness:.8}),sign:new ut({color:16765562,emissive:16758858,emissiveIntensity:.9})}}function co(n){if(!n.front)return null;let[t,e]=n.front,i=n.x1-n.x0,s=n.z1-n.z0,r=(n.x0+n.x1)/2+t*i/2,o=(n.z0+n.z1)/2+e*s/2;return{cx:r,cz:o,dx:t,dz:e,w:i,d:s,slab:(l,h,f,d,u,g,x,p)=>{let m=Math.min(u,g),v=Math.max(u,g),_=Math.min(l,h),E=Math.max(l,h),A=t!==0?[r+t*m,r+t*v]:[r+_,r+E],T=t!==0?[o+_,o+E]:[o+e*m,o+e*v];return yn(p,Math.min(...A),Math.max(...A),Math.min(...T),Math.max(...T),f,d,x)},at:(l,h)=>t!==0?[r+t*h,o+l]:[r+l,o+e*h]}}function Ya(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=.45,h=.9;if(yn(n,s,r,o,o+l,c,c+h,t.parapet),yn(n,s,r,a-l,a,c,c+h,t.parapet),yn(n,s,s+l,o,a,c,c+h,t.parapet),yn(n,r-l,r,o,a,c,c+h,t.parapet),r-s>8&&a-o>8){let f=s+(r-s)*(.5+i()*.25),d=o+1.6;yn(n,f,f+2.4,d,d+2.8,c,c+2.6,t.stairHead),yn(n,f+.8,f+1.6,d+2.8,d+2.86,c,c+2.1,t.door,!1),yn(n,s+2,s+3.6,a-3.2,a-1.8,c,c+1.1,t.steel),yn(n,r-4.5,r-2.9,a-3.2,a-1.8,c,c+1.1,t.steel)}}function Lh(n,t,e){if(e){e.slab(-.9,.9,0,.25,0,.12,t.trim,n),e.slab(-1,-.8,0,2.7,0,.14,t.trim,n),e.slab(.8,1,0,2.7,0,.14,t.trim,n),e.slab(-1,1,2.7,2.95,0,.14,t.trim,n),e.slab(-.8,.8,.25,2.7,-.25,.02,t.door,n),e.slab(-1.5,1.5,3.05,3.25,0,1.3,t.dark,n);for(let i of[-1.35,1.35]){let[s,r]=e.at(i,1.25);Ih(n,s,r,0,3.05,.07,t.steel)}}}var wp=[16777215,11064524,15127206,11782374,13686492];function uE(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=wp[Math.abs(Math.round(s*7+o*13))%wp.length];ao(n,s,r,o,a,0,c,t.styles.curtain,f,.2,.35),t.walls&&t.walls.frame(bp(n),(r-s)/2,(a-o)/2,0,c);let d=c;c>=30?(yn(n,s+3,r-3,o+3,a-3,c,c+5,t.steel),d=c+5,Ya(n,t,{x0:s+3,x1:r-3,z0:o+3,z1:a-3,h:d},i)):Ya(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i),yn(n,s+l*.3,s+l*.3+4,o+h*.4,o+h*.4+3,d,d+2.4,t.steel),Lh(n,t,co(e))}function fE(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;Ch(t,n,s,r,o,a,c,"plaster",15854560,t.styles.plaster,.85),Ya(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let f=co(e);if(f){f.slab(-l/2+2,l/2-2,c-2.6,c+1.8,0,.35,t.sign,n),f.slab(-l/2+1,l/2-1,4.5,4.8,0,2.4,t.trim,n);for(let d of[-5,-2,2,5]){let[u,g]=f.at(d,2.2);Ih(n,u,g,0,4.5,.22,t.trim)}Lh(n,t,f)}}function dE(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o,f=new ut({map:oE(t.corrugated.map,Math.max(1,l/1.6),1),color:[16777215,12109004,14272931][Math.floor(i()*3)],roughness:.55,metalness:.35});yn(n,s,r,o,a,0,c,f);let d=new Ae;d.moveTo(-l/2-.6,0),d.lineTo(l/2+.6,0),d.lineTo(0,2.4),d.closePath();let u=new Lt(new Sn(d,{depth:h,bevelEnabled:!1}),t.roofSheet);u.position.set((s+r)/2,c,o),u.castShadow=!0,u.receiveShadow=!0,n.add(u);let g=co(e);if(g)for(let x of[-l/4,l/4])g.slab(x-1.8,x+1.8,0,3.8,-.1,.05,t.dark,n);Ih(n,s+l*.3,o+h*.4,c,c+3.5,.25,t.steel)}function pE(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s;Ch(t,n,s,r,o,a,c,"commercial",16777215,t.styles.commercial,.7),Ya(n,t,{x0:s,x1:r,z0:o,z1:a,h:c},i);let h=co(e);if(!h)return;let f=new ut({color:[13840175,2001125,4431943,16485376][Math.floor(i()*4)],roughness:.6});h.slab(-l/2+1,l/2-1,.4,6,0,.15,t.dark,n),h.slab(-l/2+.5,l/2-.5,6.4,7.6,0,1.4,t.trim,n),h.slab(-l/2+1,l/2-1,8,9.6,0,.25,f,n);for(let d=-l/2+1;d<l/2-1;d+=6)h.slab(d,d+.6,0,9,0,.5,t.trim,n)}function mE(n,t,e,i){let{x0:s,x1:r,z0:o,z1:a,h:c}=e,l=r-s,h=a-o;Ch(t,n,s,r,o,a,c,"colonial",16777215,t.styles.colonial,.95),yn(n,s,r,o,o+.4,c,c+.8,t.parapet),i()<.6&&yn(n,s+l*.5,r,a-.4,a,c,c+.8,t.parapet);for(let f=3.2;f<c-.5;f+=3.2)yn(n,r,r+1.1,o+2,o+6,f,f+.12,t.steel),yn(n,r+1.05,r+1.1,o+2,o+6,f,f+1,t.steel,!1);Lh(n,t,co(e))}function Ap(n,t,e,i,s){e==="office"?uE(n,t,i,s):e==="hotel"?fE(n,t,i,s):e==="shopping"?pE(n,t,i,s):e==="industrial"?dE(n,t,i,s):e==="old"&&mE(n,t,i,s)}var lo={value:0},Dh=`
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
}`,gE=40,Pp=[];function xE(n){let t=n.getPoints(16),e=1/0,i=1/0,s=-1/0,r=-1/0;for(let o of t)e=Math.min(e,o.x),s=Math.max(s,o.x),i=Math.min(i,o.y),r=Math.max(r,o.y);return{minX:e,minY:i,w:s-e||1,h:r-i||1,pts:t}}function _E(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o.y>e!=a.y>e&&t<(a.x-o.x)*(e-o.y)/(a.y-o.y)+o.x&&(i=!i)}return i}function vE(n,t,e,i){let s=i.x-e.x,r=i.y-e.y,o=s*s+r*r||1,a=Math.max(0,Math.min(1,((n-e.x)*s+(t-e.y)*r)/o));return Math.hypot(e.x+s*a-n,e.y+r*a-t)}function yE(n){let{pts:t}=n,e=192,i=Math.max(4,Math.round(e*n.h/n.w)),s=new Float32Array(e*i),r=.001;for(let c=0;c<i;c++)for(let l=0;l<e;l++){let h=n.minX+(l+.5)/e*n.w,f=n.minY+(c+.5)/i*n.h,d=-1;if(_E(t,h,f)){d=1/0;for(let u=0;u<t.length;u++)d=Math.min(d,vE(h,f,t[u],t[(u+1)%t.length]));r=Math.max(r,d)}s[c*e+l]=d}let o=new Uint8Array(e*i*4);for(let c=0;c<e*i;c++){let l=s[c];o[c*4]=l<0?0:Math.min(l,2)/2*255,o[c*4+1]=l<0?0:l/r*255,o[c*4+3]=255}let a=new gs(o,e,i,Un);return a.magFilter=a.minFilter=on,a.wrapS=a.wrapT=Dn,a.needsUpdate=!0,a}function Rp({color:n,field:t,transmission:e,depth:i}){let s=e>0,r=new or({color:n,roughness:.03,metalness:0,ior:1.33,specularIntensity:1,transmission:e,thickness:i,transparent:!s,opacity:.82,attenuationColor:new zt(.3,.75,.9),attenuationDistance:.9,thicknessMap:s?t:null});return r.userData.keepChannels=!0,r.onBeforeCompile=o=>{o.uniforms.uWaterTime=lo,o.uniforms.uField={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWaterXZ;
varying vec2 vWaterUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWaterXZ = (modelMatrix * vec4(transformed, 1.0)).xz;
  vWaterUv = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWaterTime;
uniform sampler2D uField;
varying vec2 vWaterXZ;
varying vec2 vWaterUv;
`+Dh).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec2 ws = waterSlope(vWaterXZ, uWaterTime);
  normal = normalize((viewMatrix * vec4(normalize(vec3(-ws.x, 1.0, -ws.y)), 0.0)).xyz);
  // foam: white where the water meets the edge, and on the steepest crests
  float edgeM = texture2D(uField, vWaterUv).r * 2.0;   // metres to the edge
  float churn = 0.5 + 0.5 * sin(vWaterXZ.x * 9.0 + uWaterTime * 1.7) * sin(vWaterXZ.y * 7.0 - uWaterTime * 1.3);
  float shore = (1.0 - smoothstep(0.05, 0.45, edgeM)) * smoothstep(0.25, 0.8, churn + 0.35);
  float crest = smoothstep(0.12, 0.24, length(ws)) * 0.35;
  float foamAmt = clamp(shore + crest, 0.0, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(0.82, 0.9, 0.94) * foamAmt * 0.3;`)},r.customProgramCacheKey=()=>s?"water-near":"water-far",r}function Uh(n,{color:t=14676984,depth:e=1.5,x:i=0,y:s=.11,z:r=0}={}){let o=xE(n),a=new zn(n),c=a.attributes.position,l=new Float32Array(c.count*2);for(let g=0;g<c.count;g++)l[g*2]=(c.getX(g)-o.minX)/o.w,l[g*2+1]=(c.getY(g)-o.minY)/o.h;a.setAttribute("uv",new Ge(l,2));let h=yE(o),f=Rp({color:t,field:h,transmission:.95,depth:e}),d=Rp({color:t,field:h,transmission:0,depth:e}),u=new Lt(a,d);return u.rotation.x=-Math.PI/2,u.position.set(i,s,r),u.receiveShadow=!0,u.userData.waterLOD={near:f,far:d},Pp.push(u),u}var Cp=new D;function Ip(n){for(let t of Pp)t.getWorldPosition(Cp),t.material=Cp.distanceTo(n.position)<gE?t.userData.waterLOD.near:t.userData.waterLOD.far}var Ze=12,Lp=45,Nh=95,ME=130,EE=32,SE=4,wE=1.7,Dp=.012,bE=3,As=2,TE=new D(0,1,0),zh={time:{value:0},wind:{value:new yt(.9,.44).normalize().multiplyScalar(.45)}},mr=[],Oh=[];function Ja(n){mr.push(n)}function Bh(n){Oh.push(n)}var kh=null,$a=null,Fh=0,Hh=0,Ki=0,bs=0,Fp=null,Ts=null,gr=new Map;function AE(){let n=new ye;return n.setAttribute("position",new Yt([-.5,0,0,.5,0,0,-.34,.5,0,.34,.5,0,0,1,0],3)),n.setAttribute("color",new Yt([.55,.55,.55,.55,.55,.55,.82,.82,.82,.82,.82,.82,1,1,1],3)),n.setAttribute("normal",new Yt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),n.setIndex([0,1,2,1,3,2,2,3,4,2,1,0,2,3,1,4,3,2]),n}var RE=`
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
    // the wind: broad gusts roll across the lawn, finer ripples run through them, and each blade flutters
    float gust = 0.55 + 0.25 * sin( dot( root.xz, vec2( 0.05, 0.035 ) ) - uTime * 1.1 )
                       + 0.2 * sin( dot( root.xz, vec2( 0.21, -0.17 ) ) - uTime * 2.3 );
    vec2 push = uWind * gust * hgt * 0.7 + vec2( sin( uTime * 4.1 + r1 * 17.0 ), cos( uTime * 3.3 + r2 * 13.0 ) ) * 0.04 * hgt;
    vec3 wp = ( modelMatrix * mvPosition ).xyz;
    wp.xz += ( lean + push ) * t * t;
    mvPosition = viewMatrix * vec4( wp, 1.0 );
  }
  gl_Position = projectionMatrix * mvPosition;
`;function CE(){Ts||(Fp=AE(),Ts=new ut({vertexColors:!0,roughness:.8,metalness:0,side:oi}),Ts.userData.keepChannels=!0,Ts.emissive.setRGB(.01,.018,.004),Ts.onBeforeCompile=n=>{n.uniforms.uTime=zh.time,n.uniforms.uWind=zh.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec2 uWind;`).replace("#include <project_vertex>",RE)},Ts.customProgramCacheKey=()=>"grass-sway-1")}function PE(n,t){let e=Math.floor((n-Fh)*As),i=Math.floor((t-Hh)*As);return e<0||i<0||e>=Ki||i>=bs?!1:$a[i*Ki+e]>127}function IE(n,t){return .45+.55*(.5+.5*Math.sin(n*.19+1.7*Math.sin(t*.13))*Math.cos(t*.23-n*.09))}function LE(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Up=new D,Np=new Pe,zp=new D,DE=new re,Op=new zt;function UE(n,t){let e=n*Ze,i=t*Ze,s=Ze+1,r=new Float32Array(s*s);for(let f=0;f<s;f++)for(let d=0;d<s;d++)r[f*s+d]=ne(e+d,i+f);let o=LE(Math.imul(n,73856093)^Math.imul(t,19349663)^1234567),a=[],c=[],l=Math.round(EE*Ze*Ze);for(let f=0;f<l;f++){let d=e+o()*Ze,u=i+o()*Ze;if(!PE(d,u)||o()>IE(d,u))continue;let g=d-e,x=u-i,p=Math.min(Ze-1,Math.floor(g)),m=Math.min(Ze-1,Math.floor(x)),v=g-p,_=x-m,E=m*s+p,A=r[E]+(r[E+1]-r[E])*v,T=r[E+s]+(r[E+s+1]-r[E+s])*v,M=A+(T-A)*_+.03,C=[d,M,u,.14+.2*o()*o(),o()*Math.PI*2,o()];a.push(C),a.length%SE===0&&c.push(C)}let h=(f,d)=>{if(!f.length)return null;let u=new de(Fp,Ts,f.length);return f.forEach(([g,x,p,m,v,_],E)=>{Np.setFromAxisAngle(TE,v),Up.set(g,x,p),zp.set(Dp*d,m,Dp*d),u.setMatrixAt(E,DE.compose(Up,Np,zp)),Op.setRGB(.09+.12*_,.22+.2*_,.035+.035*_),u.setColorAt(E,Op)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0,u.receiveShadow=!0,kh.add(u),u};return{x:e,z:i,near:h(a,1),far:h(c,wE)}}function NE(n){for(let t of[n.near,n.far])t&&(kh.remove(t),t.dispose&&t.dispose())}function Hp(n,{solids:t=[],trees:e=[]}={}){if(kh=n,CE(),!mr.length)return;let i=1/0,s=1/0,r=-1/0,o=-1/0;for(let d of mr)for(let[u,g]of d)i=Math.min(i,u),r=Math.max(r,u),s=Math.min(s,g),o=Math.max(o,g);Fh=i-1,Hh=s-1,Ki=Math.ceil((r-i+2)*As),bs=Math.ceil((o-s+2)*As);let a=document.createElement("canvas");a.width=Ki,a.height=bs;let c=a.getContext("2d",{willReadFrequently:!0}),l=(d,u)=>[(d-Fh)*As,(u-Hh)*As],h=d=>{c.beginPath(),d.forEach(([u,g],x)=>{let[p,m]=l(u,g);x?c.lineTo(p,m):c.moveTo(p,m)}),c.closePath(),c.fill()};c.fillStyle="#000",c.fillRect(0,0,Ki,bs),c.fillStyle="#fff";for(let d of mr)h(d);c.fillStyle="#000";for(let d of Oh)h(d);for(let d of e){let[u,g]=l(d.x,d.z);c.beginPath(),c.arc(u,g,(d.r+.3)*As,0,Math.PI*2),c.fill()}for(let d of t){let[u,g]=l(Math.min(d.x0,d.x1),Math.min(d.z0,d.z1)),[x,p]=l(Math.max(d.x0,d.x1),Math.max(d.z0,d.z1));c.fillRect(u,g,x-u,p-g)}let f=c.getImageData(0,0,Ki,bs).data;$a=new Uint8Array(Ki*bs);for(let d=0;d<Ki*bs;d++)$a[d]=f[d*4];window.grassStats=()=>{let d=0,u=0,g=0;for(let p of gr.values())p.near&&(d+=p.near.count,p.near.visible&&g++),p.far&&(u+=p.far.count);let x=mr.map(p=>[p.reduce((m,v)=>m+v[0],0)/p.length,p.reduce((m,v)=>m+v[1],0)/p.length]);return{areas:mr.length,blocks:Oh.length,chunks:gr.size,shown:g,nearBlades:d,farBlades:u,centres:x}}}function Bp(n,t){if(zh.time.value=t,!$a)return;let e=Math.floor(n.x/Ze),i=Math.floor(n.z/Ze),s=Math.ceil((Nh+Ze)/Ze),r=bE;for(let o=0;o<=s&&r>0;o++)for(let a=-o;a<=o&&r>0;a++)for(let c=-o;c<=o&&r>0;c++){if(Math.max(Math.abs(c),Math.abs(a))!==o)continue;let l=e+c,h=i+a,f=l+","+h;gr.has(f)||Math.hypot(l*Ze+Ze/2-n.x,h*Ze+Ze/2-n.z)>Nh+Ze||(gr.set(f,UE(l,h)),r--)}for(let[o,a]of gr){let c=Math.hypot(a.x+Ze/2-n.x,a.z+Ze/2-n.z);if(c>ME){NE(a),gr.delete(o);continue}a.near&&(a.near.visible=c<Lp),a.far&&(a.far.visible=c>=Lp&&c<Nh)}}var Xh=[];for(let n=1;n<=5;n++)for(let t=0;t<=10;t++)Xh.push([n,t]);var xr={x:210,z:137},zE={x0:69,x1:351,z0:-111.5,z1:531,t:.6,h:1.6},Gh=[{side:"W",at:-30,name:"CARNESIA"},{side:"S",at:90,name:"ZINNIA"},{side:"S",at:270,name:"PAEONIA"}],kp=-2;function Ka(n,t,e){let i=[],s=n;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))r>s&&i.push([s,r]),s=Math.max(s,o);return s<t&&i.push([s,t]),i}function Vh(n,t,e){let i=new Ae;return i.moveTo(-n+e,-t),i.lineTo(n-e,-t),i.quadraticCurveTo(n,-t,n,-t+e),i.lineTo(n,t-e),i.quadraticCurveTo(n,t,n-e,t),i.lineTo(-n+e,t),i.quadraticCurveTo(-n,t,-n,t-e),i.lineTo(-n,-t+e),i.quadraticCurveTo(-n,-t,-n+e,-t),i}function ho(n,t,e,i=0){for(let s=0;s<e;s++){let r=i+s/e*Math.PI*2;s===0?n.moveTo(Math.cos(r)*t,Math.sin(r)*t):n.lineTo(Math.cos(r)*t,Math.sin(r)*t)}return n.closePath(),n}function Wh(n,t,e,i){for(let s=0;s<i*2;s++){let r=Math.PI/2+s/(i*2)*Math.PI*2,o=s%2===0?t:e;s===0?n.moveTo(Math.cos(r)*o,Math.sin(r)*o):n.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function ja(n,t){let e=14+t,i=4+t,s=18+t;return n.moveTo(-e,-i),n.lineTo(e,-i),n.bezierCurveTo(e+2.5,-i,s,-i*.55,s,0),n.bezierCurveTo(s,i*.55,e+2.5,i,e,i),n.lineTo(-e,i),n.bezierCurveTo(-e-2.5,i,-s,i*.55,-s,0),n.bezierCurveTo(-s,-i*.55,-e-2.5,-i,-e,-i),n}function Gp(n,t,e,i){let s=(h,f,d,u)=>{let g=[];for(let x=0;x<=6;x++){let p=d+(u-d)*x/6;g.push([h+e*Math.cos(p),f+e*Math.sin(p)])}return g},r=s(n-e,-t+e,-Math.PI/2,0),o=s(n-e,t-e,0,Math.PI/2),a=s(-n+e,t-e,Math.PI/2,Math.PI),c=s(-n+e,-t+e,Math.PI,1.5*Math.PI),l=i>0?[[i,t],[-i,t]]:[];return[...r,...o,...l,...a,...c]}function OE(n,t,e,i,s,r){let o=Gp(n,t,e,s),a=Gp(n-i,t-i,Math.max(.4,e-i),s),c=o.length,l=a.length,h=o.findIndex(p=>p[0]===s&&p[1]===t),f=(h+1)%c,d=a.findIndex(p=>p[0]===s&&p[1]===t-i),u=(d+1)%l,g=[];for(let p=f;g.push(o[p]),p!==h;p=(p+1)%c);for(let p=d;g.push(a[p]),p!==u;p=(p-1+l)%l);let x=r>0?-1:1;return new Ae(g.map(([p,m])=>new yt(p,x*m)))}function Vp(n,t){let{STEP:e,INSET:i,solids:s,trees:r,TREE:o,addBox:a,tiled:c,facade:l,grassMat:h,glassDark:f,lampMat:d}=t,u=new ut({color:15722194,roughness:.75}),g=new ut({color:14732196,roughness:.8,side:we}),x=new ut({color:9076595,roughness:.8}),p=new ut({color:10508346,roughness:.7}),m=new ut({color:15328474,roughness:.35}),v=new ut({color:15854296,roughness:.6}),_=new ut({color:15854296,roughness:.6,side:we}),E=new ut({color:14275005,roughness:.9}),A=new ut({color:4157344,roughness:.7}),T=new ut({color:16053492,roughness:.6}),M=new ut({color:14864282,roughness:1}),C=new ut({color:9080726,roughness:.5,metalness:.6}),y=new ut({color:14242639,roughness:.6}),S=new ut({color:15777856,roughness:.6}),N=new ut({color:14275267,roughness:.85}),X=new ut({color:13220250,roughness:.85}),Q=new Qt(2.2,.22,1.1),L=new Te(.42,.46,5.5,8),z=new re,P=new Pe,W=new D(0,1,0),G=new D(1,1,1),V=new Ae;V.moveTo(-.6,0),V.lineTo(.6,0),V.lineTo(.6,1.6),V.absarc(0,1.6,.6,0,Math.PI,!1),V.lineTo(-.6,0);let Y=new zn(V),K=new ut({color:5063222,roughness:.95,side:we}),pt=()=>{let w=document.createElement("canvas");w.width=w.height=64;let H=w.getContext("2d");H.fillStyle="#1f8fbf",H.fillRect(0,0,64,64),H.strokeStyle="#9ad9ee",H.lineWidth=2;for(let it=0;it<=64;it+=8)H.beginPath(),H.moveTo(it,0),H.lineTo(it,64),H.moveTo(0,it),H.lineTo(64,it),H.stroke();let $=new Ee(w);return $.colorSpace=ie,$.wrapS=$.wrapT=_n,new ut({map:$,roughness:.12,metalness:.05})},j=(w,H,$,it,gt,nt)=>{let O=new Lt(new ke(H-w,it-$),gt);O.rotation.x=-Math.PI/2,O.position.set((w+H)/2,nt,($+it)/2),O.receiveShadow=!0,n.add(O);let ot=[[w,$],[H,$],[H,it],[w,it]];return gt===h?Ja(ot):Bh(ot),O},ct=(w,H,$,it,gt,nt)=>{let O=new Lt(new zn(w),gt);return O.rotation.x=nt?-Math.PI/2:Math.PI/2,O.position.set(H,$,it),O.receiveShadow=!0,n.add(O),nt&&gt!==h&&Bh(w.getPoints(12).map(ot=>[H+ot.x,it-ot.y])),O},vt=(w,H,$,it,gt,nt,O)=>{let ot=new Lt(new Qt(H-w,it-$,nt-gt),O);return ot.position.set((w+H)/2,($+it)/2,(gt+nt)/2),ot.castShadow=!0,ot.receiveShadow=!0,n.add(ot),ot},St=(w,H,$,it,gt)=>{s.push({x0:w,x1:H,z0:$,z1:it,h:gt})},Mt=(w,H,$,it)=>j(w,H,$,it,h,.05),At=(w,H,$,it)=>j(w,H,$,it,E,.06),Ut=(w,H)=>{o.neem.push([w,H]),r.push({x:w,z:H,r:.5})},Nt=(w,H,$,it,gt,nt)=>{a(w,H,$,it,gt,nt),s.push({x0:w,x1:H,z0:$,z1:it,h:gt})},Zt=[],B=(w,H)=>{Zt.push([w,H])},xt=(w,H)=>({x0:e*w+i,x1:e*(w+1)-i,z0:e*(H+kp)+i,z1:e*(H+kp+1)-i}),dt=(w,H,$,it,gt,nt,O,ot)=>{let ht=Math.max(.1,Math.min(O,(H-w)/2-.1,(it-$)/2-.1)),It=new Ae;It.moveTo(w+ht,$),It.lineTo(H-ht,$),It.lineTo(H,$+ht),It.lineTo(H,it-ht),It.lineTo(H-ht,it),It.lineTo(w+ht,it),It.lineTo(w,it-ht),It.lineTo(w,$+ht);let wt=new Lt(new Sn(It,{depth:nt-gt,bevelEnabled:!1}),ot);return wt.rotation.x=Math.PI/2,wt.position.y=nt,wt.castShadow=!0,wt.receiveShadow=!0,n.add(wt),wt},Ct=(w,H,$,it,gt,nt,O)=>{dt(w,H,$,it,0,gt,1.2,nt),s.push({x0:w,x1:H,z0:$,z1:it,h:gt}),O&&dt(w-.3,H+.3,$-.3,it+.3,gt-1,gt,1.5,f)},mt=[14205853,15128764,13809034,13483942],Xt=2,Ht=(w,H,$,it,gt,nt={})=>{let O=mt[Math.floor(Math.abs(w*7.3+$*3.1))%mt.length],ot=new ut({map:c(l,1/3.5,1/3.2),color:O,roughness:.85});dt(w,H,$,it,0,gt,Xt,ot),s.push({x0:w,x1:H,z0:$,z1:it,h:gt});let ht=Math.max(.1,Math.min(Xt,(H-w)/2-.1,(it-$)/2-.1)),It=w+ht,wt=H-ht,Bt=$+ht,qt=it-ht,le=[],pe=Math.max(1,Math.floor((wt-It)/3.4)),ce=Math.max(1,Math.floor((qt-Bt)/3.4));for(let J=0;J<pe;J++){let ft=It+(J+.5)*(wt-It)/pe;le.push([ft,$-.05,Math.PI],[ft,it+.05,0])}for(let J=0;J<ce;J++){let ft=Bt+(J+.5)*(qt-Bt)/ce;le.push([w-.05,ft,-Math.PI/2],[H+.05,ft,Math.PI/2])}let Me=new de(Y,K,le.length);le.forEach(([J,ft,lt],_t)=>{P.setFromAxisAngle(W,lt),z.compose(new D(J,.4,ft),P,G),Me.setMatrixAt(_t,z)}),Me.receiveShadow=!0,n.add(Me),dt(w-.5,H+.5,$-.5,it+.5,gt,gt+.55,Xt+.5,u),dt(w-.3,H+.3,$-.3,it+.3,gt-1,gt,Xt+.3,f);let ue=[],We=nt.floors||33,sn=gt/We,Ue=Math.max(1,Math.floor((wt-It)/3.5)),_e=Math.max(1,Math.floor((qt-Bt)/3.5));for(let J=1;J<We;J++){let ft=J*sn+.2;for(let lt=0;lt<Ue;lt++){let _t=It+(lt+.5)*(wt-It)/Ue;ue.push([_t,ft,$-.55,0],[_t,ft,it+.55,0])}for(let lt=0;lt<_e;lt++){let _t=Bt+(lt+.5)*(qt-Bt)/_e;ue.push([w-.55,ft,_t,Math.PI/2],[H+.55,ft,_t,Math.PI/2])}}if(nt.balconies!==!1){let J=new de(Q,u,ue.length);ue.forEach(([ft,lt,_t,b],k)=>{P.setFromAxisAngle(W,b),z.compose(new D(ft,lt,_t),P,G),J.setMatrixAt(k,z)}),J.castShadow=!0,n.add(J)}dt(w+.4,H-.4,$+.4,it-.4,gt,gt+1.6,Xt-.4,x);let Oe=(H-w)*.25,U=(it-$)*.25;dt(w+Oe,H-Oe,$+U,it-U,gt+1.6,gt+5.1,1.2,p)},I=(w,H,$,it,gt,nt,O,ot,ht,It,wt)=>{let Bt=new Lt(new Sn(OE($,it,gt,nt,O,ht),{depth:ot,bevelEnabled:!1,curveSegments:1}),wt);Bt.rotation.x=-Math.PI/2,Bt.position.set(w,0,H),Bt.castShadow=!0,Bt.receiveShadow=!0,n.add(Bt),ct(Vh($,it,gt),w,ot,H,x,!0);let qt=Math.max(.4,gt-nt);ct(Vh($-nt,it-nt,qt),w,.08,H,m,!0),ct(Vh($-nt,it-nt,qt),w,It,H,_,!1);let le=H-ht*(it-nt-1);vt(w-1.3,w+1.3,0,.9,le-.35,le+.35,u),St(w-1.3,w+1.3,le-.35,le+.35,.9),St(w-$,w-$+nt,H-it+gt,H+it-gt,ot),St(w+$-nt,w+$,H-it+gt,H+it-gt,ot);let[pe,ce,Me,ue]=ht>0?[H+it-nt,H+it,H-it,H-it+nt]:[H-it,H-it+nt,H+it-nt,H+it];St(w-$+gt,w-O,pe,ce,ot),St(w+O,w+$-gt,pe,ce,ot),St(w-$+gt,w+$-gt,Me,ue,ot);for(let We of[-1,1])for(let sn of[-1,1])r.push({x:w+We*($-gt),z:H+sn*(it-gt),r:gt})},R=(w,H,$,it)=>{j(w,H,$,it,A,.06);let gt=(O,ot,ht,It)=>j(O,ot,ht,It,T,.075),nt=.12;gt(w,H,$,$+nt),gt(w,H,it-nt,it),gt(w,w+nt,$,it),gt(H-nt,H,$,it),gt((w+H)/2-nt/2,(w+H)/2+nt/2,$,it)},et=(w,H)=>{vt(w-1.6,w+1.6,2.2,2.4,H-.06,H+.06,C);for(let it of[-1.5,1.5])vt(it-.06,it+.06,0,2.4,H-.06,H+.06,C);for(let it of[-.6,.6])vt(w+it-.05,w+it+.05,1,2.2,H-.02,H+.02,S);vt(w+4,w+4.6,0,1.5,H-.5,H+.5,y);let $=new Lt(new Qt(.9,.1,3.2),S);$.position.set(w+3,.9,H),$.rotation.z=-.5,$.castShadow=!0,n.add($)};for(let[w,H]of Xh){let $=xt(w,H);j($.x0,$.x1,$.z0,$.z1,h,.03)}let rt=zE,bt=[-60,0,60,120,180,240,300,360,420,480],Et=[120,180,240,300],Wt=bt.map(w=>[w-6,w+6]),Ot=Et.map(w=>[w-6,w+6]),Vt=Gh.filter(w=>w.side==="W").map(w=>[w.at-7,w.at+7]),Kt=Gh.filter(w=>w.side==="S").map(w=>[w.at-7,w.at+7]);for(let[w,H]of Ka(rt.z0,rt.z1,[...Wt,...Vt]))Nt(rt.x0,rt.x0+rt.t,w,H,rt.h,u);for(let[w,H]of Ka(rt.z0,rt.z1,Wt))Nt(rt.x1-rt.t,rt.x1,w,H,rt.h,u);for(let[w,H]of Ka(rt.x0,rt.x1,Ot))Nt(w,H,rt.z0,rt.z0+rt.t,rt.h,u);for(let[w,H]of Ka(rt.x0,rt.x1,[...Ot,...Kt]))Nt(w,H,rt.z1-rt.t,rt.z1,rt.h,u);let ae=w=>{let H=w.at,$=document.createElement("canvas");$.width=1024,$.height=256;let it=$.getContext("2d");it.fillStyle="#efe2c4",it.fillRect(0,0,1024,256),it.fillStyle="#7a5630",it.textAlign="center",it.textBaseline="middle",it.font="bold 70px serif",it.fillText("PRATEEK GRAND",512,72),it.font="italic bold 120px serif",it.fillText(w.name,512,186);let gt=new Ee($);gt.colorSpace=ie;let nt=new ut({map:gt,roughness:.6,side:we});if(w.side==="W"){let wt=rt.x0+rt.t,Bt=wt+4;vt(wt,Bt,0,5.5,H-7,H-2,g),St(wt,Bt,H-7,H-2,5.5),vt(wt,Bt,0,5.5,H+2,H+7,g),St(wt,Bt,H+2,H+7,5.5),vt(wt,Bt,5.5,7.2,H-5,H+5,g),vt(wt-.2,Bt+.3,7.2,7.5,H-5.4,H+5.4,p);for(let le of[H-5.6,H-2.4,H+2.4,H+5.6]){let pe=new Lt(L,v);pe.position.set(wt-.5,2.75,le),pe.castShadow=!0,n.add(pe),r.push({x:wt-.5,z:le,r:.42})}let qt=new Lt(new ke(8,2),nt);qt.position.set(wt-.05,6.35,H),qt.rotation.y=-Math.PI/2,n.add(qt);return}let O=w.side==="N",ot=O?rt.z0+rt.t:rt.z1-rt.t-4,ht=ot+4;vt(H-7,H-2,0,5.5,ot,ht,g),St(H-7,H-2,ot,ht,5.5),vt(H+2,H+7,0,5.5,ot,ht,g),St(H+2,H+7,ot,ht,5.5),vt(H-5,H+5,5.5,7.2,ot+.4,ht,g),vt(H-5.4,H+5.4,7.2,7.5,ot+.2,ht+.3,p);for(let wt of[H-5.6,H-2.4,H+2.4,H+5.6]){let Bt=new Lt(L,v),qt=O?ot-.5:ht+.5;Bt.position.set(wt,2.75,qt),Bt.castShadow=!0,n.add(Bt),r.push({x:wt,z:qt,r:.42})}let It=new Lt(new ke(8,2),nt);It.position.set(H,6.35,O?ot-.05:ht+.05),It.rotation.y=O?Math.PI:0,n.add(It)};for(let w of Gh)ae(w);{let w=xt(1,0);Ct(w.x0+2,w.x1-2,w.z0+2,w.z1-2,18,N,!0),B(w.x0+1,w.z1-1)}{let w=xt(2,0);Ct(w.x0+2,w.x1-2,w.z0+2,w.z1-2,18,N,!0),B(w.x0+1,w.z1-1)}{let w=xt(2,10);for(let H=0;H<3;H++)vt(w.x0+6,w.x1-6,0,.3*(H+1),w.z0+2+H*2,w.z0+4+H*2,u);Ut(w.x0+6,w.z0+14),Ut(w.x1-6,w.z0+14),B(w.x0+2,w.z0+14)}{let w=xt(2,4),H=document.createElement("canvas");H.width=H.height=256;let $=H.getContext("2d"),it=["#d94a3d","#2f7fc1","#f0c040","#3f9c5a"];for(let It=0;It<8;It++)for(let wt=0;wt<8;wt++)$.fillStyle=it[(It+wt)%4],$.fillRect(It*32,wt*32,32,32);let gt=new Ee(H);gt.colorSpace=ie,j(w.x0+4,w.x0+18,w.z0+6,w.z0+18,new ut({map:gt,roughness:.9}),.07);let nt=new ut({color:3112897,roughness:.6}),O=w.x0+11,ot=w.z0+12;vt(O-2,O+2,0,1.5,ot-2,ot+2,y),vt(O-2.4,O+2.4,1.5,1.7,ot-2.4,ot+2.4,nt),vt(O-.8,O+.8,0,1.7,ot-2.5,ot-2.3,S);let ht=new Lt(new Qt(3.4,.08,.8),S);ht.position.set(O+3.6,.85,ot),ht.rotation.z=-.42,ht.castShadow=!0,n.add(ht),et(w.x1-9,w.z0+12),Ut(w.x0+4,w.z1-4),Ut(w.x1-4,w.z1-4),B(w.x1-2,w.z1-2)}{let w=xt(3,0);Ct(w.x0+2,w.x1-2,w.z0+2,w.z1-2,18,N,!0),B(w.x0+1,w.z1-1)}{let w=xt(3,4),H=ho(new Ae,5.2,8,Math.PI/8);H.holes.push(ho(new ci,4.2,8,Math.PI/8)),ct(H,xr.x,.07,xr.z,E,!0),Ut(w.x0+6,w.z0+6),Ut(w.x1-6,w.z0+6),Ut(w.x0+6,w.z1-6),Ut(w.x1-6,w.z1-6),B(xr.x-7,xr.z),B(xr.x+7,xr.z-4)}{let w=xt(3,2),H=w.x0+20;I(H,w.z0+6.5,19.5,5.5,1.2,.5,1,9,1,4,u);{let st=w.z0+6.5,Pt=new Ie({color:16769712});for(let Tt of[-12,-4,4,12])for(let Dt of[-2.2,2.2]){let Gt=new Lt(new $r(.2,10),Pt);Gt.rotation.x=Math.PI/2,Gt.position.set(H+Tt,3.97,st+Dt),n.add(Gt)}let kt=new Es(16767398,22,18,2);kt.position.set(H,3.2,st),n.add(kt)}let $=(st,Pt,kt)=>{let Tt=new de(st,Pt,kt.length);kt.forEach(([Dt,Gt,oe,jt=0],Jt)=>{P.setFromAxisAngle(W,jt),z.compose(new D(Dt,Gt,oe),P,G),Tt.setMatrixAt(Jt,z)}),Tt.castShadow=!0,Tt.receiveShadow=!0,n.add(Tt)},it=new ut({color:10701359,roughness:.75,side:we});((st,Pt,kt,Tt,Dt,Gt)=>{let oe=Tt-kt,jt=(st+Pt)/2,Jt=(kt+Tt)/2,ve=Math.max(0,(Pt-st)/2-oe/2),me=[st,Dt,kt],se=[Pt,Dt,kt],es=[Pt,Dt,Tt],Le=[st,Dt,Tt],kn=[jt-ve,Gt,Jt],ns=[jt+ve,Gt,Jt],hi=new ye;hi.setAttribute("position",new Yt([me,se,ns,me,ns,kn,es,Le,kn,es,kn,ns,Le,me,kn,se,es,ns].flat(),3)),hi.computeVertexNormals();let is=new Lt(hi,it);is.castShadow=!0,is.receiveShadow=!0,n.add(is)})(214,230,w.z0+.5,w.z0+12.5,9,12.6);let nt=new Ae;nt.moveTo(-1,0),nt.lineTo(1,0),nt.lineTo(1,4),nt.absarc(0,4,1,0,Math.PI,!1),nt.lineTo(-1,0),$(new zn(nt),f,[[H+7,1,w.z0+12.04],[H+13,1,w.z0+12.04]]);let O=w.z0+14,ot=1.2,ht=4.2,It=w.x0+.6,wt=w.x1-.6,Bt=[];for(let st=-4;st<=4;st++)Bt.push(H+4*st);let qt=new Ae;qt.moveTo(It,0),qt.lineTo(wt,0),qt.lineTo(wt,ht),qt.lineTo(It,ht),qt.lineTo(It,0);for(let st of Bt){let Pt=new ci,kt=1.1,Tt=2.6;Pt.moveTo(st-kt,.15),Pt.lineTo(st-kt,Tt),Pt.absarc(st,Tt,kt,Math.PI,0,!0),Pt.lineTo(st+kt,.15),Pt.closePath(),qt.holes.push(Pt)}let le=new Lt(new Sn(qt,{depth:ot,bevelEnabled:!1,curveSegments:12}),u);le.position.z=O,le.castShadow=!0,le.receiveShadow=!0,n.add(le);let pe=[[It,Bt[0]-1.1]];for(let st=0;st+1<Bt.length;st++)pe.push([Bt[st]+1.1,Bt[st+1]-1.1]);pe.push([Bt[Bt.length-1]+1.1,wt]);for(let[st,Pt]of pe)St(st,Pt,O,O+ot,ht);vt(It,wt,ht,ht+.12,O-.05,O+ot+.1,u);let ce=[];for(let st=It+.2;st<=wt-.2;st+=.4)ce.push([st,ht+.57,O+ot/2]);$(new Qt(.14,.9,.14),u,ce),vt(It,wt,ht+.95,ht+1.07,O-.02,O+ot+.02,u),$(new zn(Wh(new Ae,.55,.36,4)),x,Bt.slice(0,-1).map(st=>[st+2,3.2,O+ot+.02]));let Me=document.createElement("canvas");Me.width=1024,Me.height=56;let ue=Me.getContext("2d");ue.fillStyle="#efe6d2",ue.fillRect(0,0,1024,56),ue.fillStyle="#4b3b2c",ue.font="bold 34px serif",ue.textAlign="center",ue.textBaseline="middle",ue.fillText("THE CLUB - Cabanas & Pergolas",512,29);let We=new Ee(Me);We.colorSpace=ie;let sn=new Lt(new ke(7.2,.4),new ut({map:We,roughness:.6}));sn.position.set(H,3.95,O+ot+.03),n.add(sn),At(w.x0+4,w.x1-4,w.z0+12,w.z1-4);let Ue=w.x0+6,_e=w.x0+34,Oe=w.z0+17,U=w.z0+25,J={x:(Ue+_e)/2,z:(Oe+U)/2},ft=new Lt(new zn(ja(new Ae,0)),pt());ft.rotation.x=-Math.PI/2,ft.position.set(J.x,.09,J.z),ft.receiveShadow=!0,n.add(ft),n.add(Uh(ja(new Ae,0),{x:J.x,y:.11,z:J.z}));let lt=ja(new Ae,.4);lt.holes.push(ja(new ci,0));let _t=new Lt(new Sn(lt,{depth:.12,bevelEnabled:!1,curveSegments:12}),u);_t.rotation.x=-Math.PI/2,_t.position.set(J.x,0,J.z),_t.castShadow=!0,_t.receiveShadow=!0,n.add(_t);let b=U+.6;vt(Ue,_e,.95,1,b-.02,b+.02,C);let k=[];for(let st=Ue;st<=_e;st+=2)k.push([st,.475,b]);$(new Qt(.05,.95,.05),C,k);let F=new ut({color:14104363,roughness:.6}),Z=[196.5,199.5,202.5,217.5,220.5,223.5].map(st=>[st,0,U+2.2]);$(new Qt(.6,.38,1),F,Z.map(([st,,Pt])=>[st,.19,Pt])),$(new Qt(.6,.08,1.2),F,Z.map(([st,,Pt])=>[st,.42,Pt])),$(new Qt(.6,.6,.08),F,Z.map(([st,,Pt])=>[st,.76,Pt-.56]));let q=new ut({color:4160826,roughness:.9}),at=[198,204,216,222];$(new Te(.5,.45,.6,8),u,at.map(st=>[st,.3,45.5])),$(new Te(.05,.05,1.3,6),x,at.map(st=>[st,1.25,45.5])),$(new Pa(.55,2,7),q,at.map(st=>[st,2,45.5])),Mt(w.x0+6,w.x1-6,w.z1-4,w.z1-2),Ut(w.x0+3,w.z1-3),Ut(w.x1-3,w.z1-3),B(w.x0+4,w.z1-4),B(w.x1-4,w.z1-4)}{let w=xt(3,2),H=(F,Z,q)=>{let at=new de(F,Z,q.length);q.forEach(([st,Pt,kt,Tt=0,Dt=0],Gt)=>{P.setFromEuler(new ai(Tt,Dt,0,"YXZ")),z.compose(new D(st,Pt,kt),P,G),at.setMatrixAt(Gt,z)}),at.castShadow=!0,at.receiveShadow=!0,n.add(at)},$=new ut({color:2961976,roughness:.5,metalness:.5}),it=new ut({color:1382170,roughness:.9}),gt=document.createElement("canvas");gt.width=256,gt.height=256;let nt=gt.getContext("2d");for(let F=0;F<8;F++)nt.fillStyle=["#b87f4c","#a8703f","#c08c57"][F%3],nt.fillRect(0,F*32,256,32);nt.fillStyle="rgba(60,35,15,0.35)";for(let F=0;F<8;F++)nt.fillRect(0,F*32,256,2),nt.fillRect(F*97%256,F*32,2,32);let O=new Ee(gt);O.colorSpace=ie;let ot=new Lt(new ke(13.5,9),new ut({map:O,roughness:.6}));ot.rotation.x=-Math.PI/2,ot.position.set(198.25,.1,16.5),ot.receiveShadow=!0,n.add(ot);let ht=new Lt(new ke(12.5,2.4),new ut({color:15923193,metalness:.5,roughness:.06,envMapIntensity:2}));ht.position.set(198.25,1.9,11.56),n.add(ht);let It=new ut({color:5988712,roughness:.5,metalness:.6});H(new Qt(12.5,.08,.5),It,[[198.25,.5,12.2],[198.25,1,12.2]]);let wt=[];for(let F=192.4;F<=204.2;F+=.42)wt.push([F,.63,12.2]),wt.push([F,1.13,12.2]);H(new Qt(.36,.18,.18),it,wt);let Bt=14.5,qt=[193.2,195.7,198.2,200.7];H(new Qt(.9,.22,2),$,qt.map(F=>[F,.2,Bt])),H(new Qt(.78,.04,1.7),it,qt.map(F=>[F,.33,Bt+.05])),H(new Qt(.1,1.2,.1),$,qt.flatMap(F=>[[F-.36,.8,Bt-1.1],[F+.36,.8,Bt-1.1]])),H(new Qt(.7,.4,.1),it,qt.map(F=>[F,1.35,Bt-1.1])),qt.forEach(F=>St(F-.5,F+.5,Bt-1,Bt+1,1.4));let le=[193.5,197,200.5];H(new Qt(.4,.35,1),$,le.map(F=>[F,.18,18.6])),H(new Qt(.5,.12,1.2),it,le.map(F=>[F,.5,18.6])),le.forEach(F=>St(F-.3,F+.3,18,19.2,.6)),H(new Qt(.1,2.4,.1),$,[[202.9,1.2,19.4],[204.1,1.2,19.4]]),H(new Qt(.42,1.2,.24),it,[[203.5,.6,19.4]]),St(202.6,204.4,19,19.8,2.4);let pe=new Ie({color:16769712});H(new Qt(12.5,.1,.45),pe,[[198.25,3.9,13],[198.25,3.9,20]]);let ce=[];for(let F of[193,198,203])for(let Z of[13.5,16.5,19.5])ce.push([F,3.985,Z,Math.PI/2,0]);H(new $r(.16,8),pe,ce);let Me=new Es(16767398,30,16,2);Me.position.set(198.25,3.4,16.5),n.add(Me);let ue=new Lt(new ke(14.5,3.4),new ut({color:3361114,roughness:.1,metalness:.3}));ue.position.set(198.5,2.5,22.04),n.add(ue),H(new Qt(.1,3.4,.06),u,[191.8,194.8,197.8,200.8,203.8].map(F=>[F,2.5,22.07]));let We=new ut({color:9426672,roughness:.2});H(new zn(Wh(new Ae,1,.5,8)),We,[[203,.096,31,-Math.PI/2,0],[217,.096,31,-Math.PI/2,0]]),H(new Qt(27.6,.01,.1),new ut({color:15267064,roughness:.4}),[29,31,33].map(F=>[210,.095,F]));let sn=new Lt(new Qt(28,.85,.02),new ut({color:13625845,transparent:!0,opacity:.22,roughness:.05,metalness:.2}));sn.position.set(210,.52,35.6),n.add(sn);let Ue=document.createElement("canvas");Ue.width=Ue.height=512;let _e=Ue.getContext("2d");_e.fillStyle="#d8c7a4",_e.fillRect(0,0,512,512);let Oe=(F,Z,q)=>{_e.beginPath();for(let at=0;at<16;at++){let st=Math.PI/2+at/16*Math.PI*2,Pt=at%2===0?F:Z,kt=256+Math.cos(st)*Pt,Tt=256+Math.sin(st)*Pt;at===0?_e.moveTo(kt,Tt):_e.lineTo(kt,Tt)}_e.closePath(),q?_e.fill():_e.stroke()};_e.fillStyle="#c9ad84",Oe(250,150,!0),_e.strokeStyle="#7a5a3a",_e.lineWidth=8,Oe(250,150,!1),Oe(190,114,!1),_e.fillStyle="#b08a5e",Oe(120,72,!0);let U=new Ee(Ue);U.colorSpace=ie,U.repeat.set(1/7.2,1/7.2),U.offset.set(.5,.5);let J=new Lt(new zn(Wh(new Ae,3.6,2.16,8)),new ut({map:U,roughness:.7}));J.rotation.x=-Math.PI/2,J.position.set(210,.075,41),J.receiveShadow=!0,n.add(J);let ft=[[192.3,39.5],[228.3,39.5],[195.5,43.5],[224.5,43.5]];H(new Te(.18,.28,6,8),new ut({color:9071178,roughness:.9}),ft.map(([F,Z])=>[F,3,Z]));let lt=[];for(let[F,Z]of ft)for(let q=0;q<7;q++){let at=q/7*Math.PI*2,st=.5,Pt=Math.cos(st)*Math.sin(at),kt=-Math.sin(st),Tt=Math.cos(st)*Math.cos(at);lt.push([F+Pt*1.6,6.2+kt*1.6,Z+Tt*1.6,st,at])}let _t=new Ae;_t.moveTo(0,-1.6),_t.bezierCurveTo(.45,-.7,.45,.7,0,1.6),_t.bezierCurveTo(-.45,.7,-.45,-.7,0,-1.6);let b=new zn(_t);b.rotateX(-Math.PI/2),H(b,new ut({color:4160826,roughness:.8,side:we}),lt);let k=new ut({color:3107636,roughness:.9});H(new Qt(.8,.9,8.5),k,[[190.8,.45,31]]),H(new Qt(32,.9,.8),k,[[210,.45,47.6]])}let Rt=[[5,6,26],[5,7,28],[3,9,26],[4,6,28],[1,9,28],[1,7,26],[2,8,26],[3,8,28],[4,8,26]],Se=[[3,1],[2,1],[1,2],[1,3],[1,4],[4,5],[5,5],[4,4],[4,3],[4,2],[3,3],[2,3]],he=(w,H)=>Rt.find(([$,it])=>$===w&&it===H),ee=(w,H)=>Se.some(([$,it])=>$===w&&it===H);{let w=xt(4,0);At(270-1.2,270+1.2,rt.z0+rt.t+4,w.z1),Mt(w.x0,w.x1,w.z0,w.z1),n.add(Uh(ho(new Ae,3.5,8,Math.PI/8),{x:270,y:.11,z:w.z0+24}));let H=ho(new Ae,3.9,8,Math.PI/8);H.holes.push(ho(new ci,3.5,8,Math.PI/8));let $=new Lt(new Sn(H,{depth:.3,bevelEnabled:!1}),u);$.rotation.x=-Math.PI/2,$.position.set(270,0,w.z0+24),$.castShadow=!0,$.receiveShadow=!0,n.add($),Ut(w.x0+5,w.z0+9),Ut(w.x1-5,w.z0+9),Ut(w.x0+5,w.z1-5),Ut(w.x1-5,w.z1-5),B(265,w.z0+6),B(275,w.z0+6)}{let w=xt(1,10);Mt(w.x0,w.x1,w.z0,w.z1),At(90-1.2,90+1.2,w.z0,rt.z1-rt.t-4),Ut(w.x0+5,w.z0+5),Ut(w.x1-5,w.z0+5),Ut(w.x0+5,w.z1-5),Ut(w.x1-5,w.z1-5),B(w.x1-2,w.z1-2)}{let w=xt(4,7);At(w.x0+4,w.x1-4,w.z0+4,w.z1-4),Ut(w.x0+3,w.z1-3),Ut(w.x1-3,w.z1-3),B(w.x0+2,w.z0+2)}{let w=xt(2,9);R(w.x0+12,w.x0+28,w.z0+10,w.z0+22),Ut(w.x0+4,w.z0+4),Ut(w.x1-4,w.z1-4),Ut(w.x1-4,w.z0+4),B(w.x0+2,w.z1-2),B(w.x1-2,w.z0+2)}{let w=xt(5,0);Ct(w.x0+2,w.x1-2,w.z0+2,w.z1-2,12,u,!0),B(w.x0+1,w.z1-1)}{let w=xt(5,9);Ct(w.x0+2,w.x1-2,w.z0+2,w.z0+26,9,X,!1),Mt(w.x0,w.x1,w.z0+27,w.z1),Ut(w.x0+4,w.z1-4),Ut(w.x1-4,w.z1-4),B(w.x0+2,w.z1-2)}{let w=xt(5,8);Ct(w.x0+6,w.x1-6,w.z0+6,w.z1-6,8,u,!1),B(w.x1-2,w.z1-2)}for(let[w,H]of[[[1,5],[2,5]],[[1,6],[2,6]],[[3,5],[3,6]]]){let $=xt(...w),it=xt(...H),gt=Math.min($.x0,it.x0)+8,nt=Math.max($.x1,it.x1)-8,O=Math.min($.z0,it.z0)+8,ot=Math.max($.z1,it.z1)-8,ht=[26,27,28][(w[0]+w[1])%3];Ht(gt,nt,O,ot,ht*3.1,{floors:ht}),Ut($.x0+4,$.z0+4),B($.x0+2,$.z1-2)}let $t=new Set(["1,0","2,0","3,0","2,10","2,4","3,2","3,4","4,0","1,10","4,7","2,9","4,9","5,0","5,9","5,8","1,5","2,5","1,6","2,6","3,5","3,6"]);for(let[w,H]of Xh){if($t.has(`${w},${H}`))continue;let $=xt(w,H),it=he(w,H);if(it||ee(w,H)){let gt=it?it[2]:[26,27,28][(w+H)%3];Ht($.x0+8,$.x1-8,$.z0+8,$.z1-8,gt*3.1,{floors:gt}),Ut($.x0+4,$.z0+4),Ut($.x1-4,$.z1-4),B($.x0+2,$.z1-2)}else Ut($.x0+5,$.z0+5),Ut($.x1-5,$.z1-5),B($.x0+2,$.z1-2)}{let w=xt(4,9),H=(w.x0+w.x1)/2,$=w.z0+9.94,it=$+20.12;j(H-1.52,H+1.52,$,it,new ut({color:14073996,roughness:1}),.07);for(let gt of[$+1.22,it-1.22])j(H-1.6,H+1.6,gt-.04,gt+.04,T,.08);Ut(w.x0+5,w.z0+5),Ut(w.x1-5,w.z1-5),B(w.x0+2,w.z1-2)}{let w={"C-1":[[3,1]],"C-2":[[2,1]],"C-3":[[1,2]],"C-4":[[1,3]],"C-5":[[1,4]],"C-6":[[1,5],[2,5]],"C-7":[[1,6],[2,6]],"C-8":[[3,5],[3,6]],"C-9":[[4,5]],"C-10":[[5,5]],"C-11":[[4,4]],"C-12":[[4,3]],"C-13":[[4,2]],"C-14":[[3,3]],"C-15":[[2,3]],"P-1":[[4,8]],"P-2":[[3,8]],"P-3":[[2,8]],"P-4":[[1,7]],"P-5":[[1,9]],"P-6":[[3,9]],"P-7":[[4,6]],"P-8":[[5,6]],"P-9":[[5,7]]},H=new ut({color:4086382,roughness:.15,metalness:.3}),$=new ut({color:11570490,roughness:.4,metalness:.6});for(let[it,gt]of Object.entries(w)){let nt=gt.map(([_e,Oe])=>xt(_e,Oe)),O=Math.min(...nt.map(_e=>_e.x0))+8,ot=Math.max(...nt.map(_e=>_e.x1))-8,ht=Math.max(...nt.map(_e=>_e.z1))-8,It=(O+ot)/2,wt=ht+2.5,Bt=new Lt(new Qt(14,6.4,5),H);Bt.position.set(It,3.2,wt),Bt.castShadow=!0,Bt.receiveShadow=!0,n.add(Bt),St(It-7,It+7,ht,ht+5,6.4);for(let _e of[-6.4,6.4]){let Oe=new Lt(new Te(.4,.4,6.8,10),u);Oe.position.set(It+_e,3.4,wt+2.2),Oe.castShadow=!0,n.add(Oe)}let qt=new Lt(new Qt(15,.5,6),u);qt.position.set(It,7.05,wt+.5),qt.castShadow=!0,qt.receiveShadow=!0,n.add(qt);let le=It+9.2,pe=new Lt(new Te(.07,.07,3.5,6),C);pe.position.set(le,1.75,wt),pe.castShadow=!0,n.add(pe);let ce=new Lt(new Qt(2.6,.06,.06),C);ce.position.set(le+1.3,3.47,wt),n.add(ce);let Me=document.createElement("canvas");Me.width=512,Me.height=192;let ue=Me.getContext("2d");ue.fillStyle="#1b1f25",ue.fillRect(0,0,512,192),ue.strokeStyle="#e9c46a",ue.lineWidth=10,ue.strokeRect(5,5,502,182),ue.fillStyle="#d9d2bf",ue.textAlign="center",ue.textBaseline="middle",ue.font="bold 34px sans-serif",ue.fillText(it[0]==="C"?"CARNESIA":"PAEONIA",256,56),ue.fillStyle="#ffffff",ue.font="bold 84px sans-serif",ue.fillText(it,256,130);let We=new Ee(Me);We.colorSpace=ie;let sn=new ut({map:We,roughness:.5}),Ue=new Lt(new Qt(2.4,.9,.08),[$,$,$,$,sn,sn]);Ue.position.set(le+1.2,2.95,wt),Ue.castShadow=!0,n.add(Ue)}}if(Zt.length){let w=Zt.length,H=new de(new Te(.07,.09,4.2,6),C,w),$=new de(new Qt(.8,.18,.35),d,w);Zt.forEach(([it,gt],nt)=>{z.makeTranslation(it,2.1,gt),H.setMatrixAt(nt,z),z.makeTranslation(it,4.3,gt),$.setMatrixAt(nt,z)}),H.castShadow=!0,$.castShadow=!0,n.add(H,$)}}var Qa=7.3,FE=3.2,HE=.3,BE=20;function kE(){let n=new Te(HE,FE,Qa,BE,1,!0);n.translate(0,Qa/2,0);let t=n.attributes.position,e=new Float32Array(t.count*4);for(let i=0;i<t.count;i++){let s=Math.min(1,Math.max(0,t.getY(i)/Qa));e[i*4]=1,e[i*4+1]=.85,e[i*4+2]=.55,e[i*4+3]=.5*s*s}return n.setAttribute("color",new Ge(e,4)),n}function GE(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,230,170,1)"),e.addColorStop(.2,"rgba(255,200,120,0.6)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new Ee(n);return i.colorSpace=ie,i}function Wp(n,t){let e=Math.max(1,t.length),i=new Ie({vertexColors:!0,transparent:!0,opacity:0,blending:ms,depthWrite:!1,side:Ye}),s=new Ie({map:GE(),transparent:!0,opacity:0,blending:ms,depthWrite:!1}),r=new de(kE(),i,e),o=new de(new ke(2.6,2.6),s,e);o.instanceMatrix.setUsage(Ha),r.frustumCulled=o.frustumCulled=!1,r.count=o.count=t.length,r.visible=o.visible=!1;let a=new hn;t.forEach(([l,h,f],d)=>{a.position.set(l,h,f),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,n.add(r,o);let c=t.map(([l,h,f])=>new D(l,h+Qa,f));return{setNight(l){i.opacity=.9*l,s.opacity=l,r.visible=o.visible=l>.02},draw(l){o.visible&&(c.forEach((h,f)=>{a.position.copy(h),a.lookAt(l.position),a.updateMatrix(),o.setMatrixAt(f,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}var uo=class n extends Lt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new cn;let i=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ti,f=new D,d=new D,u=new D,g=new re,x=new D(0,0,-1),p=new Ce,m=new D,v=new D,_=new Ce,E=new re,A=this.camera,T=new ln(r,o,{samples:l,type:An}),M=new je({name:c.name!==void 0?c.name:"unspecified",uniforms:Mi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=E,this.material=M,this.onBeforeRender=function(C,y,S){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(d,u),m.dot(f)>0)return;m.reflect(f).negate(),m.add(d),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(u),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(f),A.lookAt(v),A.far=S.far,A.updateMatrixWorld(),A.projectionMatrix.copy(S.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(A.projectionMatrix),E.multiply(A.matrixWorldInverse),E.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(A.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;_.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],_.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],_.z=-1,_.w=(1+N.elements[10])/N.elements[14],p.multiplyScalar(2/p.dot(_)),N.elements[2]=p.x,N.elements[6]=p.y,N.elements[10]=p.z+1-a,N.elements[14]=p.w,i.visible=!1;let X=C.getRenderTarget(),Q=C.xr.enabled,L=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(T),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(y,A),C.xr.enabled=Q,C.shadowMap.autoUpdate=L,C.setRenderTarget(X);let z=S.viewport;z!==void 0&&C.state.viewport(z),i.visible=!0},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};uo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var tc=16,Xp=2.4,VE=.03,WE={name:"WetPuddle",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},opacity:{value:0},time:{value:0}},vertexShader:`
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
    ${Dh}
    void main() {
      vec2 ws = waterSlope(vXZ, time);
      vec4 uv = vUv;
      uv.xy += ws * 0.06 * uv.w;   // a small push of the reflection by the waves' slope
      vec4 base = texture2DProj(tDiffuse, uv);
      gl_FragColor = vec4(base.rgb * color, vFade * opacity);
    }`};function qp(n,t){let e=[],i=[],s=[];t.forEach(([l,h])=>{let f=e.length/3;e.push(l,-h,0),i.push(1);for(let d=0;d<tc;d++){let u=d/tc*Math.PI*2;e.push(l+Math.cos(u)*Xp,-h+Math.sin(u)*Xp,0),i.push(0)}for(let d=0;d<tc;d++)s.push(f,f+1+d,f+1+(d+1)%tc)});let r=new ye;r.setAttribute("position",new Yt(e,3)),r.setAttribute("fade",new Yt(i,1)),r.setIndex(s);let o=new uo(r,{textureWidth:512,textureHeight:512,multisample:0,color:10465988,clipBias:.003,shader:WE});o.rotation.x=-Math.PI/2,o.position.y=VE,o.material.transparent=!0,o.material.depthWrite=!1,o.material.side=we,o.visible=!1,n.add(o);let a=0,c=o.onBeforeRender;return o.onBeforeRender=function(l,h,f){o.material.uniforms.time.value=lo.value,a++&1||c.call(this,l,h,f)},{setNight(l){o.visible=l>.02,o.material.uniforms.opacity.value=.75*l}}}function Zp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ye,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Yp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let g=Yp(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Yp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new Ge(o,e,i);return s!==void 0&&(c.gpuType=s),c}var qh=new D(0,1,0);function XE(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function $p(n,t,e=3){let i=XE(n),s=[],r=(o,a,c,l,h,f)=>{let d=new Te(h,l,c,6,1,!0);if(d.translate(0,c/2,0),d.applyMatrix4(new re().compose(o,new Pe().setFromUnitVectors(qh,a),new D(1,1,1))),s.push(d.toNonIndexed()),f===0||c<.35)return;let u=2+Math.floor(i()*2);for(let g=0;g<u;g++){let x=.45+.55*i(),p=o.clone().addScaledVector(a,c*x),m=new D(i()-.5,i()-.5,i()-.5).cross(a);m.lengthSq()<1e-6&&(m=new D(1,0,0).cross(a)),m.normalize();let v=a.clone().applyAxisAngle(m,.35+.5*i()).lerp(qh,.12).normalize(),E=(l+(h-l)*x)*.7;r(p,v,c*(.6+.2*i()),E,E*.55,f-1)}};return r(new D(0,0,0),qh,t,.3,.22,e),Zp(s)}var nn=1024,$e=512;function qE(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Jp(){let n=document.createElement("canvas");return n.width=n.height=nn,n}function Zh(n,t,e,i){let s=[n],r=[t];n-e<0&&s.push(n+nn),n+e>nn&&s.push(n-nn),t-e<0&&r.push(t+nn),t+e>nn&&r.push(t-nn);for(let o of s)for(let a of r)i(o,a)}var Kp=(n,t)=>`rgba(${Math.round(n[0])},${Math.round(n[1])},${Math.round(n[2])},${t})`;function Yh(n,t,e,i,s,r){Zh(t,e,i,(o,a)=>{let c=n.createRadialGradient(o,a,0,o,a,i);c.addColorStop(0,Kp(s,r)),c.addColorStop(1,Kp(s,0)),n.fillStyle=c,n.fillRect(o-i,a-i,i*2,i*2)})}function YE(n){let t=document.createElement("canvas");t.width=t.height=$e;let e=t.getContext("2d");e.drawImage(n,0,0,$e,$e);let i=e.getImageData(0,0,$e,$e).data,s=new Float32Array($e*$e);for(let r=0;r<$e*$e;r++)s[r]=(.3*i[r*4]+.59*i[r*4+1]+.11*i[r*4+2])/255;return s}function ZE(n,t){let e=document.createElement("canvas");e.width=e.height=$e;let i=e.getContext("2d"),s=i.createImageData($e,$e),r=(o,a)=>n[(a+$e)%$e*$e+(o+$e)%$e];for(let o=0;o<$e;o++)for(let a=0;a<$e;a++){let c=-(r(a+1,o)-r(a-1,o))*t,l=(r(a,o+1)-r(a,o-1))*t,h=Math.hypot(c,l,1),f=(o*$e+a)*4;s.data[f]=(c/h*.5+.5)*255,s.data[f+1]=(l/h*.5+.5)*255,s.data[f+2]=(1/h*.5+.5)*255,s.data[f+3]=255}return i.putImageData(s,0,0),e}function $E(n,t){let e=qE(41);n.fillStyle="rgb(74,78,85)",n.fillRect(0,0,nn,nn);for(let s=0;s<70;s++)Yh(n,e()*nn,e()*nn,40+e()*140,e()<.5?[40,43,48]:[100,104,110],.18+e()*.12);let i=[];for(let s=0;s<12;s++){let r=e()*nn,o=e()*nn,a=30+e()*50;i.push([r,o,a]),Yh(n,r,o,a,[22,24,28],.5)}for(let s=0;s<9e3;s++){let r=60+e()*90,o=1+e()*3;n.fillStyle=`rgb(${r},${r},${r})`,Zh(e()*nn,e()*nn,o,(a,c)=>{n.beginPath(),n.arc(a,c,o,0,Math.PI*2),n.fill()})}t.fillStyle="rgb(224,224,224)",t.fillRect(0,0,nn,nn);for(let[s,r,o]of i)Yh(t,s,r,o*1.5,[90,90,90],.9);for(let s=0;s<4e3;s++){let r=200+e()*55;t.fillStyle=`rgb(${r},${r},${r})`,Zh(e()*nn,e()*nn,2,(o,a)=>t.fillRect(o-1.5,a-1.5,3,3))}}var JE={asphalt:[$E,4]};function jp(n,t,e){let[i,s]=JE[n],r=Jp(),o=Jp();i(r.getContext("2d"),o.getContext("2d"));let a=new Ee(r);a.colorSpace=ie;let c=new Ee(ZE(YE(r),s)),l=new Ee(o);for(let h of[a,c,l])h.wrapS=h.wrapT=_n,h.repeat.set(t,e),h.anisotropy=16;return{map:a,normalMap:c,roughnessMap:l}}var _r=1200,wi=1024,fo=512,ec=32,sm=fo-2*ec,$h=256,KE=[{tile:8,amp:.012,paint:tS},{tile:8,amp:.05,paint:eS},{tile:8,amp:.04,paint:nS},{tile:8,amp:.01,paint:iS}];function ic(n){return n<0?0:n>1?1:n}function On(n,t,e){let i=ic((e-n)/(t-n));return i*i*(3-2*i)}var De=(n,t,e)=>n+(t-n)*e;function Mn(n,t,e){let i=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function nc(n,t,e,i,s){let r=Math.floor(n),o=Math.floor(t),a=n-r,c=t-o,l=(r%e+e)%e,h=(l+1)%e,f=(o%i+i)%i,d=(f+1)%i,u=a*a*(3-2*a),g=c*c*(3-2*c),x=Mn(l,f,s),p=Mn(h,f,s),m=Mn(l,d,s),v=Mn(h,d,s);return x+(p-x)*u+(m-x)*g+(x-p-m+v)*u*g}function Si(n,t,e,i,s){let r=0,o=.5,a=0;for(let c=0;c<i;c++){let l=2**c;r+=o*nc(n*e*l,t*e*l,e*l,e*l,s+c),a+=o,o*=.5}return r/a}var sc=0,Jh=0;function Kh(n,t,e,i){let s=Math.floor(n),r=Math.floor(t),o=9,a=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+l,f=r+c,d=(h%e+e)%e,u=(f%e+e)%e,g=h+Mn(d,u,i),x=f+Mn(d,u,i+1),p=Math.hypot(g-n,x-t);p<o&&(o=p,a=Mn(d,u,i+2))}sc=o,Jh=a}function Qp(n,t,e,i,s,r){let o=n*e,a=t*e,c=Math.floor(o),l=Math.floor(a),h=0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){let u=c+d,g=l+f,x=(u%e+e)%e,p=(g%e+e)%e,m=u+Mn(x,p,61),v=g+Mn(x,p,62),_=Mn(x,p,63)*Math.PI,E=s+r*Mn(x,p,64),A=o-m,T=a-v,M=A*Math.cos(_)+T*Math.sin(_),C=-A*Math.sin(_)+T*Math.cos(_),y=Math.exp(-(C*C)/(i*i))*(1-On(E*.6,E,Math.abs(M)));y>h&&(h=y)}return h}var ji=0,rm=0,om=0,am=0,jE=[[236,234,224],[240,206,70],[78,112,232],[150,86,206],[236,128,42],[232,146,176]];function QE(n,t,e){if(ji=0,e<=.01)return;let i=64,s=n*i,r=t*i,o=Math.floor(s),a=Math.floor(r);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=o+l,f=a+c,d=(h%i+i)%i,u=(f%i+i)%i;if(Mn(d,u,70)>.5*e)continue;let g=h+.2+.6*Mn(d,u,71),x=f+.2+.6*Mn(d,u,72),p=1-On(.2,.28,Math.hypot(s-g,r-x));if(p>ji){ji=p;let m=Mn(d,u,73),v=jE[m<.55?0:m<.7?1:m<.78?2:m<.84?3:m<.91?4:5];rm=v[0],om=v[1],am=v[2]}}}function tS(n,t,e){let i=Si(n,t,2,3,13),s=Si(n,t,16,3,15),r=Qp(n,t,96,.12,.3,.3),o=Qp(n,t,28,.05,.26,.18)*On(.45,.7,Si(n,t,8,2,17));QE(n,t,On(.5,.78,Si(n,t,3,2,18)));let a=On(.66,.82,Si(n,t,6,2,14))*.15,c=nc(n*160,t*160,160,160,12),l=De(44,96,i),h=De(80,146,i),f=De(30,56,i);l=De(l,128,s*.5),h=De(h,176,s*.5),f=De(f,70,s*.5),l=De(l,172,o*.5),h=De(h,202,o*.5),f=De(f,96,o*.5),l=De(l,176,a),h=De(h,164,a),f=De(f,90,a),l=De(l,rm,ji),h=De(h,om,ji),f=De(f,am,ji);let d=(.95+.08*c)*(1+.14*Math.max(r,o)-.06*(1-r));e.r=Math.min(255,l*d),e.g=Math.min(255,h*d),e.b=Math.min(255,f*d),e.h=.6*r+.3*o+.2*c+.15*s+.25*ji,e.q=.9+.06*(1-r)+.04*a-.1*ji}function eS(n,t,e){Kh(n*12,t*12,12,21);let i=sc,s=Jh,r=Si(n,t,64,2,22);e.h=.8*Math.pow(ic(1-1.6*i),.5)+.2*r;let o=(.75+.35*s)*(.9+.2*r),a=On(.35,.55,i);e.r=De(110*o,58,a),e.g=De(80*o,42,a),e.b=De(56*o,30,a),e.q=.93+.05*r}function nS(n,t,e){Kh(n*44,t*44,44,31);let i=sc,s=Jh,r=Si(n,t,96,2,32);e.h=Math.pow(ic(1-1.9*i),.7)+.1*r;let o=s<.3?1:0,a=(.72+.28*s)*(.94+.12*r),c=On(.42,.55,i);e.r=De((150+20*o)*a,80,c),e.g=De((146+4*o)*a,78,c),e.b=De((140-18*o)*a,74,c),e.q=.7+.2*s+.05*r}function iS(n,t,e){let i=n%.5,s=t%.5,r=Math.min(i,.5-i,s,.5-s),o=1-On(.0036,.007,r),a=.93+.12*Mn(Math.floor(n*2),Math.floor(t*2),41),c=Si(n,t,64,3,42);Kh(n*32,t*32,32,43);let l=1-On(.08,.16,sc),h=On(.55,.7,Si(n,t,2,3,44)),f=a*(.94+.1*c)*(1-.18*l)*(1-.06*h);e.r=De(188*f,120,o),e.g=De(186*f,118,o),e.b=De(180*f,114,o),e.h=.25*c-.35*l-.9*o,e.q=De(.85+.08*c,.95,o)}var tm=n=>ic(n*.5+.5)*255;function sS(n,t,e,i){let s=sm,r=t%2*fo,o=Math.floor(t/2)*fo,a=new Float32Array(s*s),c=new Float32Array(s*s*3),l=new Float32Array(s*s),h={h:0,r:0,g:0,b:0,q:0};for(let g=0;g<s;g++)for(let x=0;x<s;x++){n.paint((x+.5)/s,(g+.5)/s,h);let p=g*s+x;a[p]=h.h,c[p*3]=h.r,c[p*3+1]=h.g,c[p*3+2]=h.b,l[p]=h.q}let f=s/n.tile*n.amp/2,d=new Float32Array(s*s),u=new Float32Array(s*s);for(let g=0;g<s;g++)for(let x=0;x<s;x++){let p=g*s+x;d[p]=(a[g*s+(x+1)%s]-a[g*s+(x-1+s)%s])*f,u[p]=(a[(g+1)%s*s+x]-a[(g-1+s)%s*s+x])*f}for(let g=0;g<fo;g++){let x=((g-ec)%s+s)%s;for(let p=0;p<fo;p++){let m=((p-ec)%s+s)%s,v=x*s+m,_=((o+g)*wi+r+p)*4;e[_]=c[v*3],e[_+1]=c[v*3+1],e[_+2]=c[v*3+2],e[_+3]=l[v]*255,i[_]=tm(d[v]),i[_+1]=tm(u[v]),i[_+2]=128,i[_+3]=255}}}function rS(n,t,e,i){let s=new Float32Array(t*t);for(let r=0;r<i;r++){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=0;for(let l=-e;l<=e;l++)c+=n[o*t+vr(a+l,t)];s[o*t+a]=c/(2*e+1)}for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=0;for(let l=-e;l<=e;l++)c+=s[vr(o+l,t)*t+a];n[o*t+a]=c/(2*e+1)}}}var vr=(n,t)=>n<0?0:n>=t?t-1:n;function oS(n){let t=$h,e=_r/t,i=new Float32Array(t*t),s=new Float32Array(t*t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=-_r/2+(a+.5)*e,l=-_r/2+(o+.5)*e,h=o*t+a;i[h]=ne(c,l),s[h]=n.inside(c,l,-4)?1:0}rS(s,t,2,2);let r=new Uint8Array(t*t*4);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o*t+a,l=-_r/2+(a+.5)*e,h=-_r/2+(o+.5)*e,f=(i[o*t+vr(a+1,t)]-i[o*t+vr(a-1,t)])/(2*e),d=(i[vr(o+1,t)*t+a]-i[vr(o-1,t)*t+a])/(2*e),u=Math.hypot(f,d),g=s[c],x=1-g,p=4*g*x,m=On(.25,.55,u),v=On(.6,.8,nc(l/45,h/45,1e6,1e6,51)),_=On(.74,.9,nc(l/30,h/30,1e6,1e6,52)),E=x*(1-m)*(1-.8*v)*(1-.7*_),A=x*(.9*m+.8*v*(1-m))+g*.1*v,T=x*.9*_*(1-m)+p*.3,M=g*(1-.25*v)*(1-.9*p),C=E+A+T+M;C<1e-4&&(E=1,C=1),r[c*4]=Math.round(E/C*255),r[c*4+1]=Math.round(A/C*255),r[c*4+2]=Math.round(T/C*255),r[c*4+3]=Math.round(M/C*255)}return r}var aS=`varying vec2 vTerrXZ;
varying vec3 vTerrN;
`,cS=`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform sampler2D uSplat;
varying vec2 vTerrXZ;
varying vec3 vTerrN;
const float TERRAIN_SIZE = ${_r}.0;
const float ATLAS_INNER = ${(sm/wi).toFixed(9)};
const float ATLAS_PAD = ${(ec/wi).toFixed(9)};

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
`,lS=`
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
`,hS=`
{
  vec3 terrGeo = normalize(vTerrN);
  vec3 terrWorld = normalize(vec3(terrGeo.x - terrSlope.x * terrGeo.y, terrGeo.y, terrGeo.z - terrSlope.y * terrGeo.y));
  normal = normalize((viewMatrix * vec4(terrWorld, 0.0)).xyz);
}
`;function em(n,t){let e=new gs(n,wi,wi);return e.colorSpace=t,e.generateMipmaps=!0,e.minFilter=_i,e.magFilter=on,e.anisotropy=8,e.needsUpdate=!0,e}function uS(){let n=new Uint8ClampedArray(wi*wi*4),t=new Uint8ClampedArray(wi*wi*4);return KE.forEach((e,i)=>sS(e,i,n,t)),{albedoTex:em(n,ie),normalTex:em(t,Tn)}}function nm(n,t,e){let i=new gs(n,t,e);return i.magFilter=on,i.minFilter=on,i.generateMipmaps=!1,i.needsUpdate=!0,i}function im({albedoTex:n,normalTex:t},e,i){let s=new ut({color:16777215,roughness:1,metalness:0});return s.userData.keepChannels=!0,s.customProgramCacheKey=()=>i,s.onBeforeCompile=r=>{r.uniforms.uAlbedo={value:n},r.uniforms.uNormal={value:t},r.uniforms.uSplat={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+aS).replace("#include <begin_vertex>",`#include <begin_vertex>
	vTerrXZ = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;
	vTerrN = normalize( mat3( modelMatrix ) * objectNormal );`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+cS).replace("#include <map_fragment>",lS).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * terrRough;").replace("#include <normal_fragment_maps>",hS)},s}function cm(n){let t=uS(),e=im(t,nm(oS(n),$h,$h),"ground-blend-v1"),i=im(t,nm(new Uint8Array([255,0,0,0]),1,1),"lawn-grass-v1");return{ground:e,grass:i}}var dS=60,rc=440;var pm=13228259,qn={lampMat:null,shopGlowMat:null},ze={L:null};function Yn(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Fn=[],Xn=[],lm=[15919832,13220250,10135218,11885130,14275267,14926723,9417640,10978682,7307153],hm=[16777215,15984860,15127485],um={old:[["old",.35],["shopping",.2],["house",.2],["apartment",.25]],core:[["office",.45],["hotel",.15],["shopping",.15],["apartment",.25]],market:[["shopping",.3],["old",.15],["apartment",.35],["house",.2]],residential:[["house",.4],["apartment",.5],["shopping",.1]],industrial:[["industrial",.6],["old",.2],["shopping",.2]]};function fm(n,t,e=1,i=1){let s=document.createElement("canvas");s.width=s.height=n,t(s.getContext("2d"),n);let r=new Ee(s);return r.wrapS=r.wrapT=_n,r.repeat.set(e,i),r.colorSpace=ie,r.anisotropy=16,r}function pS(n,t,e){let i=n.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}function mS(n,t){let s=new ke(1200,1200,240,240);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let a=0;a<r.count;a++)r.setY(a,ne(r.getX(a),r.getZ(a)));s.computeVertexNormals();let o=new Lt(s,t);o.receiveShadow=!0,n.add(o)}function mm(n){let t=Jd();ze.L=t;let e=Yn(20260612),i=new Qt(1,1,1),s=new re,r=new re,o=new D(0,1,0),a=(U,J,ft)=>{let lt=Math.cos(U.a),_t=Math.sin(U.a);return{x:U.wx+J*lt-ft*_t,z:U.wz+J*_t+ft*lt}},c=(U,J,ft,lt,_t,b,k,F=!0)=>{let Z=new Lt(i,k);return Z.scale.set(ft-J,b,_t-lt),Z.position.set((J+ft)/2,b/2,(lt+_t)/2),Z.castShadow=F,Z.receiveShadow=!0,U.add(Z),Z},l=(U,J,ft,lt,_t,b)=>{let k=(J+ft)/2,F=(lt+_t)/2,Z=a(U,k,F),q=[a(U,J,lt),a(U,ft,lt),a(U,ft,_t),a(U,J,_t)],at=q.map(Pt=>Pt.x),st=q.map(Pt=>Pt.z);Fn.push({cx:Z.x,cz:Z.z,hu:(ft-J)/2,hv:(_t-lt)/2,a:U.a,h:b,x0:Math.min(...at),x1:Math.max(...at),z0:Math.min(...st),z1:Math.max(...st)})},h=jp("asphalt",1,1),f=fm(128,(U,J)=>{U.fillStyle="#ffffff",U.fillRect(0,0,J,J),U.fillStyle="#c9c9c9",U.fillRect(0,J-6,J,6);let ft=26,lt=22,_t=76,b=62,k=U.createLinearGradient(0,lt,0,lt+b);k.addColorStop(0,"#3e5a72"),k.addColorStop(1,"#16222e"),U.fillStyle="#e8e8e8",U.fillRect(ft-4,lt-4,_t+8,b+8),U.fillStyle=k,U.fillRect(ft,lt,_t,b),U.fillStyle="rgba(255,255,255,0.18)",U.fillRect(ft+6,lt+4,18,b-8),U.fillStyle="#d9d9d9",U.fillRect(ft-6,lt+b+4,_t+12,4)},1,1),{ground:d,grass:u}=cm(t),g=new ut({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1}),x=new Ie({color:15913546}),p=new ut({color:7031339,roughness:1}),m=[3112250,4033087,2780724].map(U=>new ut({color:U,roughness:.9,flatShading:!0})),v=new ut({color:16053492,roughness:.7}),_=new ut({color:13840175,roughness:.6}),E=new ut({color:2902622,roughness:.2,metalness:.3}),A=new ut({color:15527148,roughness:.9}),T=new ut({color:13883355,roughness:.8}),M=new ut({color:15722194,roughness:.75}),C=new ut({color:9076595,roughness:.8}),y=new ut({color:15328474,roughness:.35}),S=new ut({color:15854296,roughness:.6}),N=document.createElement("canvas");N.width=256,N.height=128;let X=N.getContext("2d");X.fillStyle="#ffffff",X.fillRect(0,6,256,14),X.fillRect(0,106,256,14);for(let U=4;U<256;U+=16)X.fillRect(U,20,5,86);let Q=new Ee(N);Q.colorSpace=ie;let L=new ut({map:Q,alphaTest:.5,side:we,roughness:.6}),z=new ut({color:10508346,roughness:.7});mS(n,d);let P=tp(n,t,{asphalt:g,kerb:T,paint:x,zebra:A});ap(n,t);let W=P.lampSpots.filter(([U,J])=>t.inside(U,J,0));W.forEach(([U,J])=>Xn.push({x:U,z:J,r:.25}));let G=new de(new Te(.1,.14,7.5,16),new ut({color:3817286,roughness:.5,metalness:.6}),Math.max(1,W.length)),V=new ut({color:16774358,emissive:16771504,emissiveIntensity:.4});qn.lampMat=V;let Y=new de(new Qt(.8,.18,.35),V,Math.max(1,W.length));W.forEach(([U,J],ft)=>{let lt=ne(U,J);s.makeTranslation(U,lt+3.75,J),G.setMatrixAt(ft,s),s.makeTranslation(U,lt+7.3,J),Y.setMatrixAt(ft,s)}),G.castShadow=!0,Y.castShadow=!0,n.add(G,Y),qn.lampBeams=Wp(n,W.map(([U,J])=>[U,ne(U,J),J])),qn.puddles=qp(n,W.filter(([U,J])=>ne(U,J)===0));let K=document.createElement("canvas");K.width=K.height=128;let pt=K.getContext("2d"),j=pt.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,150,1)"),j.addColorStop(.5,"rgba(255,200,120,0.35)"),j.addColorStop(1,"rgba(255,200,120,0)"),pt.fillStyle=j,pt.fillRect(0,0,128,128);let ct=new Ee(K);ct.colorSpace=ie;let vt=new Ie({map:ct,transparent:!0,depthWrite:!1,blending:ms,opacity:0});qn.poolMat=vt;let St=new ke(1,1);St.rotateX(-Math.PI/2);let Mt=new de(St,vt,Math.max(1,W.length));W.forEach(([U,J],ft)=>{s.compose(new D(U,ne(U,J)+.07,J),new Pe,new D(14,1,14)),Mt.setMatrixAt(ft,s)}),n.add(Mt);let At={neem:[],cone:[],umbrella:[]};Vp(n,{STEP:dS,INSET:10,solids:Fn,trees:Xn,TREE:At,addBox:(U,J,ft,lt,_t,b,k=!0)=>{let F=new Lt(i,b);return F.scale.set(J-U,_t,lt-ft),F.position.set((U+J)/2,_t/2,(ft+lt)/2),F.castShadow=k,F.receiveShadow=!0,n.add(F),F},tiled:pS,facade:f,grassMat:u,glassDark:E,lampMat:V});for(let[U,J]of P.treeSpots){if(!t.inside(U,J,4))continue;let ft=e();At[ft<.5?"neem":ft<.8?"cone":"umbrella"].push([U,J]),Xn.push({x:U,z:J,r:.5})}let Ut=new ut({color:16742938,roughness:.8,side:we}),Nt={tanks:[],acs:[],signs:[],stalls:[]},Zt=[],B=[],xt=[],dt=[],Ct=[],mt=[],Xt=(U,J,ft,lt,_t)=>{for(let b of[-U.hv,U.hv]){let k=a(U,0,b+Math.sign(b)*(lt/2-.02));_t.push([k.x,J,k.z,-U.a,2*U.hu,ft,lt])}for(let b of[-U.hu,U.hu]){let k=a(U,b+Math.sign(b)*(lt/2-.02),0);_t.push([k.x,J,k.z,Math.PI/2-U.a,2*U.hv,ft,lt])}},Ht=[],I=[],R=(U,J,ft,lt,_t,b,k,F,Z)=>{let q=a(U,J,ft);Ht.push([q.x,lt,q.z,_t,b,k,F,Z])},et={front:(U,J,ft)=>a(U,J,-U.hv-ft),back:(U,J,ft)=>a(U,J,U.hv+ft),left:(U,J,ft)=>a(U,-U.hu-ft,J),right:(U,J,ft)=>a(U,U.hu+ft,J)},rt=(U,J,ft,lt,_t,b,k,F,Z)=>{let q=et[J](U,ft,lt),at=J==="front"||J==="back";Ct.push([q.x,_t,q.z,at?-U.a:Math.PI/2-U.a,b,k,F,Z])},bt=[11840926,10854289,12893613],Et=[3883592,3093819,3883592],Wt=(U,J,ft,lt,_t,b,k)=>{let F=bt[Math.floor(k()*bt.length)],Z=Et[Math.floor(k()*Et.length)];rt(U,J,ft,b/2,lt,_t,.2,b,F),rt(U,J,ft-_t/2+.05,b/2,lt+.55,.1,.9,b,F),rt(U,J,ft+_t/2-.05,b/2,lt+.55,.1,.9,b,F),rt(U,J,ft-_t*.3,b*.35,lt-.21,.22,.22,b*.7,F),rt(U,J,ft+_t*.3,b*.35,lt-.21,.22,.22,b*.7,F),$t.shadeFace(U,J,ft-_t/2,ft+_t/2,lt-U.base+.1,lt-U.base+.9,.4,0);let q=et[J](U,ft,b-.04),at=J==="front"||J==="back";mt.push([q.x,lt+.55,q.z,at?-U.a:Math.PI/2-U.a,_t,.9,Z])},Ot=(U,J,ft,lt)=>{for(let _t of[-1,1])for(let b of[-1,1]){let k=a(U,_t*U.hu,b*U.hv);Ct.push([k.x,(J+ft)/2,k.z,-U.a,.8,ft-J,.8,lt])}},Vt=(U,J,ft,lt,_t,b=!1)=>{let{hu:k,hv:F}=J,Z=J.base+lt;if(ft==="apartment"&&_t()<.3){let Pt=(_t()*2-1)*(k-3.2);b||ao(U,Pt-2,Pt+2,-F-1.2,-F,0,lt-.5,ee.styles.barePlaster,16777215,.85)}if(_t()<(ft==="old"?.4:.35)){I.push([J.wx,Z,J.wz,-J.a-Math.PI/2,2*F,Math.min(4,F*.5),2*k]);return}let q=.35,at=.9,st=13222580;if(ft==="apartment"&&(R(J,0,F-q/2,Z+at/2,-J.a,2*k,at,q,st),R(J,0,-F+q/2,Z+at/2,-J.a,2*k,at,q,st),R(J,k-q/2,0,Z+at/2,Math.PI/2-J.a,2*F,at,q,st),R(J,-k+q/2,0,Z+at/2,Math.PI/2-J.a,2*F,at,q,st)),_t()<.5){let Pt=(_t()*2-1)*(k-3),kt=(_t()*2-1)*(F-3);R(J,Pt,kt,Z+1.3,-J.a,2.6,2.6,2.6,14275267)}ft==="apartment"&&lt>=24&&_t()<.5&&R(J,0,0,Z+2.5,-J.a,Math.max(2,2*k-7),5,Math.max(2,2*F-7),13617078)},Kt=[12597547,3050327,15105570,2912176,15921906],ae=[["SHARMA MEDICAL","#c62828","#ffffff"],["GUPTA SWEETS","#ef6c00","#4e1d00"],["NEW STAR TAILORS","#2e7d32","#ffffff"],["MOBILE & REPAIR","#1565c0","#ffffff"],["KRISHNA DHABA","#f9a825","#3e2000"],["SHIV CHAI","#5d4037","#ffd54f"],["PHOTOSTAT","#f5f5f5","#111111"],["HAIR CUT SALON","#6a1b9a","#ffffff"],["COMPUTER CLASSES","#00838f","#ffffff"],["DR. AGARWAL CLINIC","#ffffff","#1565c0"]],Rt=(U,J,ft)=>{let lt=document.createElement("canvas");lt.width=512,lt.height=180;let _t=lt.getContext("2d");_t.fillStyle=J,_t.fillRect(0,0,512,180),_t.fillStyle=ft,_t.textAlign="center",_t.textBaseline="middle";let b=96;for(_t.font=`bold ${b}px sans-serif`;_t.measureText(U).width>480&&b>24;)b-=4,_t.font=`bold ${b}px sans-serif`;_t.fillText(U,256,92);let k=new Ee(lt);return k.colorSpace=ie,k},Se=U=>{let J=he(U);c(J,-7.5,7.5,-7.5,7.5,.8,y),c(J,-3.5,3.5,6,8.5,.4,y),c(J,-5,5,-5,5,5,M),l(U,-5,5,-5,5,U.base+5);for(let b=0;b<8;b++){let k=b*Math.PI/4,F=Math.cos(k)*6.4,Z=Math.sin(k)*6.4,q=new Lt(new Te(.4,.45,5.5,10),S);q.position.set(F,2.75,Z),q.castShadow=!0,J.add(q);let at=a(U,F,Z);Xn.push({x:at.x,z:at.z,r:.5})}let ft=new Lt(new Rn(4.2,28,14,0,Math.PI*2,0,Math.PI/2),M);ft.position.set(0,5,0),ft.castShadow=!0,J.add(ft);let lt=new Lt(new Te(.05,.05,3,6),C);lt.position.set(0,10.7,0),J.add(lt);let _t=new Lt(new ke(1.4,.9),Ut);_t.position.set(.75,11.6,0),J.add(_t)},he=U=>{let J=new fn;return J.position.set(U.wx,U.base,U.wz),J.rotation.y=-U.a,n.add(J),J},ee=Tp(f);ee.styles=Mp();let $t=Sp(ee.styles);ee.walls=$t;let w=Yn(5150),H=Yn(7331),$=Yn(4417);for(let U of t.lots){let J=Math.cos(U.a),ft=Math.sin(U.a);U.wx=U.ox+U.cu*J-U.cv*ft,U.wz=U.oz+U.cu*ft+U.cv*J;let lt=[[-U.hu,-U.hv],[U.hu,-U.hv],[U.hu,U.hv],[-U.hu,U.hv]].map(([_t,b])=>a(U,_t,b));U.base=Math.min(ne(U.wx,U.wz),...lt.map(_t=>ne(_t.x,_t.z)))}for(let U of t.lots){if(U.kind==="hospital"){let Tt=he(U),Dt=en.half;c(Tt,-Dt,Dt,-Dt,Dt,en.h,v),c(Tt,-2,2,-Dt-.25,-Dt+.05,3,_,!1),c(Tt,-.8,.8,-Dt-.3,-Dt+.1,6,_,!1),l(U,-Dt,Dt,-Dt,Dt,U.base+en.h);continue}if(U.kind==="temple"){Se(U);continue}if(U.park){let Tt=he(U),Dt=new ke(U.hu*2,U.hv*2,Math.ceil(U.hu),Math.ceil(U.hv));Dt.rotateX(-Math.PI/2);let Gt=Dt.attributes.position;for(let jt=0;jt<Gt.count;jt++){let Jt=a(U,Gt.getX(jt),Gt.getZ(jt));Gt.setY(jt,ne(Jt.x,Jt.z)-U.base+.04)}Dt.computeVertexNormals();let oe=new Lt(Dt,u);oe.receiveShadow=!0,Tt.add(oe),Ja([[-U.hu,-U.hv],[U.hu,-U.hv],[U.hu,U.hv],[-U.hu,U.hv]].map(([jt,Jt])=>{let ve=a(U,jt,Jt);return[ve.x,ve.z]}));for(let jt=0;jt<7;jt++){let Jt=(e()*2-1)*(U.hu-3),ve=(e()*2-1)*(U.hv-3),me=a(U,Jt,ve);At.neem.push([me.x,me.z]),Xn.push({x:me.x,z:me.z,r:.5})}continue}let J=um[U.district]||um.residential,ft=e(),lt=J[J.length-1][0],_t=0;for(let[Tt,Dt]of J)if(_t+=Dt,ft<_t){lt=Tt;break}let b=U.hu,k=U.hv,F=lt==="house"?6+Math.floor(e()*3)*1.5:lt==="office"?36+Math.floor(e()*5)*6:lt==="hotel"?24+Math.floor(e()*3)*3:lt==="shopping"?10+Math.floor(e()*2)*2:lt==="industrial"?7+Math.floor(e()*2)*1.5:lt==="old"?13+Math.floor(e()*2)*3:8+Math.floor(e()*9)*4,Z=he(U),q=[0,-1],at=lt==="apartment"&&F>=24&&b>5&&k>5&&$()<.5,st=at?Be*Math.floor((F-2*Be)/Be):F,Pt=at?{...U,hu:b-2.2,hv:k-2.2}:U;if(lt!=="house"&&lt!=="apartment"){if(Ap(Z,ee,lt,{x0:-b,x1:b,z0:-k,z1:k,h:F,front:q},w),lt==="hotel"||lt==="old")for(let Tt=1;Tt*Be<F-1;Tt++)Xt(U,U.base+Tt*Be,.22,.3,xt);lt==="hotel"&&Xt(U,U.base+F-.45,.9,.36,dt)}else{let Tt=lm[Math.floor(e()*lm.length)],Dt=H()<.4,Gt=Dt?hm[Math.floor(H()*hm.length)]:Tt,oe={nU:Math.max(1,Math.floor(2*b/4)),nV:Math.max(1,Math.floor(2*k/4))};if($t.body(U,b,k,0,st,Dt?"brick":"plaster",Gt,$,oe),at&&$t.body(U,Pt.hu,Pt.hv,st,F,Dt?"brick":"plaster",Gt,$,oe),lt==="apartment"){Xt(Pt,U.base+F-.45,.9,.36,dt);for(let jt=1;jt*Be<F-1;jt++)Xt(jt*Be>st?Pt:U,U.base+jt*Be,.22,.3,xt)}if(lt==="house"){let jt=2*b,Jt=new Ae;Jt.moveTo(-jt/2-.6,0),Jt.lineTo(jt/2+.6,0),Jt.lineTo(0,3.2),Jt.closePath();let ve=new Lt(new Sn(Jt,{depth:2*k,bevelEnabled:!1}),z);ve.position.set(0,F,-k),ve.castShadow=!0,ve.receiveShadow=!0,Z.add(ve)}}if(l(U,-b,b,-k,k,U.base+F),lt==="apartment"){let Tt=[14998731,14275784,15788760][Math.floor($()*3)];if(Ot(U,U.base,U.base+(at?st:F),Tt),at&&Ot(Pt,U.base+st,U.base+F,Tt),$()<.4){let oe=at?st:F,jt=$()<.5?-1:1;rt(U,"front",jt*(b-1),.12,U.base+oe/2,.14,oe,.14,10133668)}let Dt=Math.max(1,Math.floor(2*b/4)),Gt=Math.max(1,Math.floor(2*k/4));for(let oe=1;oe*Be<F-1;oe++){let jt=U.base+oe*Be,Jt=at&&oe*Be>st?Pt:U;for(let ve=0;ve<Dt;ve++)if(e()<.3){let me=-Jt.hu+(ve+.5)*2*Jt.hu/Dt,se=Math.min(3.2,2*Jt.hu/Dt-.8);se>=1.6&&(Wt(Jt,"front",me,jt,se,1.3,$),Wt(Jt,"back",me,jt,se,1.3,$))}for(let ve=0;ve<Gt;ve++)if(e()<.3){let me=-Jt.hv+(ve+.5)*2*Jt.hv/Gt,se=Math.min(3.2,2*Jt.hv/Gt-.8);se>=1.6&&(Wt(Jt,"left",me,jt,se,1.3,$),Wt(Jt,"right",me,jt,se,1.3,$))}}e()<.6&&B.push({lot:U,u:0,w:Math.min(12,2*b-2),c:Math.floor(e()*Kt.length),base:U.base})}if((lt==="apartment"||lt==="old")&&Vt(Z,Pt,lt,F,H,at),lt!=="house"&&Zt.push({lot:at?Pt:U,y:U.base+F}),e()<.6){let Tt=a(U,-b+2+e()*(2*b-4),-k+2+e()*(2*k-4));Nt.tanks.push([Tt.x,U.base+F,Tt.z,e()<.5?0:1])}for(let Tt=1;Tt*3.2<F-2;Tt++)if(e()<.3){let Dt=Math.floor(e()*4),Gt=U.base+Tt*3.2+1.6,oe,jt,Jt;Dt===0?(oe=-b+1+e()*(2*b-2),jt=-k-.25,Jt=0):Dt===1?(oe=-b+1+e()*(2*b-2),jt=k+.25,Jt=0):Dt===2?(oe=-b-.25,jt=-k+1+e()*(2*k-2),Jt=Math.PI/2):(oe=b+.25,jt=-k+1+e()*(2*k-2),Jt=Math.PI/2);let ve=a(U,oe,jt);Nt.acs.push([ve.x,Gt,ve.z,Jt-U.a])}if((lt==="apartment"||lt==="shopping"||lt==="old"||lt==="house")&&e()<.55){let Tt=a(U,(e()*2-1)*(b-1.5),-k-.1);Nt.signs.push([Tt.x,Tt.z,Math.min(12,2*b-2),Math.floor(e()*ae.length),U.base+3.5,Math.PI-U.a])}if(e()<.2){let Tt=a(U,(e()*2-1)*(b-3),-k-2.2);Nt.stalls.push([Tt.x,Tt.z,-U.a])}}let it=new ut({color:2902622,roughness:.2,metalness:.3,emissive:16758886,emissiveIntensity:0,emissiveMap:fm(64,(U,J)=>{U.fillStyle="#ffffff",U.fillRect(0,0,J,J),U.fillStyle="#202020",U.fillRect(0,0,J,J*.06),U.fillRect(0,J*.94,J,J*.06),U.fillRect(0,0,J*.05,J),U.fillRect(J*.95,0,J*.05,J)})});qn.shopGlowMat=it;let gt=new de(i,it,Math.max(1,B.length)),nt=new de(i,new ut({color:16777215,roughness:.8}),Math.max(1,B.length)),O=new Pe;if(B.forEach((U,J)=>{let ft=a(U.lot,U.u,-U.lot.hv-.12),lt=a(U.lot,U.u,-U.lot.hv-.7);O.setFromAxisAngle(o,-U.lot.a),s.compose(new D(ft.x,U.base+1.1,ft.z),O,new D(U.w,2.2,.1)),gt.setMatrixAt(J,s),s.compose(new D(lt.x,U.base+2.4,lt.z),O,new D(U.w+.4,.12,1.2)),nt.setMatrixAt(J,s),nt.setColorAt(J,new zt(Kt[U.c]))}),gt.castShadow=!0,nt.castShadow=!0,n.add(gt,nt),$t.build(n),qn.windowMat=$t.litMat,op(n,t,B),rp(n,Zt),Ct.length){let U=new de(i,new ut({color:16777215,roughness:.8}),Ct.length);Ct.forEach(([J,ft,lt,_t,b,k,F,Z],q)=>{O.setFromAxisAngle(o,_t),s.compose(new D(J,ft,lt),O,new D(b,k,F)),U.setMatrixAt(q,s),U.setColorAt(q,new zt(Z))}),U.castShadow=!0,U.receiveShadow=!0,n.add(U)}if(mt.length){let U=new de(new ke(1,1),L,mt.length);mt.forEach(([J,ft,lt,_t,b,k,F],Z)=>{O.setFromAxisAngle(o,_t),s.compose(new D(J,ft,lt),O,new D(b,k,1)),U.setMatrixAt(Z,s),U.setColorAt(Z,new zt(F))}),U.receiveShadow=!0,n.add(U)}let ot=(U,J)=>{if(!U.length)return;let ft=new de(i,J,U.length);U.forEach(([lt,_t,b,k,F,Z,q],at)=>{O.setFromAxisAngle(o,k),s.compose(new D(lt,_t,b),O,new D(F,Z,q)),ft.setMatrixAt(at,s)}),ft.castShadow=!0,ft.receiveShadow=!0,n.add(ft)};if(ot(xt,new ut({color:15130573,roughness:.85})),ot(dt,new ut({color:13879990,roughness:.8})),Ht.length){let U=new de(i,new ut({color:16777215,roughness:.85}),Ht.length);Ht.forEach(([J,ft,lt,_t,b,k,F,Z],q)=>{O.setFromAxisAngle(o,_t),s.compose(new D(J,ft,lt),O,new D(b,k,F)),U.setMatrixAt(q,s),U.setColorAt(q,new zt(Z))}),U.castShadow=!0,U.receiveShadow=!0,n.add(U)}if(I.length){let U=new Ae;U.moveTo(-.5,0),U.lineTo(.5,0),U.lineTo(0,1),U.closePath();let J=new Sn(U,{depth:1,bevelEnabled:!1});J.translate(0,0,-.5);let ft=new de(J,z,I.length);I.forEach(([lt,_t,b,k,F,Z,q],at)=>{O.setFromAxisAngle(o,k),s.compose(new D(lt,_t,b),O,new D(F,Z,q)),ft.setMatrixAt(at,s)}),ft.castShadow=!0,ft.receiveShadow=!0,n.add(ft)}let ht={neem:{trunk:3.6,crown:7.4,r:[4.2,3.3,4.2],blobs:26,w:3.6,h:3.6,palette:["#2f7d3a","#3d8a3f","#2a6e34","#4a9a3e","#5aa84a"]},cone:{trunk:1.8,crown:5.8,r:[1.6,4,1.6],blobs:18,w:2,h:3.4,palette:["#245c2e","#1f5227","#2b6a36","#1a4a24"]},umbrella:{trunk:3,crown:6.6,r:[5,1.6,5],blobs:28,w:3.4,h:3.4,palette:["#2f7d3a","#3d8a3f","#4a9a3e"],flowers:["#d9542b","#e8762d","#c0392b","#f0a040"]}},It=Yn(5577),wt=[[1,1,1],[.9,1.08,.82],[.78,.95,.8],[1.06,1,.8],[.95,.86,.72],[.84,1,.9]],Bt=new Pe,qt=new ai,le=new D(1,1,1),pe={neem:11,cone:22,umbrella:33},ce=3,Me=Yn(9911),ue=new ut({color:16777215,flatShading:!0,roughness:.8});for(let U of["neem","cone","umbrella"]){let J=ht[U],ft=At[U];if(!ft.length)continue;let lt=J.palette.map(at=>new zt(at)),_t=ft.map(()=>({sc:.78+It()*.5,tint:wt[Math.floor(It()*wt.length)],f:Math.floor(It()*ce)})),b=new Array(ce).fill(0);_t.forEach(at=>{b[at.f]++});let k=[];for(let at=0;at<ce;at++){let st=new de($p(pe[U]*10+at,J.crown*.7),p,Math.max(1,b[at]));st.count=b[at],st.castShadow=!0,n.add(st),k.push(st)}let F=new de(new Ia(J.w*.5,0),ue,ft.length*J.blobs);F.castShadow=!0,F.receiveShadow=!0,n.add(F);let Z=new Array(ce).fill(0),q=0;ft.forEach(([at,st],Pt)=>{let kt=ne(at,st),{sc:Tt,tint:Dt,f:Gt}=_t[Pt];r.compose(new D(at,kt,st),new Pe,new D(Tt,Tt,Tt)),k[Gt].setMatrixAt(Z[Gt]++,r);for(let oe=0;oe<J.blobs;oe++){let jt=Math.acos(2*e()-1),Jt=2*Math.PI*e(),ve=.45+.5*e();qt.set(e()*.4-.2,e()*Math.PI*2,e()*.4-.2),r.compose(new D(at+J.r[0]*ve*Tt*Math.sin(jt)*Math.cos(Jt),kt+J.crown*Tt+J.r[1]*ve*Tt*Math.cos(jt),st+J.r[2]*ve*Tt*Math.sin(jt)*Math.sin(Jt)),Bt.setFromEuler(qt),new D(Tt,Tt,Tt)),F.setMatrixAt(q,r),F.setColorAt(q,new zt(Dt[0],Dt[1],Dt[2]).multiply(lt[Math.floor(Me()*lt.length)])),q++}}),k.forEach(at=>{at.instanceMatrix.needsUpdate=!0}),F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0)}let We=new de(new Te(1.3,1.3,2.2,10),new ut({color:16777215,roughness:.55,metalness:.05}),Math.max(1,Nt.tanks.length));Nt.tanks.forEach(([U,J,ft,lt],_t)=>{s.makeTranslation(U,J+1.1,ft),We.setMatrixAt(_t,s),We.setColorAt(_t,new zt(lt?2829099:3043248))}),We.castShadow=!0,n.add(We);let sn=new de(new Qt(.9,.6,.5),new ut({color:15001578,roughness:.6}),Math.max(1,Nt.acs.length));Nt.acs.forEach(([U,J,ft,lt],_t)=>{O.setFromAxisAngle(o,lt),s.compose(new D(U,J,ft),O,new D(1,1,1)),sn.setMatrixAt(_t,s)}),sn.castShadow=!0,n.add(sn),ae.forEach(([U,J,ft],lt)=>{let _t=Nt.signs.filter(k=>k[3]===lt);if(!_t.length)return;let b=new de(new ke(1,1),new ut({map:Rt(U,J,ft),roughness:.7}),_t.length);_t.forEach(([k,F,Z,,q,at],st)=>{O.setFromAxisAngle(o,at),s.compose(new D(k,q+0,F),O,new D(Z,1.8,1)),b.setMatrixAt(st,s)}),n.add(b)});let Ue=new de(new Qt(1.6,1.3,2.2),new ut({color:10133670,roughness:.5,metalness:.3}),Math.max(1,Nt.stalls.length)),_e=new de(new Qt(2,.1,2.6),new ut({color:16777215,roughness:.8}),Math.max(1,Nt.stalls.length)),Oe=[12597547,3050327,15921906];return Nt.stalls.forEach(([U,J,ft],lt)=>{let _t=ne(U,J);O.setFromAxisAngle(o,ft),s.compose(new D(U,_t+.65,J),O,new D(1,1,1)),Ue.setMatrixAt(lt,s),s.compose(new D(U,_t+2.25,J),O,new D(1,1,1)),_e.setMatrixAt(lt,s),_e.setColorAt(lt,new zt(Oe[lt%Oe.length])),Xn.push({x:U,z:J,r:.9})}),Ue.castShadow=!0,_e.castShadow=!0,n.add(Ue,_e),Hp(n,{solids:Fn,trees:Xn}),{hospital:en,spawn:io,start:Zd,signs:Nt.signs.map(U=>[U[0],U[1]])}}function bi(n,t,e){let i=!1;for(let s of Fn)if(!(e>=s.h))if(s.a===void 0){let r=Math.max(s.x0,Math.min(n.x,s.x1)),o=Math.max(s.z0,Math.min(n.z,s.z1)),a=n.x-r,c=n.z-o,l=a*a+c*c;if(l>=t*t)continue;if(i=!0,l>1e-9){let h=Math.sqrt(l),f=(t-h)/h;n.x+=a*f,n.z+=c*f}else{let h=n.x-s.x0,f=s.x1-n.x,d=n.z-s.z0,u=s.z1-n.z,g=Math.min(h,f,d,u);g===h?n.x=s.x0-t:g===f?n.x=s.x1+t:g===d?n.z=s.z0-t:n.z=s.z1+t}}else{let r=Math.cos(s.a),o=Math.sin(s.a),a=n.x-s.cx,c=n.z-s.cz,l=a*r+c*o,h=-a*o+c*r,f=Math.max(-s.hu,Math.min(l,s.hu)),d=Math.max(-s.hv,Math.min(h,s.hv)),u=l-f,g=h-d,x=u*u+g*g;if(x>=t*t)continue;i=!0;let p,m;if(x>1e-9){let v=Math.sqrt(x),_=(t-v)/v;p=l+u*_,m=h+g*_}else{let v=l+s.hu,_=s.hu-l,E=h+s.hv,A=s.hv-h,T=Math.min(v,_,E,A);p=l,m=h,T===v?p=-s.hu-t:T===_?p=s.hu+t:T===E?m=-s.hv-t:m=s.hv+t}n.x=s.cx+p*r-m*o,n.z=s.cz+p*o+m*r}for(let s of Xn){let r=n.x-s.x,o=n.z-s.z,a=s.r+t,c=r*r+o*o;if(c>=a*a||c<1e-9)continue;let l=Math.sqrt(c),h=(a-l)/l;n.x+=r*h,n.z+=o*h,i=!0}return ze.L?ze.L.clamp(n,3):(n.x=Math.max(-rc,Math.min(rc,n.x)),n.z=Math.max(-rc,Math.min(rc,n.z))),i}function dm(n,t,e){let i={x:n,z:t};return bi(i,e,ne(n,t)),Math.hypot(i.x-n,i.z-t)<.02}function gm(n,t,e=.6){if(dm(n,t,e))return{x:n,z:t};for(let i=1.5;i<=200;i+=1.5){let s=Math.max(8,Math.round(2*Math.PI*i/1.5));for(let r=0;r<s;r++){let o=r/s*Math.PI*2,a=n+Math.cos(o)*i,c=t+Math.sin(o)*i;if(dm(a,c,e))return{x:a,z:c}}}return null}var yr=1024,po=512;function gS(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function xm(n){let t=document.createElement("canvas");t.width=yr,t.height=po;let e=t.getContext("2d"),i=gS(2026),s=po/2,r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#04070e"),r.addColorStop(.5,"#0d1830"),r.addColorStop(1,"#4a3a30"),e.fillStyle=r,e.fillRect(0,0,yr,s);let o=e.createLinearGradient(0,s,0,po);o.addColorStop(0,"#2c2824"),o.addColorStop(1,"#080808"),e.fillStyle=o,e.fillRect(0,s,yr,po-s);for(let d=0;d<520;d++){let u=i()<.12;e.fillStyle=`rgba(255,255,255,${.35+i()*.65})`,e.fillRect(i()*yr,i()*s*.7,u?2:1,u?2:1)}e.globalCompositeOperation="lighter";for(let d=0;d<460;d++){let u=i()*yr,g=s-4-i()*70,x=3+i()*20,m=i()<.8?"255,190,110":"190,215,255",v=e.createRadialGradient(u,g,0,u,g,x);v.addColorStop(0,`rgba(${m},${.45+i()*.55})`),v.addColorStop(1,`rgba(${m},0)`),e.fillStyle=v,e.fillRect(u-x,g-x,x*2,x*2)}let a=yr*.3,c=po*.16,l=34,h=e.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,"rgba(255,250,235,1)"),h.addColorStop(.45,"rgba(230,236,255,0.9)"),h.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=h,e.fillRect(a-l,c-l,l*2,l*2),e.globalCompositeOperation="source-over";let f=new Ee(t);return f.mapping=kr,f.colorSpace=ie,new Xi(n).fromEquirectangular(f).texture}var _m=1024,oc=45,jh=120,xS=24,_S=9,ac={day:16773596,dusk:16757370,night:9414358},Mr={day:13624309,night:2373458,ground:7170655,groundNight:2040358},Qh={day:14673642,night:1712690,dusk:15116426},vm=n=>Math.min(1,Math.max(0,n)),Er=new zt;function ym(n){let t=Math.PI*(n-6)/12;return new D(Math.cos(t),Math.sin(t),.45).normalize()}function Mm(n,t,e,i){let s=new Da(Mr.day,Mr.ground,.8);n.add(s);let r=new Na(ac.day,2.2);r.castShadow=!0,r.shadow.mapSize.set(_m,_m),Object.assign(r.shadow.camera,{left:-oc,right:oc,top:oc,bottom:-oc,near:1,far:320}),r.shadow.bias=-5e-4,r.shadow.normalBias=.03,n.add(r,r.target);let o=_S,a=ym(o),c=n.environment,l=xm(t),h=!1,f=u=>{u!==h&&(h=u,n.environment=u?l:c)},d=()=>{a=ym(o);let u=a.y,g=vm((u+.05)/.2),x=vm(1-Math.max(u,0)/.4);r.color.set(ac.day).lerp(Er.set(ac.dusk),x).lerp(Er.set(ac.night),1-g),r.intensity=2.2*g,s.intensity=.22+(.8-.22)*g,s.color.set(Mr.night).lerp(Er.set(Mr.day),g),s.groundColor.set(Mr.groundNight).lerp(Er.set(Mr.ground),g),n.fog&&n.fog.color.set(Qh.night).lerp(Er.set(Qh.day),g).lerp(Er.set(Qh.dusk),x*g*.5),e.setLight({dir:a,day:g,warm:x,sunColor:r.color,fogColor:n.fog?n.fog.color:null}),f(g<(h?.45:.3)),i.lampMat&&(i.lampMat.emissiveIntensity=.4+(1-g)*2.6),i.shopGlowMat&&(i.shopGlowMat.emissiveIntensity=(1-g)*.9),i.carLampMat&&(i.carLampMat.emissiveIntensity=.5+(1-g)*1.4),i.lampBeams&&i.lampBeams.setNight(1-g),i.puddles&&i.puddles.setNight(1-g),i.windowMat&&(i.windowMat.emissiveIntensity=(1-g)*1.3),i.poolMat&&(i.poolMat.opacity=(1-g)*.6),t.toneMappingExposure=1.05+(1-g)*.12};return d(),{tick(u){o=(o+u*24/(xS*60))%24,d(),e.tick(u)},follow(u,g){r.target.position.set(u,0,g),r.position.set(u+a.x*jh,a.y*jh,g+a.z*jh)},setHour(u){o=(u%24+24)%24,d()},getHour(){return o},sun:r}}function Em(n){let t=new Set;n.traverse(e=>{if(e.material)for(let i of Array.isArray(e.material)?e.material:[e.material])!i.isMeshStandardMaterial||t.has(i)||(t.add(i),i.metalness>=.4?i.envMapIntensity=1.1:i.roughness<=.35?i.envMapIntensity=.9:i.envMapIntensity=.3)})}var Sm=.6,vS=.06,Qi=.04,cc=2,wm=1.6,yS=3;function MS(n,t){let e=Math.floor(n/8)*8,i=Math.floor(t/8)*8,s=(n-e)/8,r=(t-i)/8,o=ne(e,i),a=ne(e+8,i),c=ne(e,i+8),l=ne(e+8,i+8);return(o+(a-o)*s)*(1-r)+(c+(l-c)*s)*r}function ES(n){if(n.a!==void 0){let t=Math.cos(n.a),e=Math.sin(n.a),i=(s,r)=>[n.cx+s*t-r*e,n.cz+s*e+r*t];return{c:[n.cx,n.cz],p:[i(-n.hu,-n.hv),i(n.hu,-n.hv),i(n.hu,n.hv),i(-n.hu,n.hv)]}}return{c:[(n.x0+n.x1)/2,(n.z0+n.z1)/2],p:[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]]}}function bm(n,t){let e=[],i=[],s=[],r=c=>{let l=e.length/3;for(let[h,f,d,u]of c)e.push(h,MS(h,f)+vS+u,f),i.push(0,0,0,d);s.push(l,l+1,l+2,l,l+2,l+3)};for(let c of t){if(c.h<1.2)continue;let{c:l,p:h}=ES(c);for(let f=0;f<4;f++){let d=h[f],u=h[(f+1)%4],g=(d[0]+u[0])/2-l[0],x=(d[1]+u[1])/2-l[1],p=Math.hypot(g,x)||1,m=g/p,v=x/p,_=u[0]-d[0],E=u[1]-d[1],A=Math.hypot(_,E)||1e-6,T=_/A,M=E/A,C=Math.max(1,Math.ceil(A/yS));for(let X=0;X<C;X++){let Q=[d[0]+_*(X/C),d[1]+E*(X/C)],L=[d[0]+_*((X+1)/C),d[1]+E*((X+1)/C)];r([[Q[0],Q[1],Sm,0],[L[0],L[1],Sm,0],[L[0]+m*cc,L[1]+v*cc,0,0],[Q[0]+m*cc,Q[1]+v*cc,0,0]]);let z=[Q[0]+m*Qi,Q[1]+v*Qi],P=[L[0]+m*Qi,L[1]+v*Qi];r([[z[0],z[1],.5,0],[P[0],P[1],.5,0],[P[0],P[1],0,wm],[z[0],z[1],0,wm]])}let y=Math.min(.7,A),S=[d[0]+m*Qi,d[1]+v*Qi],N=[d[0]+T*y+m*Qi,d[1]+M*y+v*Qi];r([[S[0],S[1],.35,0],[N[0],N[1],.35,0],[N[0],N[1],0,3.2],[S[0],S[1],0,3.2]])}}if(!s.length)return;let o=new ye;o.setAttribute("position",new Yt(e,3)),o.setAttribute("color",new Yt(i,4)),o.setIndex(s);let a=new Lt(o,new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.name="contact-shade",a.renderOrder=1,n.add(a)}var tu={};function mo(n,t,e,i,s){if(tu[n])return tu[n];let r=document.createElement("canvas");r.width=r.height=t,e(r.getContext("2d"),t);let o=new Ee(r);return o.wrapS=o.wrapT=_n,o.repeat.set(i,s),o.colorSpace=ie,o.anisotropy=16,tu[n]=o,o}function iu(){return mo("fabric",128,(n,t)=>{n.fillStyle="#f2f2f2",n.fillRect(0,0,t,t);let e=t/16;for(let i=0;i<16;i++){let s=i%2===0?.5:.22;n.fillStyle=`rgba(190,190,190,${s})`,n.fillRect(i*e,0,e*.5,t),n.fillStyle=`rgba(176,176,176,${s*.5})`,n.fillRect(0,i*e+e*.5,t,e*.5)}},6,6)}function Tm(){return mo("paint",256,(n,t)=>{n.fillStyle="#f4f4f4",n.fillRect(0,0,t,t);let e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<2600;s++){let r=226+Math.floor(i()*30);n.fillStyle=`rgba(${r},${r},${r},0.5)`,n.beginPath(),n.arc(i()*t,i()*t,.6+i()*1.6,0,Math.PI*2),n.fill()}},3,3)}function Am(){return mo("glass",256,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#ffffff"),e.addColorStop(1,"#7d8e97"),n.fillStyle=e,n.fillRect(0,0,t,t),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.moveTo(t*.14,0),n.lineTo(t*.3,0),n.lineTo(t*.06,t),n.lineTo(-t*.1,t),n.closePath(),n.fill(),n.beginPath(),n.moveTo(t*.5,0),n.lineTo(t*.56,0),n.lineTo(t*.42,t),n.lineTo(t*.36,t),n.closePath(),n.fill()},1,1)}function Rm(){return mo("rim",256,(n,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,t,t),n.fillStyle="#7f858c";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()},1,1)}var eu={};function Rs(n,t,e,i){if(eu[n])return eu[n];let s=new Ee(i());return s.wrapS=s.wrapT=_n,s.repeat.set(t,e),s.anisotropy=16,eu[n]=s,s}function go(n,t){let e=document.createElement("canvas");return e.width=e.height=n,t(e.getContext("2d"),n),e}function Cm(n){let t=n.width,e=n.getContext("2d").getImageData(0,0,t,t).data,i=new Float32Array(t*t);for(let s=0;s<t*t;s++)i[s]=e[s*4]/255;return i}function lc(n,t,e){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d"),r=s.createImageData(n,n),o=(a,c)=>t[(c+n)%n*n+(a+n)%n];for(let a=0;a<n;a++)for(let c=0;c<n;c++){let l=-(o(c+1,a)-o(c-1,a))*e,h=(o(c,a+1)-o(c,a-1))*e,f=Math.hypot(l,h,1),d=(a*n+c)*4;r.data[d]=(l/f*.5+.5)*255,r.data[d+1]=(h/f*.5+.5)*255,r.data[d+2]=(1/f*.5+.5)*255,r.data[d+3]=255}return s.putImageData(r,0,0),i}function SS(n,t,e,i){return go(n,s=>{let r=s.createImageData(n,n),o=i;for(let a=0;a<n*n;a++){o=o*16807%2147483647;let c=t+o/2147483647*(e-t);r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=c,r.data[a*4+3]=255}s.putImageData(r,0,0)})}function su(){return Rs("fabricNormal",6,6,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.25*Math.sin(2*Math.PI*16*i/128)+.25*Math.sin(2*Math.PI*16*e/128);return lc(128,t,2.5)})}function Pm(){return Rs("paintNormal",3,3,()=>{let n=go(256,(t,e)=>{t.fillStyle="#808080",t.fillRect(0,0,e,e);let i=11,s=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){let o=s()*e,a=s()*e,c=3+s()*5,l=t.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,"#ffffff"),l.addColorStop(1,"rgba(128,128,128,0)"),t.fillStyle=l,t.fillRect(o-c,a-c,c*2,c*2)}});return lc(256,Cm(n),.6)})}function Im(){return Rs("paintRough",3,3,()=>SS(256,215,255,23))}function Lm(){return Rs("rimMetal",1,1,()=>go(256,(n,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,t,t),n.fillStyle="#8a8a8a";for(let e=0;e<5;e++)n.save(),n.translate(t/2,t/2),n.rotate(e*Math.PI*2/5),n.fillRect(-t*.04,0,t*.08,t*.46),n.restore();n.beginPath(),n.arc(t/2,t/2,t*.09,0,Math.PI*2),n.fill()}))}function Dm(){return Rs("treadNormal",1,1,()=>{let t=new Float32Array(16384);for(let e=0;e<128;e++)for(let i=0;i<128;i++)t[e*128+i]=.5+.5*Math.sin(2*Math.PI*6*e/128);return lc(128,t,2)})}function ru(){return mo("lens",64,(n,t)=>{let e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"#202020"),e.addColorStop(.5,"#ffffff"),e.addColorStop(1,"#202020"),n.fillStyle=e,n.fillRect(0,0,t,t)},1,1)}var ou={stone:{S:128,rep:5,strength:1.4,dots:[900,2,7,31],rough:[200,255],metal:[255,255]},paint:{S:128,rep:3,strength:.6,dots:[1400,3,8,11],rough:[215,255],metal:[255,255]},metal:{S:128,rep:2,strength:.25,dots:[500,1,3,7],rough:[150,255],metal:[235,255]},glass:{S:128,rep:2,strength:.15,dots:[200,6,14,5],rough:[255,255],metal:[255,255]},foliage:{S:128,rep:4,strength:.9,dots:[700,2,5,19],rough:[230,255],metal:[255,255]},wood:{S:128,rep:2,strength:1.2,grain:!0,rough:[220,255],metal:[255,255]}},nu={};function wS(n,t,e,i,s){let r=go(n,o=>{o.fillStyle="#808080",o.fillRect(0,0,n,n);let a=s,c=()=>(a=a*16807%2147483647)/2147483647;for(let l=0;l<t;l++){let h=c()*n,f=c()*n,d=e+c()*(i-e),u=o.createRadialGradient(h,f,0,h,f,d);u.addColorStop(0,"#ffffff"),u.addColorStop(1,"rgba(128,128,128,0)"),o.fillStyle=u,o.fillRect(h-d,f-d,d*2,d*2)}});return Cm(r)}function bS(n){let t=new Float32Array(n*n);for(let e=0;e<n;e++)for(let i=0;i<n;i++)t[e*n+i]=.5+.5*Math.sin(2*Math.PI*(6*i/n+.12*Math.sin(2*Math.PI*2*e/n)));return t}function Um(n){if(!nu[n]){let t=ou[n];nu[n]=t.grain?bS(t.S):wS(t.S,...t.dots)}return nu[n]}function TS(n){let t=ou[n],e=t.S,i=Um(n);return go(e,s=>{let r=s.createImageData(e,e);for(let o=0;o<e*e;o++)r.data[o*4]=255,r.data[o*4+1]=t.rough[0]+(t.rough[1]-t.rough[0])*i[o],r.data[o*4+2]=t.metal[0]+(t.metal[1]-t.metal[0])*i[o],r.data[o*4+3]=255;s.putImageData(r,0,0)})}function AS(n){let t=ou[n];return{normal:Rs(`pbr-n-${n}`,t.rep,t.rep,()=>lc(t.S,Um(n),t.strength)),orm:Rs(`pbr-o-${n}`,t.rep,t.rep,()=>TS(n))}}function RS(n){let t=n.color,e=.2126*t.r+.7152*t.g+.0722*t.b;return n.metalness>=.4?"metal":n.emissive&&n.emissive.getHex()!==0||n.transparent||n.opacity<1||n.roughness<=.12?"glass":t.g>t.r*1.5&&t.g>t.b*1.5&&t.g>.04?"foliage":t.r>t.g*1.3&&t.g>t.b*1.1&&t.r>t.b*2.2&&e<.14?"wood":n.roughness<=.45?"paint":"stone"}function Sr(n){let t=new Set;n.traverse(e=>{let i=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of i){if(!s||t.has(s)||!s.isMeshStandardMaterial||(t.add(s),s.userData.keepChannels||s.normalMap||s.roughnessMap||s.metalnessMap))continue;let r=AS(RS(s));s.normalMap=r.normal,s.roughnessMap=r.orm,s.metalnessMap=r.orm,s.needsUpdate=!0}})}var au=26,Nm=8,cu=1.8,CS=2.8,uc=[12597547,2388387,15844367,1999945,8207512,14673641,2899536,15105570],PS=n=>new or({color:n,map:Tm(),normalMap:Pm(),normalScale:new yt(.3,.3),roughnessMap:Im(),roughness:.34,metalness:.15,clearcoat:1,clearcoatRoughness:.1}),IS=new ut({color:3822950,map:Am(),roughness:.08,metalness:.6}),LS=new ut({color:1381653,normalMap:Dm(),normalScale:new yt(.7,.7),roughness:.9}),DS=new ut({color:12107462,map:Rm(),metalnessMap:Lm(),roughness:.3,metalness:.8}),km=new ut({color:16774064,emissive:16773280,emissiveMap:ru(),emissiveIntensity:1.6}),US=new ut({color:7998476,emissive:16719904,emissiveMap:ru(),emissiveIntensity:1.1}),zm=new ut({color:2105376,roughness:.7}),hc=null;function Om(n,t,e){let i=t-2*e,s=new Sn(n,{depth:i,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:8,curveSegments:24});return s.translate(0,0,-i/2),s.rotateY(-Math.PI/2),s}function Gm(){if(hc)return hc;let n=new Ae;n.moveTo(-2.1,.36),n.lineTo(-2.1,.72),n.quadraticCurveTo(-2.1,.98,-1.8,1),n.lineTo(1.55,1),n.quadraticCurveTo(2.1,.94,2.1,.62),n.lineTo(2.1,.36),n.quadraticCurveTo(2.1,.22,1.96,.22),n.lineTo(-1.96,.22),n.quadraticCurveTo(-2.1,.22,-2.1,.36);let t=new Ae;return t.moveTo(-1.25,.94),t.quadraticCurveTo(-.95,1.5,-.5,1.52),t.lineTo(.45,1.52),t.quadraticCurveTo(.95,1.48,1.22,.94),t.lineTo(-1.25,.94),hc={body:Om(n,1.9,.08),cabin:Om(t,1.6,.08),tyre:(()=>{let e=new Te(.4,.4,.3,48);return e.rotateZ(Math.PI/2),e})(),rim:(()=>{let e=new Te(.22,.22,.32,36);return e.rotateZ(Math.PI/2),e})(),bumper:(()=>{let e=new _s(.11,1.5,8,24);return e.rotateZ(Math.PI/2),e})(),bar:(()=>{let e=new _s(.1,.9,8,24);return e.rotateZ(Math.PI/2),e})(),dome:new Rn(.15,28,20)},hc}var Vm=64,Fm=[[-.95,.4,-1.3],[.95,.4,-1.3],[-.95,.4,1.3],[.95,.4,1.3]],NS=[{geo:"tyre",mat:LS,at:Fm,scale:[1,1,1]},{geo:"rim",mat:DS,at:Fm,scale:[1,1,1]},{geo:"bumper",mat:zm,at:[[0,.36,2.12],[0,.36,-2.12]],scale:[1,1,1]},{geo:"dome",mat:zm,at:[[-.98,1.02,.5],[.98,1.02,.5]],scale:[.6,.8,1.3]},{geo:"dome",mat:km,at:[[-.62,.7,2.1],[.62,.7,2.1]],scale:[2,.6,.45]},{geo:"dome",mat:US,at:[[-.62,.74,-2.1],[.62,.74,-2.1]],scale:[2,.6,.45]}],xo=null;function zS(n){if(qn.carLampMat=km,xo)return;let t=Gm();xo=NS.map(e=>{let i=new de(t[e.geo],e.mat,Vm*e.at.length);i.instanceMatrix.setUsage(Ha),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,n.add(i);let s=e.at.map(([r,o,a])=>new re().compose(new D(r,o,a),new Pe,new D(...e.scale)));return{mesh:i,local:s}})}var Hm=new re,Bm=new re;function Wm(n){if(!xo)return;let t=Math.min(n.length,Vm);for(let e=0;e<t;e++){let i=n[e];i.g.updateMatrix(),Hm.copy(i.g.matrix);for(let s of xo){let r=s.local.length;for(let o=0;o<r;o++)Bm.multiplyMatrices(Hm,s.local[o]),s.mesh.setMatrixAt(e*r+o,Bm)}}for(let e of xo)e.mesh.count=t*e.local.length,e.mesh.instanceMatrix.needsUpdate=!0}function OS(n,t){let e=Gm(),i=new fn,s=(o,a,c,l,h,f=1,d=1,u=1)=>{let g=new Lt(o,a);return g.position.set(c,l,h),g.scale.set(f,d,u),g.castShadow=!0,g.receiveShadow=!0,i.add(g),g},r=PS(n);if(s(e.body,r,0,0,0),s(e.cabin,[IS,r],0,0,0),t){s(e.bar,new ut({color:16777215,roughness:.4}),0,1.6,-.1);let o=s(e.dome,new Ie({color:16722731}),-.35,1.68,-.1,1.2,.8,1.2),a=s(e.dome,new Ie({color:2845695}),.35,1.68,-.1,1.2,.8,1.2);i.userData.lights=[o,a]}return Sr(i),i}function lu(n,t,e,i,s,r){let o=t==="police";zS(n);let a=OS(o?1845299:r,o);n.add(a);let c={g:a,kind:t,x:e,z:i,h:s,v:0,hp:100,colour:r,fireCd:0,stuck:0,unstick:0,lane:0,flicker:0,p:null,s:0,dir:1,cruise:9,off:!1};return Cs(c),c}function Cs(n){n.g.position.set(n.x,ne(n.x,n.z),n.z),n.g.rotation.y=n.h}function Xm(n,t,e,i,s){e>0?n.v+=e*12*(1-Math.max(n.v,0)/au)*t:e<0?n.v>.5?n.v-=16*-e*t:n.v=Math.max(-Nm,n.v-6*-e*t):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),3*t),s&&(n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),14*t)),n.v=Math.max(-Nm,Math.min(au,n.v));let r=Math.min(1,Math.abs(n.v)/7)*(1-.4*Math.min(1,Math.abs(n.v)/au)),o=n.v<0?-1:1;n.h-=i*2.4*r*o*(s?1.5:1)*t,n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let a={x:n.x,z:n.z};bi(a,cu,0)&&(n.x=a.x,n.z=a.z,n.v*=.25)}function qm(n,t){for(let e of t){if(e===n)continue;let i=n.x-e.x,s=n.z-e.z,r=Math.hypot(i,s),o=cu*2-.4;if(r<o&&r>1e-6){let a=(o-r)/r;n.x+=i*a*.5,n.z+=s*a*.5,e.x-=i*a*.5,e.z-=s*a*.5,n.v*=.6}}}function hu(n,t,e){if(e.a===void 0)return n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1;let i=Math.cos(e.a),s=Math.sin(e.a),r=n-e.cx,o=t-e.cz;return Math.abs(r*i+o*s)<e.hu&&Math.abs(-r*s+o*i)<e.hv}function uu(n,t,e,i){for(let r=1;r<24;r++){let o=r/24,a=n+(e-n)*o,c=t+(i-t)*o;for(let l of Fn)if(l.h>1.5&&hu(a,c,l))return!0}return!1}function fu(n){let t=ze.L.pointOn(n.p,n.s),e=CS*n.dir,i=-t.tz*e,s=t.tx*e;n.x=t.x+i,n.z=t.z+s,n.h=Math.atan2(t.tx*n.dir,t.tz*n.dir)}function Ym(n,t,e,i){let s=ze.L;n.s+=n.dir*t;for(let r=0;r<4&&(n.s>n.p.len||n.s<0);r++){let o=n.s>n.p.len?1:-1,a=o>0?n.s-n.p.len:-n.s,c=o>0?n.p.b:n.p.a,l=s.nodes[c].out.filter(u=>u!==n.p.id);if(!l.length){n.dir=-n.dir,n.s=o>0?n.p.len-a:a;continue}let h=l[Math.floor(e()*l.length)];if(i){let u=1/0;for(let g of l){let x=s.pieces[g],p=x.a===c?s.nodes[x.b]:s.nodes[x.a],m=Math.hypot(p.x-i.x,p.z-i.z);m<u&&(u=m,h=g)}}let f=s.pieces[h],d=f.a===c?1:-1;n.p=f,n.dir=d,n.s=d>0?a:f.len-a}n.s=Math.max(0,Math.min(n.p.len,n.s)),fu(n)}function Zm(n,t,e,i){let s=!1;for(let o of e){if(o===n||o.p!==n.p||o.dir!==n.dir)continue;let a=(o.s-n.s)*n.dir;if(a>0&&a<9){s=!0;break}}let r=s?0:n.cruise;n.v+=Math.max(-10*t,Math.min(10*t,r-n.v)),Ym(n,n.v*t,i,null)}var FS=n=>Math.atan2(Math.sin(n),Math.cos(n));function $m(n,t,e,i,s){let r=e-n.x,o=i-n.z,a=Math.hypot(r,o);if(a<34&&!uu(n.x,n.z,e,i)){n.off=!0;let l=Math.atan2(r,o),h=FS(l-n.h);n.h+=Math.max(-2.5*t,Math.min(2.5*t,h));let f=a>10?14:0;n.v=f,n.x+=Math.sin(n.h)*f*t,n.z+=Math.cos(n.h)*f*t;let d={x:n.x,z:n.z};return bi(d,cu,0)&&(n.x=d.x,n.z=d.z),{shoot:a<34,d:a}}if(n.off||!n.p){let l=ze.L.nearestRoad(n.x,n.z);n.p=l.piece,n.s=l.s,n.off=!1;let h=ze.L.pointOn(n.p,n.s);n.dir=h.tx*Math.sin(n.h)+h.tz*Math.cos(n.h)>=0?1:-1}return n.cruise=15,n.v+=Math.max(-12*t,Math.min(12*t,n.cruise-n.v)),Ym(n,n.v*t,s,{x:e,z:i}),{shoot:!1,d:a}}function Jm(n,t,e,i,s,r){let o=ze.L;for(let a=0;a<t;a++){let c=o.pieces[Math.floor(r()*o.pieces.length)],l=r()*c.len,h=o.pointOn(c,l);if(Math.hypot(h.x-i,h.z-s)<60)continue;let f=lu(n,"traffic",h.x,h.z,0,uc[Math.floor(r()*uc.length)]);f.p=c,f.s=l,f.dir=r()<.5?1:-1,f.cruise=7+r()*5,fu(f),Cs(f),e.push(f)}}function Km(n,t,e,i,s,r){let o=ze.L,a=0;for(let c=s.filter(l=>l.kind==="police").length;c<i&&a<400;a++){let l=o.pieces[Math.floor(r()*o.pieces.length)],h=r()*l.len,f=o.pointOn(l,h),d=Math.hypot(f.x-t,f.z-e);if(d<60||d>80)continue;let u=lu(n,"police",f.x,f.z,0,0);u.p=l,u.s=h;let g=(t-f.x)*f.tx+(e-f.z)*f.tz;u.dir=g>=0?1:-1,u.cruise=15,fu(u),Cs(u),s.push(u),c++}}function jm(n,t,e,i){let s=ze.L;for(let r=0,o=0;r<t&&o<2e3;o++){let a=s.pieces[Math.floor(i()*s.pieces.length)];if(a.len<30)continue;let c=12+i()*(a.len-24),l=s.pointOn(a,c),f=(i()<.5?1:-1)*(a.w/2-1.8),d=l.x-l.tz*f,u=l.z+l.tx*f,g=lu(n,"parked",d,u,Math.atan2(l.tx,l.tz)+(i()<.5?0:Math.PI),uc[Math.floor(i()*uc.length)]);e.push(g),r++}}var HS=2,BS=20,Qm=1.9,kS=6.2,t0=60,GS=100,VS=[12597547,2719929,2600544,15844367,9323693,15528177,3426654,15105570],WS=[2899536,8359053,1976110,6111287,3754411],XS=[15843965,14724201,13010498,9262372,16767916],qS={w:.1,hgt:.125,d:.1,jaw:.2,chin:.02,nose:.02,brow:.01,face:{ve:.53,vc:.9,vch:.17,ucx:.5},hl:.05},YS={shoulder:.15,chest:.155,waist:.13,hip:.15,thigh:.072,arm:.046,depth:.7},ZS=.3,$S={1:{shirt:9215142,pants:2831426,skin:7029552,hair:1314316,hairStyle:"curly",sleeve:"short",head:{w:.098,hgt:.127,d:.1,jaw:.16,chin:.02,nose:.02,brow:.012,face:{ve:.52,vc:.93,vch:.12,ucx:.43},hl:.05},build:{shoulder:.15,chest:.145,waist:.12,hip:.14,thigh:.066,arm:.042,depth:.62}},2:{shirt:9313068,pants:9313068,skin:14262394,hair:1314832,hairStyle:"long",dress:"gown",sleeve:"short",head:{w:.092,hgt:.131,d:.096,jaw:.3,chin:.04,nose:.02,brow:.008,face:{ve:.46,vc:.9,vch:.13,ucx:.5},hl:.07},build:{shoulder:.14,chest:.14,waist:.105,hip:.145,thigh:.062,arm:.038,depth:.6}},3:{shirt:5909538,pants:5909538,skin:10250831,hair:854538,hairStyle:"longCurly",dress:"mini",sleeve:"short",head:{w:.108,hgt:.126,d:.104,jaw:.14,chin:.02,nose:.03,brow:.015,face:{ve:.52,vc:.86,vch:.2,ucx:.44},hl:.05},build:{shoulder:.17,chest:.18,waist:.16,hip:.2,thigh:.082,arm:.05,depth:.8}},4:{shirt:15790058,pants:3104670,skin:13209451,hair:1315860,hairStyle:"short",jacket:12565684,sleeve:"long",head:{w:.1,hgt:.13,d:.1,jaw:.3,chin:.04,nose:.03,brow:.018,face:{ve:.77,vc:.94,vch:.3,ucx:.3},hl:.075},build:{shoulder:.165,chest:.155,waist:.125,hip:.15,thigh:.072,arm:.046,depth:.66}}},JS=[1776411,3877404,8018486,2763306,12092939];function n0(n,t,e,i=0){let s=(r,o,a,c,l,h)=>Math.exp(-(((r-a)/l)**2+((o-c)/h)**2));for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=Math.max(0,-a),h=1-t.jaw*l*l,f=o*t.w*e*h,d=a*t.hgt*e,u=c*t.d*e*(1-.4*t.jaw*l*l);if(c>0&&(u+=c*(t.chin*s(o,a,0,-.85,.35,.22)+t.nose*s(o,a,0,-.15,.12,.3)+t.brow*s(o,a,0,.3,.5,.12))),i&&u>.02){let g=i*(1+.5*o*o),p=.9+.1*Math.min(1,Math.max(0,(d-(g-.03))/.05));f*=p,d*=p,u*=p}n.setXYZ(r,f,d,u)}n.needsUpdate=!0}function KS(n,t){return n>=.05?t.ve+(t.vc-t.ve)*(n-.05)/.95:t.ve+(t.ve-t.vch)*(n-.05)/1.05}function jS(n){let t=new Rn(1,84,56),e=t.attributes.position,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s);e.getZ(s)>-.02?(i[2*s]=n.face.ucx+ZS*r,i[2*s+1]=KS(o,n.face)):(i[2*s]=r<0?.02:.98,i[2*s+1]=.5)}return n0(e,n,1),t.setAttribute("uv",new Ge(i,2)),t.computeVertexNormals(),t}function QS(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=new Ee(i);r.colorSpace=ie;let o="#"+t.toString(16).padStart(6,"0");if((()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let c=h=>h*e,l=h=>(1-h)*e;s.fillStyle="#1b1b1b";for(let h of[.38,.62])s.beginPath(),s.ellipse(c(h),l(.53),e*.04,e*.025,0,0,Math.PI*2),s.fill();s.strokeStyle="#7a2e2e",s.lineWidth=e*.03,s.lineCap="round",s.beginPath(),s.arc(c(.5),l(.36),e*.1,.25,Math.PI-.25),s.stroke(),r.needsUpdate=!0})(),n){let c=new Image;c.onload=()=>{s.fillStyle=o,s.fillRect(0,0,e,e);let l=document.createElement("canvas");l.width=l.height=e;let h=l.getContext("2d");h.drawImage(c,0,0,e,e),h.globalCompositeOperation="destination-in";let f=h.createRadialGradient(e/2,e/2,e*.27,e/2,e/2,e*.45);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(.6,"rgba(0,0,0,0.85)"),f.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=f,h.fillRect(0,0,e,e),s.drawImage(l,0,0),r.needsUpdate=!0},c.onerror=()=>{},c.src=n}return r}function e0(n){let t=n.shoulder,e=n.chest,i=n.waist,s=n.hip;return[[0,.93],[s,.93],[s*1.03,.99],[i,1.07],[i*.98,1.13],[e,1.24],[e*1.02,1.33],[t,1.42],[t*.6,1.49],[0,1.5]].map(([r,o])=>new yt(r,o))}function du(n,t=null){let e={...qS,...n.head},i={...YS,...n.build},s=n.hairStyle||(n.long?n.curly?"longCurly":"long":n.curly?"curly":"short"),r=new fn,o=(L,z=.8)=>new ut({color:L,roughness:z}),a=L=>new ut({color:L,map:iu(),normalMap:su(),normalScale:new yt(.5,.5),roughness:.85}),c=(L,z,P,W,G,V)=>{let Y=new Lt(L,z);return Y.position.set(W,G,V),Y.castShadow=!0,(P||r).add(Y),Y},l=(L,z,P,W,G,V,Y,K,pt)=>{let j=c(new Rn(L,28,20),z,pt,P,W,G);return j.scale.set(V,Y,K),j},h=(L,z,P,W,G,V,Y)=>c(new _s(L,z,8,24),P,Y,W,G,V),f=o(n.skin),d=a(n.shirt),u=a(n.pants),g=o(n.hair,.55),x=o(1907997,.5),p=n.jacket!==void 0?a(n.jacket):d,m=i.hip*.6,v=new fn,_=new fn;if(v.position.set(-m,.92,0),_.position.set(m,.92,0),r.add(v,_),n.dress!=="gown"){let L=n.dress==="mini"?f:u;h(i.thigh,.6,L,0,-.42,0,v),h(i.thigh,.6,L,0,-.42,0,_)}if(l(.075,x,0,-.87,.04,.9,.6,1.7,v),l(.075,x,0,-.87,.04,.9,.6,1.7,_),n.dress||l(i.hip*1.02,u,0,.9,0,1,.75,i.depth*.9),c(new qi(e0(i),40),d,null,0,0,0).scale.z=i.depth,n.jacket!==void 0){let L=e0(i).slice(1,-2).map(z=>new yt(z.x*1.07+.01,z.y));c(new qi(L,40),p,null,0,0,0).scale.z=i.depth*1.06}c(new Te(.05,.055,.12,24),f,null,0,1.56,0);let E=i.hip/.15,A=new ut({color:n.shirt,map:iu(),normalMap:su(),normalScale:new yt(.5,.5),roughness:.75,side:we});if(n.dress==="mini"){let L=[[.15,.98],[.19,.9],[.23,.74],[.26,.6]].map(([z,P])=>new yt(z*E,P));c(new qi(L,40),A,null,0,0,0).scale.z=i.depth*1.02}else if(n.dress==="gown"){let L=[[.15,.98],[.19,.9],[.2,.8],[.25,.55],[.31,.3],[.36,.1],[.37,.05]].map(([z,P])=>new yt(z*E,P));c(new qi(L,40),A,null,0,0,0).scale.z=i.depth*1.02}let T=new fn;T.position.set(0,1.68,0),r.add(T);let M=new ut({map:QS(t,n.skin,t?512:256),roughness:.85,envMapIntensity:.3}),C=new Lt(jS(e),M);C.castShadow=!0,T.add(C),l(.026,f,-e.w-.002,0,0,.5,1,.8,T),l(.026,f,e.w+.002,0,0,.5,1,.8,T);let y=new Rn(1,72,48,0,Math.PI*2,0,Math.PI*.62);n0(y.attributes.position,e,1.07,e.hl),y.computeVertexNormals();let S=new Lt(y,g);if(S.castShadow=!0,T.add(S),s==="curly"||s==="longCurly"){let z=Math.PI*(3-Math.sqrt(5));for(let P=0;P<34;P++){let W=.3+P/34*1.85,G=P*z,V=Math.sin(W)*Math.cos(G),Y=Math.cos(W),K=Math.sin(W)*Math.sin(G);K>.15&&Y<.7||c(new Rn(.028+.005*(P%3),20,14),g,T,V*e.w*1.1,Y*e.hgt*1.08,K*e.d*1.1)}}if(s==="long"&&h(.072,.5,g,0,-.3,-.1,T),s==="longCurly")for(let L=0;L<9;L++)for(let z of[-1,1])c(new Rn(.046,20,14),g,T,z*.07,-.08-L*.042,-.1-L%2*.02);let N=i.shoulder+.035,X=new fn,Q=new fn;X.position.set(-N,1.42,0),Q.position.set(N,1.42,0),r.add(X,Q);for(let L of[X,Q])l(i.arm+.012,p,0,0,0,1,1,1,L),n.sleeve==="short"?(h(i.arm+.012,.12,p,0,-.1,0,L),h(i.arm,.3,f,0,-.31,0,L)):h(i.arm+.008,.42,p,0,-.27,0,L),l(i.arm+.004,f,0,-.52,.01,.85,1.1,.7,L);return r.userData={legL:v,legR:_,armL:X,armR:Q,head:T},Sr(r),r}function i0(n,t,e){let i=Yn(777),s=u=>u[Math.floor(i()*u.length)],r=[];function o(u,g,x,p){let m=ze.L.pointOn(u,g),v=x*(u.w/2+HS);return{x:m.x-m.tz*v,z:m.z+m.tx*v,pc:u,s:g,side:x,dir:p}}function a(u,g,x){let p=ze.L;for(let m=0;m<40;m++){let v=p.pieces[Math.floor(i()*p.pieces.length)],_=i()*v.len,E=p.pointOn(v,_);if(Math.hypot(E.x-u,E.z-g)>=x)return o(v,_,i()<.5?-1:1,i()<.5?-1:1)}return o(p.pieces[0],0,1,1)}function c(u,g){if(u.s+=u.dir*g,u.s<0||u.s>u.pc.len){let p=u.s>u.pc.len?1:-1,m=p>0?u.s-u.pc.len:-u.s,v=ze.L.next(u.pc,p,i);u.pc=v.piece,u.dir=v.dir,u.s=v.dir>0?m:v.piece.len-m}u.s=Math.max(0,Math.min(u.pc.len,u.s));let x=o(u.pc,u.s,u.side,u.dir);u.x=x.x,u.z=x.z}function l(u,g){u.x=g.x,u.z=g.z,u.pc=g.pc,u.s=g.s,u.side=g.side,u.dir=g.dir,u.hp=u.friend?GS:t0,u.alive=!0,u.state="walk",u.timer=8+i()*12,u.fall=0,u.root.visible=!0,u.root.rotation.x=0,u.root.position.set(u.x,ne(u.x,u.z),u.z)}function h(u,g,x,p){let m=ze.L;for(let v=0;v<60;v++){let _=i()*Math.PI*2,E=x+i()*(p-x),A=m.nearestRoad(u+Math.cos(_)*E,g+Math.sin(_)*E);if(!A)continue;let T=o(A.piece,A.s,i()<.5?-1:1,i()<.5?-1:1);if(!m.inside(T.x,T.z,3))continue;let M=Math.hypot(T.x-u,T.z-g);if(M>=x&&M<=p&&!uu(T.x,T.z,u,g))return T}return a(u,g,x)}function f(u,g){let x=s(XS),p=g?t[u]:null,m=i(),v=g?$S[u]:{shirt:s(VS),pants:s(WS),skin:x,hair:s(JS),hairStyle:m<.3?"long":m<.55?"curly":"short",sleeve:i()<.5?"short":"long",build:{shoulder:.13+i()*.04,chest:.135+i()*.04,waist:.1+i()*.04,hip:.13+i()*.04,thigh:.06+i()*.02,arm:.04+i()*.01,depth:.6+i()*.15}},_=du(v,p);g||_.scale.setScalar(.9+i()*.12),n.add(_);let E={root:_,friend:g,idx:u,name:g?e[u]:null,speed:g?Qm+.2:Qm+i()*.4,phase:i()*6};return l(E,a(0,0,0)),r.push(E),E}for(let u=1;u<5;u++)f(u,!0);for(let u=0;u<BS;u++)f(-1,!1);function d(u,g,x){l(u,a(g,x,70))}return{list:r,update(u,g,x){for(let p of r){if(!p.alive){p.fall=Math.min(1,p.fall+u*2.5),p.root.rotation.x=-Math.PI/2*p.fall,p.root.position.y=ne(p.x,p.z)+.2*p.fall,p.timer-=u,p.timer<=0&&d(p,g,x);continue}if(p.moving=!0,p.state==="follow"){let E=g-p.x,A=x-p.z,T=Math.hypot(E,A);if(p.fT=(p.fT||0)+u,p.fT>3){if(p.fBestD!==void 0&&T>p.fBestD-1&&T>2.5||T>30){let C=h(g,x,12,22);p.x=C.x,p.z=C.z,p.pc=C.pc,p.s=C.s,p.side=C.side,p.dir=C.dir,E=g-p.x,A=x-p.z,T=Math.hypot(E,A)}p.fBestD=T,p.fT=0}if(p.moving=T>2.5,p.moving){let M=Math.min((T>8?6:3.4)*u,T);p.x+=E/T*M,p.z+=A/T*M}p.root.rotation.y=Math.atan2(E,A)}else if(p.state==="flee"){let E=p.x-g,A=p.z-x,T=Math.hypot(E,A)||1,M=kS*u;p.x+=E/T*M,p.z+=A/T*M,p.root.rotation.y=Math.atan2(E,A),p.timer-=u,p.timer<=0&&d(p,g,x)}else{p.timer-=u,p.timer<=0&&(p.dir=-p.dir,p.timer=8+i()*12),c(p,p.speed*u);let E=ze.L.pointOn(p.pc,p.s);p.root.rotation.y=Math.atan2(E.tx*p.dir,E.tz*p.dir)}bi(p,.35,0)&&p.state==="walk"&&(p.dir=-p.dir),p.root.position.set(p.x,ne(p.x,p.z),p.z),p.phase+=u*p.speed*6;let v=p.root.userData,_=Math.sin(p.phase)*.6*(p.moving?1:0);v.legL.rotation.x=_,v.legR.rotation.x=-_,v.armL.rotation.x=-_*.7,v.armR.rotation.x=_*.7}},witnesses(u,g,x){let p=0;for(let m of r)!m.alive||m.state==="flee"||m.state==="follow"||Math.hypot(m.x-u,m.z-g)<=x&&(m.state="flee",m.timer=12,p++);return p},runOver(u,g,x,p=!1){let m=0;for(let v of r)v.alive&&(v.state==="follow"&&p||Math.hypot(v.x-u,v.z-g)<x+.4&&(v.alive=!1,v.hp=0,v.fall=0,v.timer=14,m++));return m},shoot(u,g,x,p,m,v,_){let E=null;for(let A of r){if(!A.alive)continue;let T=ne(A.x,A.z),M=T+1,C=A.x-u,y=M-g,S=A.z-x,N=C*p+y*m+S*v;if(N<0||N>_)continue;let X=u+p*N-A.x,Q=g+m*N-M,L=x+v*N-A.z;if(Math.hypot(X,Q,L)>.5)continue;let P=g+m*N>T+1.4;(!E||N<E.dist)&&(E={person:A,dist:N,head:P})}return E},hurt(u,g,x){return u.alive?(u.hp-=x?t0*3:g,u.hp<=0?(u.alive=!1,u.hp=0,u.fall=0,u.timer=14,!0):(u.state="flee",u.timer=12,!1)):!1},callFriend(u,g,x){let p=r.find(m=>m.friend&&m.idx===u);if(!p||!p.alive)return!1;if(p.state!=="follow"){let m=h(g,x,30,50);p.x=m.x,p.z=m.z,p.pc=m.pc,p.s=m.s,p.side=m.side,p.dir=m.dir,p.state="follow",p.fBestD=void 0,p.fT=0}return!0},dismissAll(){for(let u of r)u.friend&&u.state==="follow"&&(u.state="walk",u.timer=10)}}}var s0=260,r0=[12038307,10985876,12894131,10395809,11837316,9279649,13814459,8358033,11055800];function o0(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d");i.fillStyle=n,i.fillRect(0,0,64,64),i.fillStyle=t;for(let r=4;r<64;r+=8)for(let o=3;o<64;o+=8)i.fillRect(o,r,4,4);let s=new Ee(e);return s.colorSpace=ie,s}function a0(n){let t=Yn(90817),e=new Qt(1,1,1),i=[];for(let u=0;u<s0;u++){let g=u/s0*Math.PI*2+(t()-.5)*.03,x=465+t()*70+12*Math.sin(g*3),p=Math.cos(g)*x,m=Math.sin(g)*x,v=16+t()*30,_=14+t()*26,E=12+t()*t()*60;t()<.12&&(E=60+t()*50),t()<.03&&(E=120+t()*60);let A=-g+(t()-.5)*.4,T=r0[Math.floor(t()*r0.length)],M=E>40&&t()<.35,C=E>25&&t()<.45,y=E>60&&t()<.5,S=3+t()*5,N=8+t()*14;i.push({x:p,z:m,w:v,d:_,h:E,turn:A,colour:T,glassy:M,crown:C,spire:y,ch:S,sh:N,base:ne(p,m)-1})}let s=new ut({map:o0("#ffffff","rgba(40,56,72,0.55)"),roughness:.85,fog:!0}),r=new ut({map:o0("#6f96ad","rgba(205,225,235,0.55)"),roughness:.3,metalness:.2,fog:!0}),o=new ut({color:14275525,roughness:.8,fog:!0}),a=new ut({color:5857386,roughness:.5,metalness:.4,fog:!0}),c=new Pe,l=new re,h=new D(0,1,0),f=(u,g,x,p,m)=>{if(!u.length)return null;let v=new de(e,g,u.length);return v.name=m,v.castShadow=!1,v.receiveShadow=!1,u.forEach((_,E)=>{let[A,T]=x(_);c.setFromAxisAngle(h,_.turn),l.compose(A,c,T),v.setMatrixAt(E,l),p&&v.setColorAt(E,new zt(p(_)))}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v),v},d=D;return f(i.filter(u=>!u.glassy),s,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],u=>u.colour,"skyline"),f(i.filter(u=>u.glassy),r,u=>[new d(u.x,u.base+u.h/2,u.z),new d(u.w,u.h,u.d)],null,"skyline-glass"),f(i.filter(u=>u.crown),o,u=>[new d(u.x,u.base+u.h+u.ch/2,u.z),new d(u.w*.6,u.ch,u.d*.6)],null,"skyline-crown"),f(i.filter(u=>u.spire),a,u=>[new d(u.x,u.base+u.h+(u.crown?u.ch:0)+u.sh/2,u.z),new d(.5,u.sh,.5)],null,"skyline-spire"),n.getObjectByName("skyline")}var fc=new Set,Ti=new Set,wn={sx:0,sy:0,fire:!1,jump:!1,run:!1},pu=0,mu=0;window.addEventListener("keydown",n=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),fc.add(n.code),!n.repeat&&(n.code==="KeyE"&&Ti.add("act"),n.code==="KeyR"&&Ti.add("reload"),n.code==="KeyQ"&&Ti.add("phone"),n.code==="Space"&&Ti.add("jump"))});window.addEventListener("keyup",n=>fc.delete(n.code));window.addEventListener("blur",()=>fc.clear());function c0(){let n=i=>fc.has(i),t=Math.max(-1,Math.min(1,(n("KeyD")?1:0)-(n("KeyA")?1:0)+wn.sx)),e=Math.max(-1,Math.min(1,(n("KeyW")?1:0)-(n("KeyS")?1:0)+wn.sy));return{sx:t,sy:e,turn:(n("ArrowRight")?1:0)-(n("ArrowLeft")?1:0),tilt:(n("ArrowDown")?1:0)-(n("ArrowUp")?1:0),fire:n("KeyF")||wn.fire,brake:n("Space")||wn.jump,run:n("ShiftLeft")||n("ShiftRight")||wn.run}}function wr(n){return Ti.has(n)?(Ti.delete(n),!0):!1}function gu(){let n={dx:pu,dy:mu};return pu=0,mu=0,n}var _o=(n,t,e)=>{n.addEventListener("pointerdown",s=>{s.preventDefault(),n.classList.add("on"),t();try{n.setPointerCapture(s.pointerId)}catch(r){}});let i=s=>{s.preventDefault(),n.classList.remove("on"),e()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)};function l0(){let n=t=>document.getElementById(t);_o(n("btn-fire"),()=>{wn.fire=!0},()=>{wn.fire=!1}),_o(n("btn-jump"),()=>{wn.jump=!0,Ti.add("jump")},()=>{wn.jump=!1}),_o(n("btn-run"),()=>{wn.run=!0},()=>{wn.run=!1}),_o(n("btn-act"),()=>{Ti.add("act")},()=>{}),_o(n("btn-reload"),()=>{Ti.add("reload")},()=>{})}function h0(n,t){let i=null,s=0,r=0,o=c=>{if(c.pointerId!==i)return;let l=c.clientX-s,h=c.clientY-r,f=Math.hypot(l,h),d=f>55?55/f:1;l*=d,h*=d,t.style.transform=`translate(${l}px, ${h}px)`,wn.sx=l/55,wn.sy=-h/55};n.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId;let l=n.getBoundingClientRect();s=l.left+l.width/2,r=l.top+l.height/2,o(c);try{n.setPointerCapture(i)}catch(h){}}),n.addEventListener("pointermove",o);let a=c=>{c.pointerId===i&&(i=null,wn.sx=0,wn.sy=0,t.style.transform="translate(0px, 0px)")};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}function u0(n,t){let e=null;n.addEventListener("pointerdown",i=>{let s=performance.now();e&&s-e.t<350&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<30?(e=null,t()):e={t:s,x:i.clientX,y:i.clientY}})}function f0(n){let t=null,e=0,i=0;n.addEventListener("pointerdown",r=>{r.preventDefault(),t=r.pointerId,e=r.clientX,i=r.clientY;try{n.setPointerCapture(t)}catch(o){}}),n.addEventListener("pointermove",r=>{r.pointerId===t&&(pu+=r.clientX-e,mu+=r.clientY-i,e=r.clientX,i=r.clientY)});let s=r=>{r.pointerId===t&&(t=null)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var dc=70;function d0(n){let t=n.getContext("2d"),e=n.width,i=e/2,s=i/dc;return function(o,a,c){t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,i-1,0,Math.PI*2),t.clip(),t.fillStyle="#20252b",t.fillRect(0,0,e,e);let l=[Math.sin(o.camYaw),Math.cos(o.camYaw)],h=[-Math.cos(o.camYaw),Math.sin(o.camYaw)];t.setTransform(s*h[0],-s*l[0],s*h[1],-s*l[1],i,i),t.translate(-o.x,-o.z);let f=dc+12,d=ze.L;t.lineCap="butt",t.lineJoin="round";for(let u of["road","centre"])for(let g of d.pieces){let x=g.pts[0];if(!(Math.abs(x.x-o.x)>f+g.len&&Math.abs(x.z-o.z)>f+g.len)){if(u==="road")t.strokeStyle="#3b3f45",t.lineWidth=g.w;else{if(g.cls!=="avenue")continue;t.strokeStyle="#f2d24a",t.lineWidth=.35}t.beginPath(),t.moveTo(g.pts[0].x,g.pts[0].z);for(let p=1;p<g.pts.length;p++)t.lineTo(g.pts[p].x,g.pts[p].z);t.stroke()}}for(let u of Fn)if(u.a===void 0){if(Math.abs(u.x0-o.x)>f+30||Math.abs(u.z0-o.z)>f+30)continue;t.fillStyle=u.h===en.h?"#f4f4f4":"#7b838c",t.fillRect(u.x0,u.z0,u.x1-u.x0,u.z1-u.z0)}else{if(Math.abs(u.cx-o.x)>f+30||Math.abs(u.cz-o.z)>f+30)continue;t.save(),t.translate(u.cx,u.cz),t.rotate(u.a),t.fillStyle=u.h===en.h?"#f4f4f4":"#7b838c",t.fillRect(-u.hu,-u.hv,u.hu*2,u.hv*2),t.restore()}for(let u of a)Math.hypot(u.x-o.x,u.z-o.z)>dc+10||(t.save(),t.translate(u.x,u.z),t.rotate(-u.h),t.fillStyle=u.kind==="player"?"#52e07a":u.kind==="police"?"#ff4d4d":"#b0b8c0",t.fillRect(-1,-2.2,2,4.4),t.restore());for(let u of c)u.alive&&(Math.hypot(u.x-o.x,u.z-o.z)>dc+10||(t.fillStyle=u.friend?"#5aa0ff":"#e2e7ec",t.beginPath(),t.arc(u.x,u.z,1.1,0,Math.PI*2),t.fill()));t.restore(),t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(45,212,255,0.8)",t.lineWidth=2,t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(i,i-9),t.lineTo(i+6,i+6),t.lineTo(i-6,i+6),t.closePath(),t.fill()}}var tw=2,p0=3.5,m0=1.1,ew=10,Zn={off:"#171c21",ground:"#20252b",edge:"#4a5560",society:"#26372c",road:"#3b3f45",avenue:"#f2d24a",tree:"#2f5a3a",low:"#6b737b",mid:"#7f8891",tall:"#98a2ab",hospital:"#f4f4f4"};function g0(n,t){n.beginPath(),t.forEach((e,i)=>i?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.stroke()}function nw(){let n=ze.L.bounds,t=12,e=n.x0-t,i=n.z0-t,s=n.x1-n.x0+2*t,r=n.z1-n.z0+2*t,o=Math.min(tw,2048/Math.max(s,r)),a=document.createElement("canvas");a.width=Math.ceil(s*o),a.height=Math.ceil(r*o);let c=a.getContext("2d");c.setTransform(o,0,0,o,-e*o,-i*o),c.lineJoin="round",c.fillStyle=Zn.off,c.fillRect(e,i,s,r),c.beginPath(),ze.L.outline.forEach((f,d)=>d?c.lineTo(f.x,f.z):c.moveTo(f.x,f.z)),c.closePath(),c.fillStyle=Zn.ground,c.fill(),c.lineWidth=2,c.strokeStyle=Zn.edge,c.stroke();let l=so;c.fillStyle=Zn.society,c.fillRect(l.x0,l.z0,l.x1-l.x0,l.z1-l.z0),c.lineCap="butt";let h=ze.L.pieces;c.strokeStyle=Zn.road;for(let f of h)c.lineWidth=f.w,g0(c,f.pts);c.strokeStyle=Zn.avenue,c.lineWidth=.4;for(let f of h)f.cls==="avenue"&&g0(c,f.pts);c.fillStyle=Zn.tree;for(let f of Xn)c.beginPath(),c.arc(f.x,f.z,Math.max(1.8,f.r*2.4),0,Math.PI*2),c.fill();for(let f of Fn)c.fillStyle=f.h===en.h?Zn.hospital:f.h>=40?Zn.tall:f.h>=12?Zn.mid:Zn.low,f.a===void 0?c.fillRect(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0):(c.save(),c.translate(f.cx,f.cz),c.rotate(f.a),c.fillRect(-f.hu,-f.hv,f.hu*2,f.hv*2),c.restore());return{canvas:a,X0:e,Z0:i,Wm:s,Hm:r}}function x0(n,t,e=()=>{}){let i=t.getContext("2d"),s={cx:0,cz:0,z:m0},r=new Map,o=n.querySelector("#fm-hint"),a=n.querySelector("#fm-sel"),c=null,l=!1,h=1,f=1,d=1,u=.2,g=null,x=0,p=null,m=null;function v(){d=Math.min(window.devicePixelRatio||1,2),h=window.innerWidth,f=window.innerHeight,t.width=Math.round(h*d),t.height=Math.round(f*d),c&&(u=Math.min(h/c.Wm,f/c.Hm)*.95)}function _(){let P=ze.L.bounds;s.cx=Math.min(P.x1,Math.max(P.x0,s.cx)),s.cz=Math.min(P.z1,Math.max(P.z0,s.cz))}function E(P,W,G){let V=Math.min(p0,Math.max(u,P)),Y=s.cx+(W-h/2)/s.z,K=s.cz+(G-f/2)/s.z;s.z=V,s.cx=Y-(W-h/2)/V,s.cz=K-(G-f/2)/V,_()}let A=P=>{let W=t.getBoundingClientRect();return{x:P.clientX-W.left,y:P.clientY-W.top}};function T(){let[P,W]=[...r.values()];return{d:Math.hypot(P.x-W.x,P.y-W.y),x:(P.x+W.x)/2,y:(P.y+W.y)/2}}function M(){o.classList.toggle("hidden",!!p),a.classList.toggle("hidden",!p)}function C(P){p={x:s.cx+(P.x-h/2)/s.z,z:s.cz+(P.y-f/2)/s.z},M()}function y(){p=null,M()}M(),t.addEventListener("pointerdown",P=>{try{t.setPointerCapture(P.pointerId)}catch(G){}let W=A(P);r.set(P.pointerId,W),r.size===1?m={id:P.pointerId,x:W.x,y:W.y,moved:!1}:m&&(m.moved=!0),r.size===2&&(x=T().d)}),t.addEventListener("pointermove",P=>{let W=r.get(P.pointerId);if(!W)return;let G=A(P);if(r.set(P.pointerId,G),m&&m.id===P.pointerId&&Math.hypot(G.x-m.x,G.y-m.y)>ew&&(m.moved=!0),r.size===1)s.cx-=(G.x-W.x)/s.z,s.cz-=(G.y-W.y)/s.z,_();else if(r.size===2){let V=T();x>0&&V.d>0&&E(s.z*V.d/x,V.x,V.y),x=V.d}});let S=(P,W)=>{let G=W&&m&&m.id===P.pointerId&&!m.moved&&r.size===1;r.delete(P.pointerId),x=r.size===2?T().d:0,r.size===0&&(m=null),G&&C(A(P))};t.addEventListener("pointerup",P=>S(P,!0)),t.addEventListener("pointercancel",P=>S(P,!1)),t.addEventListener("wheel",P=>{P.preventDefault();let W=A(P);E(s.z*(P.deltaY<0?1.15:1/1.15),W.x,W.y)},{passive:!1});function N(P){c||(c=nw()),g=P,v(),s.z=Math.min(p0,Math.max(u,m0)),s.cx=P.x,s.cz=P.z,_(),y(),l=!0,n.classList.remove("hidden")}function X(){l=!1,r.clear(),m=null,y(),n.classList.add("hidden")}n.querySelector("#fm-close").addEventListener("click",X),n.querySelector("#fm-in").addEventListener("click",()=>E(s.z*1.5,h/2,f/2)),n.querySelector("#fm-out").addEventListener("click",()=>E(s.z/1.5,h/2,f/2)),n.querySelector("#fm-me").addEventListener("click",()=>{g&&(s.cx=g.x,s.cz=g.z,_())}),n.querySelector("#fm-cancel").addEventListener("click",y),n.querySelector("#fm-tp").addEventListener("click",()=>{if(!p)return;let P=p;X(),e(P.x,P.z)}),window.addEventListener("keydown",P=>{l&&P.code==="Escape"&&X()}),window.addEventListener("resize",()=>{l&&(v(),_())});function Q(P,W,G,V,Y){P.lineWidth=3,P.strokeStyle="rgba(5,8,11,0.9)",P.strokeText(W,G,V),P.fillStyle=Y,P.fillText(W,G,V)}function L(P,W,G,V,Y){P.beginPath(),P.arc(W,G,V,0,Math.PI*2),P.fillStyle=Y,P.fill(),P.lineWidth=1.5,P.strokeStyle="#05080b",P.stroke()}function z(P,W,G){if(!l||!c)return;let V=s.z,Y=Mt=>h/2+(Mt-s.cx)*V,K=Mt=>f/2+(Mt-s.cz)*V;i.setTransform(d,0,0,d,0,0),i.fillStyle=Zn.off,i.fillRect(0,0,h,f),i.setTransform(d*V,0,0,d*V,d*(h/2-s.cx*V),d*(f/2-s.cz*V)),i.imageSmoothingEnabled=!0,i.drawImage(c.canvas,c.X0,c.Z0,c.Wm,c.Hm),i.setTransform(d,0,0,d,0,0),i.font="bold 12px monospace",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";let pt=so;Q(i,"SOCIETY",Y((pt.x0+pt.x1)/2),K((pt.z0+pt.z1)/2),"#7ff0a6"),Q(i,"HOSPITAL",Y(en.x),K(en.z)-18,"#ffffff");for(let Mt of W)Mt.kind==="police"&&L(i,Y(Mt.x),K(Mt.z),4.5,"#ff4d4d");for(let Mt of G)Mt.alive&&Mt.friend&&L(i,Y(Mt.x),K(Mt.z),4,"#5aa0ff");if(p){let Mt=Y(p.x),At=K(p.z);i.strokeStyle="#ffd166",i.lineWidth=2.5,i.beginPath(),i.arc(Mt,At,11,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(Mt-19,At),i.lineTo(Mt-7,At),i.moveTo(Mt+7,At),i.lineTo(Mt+19,At),i.moveTo(Mt,At-19),i.lineTo(Mt,At-7),i.moveTo(Mt,At+7),i.lineTo(Mt,At+19),i.stroke(),Q(i,Math.round(Math.hypot(p.x-P.x,p.z-P.z))+" m",Mt,At-28,"#ffd166")}let j=Y(P.x),ct=K(P.z),vt=Math.sin(P.camYaw),St=Math.cos(P.camYaw);i.beginPath(),i.arc(j,ct,16,0,Math.PI*2),i.fillStyle="rgba(45,212,255,0.25)",i.fill(),i.save(),i.translate(j,ct),i.rotate(Math.atan2(St,vt)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,7),i.lineTo(-4,0),i.lineTo(-7,-7),i.closePath(),i.fillStyle="#ffffff",i.strokeStyle="#05080b",i.lineWidth=2,i.fill(),i.stroke(),i.restore()}return{open:N,close:X,isOpen:()=>l,draw:z,state:()=>({open:l,cx:s.cx,cz:s.cz,z:s.z,zMin:u,sel:p})}}var pc=class extends rr{constructor(t=null){super();let e=new Qt;e.deleteAttribute("uv");let i=new ut({side:Ye}),s=new ut,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new Es(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Lt(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Lt(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Lt(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Lt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let f=new Lt(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new Lt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let u=new Lt(e,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let g=new Lt(e,br(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Lt(e,br(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Lt(e,br(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Lt(e,br(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let v=new Lt(e,br(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let _=new Lt(e,br(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function br(n){let t=new Ie;return t.color.setScalar(n),t}function _0({contacts:n,faces:t,onCall:e,onDone:i}){let s=v=>document.getElementById(v),r=s("phone"),o=s("ph-list"),a=s("ph-call"),c=s("ph-who"),l=s("ph-status"),h=null,f=0,d=null,u=!1;for(let v of n){let _=document.createElement("div");_.className="ph-row";let E=document.createElement("div");E.className="ph-av",t[v.idx]?E.style.backgroundImage=`url("${t[v.idx]}")`:E.textContent=v.name[0];let A=document.createElement("div");A.className="ph-name",A.textContent=v.name;let T=document.createElement("button");T.className="ph-call-btn",T.textContent="CALL",T.addEventListener("click",()=>p(v)),_.append(E,A,T),o.appendChild(_)}function g(){h=null,d=null,a.classList.add("hidden"),o.classList.remove("hidden")}function x(v,_){o.classList.add("hidden"),a.classList.remove("hidden"),c.textContent=v.name,l.textContent=_}function p(v){h||(d=v,h="ringing",f=0,x(v,"Calling..."))}function m(v){if(h){if(f+=v,h==="ringing"&&f>2.2)u=!!e(d.idx),h="talk",f=0,l.textContent=u?'"'+d.line+'"':d.name+" is not picking up";else if(h==="talk"&&f>2.6){let _=d.name;g(),r.classList.add("hidden"),i(_,u)}}}return{update:m,open(){r.classList.remove("hidden")},close(){r.classList.add("hidden")},toggle(){r.classList.toggle("hidden")},hangUp(){h&&g()},isCalling(){return!!h},bind(){s("ph-close").addEventListener("click",()=>r.classList.add("hidden")),s("ph-end").addEventListener("click",()=>g())}}}var v0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iw=new sr(-1,1,1,-1,0,1),xu=class extends ye{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},sw=new xu,Ai=class{constructor(t){this._mesh=new Lt(sw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mc=class extends Hn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mi.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ai(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var vo=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},gc=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mc(v0),this.copyPass.material.blending=ri,this.clock=new za}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vo!==void 0&&(o instanceof vo?i=!0:o instanceof gc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _c=class extends Hn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var y0={name:"AfterimageShader",uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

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

		}`};var vc=class extends Hn{constructor(t=.96){super(),this.shader=y0,this.uniforms=Mi.clone(this.shader.uniforms),this.uniforms.damp.value=t,this.textureComp=new ln(window.innerWidth,window.innerHeight,{magFilter:qe,type:An}),this.textureOld=new ln(window.innerWidth,window.innerHeight,{magFilter:qe,type:An}),this.compFsMaterial=new je({uniforms:this.uniforms,vertexShader:this.shader.vertexShader,fragmentShader:this.shader.fragmentShader}),this.compFsQuad=new Ai(this.compFsMaterial),this.copyFsMaterial=new Ie,this.copyFsQuad=new Ai(this.copyFsMaterial)}render(t,e,i){this.uniforms.tOld.value=this.textureOld.texture,this.uniforms.tNew.value=i.texture,t.setRenderTarget(this.textureComp),this.compFsQuad.render(t),this.copyFsQuad.material.map=this.textureComp.texture,this.renderToScreen?(t.setRenderTarget(null),this.copyFsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.copyFsQuad.render(t));let s=this.textureOld;this.textureOld=this.textureComp,this.textureComp=s}setSize(t,e){this.textureComp.setSize(t,e),this.textureOld.setSize(t,e)}dispose(){this.textureComp.dispose(),this.textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this.compFsQuad.dispose(),this.copyFsQuad.dispose()}};var M0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yc=class extends Hn{constructor(){super();let t=M0;this.uniforms=Mi.clone(t.uniforms),this.material=new La({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ai(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ch&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function E0(n,t,e){let i=new ln(1,1,{samples:4,type:An}),s=new xc(n,i);s.setPixelRatio(n.getPixelRatio()),s.addPass(new _c(t,e));let r=new vc(0);s.addPass(r),s.addPass(new yc);let o=0;return{setSize(a,c){s.setPixelRatio(n.getPixelRatio()),s.setSize(a,c)},setAmount(a){o=a,r.uniforms.damp.value=a},render(){o>0?s.render():n.render(t,e)}}}var Cn=null,Ri=null,_u=null,S0=!1,Tr=!1,yo=null,Mo=null,w0=.7;function Eo(){if(Cn)return Cn;if(S0)return null;S0=!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Cn=new n}catch(e){return null}Ri=Cn.createGain(),Ri.gain.value=Tr?0:w0,Ri.connect(Cn.destination),_u=Cn.createBuffer(1,Math.floor(Cn.sampleRate*.6),Cn.sampleRate);let t=_u.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return Cn}document.addEventListener("visibilitychange",()=>{Cn&&(document.hidden?Cn.suspend().catch(()=>{}):Cn.resume().catch(()=>{}))});function Mc(){let n=Eo();n&&n.state==="suspended"&&n.resume().catch(()=>{})}function So(n,t,e,i,s){let r=Eo();if(!r)return;let o=r.currentTime,a=r.createOscillator(),c=r.createGain();a.type=n,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+i),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+i),a.connect(c),c.connect(Ri),a.start(o),a.stop(o+i+.02)}function vu(n,t,e){let i=Eo();if(!i)return;let s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter(),a=i.createGain();r.buffer=_u,o.type="lowpass",o.frequency.value=n,a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(Ri),r.start(s,Math.random()*.2),r.stop(s+t+.02)}function yu(n=1){vu(2200,.12,.5*n),So("sine",160,45,.18,.7*n)}function b0(){So("sine",140,40,.3,.8),vu(500,.15,.25)}function T0(){So("triangle",700,1300,.14,.18)}function A0(){vu(700,.45,.6),So("sine",90,30,.35,.6)}function Mu(n){So("square",n?520:780,n?780:520,.06,.1)}function wo(n){let t=Eo();if(t){if(n&&!yo){let e=t.createOscillator(),i=t.createOscillator(),s=t.createGain(),r=t.createGain();e.type="triangle",e.frequency.value=820,i.frequency.value=.9,s.gain.value=240,i.connect(s),s.connect(e.frequency),r.gain.value=.06,e.connect(r),r.connect(Ri),e.start(),i.start(),yo={o:e,lfo:i,g:r}}else if(!n&&yo){let{o:e,lfo:i,g:s}=yo;yo=null,s.gain.setTargetAtTime(0,t.currentTime,.05),e.stop(t.currentTime+.3),i.stop(t.currentTime+.3)}}}function bo(n,t){let e=Eo();if(!e)return;if(t&&!Mo){let s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",r.type="lowpass",r.frequency.value=500,o.gain.value=0,s.connect(r),r.connect(o),o.connect(Ri),s.start(),Mo={o:s,g:o}}if(!Mo)return;let i=e.currentTime;Mo.o.frequency.setTargetAtTime(38+Math.min(40,n)*2.2,i,.1),Mo.g.gain.setTargetAtTime(t?.035+Math.min(.03,n*.002):0,i,.1)}function R0(){return Tr}function C0(){return Tr=!Tr,Cn&&Ri&&Ri.gain.setTargetAtTime(Tr?0:w0,Cn.currentTime,.05),Tr}var Ve=n=>document.getElementById(n),rw=2600,ow=n=>new Promise(t=>setTimeout(t,n)),$n="boot",Su=!1,Ec={play(){},pause(){},resume(){}},L0=()=>$n==="boot"||$n==="title";function D0(){let n=R0()?"SOUND OFF":"SOUND ON";for(let t of["title-sound","pause-sound"])Ve(t).textContent=n;Ve("btn-mute-label").textContent=n}function Eu(){C0(),D0()}function U0(){let n=Math.max(0,rw-performance.now());setTimeout(()=>{$n==="boot"&&($n="title",Ve("boot").classList.add("off"),Ve("title").classList.remove("off"))},n)}function N0(){$n="play",Su=!1;for(let n of["title","pause","howto"])Ve(n).classList.add("off")}async function aw(){$n!=="title"||Su||(Su=!0,Mc(),Ve("fade").classList.add("on"),await ow(450),Ec.play(),Ve("fade").classList.remove("on"))}function z0(){$n==="play"&&($n="pause",bo(0,!1),wo(!1),Ec.pause(),Ve("pause").classList.remove("off"))}function O0(){if($n==="pause"){$n="play";for(let n of["pause","howto"])Ve(n).classList.add("off");Ec.resume()}}function I0(){$n==="play"?z0():$n==="pause"&&O0()}function F0(n){Ec=n,D0(),Ve("btn-play").addEventListener("click",aw),Ve("title-howto").addEventListener("click",()=>Ve("howto").classList.remove("off")),Ve("pause-howto").addEventListener("click",()=>Ve("howto").classList.remove("off")),Ve("howto-back").addEventListener("click",()=>Ve("howto").classList.add("off")),Ve("title-sound").addEventListener("click",Eu),Ve("pause-sound").addEventListener("click",Eu),Ve("btn-resume").addEventListener("click",O0),Ve("btn-mute").addEventListener("pointerdown",t=>{t.preventDefault(),Eu()}),Ve("btn-pause").addEventListener("pointerdown",t=>{t.preventDefault(),I0()}),document.addEventListener("keydown",t=>{(t.key==="Escape"||t.key==="p"||t.key==="P")&&I0()}),document.addEventListener("visibilitychange",()=>{document.hidden&&z0()})}var Ke=n=>document.getElementById(n),cw=4.2,lw=7.6,H0=1.8,To=15,wu=1.4,hw=.13,bu=130,uw=.8,fw=9,dw=window.FACE_NAMES||["YOU","B2","PARI","SITARA","RUDRANSH"],pw=[{idx:1,name:"B2",line:"yo, where you at?"},{idx:2,name:"PARI",line:"come get me, I'm bored"},{idx:3,name:"SITARA",line:"I'm close, on my way"},{idx:4,name:"RUDRANSH",line:"bro, wait up, coming"}],Pu=window.FACE_PHOTOS||[];var Jn=new Xr({canvas:Ke("gl"),antialias:!0}),Au=Math.min(window.devicePixelRatio||1,2),Ci=Au;Jn.setPixelRatio(Ci);Jn.shadowMap.enabled=!0;Jn.shadowMap.type=sh;Jn.toneMapping=eo;Jn.toneMappingExposure=1.05;var pn=new rr;pn.fog=new wa(pm,190,680);pn.environment=new Xi(Jn).fromScene(new pc,.04).texture;var Pn=new cn(60,1,.1,1e3);Pn.layers.enable(1);var Ru=E0(Jn,pn,Pn);function Iu(){Jn.setSize(window.innerWidth,window.innerHeight,!1),Ru.setSize(window.innerWidth,window.innerHeight),Pn.aspect=window.innerWidth/window.innerHeight,Pn.updateProjectionMatrix()}window.addEventListener("resize",Iu);Iu();var Co=mm(pn),Lu=cp(pn),B0=Lu.mesh;a0(pn);var Po=Mm(pn,Jn,Lu,qn);Sr(pn);Em(pn);bm(pn,Fn);var Bn=i0(pn,Pu,dw),mw=14724201,Rr=du({shirt:2976991,pants:2899536,skin:mw,hair:1776411,curly:!1,long:!1,sleeve:"long"},Pu[0]||null);Rr.scale.setScalar(1.7/1.81);pn.add(Rr);var Je=[],Ao=Yn(4242);jm(pn,16,Je,Ao);Jm(pn,8,Je,Co.start.x,Co.start.z,Ao);var tt={x:Co.start.x,z:Co.start.z,h:0,y:0,vy:0,hp:100,ammo:To,reload:0,fireCd:0,inCar:null,dead:0,lastHurt:-99,kills:0,camYaw:0},un={yaw:0,pitch:.35},Z0=!1,Tu=0,Sc=0,ts=!1,ii=0,dn=0,Rc=-99,k0=-99,Tc=0,Ro=0,G0=0,gw=d0(Ke("minimap")),$0=()=>{ts&&!Pi.isOpen()&&Pi.open(tt)},Pi=x0(Ke("fullmap"),Ke("fm-canvas"),(n,t)=>xw(n,t));u0(Ke("minimap"),$0);Ke("btn-map").addEventListener("pointerdown",n=>{n.preventDefault(),$0()});function xw(n,t){let e=tt.inCar,i=gm(n,t,e?1.6:.6);if(!i){Ii("NO ROOM THERE",2);return}tt.x=i.x,tt.z=i.z,tt.y=0,tt.vy=0,e&&(e.x=i.x,e.z=i.z,e.v=0),Ii("TELEPORTED",2)}var J0=new ye,Cc=new Yr(J0,new xs({color:16773536}));Cc.visible=!1;pn.add(Cc);var Du=n=>[Math.sin(n),Math.cos(n)],K0=n=>[-Math.cos(n),Math.sin(n)],V0=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*Math.min(1,e);function Ii(n,t=2.5){let e=Ke("banner");e.textContent=n,e.style.opacity="1",Ro=t;let i=Ke("feed"),s=document.createElement("div");for(s.className="fe",s.textContent=n,i.appendChild(s);i.children.length>4;)i.removeChild(i.firstChild);Tc=4}function j0(n){dn=Math.min(5,dn+n),Rc=ii}function Cu(){for(let n of Je)n.kind==="police"&&(n.expire=6)}function _w(n,t,e,i,s){let r=Math.hypot(e,i)||1,o=e/r,a=i/r;for(let c=.5;c<s;c+=.5){let l=n+o*c,h=t+a*c;for(let f of Fn)if(f.h>1&&hu(l,h,f))return c}return s}function vw(n,t,e,i,s,r,o){J0.setFromPoints([new D(n,t,e),new D(n+i*o,t+s*o,e+r*o)]),Cc.visible=!0,Ac=.06}var Ac=0;function Q0(){tt.ammo--,tt.fireCd=hw,yu();let n=Math.cos(un.pitch),t=Math.sin(un.pitch),[e,i]=Du(un.yaw),s=e*n,r=-t,o=i*n,a=ne(tt.x,tt.z)+(tt.inCar?1.2:1.45),c=tt.x,l=tt.z,h=_w(c,l,s,o,bu),f=Bn.shoot(c,a,l,s,r,o,Math.min(bu,h));vw(c,a,l,s,r,o,f?f.dist:Math.min(bu,h)),Bn.witnesses(tt.x,tt.z,25)>0&&ii-k0>2&&(k0=ii,j0(1),Ii("WITNESSED!",1.5)),f&&Bn.hurt(f.person,60,f.head)&&(tt.kills++,T0(),Ii(f.person.friend?f.person.name+" DOWN":"DOWN",1.2))}function tg(){tt.hp=0,tt.dead=3.5,wo(!1),bo(0,!1),tt.inCar&&(tt.inCar.kind="parked",tt.inCar.v=0,tt.inCar=null),dn=0,Cu(),Bn.dismissAll(),Io.hangUp(),Ke("banner").style.opacity="1",Ke("banner").textContent="WASTED",Ro=3.5}function eg(n){tt.dead>0||(b0(),tt.hp-=n,tt.lastHurt=ii,tt.hp<=0&&tg())}function Uu(n){let t=null,e=n;for(let i of Je){if(i.kind==="police"||i.kind==="player")continue;let s=Math.hypot(i.x-tt.x,i.z-tt.z);s<e&&(t=i,e=s)}return t}function ng(n){n.kind="player",tt.inCar=n,tt.y=0,tt.vy=0,Mu(!0),Ii("IN CAR",1.2)}function yw(){let n=tt.inCar,[t,e]=K0(n.h);n.kind="parked",n.v=0,tt.inCar=null,Mu(!1),tt.x=n.x+t*2.4,tt.z=n.z+e*2.4,bi(tt,.4,ne(tt.x,tt.z))}function ig(n){Po.tick(n),ii+=n,wr("phone")&&Io.toggle();let t=c0(),e=gu();if(un.yaw-=t.turn*2.4*n+e.dx*.006,un.pitch=Math.max(-1.45,Math.min(1.5,un.pitch+t.tilt*1.2*n+e.dy*.004)),tt.dead>0)tt.dead-=n,tt.dead<=0&&(tt.x=io.x,tt.z=io.z,tt.y=0,tt.hp=100,tt.ammo=To,tt.dead=0,Ke("banner").style.opacity="0",Ii("Taken to the hospital",2));else if(tt.inCar){let i=tt.inCar;Math.abs(t.turn)<.01&&Math.abs(e.dx)<.01&&(un.yaw=V0(un.yaw,i.h,1.5*n)),Xm(i,n,t.sy,t.sx,t.brake),qm(i,Je),Cs(i),tt.x=i.x,tt.z=i.z,tt.h=i.h,wr("act")&&yw()}else{let[i,s]=Du(un.yaw),[r,o]=K0(un.yaw),a=r*t.sx+i*t.sy,c=o*t.sx+s*t.sy,l=Math.min(1,Math.hypot(t.sx,t.sy)),h=Math.hypot(a,c);if(l>.05&&h>0){let f=(t.run?lw:cw)*l*n;tt.x+=a/h*f,tt.z+=c/h*f,tt.h=V0(tt.h,Math.atan2(a,c),12*n)}if(l>.05&&(tt.phase=(tt.phase||0)+n*(t.run?14:9)),wr("jump")&&tt.y<=0&&(tt.vy=7),tt.vy-=20*n,tt.y=Math.max(0,tt.y+tt.vy*n),tt.y===0&&(tt.vy=0),bi(tt,.4,ne(tt.x,tt.z)+tt.y),wr("act")){let f=Uu(4.5);f&&ng(f)}}tt.inCar&&(tt.x=tt.inCar.x,tt.z=tt.inCar.z),tt.reload>0&&(tt.reload-=n,tt.reload<=0&&(tt.ammo=To)),wr("reload")&&tt.ammo<To&&tt.reload<=0&&tt.dead<=0&&(tt.reload=wu),tt.fireCd-=n,t.fire&&tt.dead<=0&&tt.reload<=0&&tt.fireCd<=0&&(tt.ammo>0?Q0():tt.reload=wu),tt.ammo===0&&tt.reload<=0&&tt.dead<=0&&(tt.reload=wu);for(let i of Je)if(i.kind==="traffic"&&(Zm(i,n,Je,Ao),Cs(i)),i.kind==="player"&&Math.abs(i.v)>4){let s=Bn.runOver(i.x,i.z,H0,!1);s&&(tt.kills+=s,j0(1),A0(),Ii("HIT AND RUN",1.5))}else i.kind!=="player"&&Math.abs(i.v)>4&&Bn.runOver(i.x,i.z,H0,!0);for(let i=Je.length-1;i>=0;i--){let s=Je[i];if(s.kind!=="police")continue;let r=$m(s,n,tt.x,tt.z,Ao);Cs(s),s.fireCd-=n,r.shoot&&s.fireCd<=0&&tt.dead<=0&&(s.fireCd=uw,yu(.4),Math.random()<.3+.06*dn&&eg(fw)),s.expire!==void 0?(s.expire-=n,s.expire<=0&&W0(i)):r.d>170&&W0(i)}if(dn===0&&Cu(),wo(dn>0&&tt.dead<=0),dn>0&&ii-G0>1&&tt.dead<=0){let i=Math.min(4,dn);Je.filter(s=>s.kind==="police").length<i&&Km(pn,tt.x,tt.z,i,Je,Ao),G0=ii}if(dn>0&&ii-Rc>20&&(dn--,Rc=ii-10,dn===0&&Cu()),tt.dead<=0&&tt.hp<100){let i=Math.hypot(tt.x-en.x,tt.z-en.z)<16;(i||ii-tt.lastHurt>8)&&(tt.hp=Math.min(100,tt.hp+(i?20:6)*n))}bo(tt.inCar?Math.abs(tt.inCar.v):0,!!tt.inCar&&tt.dead<=0),Bn.update(n,tt.x,tt.z),Io.update(n),Ew(n)}function W0(n){let t=Je[n];pn.remove(t.g),Je.splice(n,1)}function Mw(){if(L0()){let v=performance.now()/1e3*.035;Pn.position.set(Math.cos(v)*300,190,Math.sin(v)*300),Pn.lookAt(0,0,0),Po.follow(0,0),B0.position.copy(Pn.position);return}let n=tt.inCar,t=tt.x,e=tt.z,i=ne(t,e)+(n?1.2:tt.y+1.6),s=n?9:5.2,r=Math.cos(un.pitch),o=Math.sin(un.pitch),[a,c]=Du(un.yaw),l=Math.max(0,Math.min(1,-un.pitch/.9)),h=s-(s-(n?4:0))*l,f=t,d=i+.4,u=e,g=f-a*r*h,x=u-c*r*h,p=ne(t,e)+.35+(n?1.65*l:0),m=Math.max(p,d+o*h);Pn.position.set(g,m,x),Pn.lookAt(g+a*r,m-o,x+c*r),Z0=!n&&h<1.2,Po.follow(tt.x,tt.z),B0.position.copy(Pn.position),tt.camYaw=un.yaw}var X0=-1,q0=-1;function Ar(n,t,e){let i=Ke(n);i[e]!==t&&(i[e]=t,i.textContent=t)}function Ew(n){Ro>0&&(Ro-=n,Ro<=0&&(Ke("banner").style.opacity="0")),Tc>0&&(Tc-=n,Tc<=0&&(Ke("feed").innerHTML="")),Ac>0&&(Ac-=n,Ac<=0&&(Cc.visible=!1)),dn!==X0&&(X0=dn,Ar("stars","\u2605".repeat(dn)+"\u2606".repeat(5-dn),"_t"));let t=Math.round(tt.hp);t!==q0&&(q0=t,Ke("hpfill").style.width=t+"%");let e=tt.reload>0?"RELOADING":tt.ammo+" / "+To;Ar("ammo",e,"_t");let i=tt.inCar?Math.round(Math.abs(tt.inCar.v)*3.6)+" km/h":"";Ar("speed",i,"_t");let s="";tt.dead>0?s="":tt.inCar?s="E  GET OUT":Uu(4.5)&&(s="E  GET IN"),Ar("prompt",s,"_t"),Ar("kills","KO "+tt.kills,"_t")}var wc=0,bc=0;function Sw(n){wc=n<24?wc+1:0,bc=n>50?bc+1:0;let t=Ci;wc>=4&&Ci>1?(t=Math.max(1,Ci-.25),wc=0):bc>=8&&Ci<Au&&(t=Math.min(Au,Ci+.25),bc=0),t!==Ci&&(Ci=t,Jn.setPixelRatio(Ci),Iu())}function sg(n){requestAnimationFrame(sg),lo.value=n/1e3;let t=(n-Y0)/1e3,e=Math.min(.05,t);if(Y0=n,Tu++,Sc+=t,Sc>=.5){let r=Tu/Sc;Ar("fps",Math.round(r)+" FPS","_fps"),Tu=0,Sc=0,Sw(r)}ts&&!Pi.isOpen()?ig(e):gu(),Mw(),Bp(Pn.position,n/1e3),Ip(Pn),Wm(Je),qn.lampBeams&&qn.lampBeams.draw(Pn),Pi.isOpen()?Pi.draw(tt,Je,Bn.list):(Lu.updateEnv(Jn,Pn.position,e),Ru.setAmount(tt.inCar&&tt.dead<=0?Math.min(1,Math.max(0,(Math.abs(tt.inCar.v)-12)/14))*.78:0),Ru.render(),ts&&gw(tt,Je,Bn.list)),Rr.visible=!tt.inCar&&tt.dead<=0&&!Z0,Rr.position.set(tt.x,ne(tt.x,tt.z)+tt.y,tt.z),Rr.rotation.y=tt.h;let i=Rr.userData,s=tt.phase&&tt.y===0?Math.sin(tt.phase)*.6:0;i.legL.rotation.x=s,i.legR.rotation.x=-s,i.armL.rotation.x=-s*.7,i.armR.rotation.x=s*.7}var Y0=performance.now();requestAnimationFrame(sg);function rg(){Mc(),ts=!0,N0(),Ke("hud").classList.remove("hidden"),Ii("Welcome to Prateek Finest",2)}F0({play:rg,pause:()=>{ts=!1},resume:()=>{ts=!0}});l0();h0(Ke("stick"),Ke("knob"));f0(Ke("look"));var Io=_0({contacts:pw,faces:Pu,onCall:n=>Bn.callFriend(n,tt.x,tt.z),onDone:(n,t)=>Ii(t?n+" is on the way":n+" is not around",2.5)});Io.bind();Ke("btn-phone").addEventListener("pointerdown",n=>{n.preventDefault(),Io.open()});U0();window.city={start:rg,advance(n){let t=Math.round(n*60);for(let e=0;e<t;e++)ig(1/60)},state(){let n=Je.filter(t=>t.kind==="police").length;return{running:ts,inCar:!!tt.inCar,carKind:tt.inCar?tt.inCar.kind:null,hp:Math.round(tt.hp),dead:tt.dead>0,stars:dn,ammo:tt.ammo,reloading:tt.reload>0,kills:tt.kills,x:tt.x,z:tt.z,h:tt.h,yaw:un.yaw,pitch:un.pitch,carV:tt.inCar?tt.inCar.v:0,police:n,alive:Bn.list.filter(t=>t.alive).length,people:Bn.list.length,cars:Je.length}},debug:{P:tt,cam:un,cars:Je,people:Bn,trees:Xn,renderer:Jn,lighting:Po,setHour(n){Po.setHour(n)},signs:Co.signs,setStars(n){dn=n,Rc=ii},openMap(){ts&&Pi.open(tt)},closeMap(){Pi.close()},mapOpen:()=>Pi.isOpen(),mapState:()=>Pi.state(),clearPolice(){for(let n of Je)n.kind==="police"&&(n.expire=.01)},teleport(n,t,e){tt.inCar?(tt.inCar.x=n,tt.inCar.z=t,e!==void 0&&(tt.inCar.h=e)):(tt.x=n,tt.z=t,e!==void 0&&(tt.h=e))},nearestCar:n=>Uu(n),getIn(n){ng(n)},hurtPlayer:eg,killHp(){tt.hp=0,tg()},fire:Q0}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

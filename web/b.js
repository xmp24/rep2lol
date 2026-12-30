(()=>{var td=Object.defineProperty;var $r=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var ed=(i,t)=>{for(var e in t)td(i,e,{get:t[e],enumerable:!0})};function nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=ir("canvas");return i.style.display="block",i}function vc(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function tu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=tu(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=tu(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in zc||(zc[t]=!0,oe(...i))}function eu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function rd(i,t){return(i%t+t)%t}function ul(i,t,e){return(1-e)*i+e*t}function Qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function od(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function ld(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ae&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?nr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Al(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Yi.fromArray(i,s);let o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),d=n.dot(Yi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}function Td(i,t,e,n,r,s,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Oi,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function _a(i,t,e,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let d=Td(i,t,e,n,ca,ha,ua,nh);if(d){let h=new W;ar.getBarycoord(nh,ca,ha,ua,h),r&&(i.getVertexAttribute("uv",o,da),i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,pa),d.uv=new Gt().addScaledVector(da,h.x).addScaledVector(fa,h.y).addScaledVector(pa,h.z)),s&&(i.getVertexAttribute("uv1",o,da),i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,pa),d.uv1=new Gt().addScaledVector(da,h.x).addScaledVector(fa,h.y).addScaledVector(pa,h.z)),a&&(i.getVertexAttribute("normal",o,Qc),i.getVertexAttribute("normal",l,th),i.getVertexAttribute("normal",c,eh),d.normal=new W().addScaledVector(Qc,h.x).addScaledVector(th,h.y).addScaledVector(eh,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};ar.getNormal(ca,ha,ua,u.normal),d.face=u,d.barycoord=h}return d}function oh(i,t,e,n,r,s,a){let o=Gl.distanceSqToPoint(i);if(o<e){let l=new W;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Mc(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,h){let u=(a-s)/c-(o-s)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,p*=d,r(a,o,u,p)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}function hh(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Rd(i,t){let e=1-i;return e*e*t}function Cd(i,t){return 2*(1-i)*i*t}function Id(i,t){return i*i*t}function js(i,t,e,n){return Rd(i,t)+Cd(i,e)+Id(i,n)}function Pd(i,t){let e=1-i;return e*e*e*t}function Ld(i,t){let e=1-i;return 3*e*e*i*t}function Nd(i,t){return 3*(1-i)*i*i*t}function Dd(i,t){return i*i*i*t}function Qs(i,t,e,n,r){return Pd(i,t)+Ld(i,e)+Nd(i,n)+Dd(i,r)}function Ud(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=su(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=kd(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let d=o,h=l;for(let u=e;u<r;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>h&&(h=g)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Sr(s,a,e,o,l,c,0),a}function su(i,t,e,n,r){let s;if(r===$d(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=uh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=uh(a/n|0,i[a],i[a+1],s);return s&&Cs(s,s.next)&&(Er(s),s=s.next),s}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||ze(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Xd(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Od(i,n,r,s):Fd(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bd(Qi(i),t),Sr(i,t,e,n,r,s,2)):a===2&&zd(i,t,e,n,r,s):Sr(Qi(i),t,e,n,r,s,1);break}}}function Fd(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(r,s,a),h=Math.min(o,l,c),u=Math.max(r,s,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=p&&$s(r,o,s,l,a,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Od(i,t,e,n){let r=i.prev,s=i,a=i.next;if(ze(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,d=r.y,h=s.y,u=a.y,p=Math.min(o,l,c),g=Math.min(d,h,u),y=Math.max(o,l,c),m=Math.max(d,h,u),_=Hl(p,g,t,e,n),v=Hl(y,m,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=_&&M&&M.z<=v;){if(E.x>=p&&E.x<=y&&E.y>=g&&E.y<=m&&E!==r&&E!==a&&$s(o,d,l,h,c,u,E.x,E.y)&&ze(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&$s(o,d,l,h,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=_;){if(E.x>=p&&E.x<=y&&E.y>=g&&E.y<=m&&E!==r&&E!==a&&$s(o,d,l,h,c,u,E.x,E.y)&&ze(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&$s(o,d,l,h,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Cs(n,r)&&au(n,e,e.next,r)&&br(n,r)&&br(r,n)&&(t.push(n.i,e.i,r.i),Er(e),Er(e.next),e=i=r),e=e.next}while(e!==i);return Qi(e)}function zd(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zd(a,o)){let l=ou(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Sr(a,t,e,n,r,s,0),Sr(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function kd(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=su(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Yd(c))}r.sort(Gd);for(let s=0;s<r.length;s++)e=Hd(r[s],e);return e}function Gd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Hd(i,t){let e=Vd(i,t);if(!e)return t;let n=ou(e,i);return Qi(n,n.next),Qi(e,e.next)}function Vd(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ru(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let h=Math.abs(r-e.y)/(n-e.x);br(e,i)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&Wd(a,e)))&&(a=e,d=h)}e=e.next}while(e!==o);return a}function Wd(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function Xd(i,t,e,n){let r=i;do r.z===0&&(r.z=Hl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qd(r)}function qd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ru(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function $s(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&ru(i,t,e,n,r,s,a,o)}function Zd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(br(i,t)&&br(t,i)&&Kd(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Cs(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function au(i,t,e,n){let r=ba(ze(i,t,e)),s=ba(ze(i,t,n)),a=ba(ze(e,n,i)),o=ba(ze(e,n,t));return!!(r!==s&&a!==o||r===0&&Sa(i,e,t)||s===0&&Sa(i,n,t)||a===0&&Sa(e,i,n)||o===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ou(i,t){let e=Vl(i.i,i.x,i.y),n=Vl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function uh(i,t,e,n){let r=Vl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}function dh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Qd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(ph(r))r.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(ph(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let r in n)t[r]=n[r]}return t}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function cu(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function sf(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function rf(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=cu(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=sf(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Tc(i,t,e,n){let r=pf(n);switch(e){case dc:return i*t;case vo:return i*t/r.components*r.byteLength;case yo:return i*t/r.components*r.byteLength;case zi:return i*t*2/r.components*r.byteLength;case Mo:return i*t*2/r.components*r.byteLength;case fc:return i*t*3/r.components*r.byteLength;case qn:return i*t*4/r.components*r.byteLength;case So:return i*t*4/r.components*r.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:case wo:return Math.max(i,16)*Math.max(t,8)/4;case bo:case To:return Math.max(i,8)*Math.max(t,8)/2;case Ao:case Ro:case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Gr:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ko:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pf(i){switch(i){case En:case lc:return{byteLength:1,components:1};case Ds:case cc:case Xn:return{byteLength:2,components:1};case _o:case xo:return{byteLength:2,components:4};case Wn:case go:case Ln:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Mh,Zl,Sh,Nr,fo,Ls,Oi,en,si,es,Ns,Jl,Kl,$l,bh,ns,Eh,Th,wh,Ah,Rh,Ch,Ih,Ph,jl,Ql,Lh,Nh,Dh,Uh,Fh,Oh,Bh,zh,kh,Ia,Pa,La,Ss,Na,Da,Ua,Fa,po,Gh,Hh,ri,tc,ec,nc,ic,sc,rc,Dr,ac,vi,Bi,Ur,Fr,Ci,$n,Oa,ke,mo,oc,pn,Vh,yi,En,lc,cc,Ds,go,Wn,Ln,Xn,_o,xo,is,hc,uc,dc,fc,qn,Qn,ai,vo,yo,zi,Mo,So,Or,Br,zr,kr,bo,Eo,To,wo,Ao,Ro,Co,Io,Po,Gr,Lo,No,Do,Uo,Fo,Oo,Bo,zo,ko,Go,Ho,Vo,Wo,Xo,qo,Yo,Zo,Jo,Ko,$o,Hr,jo,tr,Ba,Ra,Ol,Bl,zl,kl,Wh,Vr,Xh,Mi,Oe,er,nr,Ae,Ca,qh,Yh,Zh,Jh,pc,Kh,$h,mc,gc,jh,_c,xc,Un,bs,id,zc,Es,nu,ti,on,hl,za,Gt,cn,W,dl,kc,ce,fl,Gc,Hc,ye,os,ka,cd,Ts,hd,ml,nn,Le,Ga,Rn,sr,Ha,Te,ls,zn,ud,dd,Ti,jr,wn,Vc,Wc,Cn,rr,fd,Xc,cs,ci,Qr,Xs,pd,md,qc,Yc,Zc,Jc,gd,hs,gl,_l,xl,mn,be,_d,ws,iu,kn,Xi,he,ln,$i,Gn,hi,yl,ui,us,ds,Kc,Ml,Sl,bl,El,Tl,wl,ar,ei,di,Hn,ta,fs,ps,ms,wi,Ai,qi,qs,ea,na,Yi,xd,We,ia,vd,Qe,or,lr,Se,yd,Ys,Rl,mi,Md,Dn,Cl,gs,An,Zs,Jn,sa,ra,Ye,Il,Sd,bd,Vn,Ed,ni,fi,Pl,aa,oa,cr,gn,$c,Zi,la,jc,ca,ha,ua,Qc,th,eh,da,fa,pa,Ll,ma,nh,ga,ee,hr,ur,_s,ih,xa,sh,wd,Js,Ks,gi,Ji,Ad,va,Ii,rh,Va,Wa,ah,Gl,ya,Ma,dr,fr,bn,_i,pr,mr,Pi,ji,He,As,Xa,In,Rs,qa,lh,ch,Nl,Dl,Ul,Li,gr,Ya,_r,Za,xr,vr,yr,Ja,Ka,Mr,ii,Wl,Ki,xi,jd,Tr,_n,wr,tn,Ni,ts,lu,ef,nf,xn,$a,Me,Ar,ja,Qa,Di,to,eo,no,io,Pn,Ui,so,ro,ao,Rr,Fi,oo,lo,hu,co,Cr,Ir,Fl,_h,xh,ho,Ta,wa,Kn,Pr,Ri,vh,yh,fn,Lr,Xl,Is,vs,ys,Ps,uo,bc,af,Ec,of,lf,cf,hf,uf,df,ff,Aa,ql,Fe,p_,Yl,wc=$r(()=>{Mh=0,Zl=1,Sh=2,Nr=1,fo=2,Ls=3,Oi=0,en=1,si=2,es=0,Ns=1,Jl=2,Kl=3,$l=4,bh=5,ns=100,Eh=101,Th=102,wh=103,Ah=104,Rh=200,Ch=201,Ih=202,Ph=203,jl=204,Ql=205,Lh=206,Nh=207,Dh=208,Uh=209,Fh=210,Oh=211,Bh=212,zh=213,kh=214,Ia=0,Pa=1,La=2,Ss=3,Na=4,Da=5,Ua=6,Fa=7,po=0,Gh=1,Hh=2,ri=0,tc=1,ec=2,nc=3,ic=4,sc=5,rc=6,Dr=7,ac=300,vi=301,Bi=302,Ur=303,Fr=304,Ci=1e3,$n=1001,Oa=1002,ke=1003,mo=1004,oc=1005,pn=1006,Vh=1007,yi=1008,En=1009,lc=1010,cc=1011,Ds=1012,go=1013,Wn=1014,Ln=1015,Xn=1016,_o=1017,xo=1018,is=1020,hc=35902,uc=35899,dc=1021,fc=1022,qn=1023,Qn=1026,ai=1027,vo=1028,yo=1029,zi=1030,Mo=1031,So=1033,Or=33776,Br=33777,zr=33778,kr=33779,bo=35840,Eo=35841,To=35842,wo=35843,Ao=36196,Ro=37492,Co=37496,Io=37488,Po=37489,Gr=37490,Lo=37491,No=37808,Do=37809,Uo=37810,Fo=37811,Oo=37812,Bo=37813,zo=37814,ko=37815,Go=37816,Ho=37817,Vo=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,Jo=36495,Ko=36283,$o=36284,Hr=36285,jo=36286,tr=2300,Ba=2301,Ra=2302,Ol=2303,Bl=2400,zl=2401,kl=2402,Wh=3200,Vr=0,Xh=1,Mi="",Oe="srgb",er="srgb-linear",nr="linear",Ae="srgb",Ca=7680,qh=519,Yh=512,Zh=513,Jh=514,pc=515,Kh=516,$h=517,mc=518,gc=519,jh=35044,_c=35048,xc="300 es",Un=2e3,bs=2001;id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(id.Float16Array=Float16Array);zc={},Es=null;nu={[Ia]:Ia,[La]:Ua,[Na]:Na,[Ss]:Da,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Da]:Ss},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=Math.PI/180,za=180/Math.PI;Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],h=n[r+3],u=s[a+0],p=s[a+1],g=s[a+2],y=s[a+3];if(h!==y||l!==u||c!==p||d!==g){let m=l*u+c*p+d*g+h*y;m<0&&(u=-u,p=-p,g=-g,y=-y,m=-m);let _=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);_=Math.sin(_*v)/E,o=Math.sin(o*v)/E,l=l*_+u*o,c=c*_+p*o,d=d*_+g*o,h=h*_+y*o}else{l=l*_+u*o,c=c*_+p*o,d=d*_+g*o,h=h*_+y*o;let v=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=v,c*=v,d*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],h=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-o*p,t[e+2]=c*g+d*p+o*u-l*h,t[e+3]=d*g-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),h=o(s/2),u=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),d=2*(o*e-s*r),h=2*(s*n-a*e);return this.x=e+l*c+a*h-o*d,this.y=n+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new W,kc=new cn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=r,d[2]=o,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],y=r[0],m=r[3],_=r[6],v=r[1],E=r[4],M=r[7],A=r[2],T=r[5],f=r[8];return s[0]=a*y+o*v+l*A,s[3]=a*m+o*E+l*T,s[6]=a*_+o*M+l*f,s[1]=c*y+d*v+h*A,s[4]=c*m+d*E+h*T,s[7]=c*_+d*M+h*f,s[2]=u*y+p*v+g*A,s[5]=u*m+p*E+g*T,s[8]=u*_+p*M+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,u=o*l-d*s,p=c*s-a*l,g=e*h+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(r*c-d*n)*y,t[2]=(o*n-r*a)*y,t[3]=u*y,t[4]=(d*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new ce,Gc=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye=ld();ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=ir("canvas")),os.width=t.width,os.height=t.height;let r=os.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pl(r[a].image)):s.push(pl(r[a]))}else s=pl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};hd=0,ml=new W,nn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,r=$n,s=pn,a=yi,o=qn,l=En,c=i.DEFAULT_ANISOTROPY,d=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Us(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ac;nn.DEFAULT_ANISOTROPY=1;Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],_=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(p+1)/2,A=(_+1)/2,T=(d+u)/4,f=(h+y)/4,S=(g+m)/4;return E>M&&E>A?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=f/n):M>A?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=f/s,r=S/s),this.set(n,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-y)/v,this.z=(u-d)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new nn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ha=class extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,d,h,u,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,d,h,u,p,g,y,m)}set(t,e,n,r,s,a,o,l,c,d,h,u,p,g,y,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=d,_[10]=h,_[14]=u,_[3]=p,_[7]=g,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ls.setFromMatrixColumn(t,0).length(),s=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=a*d,p=a*h,g=o*d,y=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,p=l*h,g=c*d,y=c*h;e[0]=u+y*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=p*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,p=l*h,g=c*d,y=c*h;e[0]=u-y*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*d,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,p=a*h,g=o*d,y=o*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*h,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*d,e[4]=y-u*h,e[8]=g*h+p,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-y*h}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+y,e[5]=a*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,dd)}lookAt(t,e,n){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ti.crossVectors(n,wn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ti.crossVectors(n,wn)),Ti.normalize(),jr.crossVectors(wn,Ti),r[0]=Ti.x,r[4]=jr.x,r[8]=wn.x,r[1]=Ti.y,r[5]=jr.y,r[9]=wn.y,r[2]=Ti.z,r[6]=jr.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],_=n[14],v=n[3],E=n[7],M=n[11],A=n[15],T=r[0],f=r[4],S=r[8],P=r[12],C=r[1],G=r[5],k=r[9],D=r[13],q=r[2],z=r[6],tt=r[10],Z=r[14],dt=r[3],ut=r[7],vt=r[11],St=r[15];return s[0]=a*T+o*C+l*q+c*dt,s[4]=a*f+o*G+l*z+c*ut,s[8]=a*S+o*k+l*tt+c*vt,s[12]=a*P+o*D+l*Z+c*St,s[1]=d*T+h*C+u*q+p*dt,s[5]=d*f+h*G+u*z+p*ut,s[9]=d*S+h*k+u*tt+p*vt,s[13]=d*P+h*D+u*Z+p*St,s[2]=g*T+y*C+m*q+_*dt,s[6]=g*f+y*G+m*z+_*ut,s[10]=g*S+y*k+m*tt+_*vt,s[14]=g*P+y*D+m*Z+_*St,s[3]=v*T+E*C+M*q+A*dt,s[7]=v*f+E*G+M*z+A*ut,s[11]=v*S+E*k+M*tt+A*vt,s[15]=v*P+E*D+M*Z+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],_=t[15],v=l*p-c*u,E=o*p-c*h,M=o*u-l*h,A=a*p-c*d,T=a*u-l*d,f=a*h-o*d;return e*(y*v-m*E+_*M)-n*(g*v-m*A+_*T)+r*(g*E-y*A+_*f)-s*(g*M-y*T+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(s*d-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],_=t[15],v=e*o-n*a,E=e*l-r*a,M=e*c-s*a,A=n*l-r*o,T=n*c-s*o,f=r*c-s*l,S=d*y-h*g,P=d*m-u*g,C=d*_-p*g,G=h*m-u*y,k=h*_-p*y,D=u*_-p*m,q=v*D-E*k+M*G+A*C-T*P+f*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/q;return t[0]=(o*D-l*k+c*G)*z,t[1]=(r*k-n*D-s*G)*z,t[2]=(y*f-m*T+_*A)*z,t[3]=(u*T-h*f-p*A)*z,t[4]=(l*C-a*D-c*P)*z,t[5]=(e*D-r*C+s*P)*z,t[6]=(m*M-g*f-_*E)*z,t[7]=(d*f-u*M+p*E)*z,t[8]=(a*k-o*C+c*S)*z,t[9]=(n*C-e*k-s*S)*z,t[10]=(g*T-y*M+_*v)*z,t[11]=(h*M-d*T-p*v)*z,t[12]=(o*P-a*G-l*S)*z,t[13]=(e*G-n*P+r*S)*z,t[14]=(y*E-g*A-m*v)*z,t[15]=(d*A-h*E+u*v)*z,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,d=a+a,h=o+o,u=s*c,p=s*d,g=s*h,y=a*d,m=a*h,_=o*h,v=l*c,E=l*d,M=l*h,A=n.x,T=n.y,f=n.z;return r[0]=(1-(y+_))*A,r[1]=(p+M)*A,r[2]=(g-E)*A,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(u+_))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+E)*f,r[9]=(m-v)*f,r[10]=(1-(u+y))*f,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(r[0],r[1],r[2]).length(),o=ls.set(r[4],r[5],r[6]).length(),l=ls.set(r[8],r[9],r[10]).length();s<0&&(a=-a),zn.copy(this);let c=1/a,d=1/o,h=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=d,zn.elements[5]*=d,zn.elements[6]*=d,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=Un,l=!1){let c=this.elements,d=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),p=(n+r)/(n-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===Un)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===bs)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Un,l=!1){let c=this.elements,d=2/(e-t),h=2/(n-r),u=-(e+t)/(e-t),p=-(n+r)/(n-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===Un)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===bs)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new W,zn=new Te,ud=new W(0,0,0),dd=new W(1,1,1),Ti=new W,jr=new W,wn=new W,Vc=new Te,Wc=new cn,Cn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],u=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,Xc=new W,cs=new cn,ci=new Te,Qr=new W,Xs=new W,pd=new W,md=new cn,qc=new W(1,0,0),Yc=new W(0,1,0),Zc=new W(0,0,1),Jc={type:"added"},gd={type:"removed"},hs={type:"childadded",child:null},gl={type:"childremoved",child:null},_l=!0,xl=!0,mn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Cn,n=new cn,r=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Te},normalMatrix:{value:new ce}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Xs,Qr,this.up):ci.lookAt(Qr,Xs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(ci),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),hs.child=t,this.dispatchEvent(hs),hs.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=t}};mn.DEFAULT_UP=new W(0,1,0);be=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),_=this._getHandJoint(c,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ye.workingColorSpace){if(t=rd(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=vl(a,s,t+1/3),this.g=vl(a,s,t),this.b=vl(a,s,t-1/3)}return ye.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ye.workingToColorSpace(ln.copy(this),t),Math.round(me(ln.r*255,0,255))*65536+Math.round(me(ln.g*255,0,255))*256+Math.round(me(ln.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(ln.copy(this),e);let n=ln.r,r=ln.g,s=ln.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Oe){ye.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,r=ln.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Xi),kn.s===0&&(kn.h=Xi.h),Xi.s===0&&(Xi.h=kn.h);let n=ul(kn.h,Xi.h,e),r=ul(kn.s,Xi.s,e),s=ul(kn.l,Xi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new he;he.NAMES=iu;$i=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new W,hi=new W,yl=new W,ui=new W,us=new W,ds=new W,Kc=new W,Ml=new W,Sl=new W,bl=new W,El=new Le,Tl=new Le,wl=new Le,ar=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Gn.subVectors(t,e),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Gn.subVectors(r,e),hi.subVectors(n,e),yl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(hi),l=Gn.dot(yl),c=hi.dot(hi),d=hi.dot(yl),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return El.setScalar(0),Tl.setScalar(0),wl.setScalar(0),El.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(El,s.x),a.addScaledVector(Tl,s.y),a.addScaledVector(wl,s.z),a}static isFrontFacing(t,e,n,r){return Gn.subVectors(n,e),hi.subVectors(t,e),Gn.cross(hi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Gn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;us.subVectors(r,n),ds.subVectors(s,n),Ml.subVectors(t,n);let l=us.dot(Ml),c=ds.dot(Ml);if(l<=0&&c<=0)return e.copy(n);Sl.subVectors(t,r);let d=us.dot(Sl),h=ds.dot(Sl);if(d>=0&&h<=d)return e.copy(r);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(us,a);bl.subVectors(t,s);let p=us.dot(bl),g=ds.dot(bl);if(g>=0&&p<=g)return e.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ds,o);let m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Kc.subVectors(s,r),o=(h-d)/(h-d+(p-g)),e.copy(r).addScaledVector(Kc,o);let _=1/(m+y+u);return a=y*_,o=u*_,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qs),ea.subVectors(this.max,qs),fs.subVectors(t.a,qs),ps.subVectors(t.b,qs),ms.subVectors(t.c,qs),!Al(xd,fs,ps,ms,ea)))return!1;wi.subVectors(ps,fs),Ai.subVectors(ms,ps),qi.subVectors(fs,ms);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return Al(e,fs,ps,ms,ea)?(na.crossVectors(wi,Ai),e=[na.x,na.y,na.z],Al(e,fs,ps,ms,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,ta=new ei,fs=new W,ps=new W,ms=new W,wi=new W,Ai=new W,qi=new W,qs=new W,ea=new W,na=new W,Yi=new W,xd=[1,0,0,0,1,0,0,0,1];We=new W,ia=new Gt,vd=0,Qe=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.array)}},or=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},lr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Se=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},yd=new ei,Ys=new W,Rl=new W,mi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ys,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Rl)),this.expandByPoint(Ys.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Md=0,Dn=new Te,Cl=new mn,gs=new W,An=new ei,Zs=new ei,Jn=new W,sa=new W,ra=new W,Ye=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];An.setFromBufferAttribute(s),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,An.min),ra.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(An.min,Zs.min),ra.addVectors(An.max,Zs.max),An.expandByPoint(sa),An.expandByPoint(ra)):(An.expandByPoint(Zs.min),An.expandByPoint(Zs.max))}An.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Jn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Jn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Jn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Jn.add(gs)),r=Math.max(r,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new W,l[P]=new W;let d=new W,h=new W,u=new W,p=new Gt,g=new Gt,y=new Gt,m=new W,_=new W;function v(P,C,G){c[P]=c[C]=c[G]=1,d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,G),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),y.fromBufferAttribute(s,G),h.sub(d),u.sub(d),g.sub(p),y.sub(p);let k=1/(g.x*y.y-y.x*g.y);isFinite(k)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(k),_.copy(u).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(k),o[P].add(m),o[C].add(m),o[G].add(m),l[P].add(_),l[C].add(_),l[G].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,C=E.length;P<C;++P){let G=E[P],k=G.start,D=G.count;for(let q=k,z=Math.min(t.count,k+D);q<z;q+=3)v(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let M=new W,A=new W,T=new W,f=new W;function S(P){T.fromBufferAttribute(r,P),f.copy(T);let C=o[P];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),A.crossVectors(f,C);let k=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,d=new W,h=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*d;for(let _=0;_<d;_++)u[g++]=c[p++]}return new Qe(u,d,h)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(r[l]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(e))}let s=t.morphAttributes;for(let c in s){let d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=new W,Sd=new W,bd=new ce,Vn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Il.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Il),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bd.getNormalMatrix(t),r=this.coplanarPoint(Il).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ed=0,ni=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ns,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fi=new W,Pl=new W,aa=new W,oa=new W,cr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Pl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Pl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),d=Math.abs(1-a*a),h,u,p,g;if(d>0)if(h=a*l-o,u=a*o-l,g=s*d,h>=0)if(u>=-g)if(u<=g){let y=1/d;h*=y,u*=y,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pl).addScaledVector(aa,u),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,_=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(d),f,S,P,C,G,k,D,q,z,tt,Z,dt;if(M>=A&&M>=T?(P=l,k=h,z=g,dt=_,l>=0?(f=c,S=d,C=u,G=p,D=y,q=m,tt=v,Z=E):(f=d,S=c,C=p,G=u,D=m,q=y,tt=E,Z=v)):A>=T?(P=c,k=u,z=y,dt=v,c>=0?(f=d,S=l,C=p,G=h,D=m,q=g,tt=E,Z=_):(f=l,S=d,C=h,G=p,D=g,q=m,tt=_,Z=E)):(P=d,k=p,z=m,dt=E,d>=0?(f=l,S=c,C=h,G=u,D=g,q=y,tt=_,Z=v):(f=c,S=l,C=u,G=h,D=y,q=g,tt=v,Z=_)),P===0)return null;let ut=f/P,vt=S/P,St=1/P,Dt=C-ut*k,kt=G-vt*k,L=D-ut*z,nt=q-vt*z,j=tt-ut*dt,Q=Z-vt*dt,F=j*nt-Q*L,Et=Dt*Q-kt*j,O=L*kt-nt*Dt;if(r){if(F<0||Et<0||O<0)return null}else if((F<0||Et<0||O<0)&&(F>0||Et>0||O>0))return null;let V=F+Et+O;if(V===0)return null;let mt=St*(F*k+Et*z+O*dt);return(V>0?mt<0:mt>0)?null:this.at(mt/V,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$c=new Te,Zi=new cr,la=new mi,jc=new W,ca=new W,ha=new W,ua=new W,Qc=new W,th=new W,eh=new W,da=new Gt,fa=new Gt,pa=new Gt,Ll=new Le,ma=new Le,nh=new W,ga=new W,ee=class extends mn{constructor(t=new Ye,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){ma.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(Ll.fromBufferAttribute(a[c],e),o?ma.addScaledVector(Ll,h):ma.addScaledVector(Ll.sub(n),h))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),Zi.copy(t.ray).recast(t.near),!(la.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(la,jc)===null||Zi.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&($c.copy(s).invert(),Zi.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],_=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,A=E;M<A;M+=3){let T=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);r=_a(this,_,t,n,c,d,h,T,f,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,_=y;m<_;m+=3){let v=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);r=_a(this,a,t,n,c,d,h,v,E,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],_=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,A=E;M<A;M+=3){let T=M,f=M+1,S=M+2;r=_a(this,_,t,n,c,d,h,T,f,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,_=y;m<_;m+=3){let v=m,E=m+1,M=m+2;r=_a(this,a,t,n,c,d,h,v,E,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};hr=class extends nn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=ke,d=ke,h,u){super(null,a,o,l,c,d,r,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ur=class extends Qe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Te,ih=new Te,xa=[],sh=new ei,wd=new Te,Js=new ee,Ks=new mi,gi=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),sh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Ks.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),ih.multiplyMatrices(n,_s),Js.matrixWorld=ih,Js.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=s,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(r*this.count),r,this.count,vo,Ln));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new mi,Ad=new Gt(.5,.5),va=new W,Ii=class{constructor(t=new Vn,e=new Vn,n=new Vn,r=new Vn,s=new Vn,a=new Vn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],p=s[7],g=s[8],y=s[9],m=s[10],_=s[11],v=s[12],E=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-a,p-d,_-g,A-v).normalize(),r[1].setComponents(c+a,p+d,_+g,A+v).normalize(),r[2].setComponents(c+o,p+h,_+y,A+E).normalize(),r[3].setComponents(c-o,p-h,_-y,A-E).normalize(),n)r[4].setComponents(l,u,m,M).normalize(),r[5].setComponents(c-l,p-u,_-m,A-M).normalize();else if(r[4].setComponents(c-l,p-u,_-m,A-M).normalize(),e===Un)r[5].setComponents(c+l,p+u,_+m,A+M).normalize();else if(e===bs)r[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Ad.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(va.x=r.normal.x>0?t.max.x:t.min.x,va.y=r.normal.y>0?t.max.y:t.min.y,va.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=new Te,Va=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ii),n[r].setFromProjectionMatrix(rh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ii),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Wa=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ah=new Te,Gl=new cr,ya=new mi,Ma=new W,dr=class extends mn{constructor(t=new Ye,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=s,t.ray.intersectsSphere(ya)===!1)return;ah.copy(r).invert(),Gl.copy(t.ray).applyMatrix4(ah);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,y=p;g<y;g++){let m=c.getX(g);Ma.fromBufferAttribute(h,m),oh(Ma,m,l,r,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,y=p;g<y;g++)Ma.fromBufferAttribute(h,g),oh(Ma,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};fr=class extends nn{constructor(t=[],e=vi,n,r,s,a,o,l,c,d){super(t,e,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bn=class extends nn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_i=class extends nn{constructor(t,e,n=Wn,r,s,a,o=ke,l=ke,c,d=Qn,h=1){if(d!==Qn&&d!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends _i{constructor(t,e=Wn,n=vi,r,s,a=ke,o=ke,l,c=Qn){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class i extends Ye{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(h,2));function g(y,m,_,v,E,M,A,T,f,S,P){let C=M/f,G=A/S,k=M/2,D=A/2,q=T/2,z=f+1,tt=S+1,Z=0,dt=0,ut=new W;for(let vt=0;vt<tt;vt++){let St=vt*G-D;for(let Dt=0;Dt<z;Dt++){let kt=Dt*C-k;ut[y]=kt*v,ut[m]=St*E,ut[_]=q,c.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[_]=T>0?1:-1,d.push(ut.x,ut.y,ut.z),h.push(Dt/f),h.push(1-vt/S),Z+=1}}for(let vt=0;vt<S;vt++)for(let St=0;St<f;St++){let Dt=u+St+z*vt,kt=u+St+z*(vt+1),L=u+(St+1)+z*(vt+1),nt=u+(St+1)+z*vt;l.push(Dt,kt,nt),l.push(kt,L,nt),dt+=6}o.addGroup(p,dt,P),p+=dt,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ji=class i extends Ye{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new W,d=new Gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ye{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],h=[],u=[],p=[],g=0,y=[],m=n/2,_=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(p,2));function v(){let M=new W,A=new W,T=0,f=(e-t)/n;for(let S=0;S<=s;S++){let P=[],C=S/s,G=C*(e-t)+t;for(let k=0;k<=r;k++){let D=k/r,q=D*l+o,z=Math.sin(q),tt=Math.cos(q);A.x=G*z,A.y=-C*n+m,A.z=G*tt,h.push(A.x,A.y,A.z),M.set(z,f,tt).normalize(),u.push(M.x,M.y,M.z),p.push(D,1-C),P.push(g++)}y.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){let C=y[P][S],G=y[P+1][S],k=y[P+1][S+1],D=y[P][S+1];(t>0||P!==0)&&(d.push(C,G,D),T+=3),(e>0||P!==s-1)&&(d.push(G,k,D),T+=3)}c.addGroup(_,T,0),_+=T}function E(M){let A=g,T=new Gt,f=new W,S=0,P=M===!0?t:e,C=M===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),g++;let G=g;for(let k=0;k<=r;k++){let q=k/r*l+o,z=Math.cos(q),tt=Math.sin(q);f.x=P*tt,f.y=m*C,f.z=P*z,h.push(f.x,f.y,f.z),u.push(0,C,0),T.x=z*.5+.5,T.y=tt*.5*C+.5,p.push(T.x,T.y),g++}for(let k=0;k<r;k++){let D=A+k,q=G+k;M===!0?d.push(q,q+1,D):d.push(q+1,q,D),S+=3}c.addGroup(_,S,M===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends He{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class i extends Ye{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),d(),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(s.slice(),3)),this.setAttribute("uv",new Se(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new W,M=new W,A=new W;for(let T=0;T<e.length;T+=3)p(e[T+0],E),p(e[T+1],M),p(e[T+2],A),l(E,M,A,v)}function l(v,E,M,A){let T=A+1,f=[];for(let S=0;S<=T;S++){f[S]=[];let P=v.clone().lerp(M,S/T),C=E.clone().lerp(M,S/T),G=T-S;for(let k=0;k<=G;k++)k===0&&S===T?f[S][k]=P:f[S][k]=P.clone().lerp(C,k/G)}for(let S=0;S<T;S++)for(let P=0;P<2*(T-S)-1;P++){let C=Math.floor(P/2);P%2===0?(u(f[S][C+1]),u(f[S+1][C]),u(f[S][C])):(u(f[S][C+1]),u(f[S+1][C+1]),u(f[S+1][C]))}}function c(v){let E=new W;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(v),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function d(){let v=new W;for(let E=0;E<s.length;E+=3){v.x=s[E+0],v.y=s[E+1],v.z=s[E+2];let M=m(v)/2/Math.PI+.5,A=_(v)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let E=a[v+0],M=a[v+2],A=a[v+4],T=Math.max(E,M,A),f=Math.min(E,M,A);T>.9&&f<.1&&(E<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,E){let M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let v=new W,E=new W,M=new W,A=new W,T=new Gt,f=new Gt,S=new Gt;for(let P=0,C=0;P<s.length;P+=9,C+=6){v.set(s[P+0],s[P+1],s[P+2]),E.set(s[P+3],s[P+4],s[P+5]),M.set(s[P+6],s[P+7],s[P+8]),T.set(a[C+0],a[C+1]),f.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),A.copy(v).add(E).add(M).divideScalar(3);let G=m(A);y(T,C+0,v,G),y(f,C+2,E,G),y(S,C+4,M,G)}}function y(v,E,M,A){A<0&&v.x===1&&(a[E]=v.x-1),M.x===0&&M.z===0&&(a[E]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let d=n[r],u=n[r+1]-d,p=(a-d)/u;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Gt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,r=[],s=[],a=[],o=new W,l=new Te;for(let p=0;p<=t;p++){let g=p/t;r[p]=this.getTangentAt(g,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(me(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(me(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends In{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Gt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends Rs{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};lh=new W,ch=new W,Nl=new Mc,Dl=new Mc,Ul=new Mc,Li=class extends In{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new W){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(ch.subVectors(r[0],r[1]).add(r[0]),c=ch);let h=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(lh.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=lh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Nl.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,y,m),Dl.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,y,m),Ul.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,y,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Dl.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Ul.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(Nl.calc(l),Dl.calc(l),Ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};gr=class extends In{constructor(t=new Gt,e=new Gt,n=new Gt,r=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Gt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,r.x,s.x,a.x,o.x),Qs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends In{constructor(t=new W,e=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,r.x,s.x,a.x,o.x),Qs(t,r.y,s.y,a.y,o.y),Qs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_r=class extends In{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends In{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends In{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(js(t,r.x,s.x,a.x),js(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends In{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(js(t,r.x,s.x,a.x),js(t,r.y,s.y,a.y),js(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(hh(o,l.x,c.x,d.x,h.x),hh(o,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Gt().fromArray(r))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:Li,CubicBezierCurve:gr,CubicBezierCurve3:Ya,EllipseCurve:Rs,LineCurve:_r,LineCurve3:Za,QuadraticBezierCurve:xr,QuadraticBezierCurve3:vr,SplineCurve:yr}),Ka=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Ja[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Mr=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _r(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new xr(this.currentPoint.clone(),new Gt(t,e),new Gt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new gr(this.currentPoint.clone(),new Gt(t,e),new Gt(n,r),new Gt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new Rs(t,e,n,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends Mr{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Mr().fromJSON(r))}return this}};Wl=class{static triangulate(t,e,n=2){return Ud(t,e,n)}},Ki=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];dh(t),fh(n,t);let a=t.length;e.forEach(dh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,fh(n,e[l]);let o=Wl.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};xi=class i extends Ye{constructor(t=new ii([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jd,E,M=!1,A,T,f,S;if(_){E=_.getSpacedPoints(d),M=!0,u=!1;let J=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(d,J),T=new W,f=new W,S=new W}u||(m=0,p=0,g=0,y=0);let P=o.extractPoints(c),C=P.shape,G=P.holes;!Ki.isClockWise(C)&&(C=C.reverse());for(let J=0,xt=G.length;J<xt;J++){let yt=G[J];Ki.isClockWise(yt)&&(G[J]=yt.reverse())}function D(J){let yt=10000000000000001e-36,Ut=J[0];for(let Ft=1;Ft<=J.length;Ft++){let I=Ft%J.length,X=J[I],ht=X.x-Ut.x,$=X.y-Ut.y,K=ht*ht+$*$,R=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(Ut.x),Math.abs(Ut.y)),bt=yt*R*R;if(K<=bt){J.splice(I,1),Ft--;continue}Ut=X}}D(C),G.forEach(D);let q=G.length,z=C;for(let J=0;J<q;J++){let xt=G[J];C=C.concat(xt)}function tt(J,xt,yt){return xt||re("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(xt,yt)}let Z=C.length;function dt(J,xt,yt){let Ut,Ft,I,X=J.x-xt.x,ht=J.y-xt.y,$=yt.x-J.x,K=yt.y-J.y,R=X*X+ht*ht,bt=X*K-ht*$;if(Math.abs(bt)>Number.EPSILON){let rt=Math.sqrt(R),Lt=Math.sqrt($*$+K*K),Y=xt.x-ht/rt,Jt=xt.y+X/rt,Rt=yt.x-K/Lt,Ct=yt.y+$/Lt,w=((Rt-Y)*K-(Ct-Jt)*$)/(X*K-ht*$);Ut=Y+X*w-J.x,Ft=Jt+ht*w-J.y;let x=Ut*Ut+Ft*Ft;if(x<=2)return new Gt(Ut,Ft);I=Math.sqrt(x/2)}else{let rt=!1;X>Number.EPSILON?$>Number.EPSILON&&(rt=!0):X<-Number.EPSILON?$<-Number.EPSILON&&(rt=!0):Math.sign(ht)===Math.sign(K)&&(rt=!0),rt?(Ut=-ht,Ft=X,I=Math.sqrt(R)):(Ut=X,Ft=ht,I=Math.sqrt(R/2))}return new Gt(Ut/I,Ft/I)}let ut=[];for(let J=0,xt=z.length,yt=xt-1,Ut=J+1;J<xt;J++,yt++,Ut++)yt===xt&&(yt=0),Ut===xt&&(Ut=0),ut[J]=dt(z[J],z[yt],z[Ut]);let vt=[],St,Dt=ut.concat();for(let J=0,xt=q;J<xt;J++){let yt=G[J];St=[];for(let Ut=0,Ft=yt.length,I=Ft-1,X=Ut+1;Ut<Ft;Ut++,I++,X++)I===Ft&&(I=0),X===Ft&&(X=0),St[Ut]=dt(yt[Ut],yt[I],yt[X]);vt.push(St),Dt=Dt.concat(St)}let kt;if(m===0)kt=Ki.triangulateShape(z,G);else{let J=[],xt=[];for(let yt=0;yt<m;yt++){let Ut=yt/m,Ft=p*Math.cos(Ut*Math.PI/2),I=g*Math.sin(Ut*Math.PI/2)+y;for(let X=0,ht=z.length;X<ht;X++){let $=tt(z[X],ut[X],I);Et($.x,$.y,-Ft),Ut===0&&J.push($)}for(let X=0,ht=q;X<ht;X++){let $=G[X];St=vt[X];let K=[];for(let R=0,bt=$.length;R<bt;R++){let rt=tt($[R],St[R],I);Et(rt.x,rt.y,-Ft),Ut===0&&K.push(rt)}Ut===0&&xt.push(K)}}kt=Ki.triangulateShape(J,xt)}let L=kt.length,nt=g+y;for(let J=0;J<Z;J++){let xt=u?tt(C[J],Dt[J],nt):C[J];M?(f.copy(A.normals[0]).multiplyScalar(xt.x),T.copy(A.binormals[0]).multiplyScalar(xt.y),S.copy(E[0]).add(f).add(T),Et(S.x,S.y,S.z)):Et(xt.x,xt.y,0)}for(let J=1;J<=d;J++)for(let xt=0;xt<Z;xt++){let yt=u?tt(C[xt],Dt[xt],nt):C[xt];M?(f.copy(A.normals[J]).multiplyScalar(yt.x),T.copy(A.binormals[J]).multiplyScalar(yt.y),S.copy(E[J]).add(f).add(T),Et(S.x,S.y,S.z)):Et(yt.x,yt.y,h/d*J)}for(let J=m-1;J>=0;J--){let xt=J/m,yt=p*Math.cos(xt*Math.PI/2),Ut=g*Math.sin(xt*Math.PI/2)+y;for(let Ft=0,I=z.length;Ft<I;Ft++){let X=tt(z[Ft],ut[Ft],Ut);Et(X.x,X.y,h+yt)}for(let Ft=0,I=G.length;Ft<I;Ft++){let X=G[Ft];St=vt[Ft];for(let ht=0,$=X.length;ht<$;ht++){let K=tt(X[ht],St[ht],Ut);M?Et(K.x,K.y+E[d-1].y,E[d-1].x+yt):Et(K.x,K.y,h+yt)}}}j(),Q();function j(){let J=r.length/3;if(u){let xt=0,yt=Z*xt;for(let Ut=0;Ut<L;Ut++){let Ft=kt[Ut];O(Ft[2]+yt,Ft[1]+yt,Ft[0]+yt)}xt=d+m*2,yt=Z*xt;for(let Ut=0;Ut<L;Ut++){let Ft=kt[Ut];O(Ft[0]+yt,Ft[1]+yt,Ft[2]+yt)}}else{for(let xt=0;xt<L;xt++){let yt=kt[xt];O(yt[2],yt[1],yt[0])}for(let xt=0;xt<L;xt++){let yt=kt[xt];O(yt[0]+Z*d,yt[1]+Z*d,yt[2]+Z*d)}}n.addGroup(J,r.length/3-J,0)}function Q(){let J=r.length/3,xt=0;F(z,xt),xt+=z.length;for(let yt=0,Ut=G.length;yt<Ut;yt++){let Ft=G[yt];F(Ft,xt),xt+=Ft.length}n.addGroup(J,r.length/3-J,1)}function F(J,xt){let yt=J.length;for(;--yt>=0;){let Ut=yt,Ft=yt-1;Ft<0&&(Ft=J.length-1);for(let I=0,X=d+m*2;I<X;I++){let ht=Z*I,$=Z*(I+1),K=xt+Ut+ht,R=xt+Ft+ht,bt=xt+Ft+$,rt=xt+Ut+$;V(K,R,bt,rt)}}}function Et(J,xt,yt){l.push(J),l.push(xt),l.push(yt)}function O(J,xt,yt){mt(J),mt(xt),mt(yt);let Ut=r.length/3,Ft=v.generateTopUV(n,r,Ut-3,Ut-2,Ut-1);_t(Ft[0]),_t(Ft[1]),_t(Ft[2])}function V(J,xt,yt,Ut){mt(J),mt(xt),mt(Ut),mt(xt),mt(yt),mt(Ut);let Ft=r.length/3,I=v.generateSideWallUV(n,r,Ft-6,Ft-3,Ft-2,Ft-1);_t(I[0]),_t(I[1]),_t(I[3]),_t(I[1]),_t(I[2]),_t(I[3])}function mt(J){r.push(l[J*3+0]),r.push(l[J*3+1]),r.push(l[J*3+2])}function _t(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qd(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ja[r.type]().fromJSON(r)),new i(n,t.options)}},jd={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],d=t[r*3+1];return[new Gt(s,a),new Gt(o,l),new Gt(c,d)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[r*3],p=t[r*3+1],g=t[r*3+2],y=t[s*3],m=t[s*3+1],_=t[s*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Gt(a,1-l),new Gt(c,1-h),new Gt(u,1-g),new Gt(y,1-_)]:[new Gt(o,1-l),new Gt(d,1-h),new Gt(p,1-g),new Gt(m,1-_)]}};Tr=class i extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_n=class i extends Ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,h=t/o,u=e/l,p=[],g=[],y=[],m=[];for(let _=0;_<d;_++){let v=_*u-a;for(let E=0;E<c;E++){let M=E*h-s;g.push(M,-v,0),y.push(0,0,1),m.push(E/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let E=v+c*_,M=v+c*(_+1),A=v+1+c*(_+1),T=v+1+c*_;p.push(E,M,T),p.push(M,A,T)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wr=class i extends Ye{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],d=[],h=t,u=(e-t)/r,p=new W,g=new Gt;for(let y=0;y<=r;y++){for(let m=0;m<=n;m++){let _=s+m/n*a;p.x=h*Math.cos(_),p.y=h*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let y=0;y<r;y++){let m=y*(n+1);for(let _=0;_<n;_++){let v=_+m,E=v,M=v+n+1,A=v+n+2,T=v+1;o.push(E,M,T),o.push(M,A,T)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tn=class i extends Ye{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new W,u=new W,p=[],g=[],y=[],m=[];for(let _=0;_<=n;_++){let v=[],E=_/n,M=a+E*o,A=t*Math.cos(M),T=Math.sqrt(t*t-A*A),f=0;_===0&&a===0?f=.5/e:_===n&&l===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=r+P*s;h.x=-T*Math.cos(C),h.y=A,h.z=T*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),m.push(P+f,1-E),v.push(c++)}d.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let E=d[_][v+1],M=d[_][v],A=d[_+1][v],T=d[_+1][v+1];(_!==0||a>0)&&p.push(E,M,T),(_!==n-1||l<Math.PI)&&p.push(M,A,T)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ni=class i extends Ye{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],d=[],h=[],u=new W,p=new W,g=new W;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let _=0;_<=r;_++){let v=_/r*s;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(p,u).normalize(),d.push(g.x,g.y,g.z),h.push(_/r),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=r;m++){let _=(r+1)*y+m-1,v=(r+1)*(y-1)+m-1,E=(r+1)*(y-1)+m,M=(r+1)*y+m;l.push(_,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ts=class i extends Ye{constructor(t=new vr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new Gt,d=new W,h=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(p,2));function y(){for(let E=0;E<e;E++)m(E);m(s===!1?e:0),v(),_()}function m(E){d=t.getPointAt(E/e,d);let M=a.normals[E],A=a.binormals[E];for(let T=0;T<=r;T++){let f=T/r*Math.PI*2,S=Math.sin(f),P=-Math.cos(f);l.x=P*M.x+S*A.x,l.y=P*M.y+S*A.y,l.z=P*M.z+S*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function _(){for(let E=1;E<=e;E++)for(let M=1;M<=r;M++){let A=(r+1)*(E-1)+(M-1),T=(r+1)*E+(M-1),f=(r+1)*E+M,S=(r+1)*(E-1)+M;g.push(A,T,S),g.push(T,f,S)}}function v(){for(let E=0;E<=e;E++)for(let M=0;M<=r;M++)c.x=E/e,c.y=M/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};lu={clone:ss,merge:hn},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(r.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Me=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ar=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Di=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends Di{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:s=t,o=2*e-n;break;case kl:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=t,l=2*n-e;break;case kl:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(r-e),y=g*g,m=y*g,_=-u*m+2*u*y-u*g,v=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let A=0;A!==o;++A)s[A]=_*a[d+A]+v*a[c+A]+E*a[l+A]+M*a[h+A];return s}},eo=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(r-e),h=1-d;for(let u=0;u!==o;++u)s[u]=a[c+u]*h+a[l+u]*d;return s}},no=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},io=class extends Di{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(n-e)/(r-e),y=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*y+a[l+m]*g;return s}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],_=p*u+g*2,v=h[_],E=h[_+1],M=t*u+g*2,A=d[M],T=d[M+1],f=rf(n,e,v,A,r);s[g]=cu(f,y,E,T,m)}return s}};Pn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ea(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Ol:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ea(this.settings)&&(mh(this.settings.inTangents,t),mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ea(this.settings)&&(gh(this.settings.inTangents,t),gh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&sd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ra,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){let y=e[h+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ea(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ba;Ui=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=tr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;so=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};so.prototype.ValueTypeName="color";ro=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};ro.prototype.ValueTypeName="number";ao=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let d=c+o;c!==d;c+=4)cn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Rr=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;Fi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=tr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;oo=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};oo.prototype.ValueTypeName="vector";lo=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new lo,co=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";Cr=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fl=new Te,_h=new W,xh=new W,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ta=new W,wa=new cn,Kn=new W,Pr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,wa,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,wa,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Kn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ri=new W,vh=new Gt,yh=new Gt,fn=class extends Pr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,vh,yh),e.subVectors(yh,vh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=class extends Pr{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xl=class extends ho{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vs=-90,ys=1,Ps=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(vs,ys,t,e);r.layers=this.layers,this.add(r);let s=new fn(vs,ys,t,e);s.layers=this.layers,this.add(s);let a=new fn(vs,ys,t,e);a.layers=this.layers,this.add(a);let o=new fn(vs,ys,t,e);o.layers=this.layers,this.add(o);let l=new fn(vs,ys,t,e);l.layers=this.layers,this.add(l);let c=new fn(vs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},uo=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},bc="\\[\\]\\.:\\/",af=new RegExp("["+bc+"]","g"),Ec="[^"+bc+"]",of="[^"+bc.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Ec),cf=/(WCOD+)?/.source.replace("WCOD",of),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),df=new RegExp("^"+lf+cf+hf+uf+"$"),ff=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],ql=class{constructor(t,e,n){let r=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(af,"")}static parseTrackName(t){let e=df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ff.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(r)||Aa.includes(s)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=ql;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];p_=new Float32Array(1),Yl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Lu(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function gf(i){let t=new WeakMap;function e(l,c){let d=l.array,h=l.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,h),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){let h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let y=u[p],m=u[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,y=u.length;g<y;g++){let m=u[g];i.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:s,remove:a,update:o}}function il(i,t,e){return new qr(i,{minFilter:yi,generateMipmaps:t,type:Xn,colorSpace:er,depthBuffer:e})}function Bs(i,t,e){return new xn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:en,blending:es,depthTest:!1,depthWrite:!1})}function uu(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function du(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function jm(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function t0(i,t,e,n,r,s){let a=new he(0),o=r===!0?0:1,l,c,d=null,h=0,u=null,p=new WeakMap,g=null;function y(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let f=T.mapping;(f===vi||f===Bi||f===Ur||f===Fr)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(A):T=t.get(T)}return T}function m(A){let T=A.background,f=p.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(A,f));let S=A.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Cc(i)),f.renderTarget=g.fromTexture(T,S,f.renderTarget),f.texture!==T&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),T.addEventListener("dispose",f.onTextureDispose),f.texture=T),f.version=T.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function _(A){let T=!1,f=y(A);f===null?E(a,o):f&&f.isColor&&(E(f,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,T){let f=y(T);f&&f.isCubeTexture?(c===void 0&&(c=new ee(new Pi(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ss(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=ye.getTransfer(f.colorSpace)!==Ae,(d!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ee(new _n(2,2),new xn({name:"BackgroundMaterial",uniforms:ss(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ye.getTransfer(f.colorSpace)!==Ae,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,T){A.getRGB(tl,Sc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,T,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:_,addToRenderList:v,dispose:M}}function e0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(G,k,D,q,z){let tt=!1,Z=h(G,q,D,k);s!==Z&&(s=Z,c(s.object)),tt=p(G,q,D,z),tt&&g(G,q,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,M(G,k,D,q),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function d(G){return i.deleteVertexArray(G)}function h(G,k,D,q){let z=q.wireframe===!0,tt=n[k.id];tt===void 0&&(tt={},n[k.id]=tt);let Z=G.isInstancedMesh===!0?G.id:0,dt=tt[Z];dt===void 0&&(dt={},tt[Z]=dt);let ut=dt[D.id];ut===void 0&&(ut={},dt[D.id]=ut);let vt=ut[z];return vt===void 0&&(vt=u(l()),ut[z]=vt),vt}function u(G){let k=[],D=[],q=[];for(let z=0;z<e;z++)k[z]=0,D[z]=0,q[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:q,object:G,attributes:{},index:null}}function p(G,k,D,q){let z=s.attributes,tt=k.attributes,Z=0,dt=D.getAttributes();for(let ut in dt)if(dt[ut].location>=0){let St=z[ut],Dt=tt[ut];if(Dt===void 0&&(ut==="instanceMatrix"&&G.instanceMatrix&&(Dt=G.instanceMatrix),ut==="instanceColor"&&G.instanceColor&&(Dt=G.instanceColor)),St===void 0||St.attribute!==Dt||Dt&&St.data!==Dt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==q}function g(G,k,D,q){let z={},tt=k.attributes,Z=0,dt=D.getAttributes();for(let ut in dt)if(dt[ut].location>=0){let St=tt[ut];St===void 0&&(ut==="instanceMatrix"&&G.instanceMatrix&&(St=G.instanceMatrix),ut==="instanceColor"&&G.instanceColor&&(St=G.instanceColor));let Dt={};Dt.attribute=St,St&&St.data&&(Dt.data=St.data),z[ut]=Dt,Z++}s.attributes=z,s.attributesNum=Z,s.index=q}function y(){let G=s.newAttributes;for(let k=0,D=G.length;k<D;k++)G[k]=0}function m(G){_(G,0)}function _(G,k){let D=s.newAttributes,q=s.enabledAttributes,z=s.attributeDivisors;D[G]=1,q[G]===0&&(i.enableVertexAttribArray(G),q[G]=1),z[G]!==k&&(i.vertexAttribDivisor(G,k),z[G]=k)}function v(){let G=s.newAttributes,k=s.enabledAttributes;for(let D=0,q=k.length;D<q;D++)k[D]!==G[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function E(G,k,D,q,z,tt,Z){Z===!0?i.vertexAttribIPointer(G,k,D,z,tt):i.vertexAttribPointer(G,k,D,q,z,tt)}function M(G,k,D,q){y();let z=q.attributes,tt=D.getAttributes(),Z=k.defaultAttributeValues;for(let dt in tt){let ut=tt[dt];if(ut.location>=0){let vt=z[dt];if(vt===void 0&&(dt==="instanceMatrix"&&G.instanceMatrix&&(vt=G.instanceMatrix),dt==="instanceColor"&&G.instanceColor&&(vt=G.instanceColor)),vt!==void 0){let St=vt.normalized,Dt=vt.itemSize,kt=t.get(vt);if(kt===void 0)continue;let L=kt.buffer,nt=kt.type,j=kt.bytesPerElement,Q=nt===i.INT||nt===i.UNSIGNED_INT||vt.gpuType===go;if(vt.isInterleavedBufferAttribute){let F=vt.data,Et=F.isInterleavedBuffer===!0?F.stride:F.itemSize,O=vt.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let V=0;V<ut.locationSize;V++)_(ut.location+V,F.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let V=0;V<ut.locationSize;V++)m(ut.location+V);i.bindBuffer(i.ARRAY_BUFFER,L);for(let V=0;V<ut.locationSize;V++)E(ut.location+V,Dt/ut.locationSize,nt,St,Et*j,(O+Dt/ut.locationSize*V)*j,Q)}else{if(vt.isInstancedBufferAttribute){for(let F=0;F<ut.locationSize;F++)_(ut.location+F,vt.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let F=0;F<ut.locationSize;F++)m(ut.location+F);i.bindBuffer(i.ARRAY_BUFFER,L);for(let F=0;F<ut.locationSize;F++)E(ut.location+F,Dt/ut.locationSize,nt,St,Dt*j,Dt/ut.locationSize*F*j,Q)}}else if(Z!==void 0){let St=Z[dt];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(ut.location,St);break;case 3:i.vertexAttrib3fv(ut.location,St);break;case 4:i.vertexAttrib4fv(ut.location,St);break;default:i.vertexAttrib1fv(ut.location,St)}}}}v()}function A(){P();for(let G in n){let k=n[G];for(let D in k){let q=k[D];for(let z in q){let tt=q[z];for(let Z in tt)d(tt[Z].object),delete tt[Z];delete q[z]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let k=n[G.id];for(let D in k){let q=k[D];for(let z in q){let tt=q[z];for(let Z in tt)d(tt[Z].object),delete tt[Z];delete q[z]}}delete n[G.id]}function f(G){for(let k in n){let D=n[k];for(let q in D){let z=D[q];if(z[G.id]===void 0)continue;let tt=z[G.id];for(let Z in tt)d(tt[Z].object),delete tt[Z];delete z[G.id]}}}function S(G){for(let k in n){let D=n[k],q=G.isInstancedMesh===!0?G.id:0,z=D[q];if(z!==void 0){for(let tt in z){let Z=z[tt];for(let dt in Z)d(Z[dt].object),delete Z[dt];delete z[tt]}delete D[q],Object.keys(D).length===0&&delete n[k]}}}function P(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function n0(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function i0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(f){return!(f!==qn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==En&&f!==Ln&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(oe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:T}}function s0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Vn,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,_=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let v=s?0:n,E=v*4,M=_.clippingState||null;l.value=M,M=d(g,u,E,p);for(let A=0;A!==E;++A)M[A]=e[A];_.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let _=p+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let E=0,M=p;E!==y;++E,M+=4)a.copy(h[E]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function h0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function f0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ur||p===Fr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new qr(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ur||p===Fr,y=p===vi||p===Bi;if(g||y){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Os(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Os(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===Ur?u.mapping=vi:p===Fr&&(u.mapping=Bi),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function p0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&jn("WebGLRenderer: "+n+" extension not supported."),r}}}function m0(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(t.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function h(g){let y=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,E=m.count>=65535?lr:or,M=new E(Math.ceil(v/3)*6,1),A=M.array;if(y!==null){let f=y.array;_=y.version;for(let S=0,P=0;S<v;S+=3){let C=f[S+0],G=f[S+1],k=f[S+2];A[P++]=C,A[P++]=G,A[P++]=G,A[P++]=k,A[P++]=k,A[P++]=C}}else{_=m.version;for(let f=0,S=0;f<v;f+=3){let P=f+0,C=f+1,G=f+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=G,A[S++]=G,A[S++]=P}}M.version=_;let T=s.get(g);T&&t.remove(T),s.set(g,M)}function u(g){let y=s.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&h(g)}else h(g);return s.get(g)}function p(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function g0(i,t,e){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,s,h*a),e.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,s,h*a,p),e.update(u,n,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,h,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function _0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function x0(i,t,e){let n=new WeakMap,r=new Le;function s(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let P=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let M=o.attributes.position.count*E,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*h),f=new sr(T,M,A,h);f.type=Ln,f.needsUpdate=!0;let S=E*4;for(let C=0;C<h;C++){let G=m[C],k=_[C],D=v[C],q=M*A*4*C;for(let z=0;z<G.count;z++){let tt=z*S;p===!0&&(r.fromBufferAttribute(G,z),T[q+tt+0]=r.x,T[q+tt+1]=r.y,T[q+tt+2]=r.z,T[q+tt+3]=0),g===!0&&(r.fromBufferAttribute(k,z),T[q+tt+4]=r.x,T[q+tt+5]=r.y,T[q+tt+6]=r.z,T[q+tt+7]=0),y===!0&&(r.fromBufferAttribute(D,z),T[q+tt+8]=r.x,T[q+tt+9]=r.y,T[q+tt+10]=r.z,T[q+tt+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:f,size:new Gt(M,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function v0(i,t,e,n,r){let s=new WeakMap;function a(c){let d=r.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return u}function o(){s=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}function M0(i,t,e,n,r,s){let a=new Rn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ye;d.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Se([0,2,0,0,2,0],2));let h=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ee(d,h),p=new Lr(-1,1,1,-1,0,1),g=null,y=null,m=!1,_,v=null,E=[],M=!1,A=performance.now();this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(T,f)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let f=a.width,S=a.height;E.length>0&&o===null&&(o=new Rn(f,S,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(f,S,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&E.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new _i(f,S),s===!0&&(c.format=ai,c.type=is)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<E.length;C++){let G=E[C];G.setSize&&G.setSize(f,S),P&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(T,f){if(m||T.toneMapping===ri&&E.length===0)return!1;if(v=f,f!==null){let S=f.width,P=f.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return M===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=_,m=!0;let f=performance.now(),S=(f-A)/1e3;A=f;let P=a,C=o;for(let G=0;G<E.length;G++){let k=E[G];k.enabled!==!1&&(k.render(T,C,P,S),k.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,h.defines={},ye.getTransfer(g)===Ae&&(h.defines.SRGB_TRANSFER="");let G=y0[y];G&&(h.defines[G]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=mu[r];if(s===void 0&&(s=new Float32Array(r),mu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rl(i,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),Je(e,n)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Je(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;_u.set(n),i.uniformMatrix4fv(this.addr,!1,_u),Je(e,n)}}function C0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function al(i){return i.version===0&&(i.compareFunction=gc,i.needsUpdate=!0),i}function O0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=al(Ou):s=Fu,e.setTexture2D(t||s,r)}function B0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ku,r)}function z0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=al(Bu):s=Gu,e.setTextureCube(t||s,r)}function k0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||zu,r)}function G0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return E0;case 35666:return T0;case 35674:return w0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return N0;case 36294:return D0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}function H0(i,t){i.uniform1fv(this.addr,t)}function V0(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function W0(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function X0(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function q0(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y0(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z0(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function Q0(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){let n=this.cache,r=t.length,s=rl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(Ou):a=Fu;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function sg(i,t,e){let n=this.cache,r=t.length,s=rl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ku,s[a])}function rg(i,t,e){let n=this.cache,r=t.length,s=rl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(Bu):a=Gu;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function ag(i,t,e){let n=this.cache,r=t.length,s=rl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||zu,s[a])}function og(i){switch(i){case 5126:return H0;case 35664:return V0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return $0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function yu(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,r=n.length;for(Ac.lastIndex=0;;){let s=Ac.exec(n),a=Ac.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){yu(e,c===void 0?new Ic(o,i,t):new Pc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Lc(o),yu(e,h)),e=h}}}function Mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function ug(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function dg(i){ye._getMatrix(Su,ye.workingColorSpace,i);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+ug(i.getShaderSource(t),o)}else return s}function fg(i,t){let e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function mg(i,t){let e=pg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function gg(){ye.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function xg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xr(i){return i!==""}function Eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Nc(i){return i.replace(yg,Mg)}function Mg(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(e)}function wu(i){return i.replace(Sg,bg)}function bg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Au(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(i){return Eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ig(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ag(e),h=Cg(e),u=_g(e),p=xg(s),g=r.createProgram(),y,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(y=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?de.tonemapping_pars_fragment:"",e.toneMapping!==ri?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Nc(a),a=Eu(a,e),a=Tu(a,e),o=Nc(o),o=Eu(o,e),o=Tu(o,e),a=wu(a),o=wu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+y+a,E=_+m+o,M=Mu(r,r.VERTEX_SHADER,v),A=Mu(r,r.FRAGMENT_SHADER,E);r.attachShader(g,M),r.attachShader(g,A),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(A)||"",q=G.trim(),z=k.trim(),tt=D.trim(),Z=!0,dt=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,A);else{let ut=bu(r,M,"vertex"),vt=bu(r,A,"fragment");re("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+ut+`
`+vt)}else q!==""?oe("WebGLProgram: Program Info Log:",q):(z===""||tt==="")&&(dt=!1);dt&&(C.diagnostics={runnable:Z,programLog:q,vertexShader:{log:z,prefix:y},fragmentShader:{log:tt,prefix:m}})}r.deleteShader(M),r.deleteShader(A),f=new Fs(r,g),S=vg(r,g)}let f;this.getUniforms=function(){return f===void 0&&T(this),f};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,cg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}function Lg(i){return i===zi||i===Gr||i===Hr}function Ng(i,t,e,n,r,s){let a=new rr,o=new Dc,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,S,P,C,G,k){let D=C.fog,q=G.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,tt=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,Z=t.get(f.envMap||z,tt),dt=u[f.type],ut=n.precision;f.precision!==null&&(ut=n.getMaxPrecision(f.precision),ut!==f.precision&&oe("WebGLProgram.getParameters:",f.precision,"not supported, using",ut,"instead."));let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=vt!==void 0?vt.length:0,Dt=0;q.morphAttributes.position!==void 0&&(Dt=1),q.morphAttributes.normal!==void 0&&(Dt=2),q.morphAttributes.color!==void 0&&(Dt=3);let kt,L,nt,j;if(dt){let Bt=li[dt];kt=Bt.vertexShader,L=Bt.fragmentShader}else{kt=f.vertexShader,L=f.fragmentShader;let Bt=o.getVertexShaderStage(f),se=o.getFragmentShaderStage(f);o.update(f,Bt,se),nt=Bt.id,j=se.id}let Q=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),Et=G.isInstancedMesh===!0,O=G.isBatchedMesh===!0,V=!!f.map,mt=!!f.matcap,_t=!!Z,J=_t&&Z.isPMREMTexture===!0,xt=!!f.aoMap,yt=!!f.lightMap,Ut=!!f.bumpMap&&f.wireframe===!1,Ft=!!f.normalMap,I=!!f.displacementMap,X=!!f.emissiveMap,ht=!!f.metalnessMap,$=!!f.roughnessMap,K=f.anisotropy>0,R=f.clearcoat>0,bt=f.diffuseRoughness>0,rt=f.dispersion>0,Lt=f.retroreflectivity>0,Y=f.iridescence>0,Jt=f.sheen>0,Rt=f.transmission>0,Ct=K&&!!f.anisotropyMap,w=R&&!!f.clearcoatMap,x=R&&!!f.clearcoatNormalMap,B=R&&!!f.clearcoatRoughnessMap,gt=bt&&!!f.diffuseRoughnessMap,st=Y&&!!f.iridescenceMap,Mt=Y&&!!f.iridescenceThicknessMap,Tt=Jt&&!!f.sheenColorMap,ot=Jt&&!!f.sheenRoughnessMap,at=!!f.specularMap,ft=!!f.specularColorMap,Ot=!!f.specularIntensityMap,U=Rt&&!!f.transmissionMap,ct=Rt&&!!f.thicknessMap,At=!!f.gradientMap,It=!!f.alphaMap,Nt=f.alphaTest>0,Ht=!!f.alphaHash,Qt=!!f.extensions,wt=ri;f.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(wt=i.toneMapping);let ne=J?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Xt={shaderID:dt,shaderType:f.type,shaderName:f.name,vertexShader:kt,fragmentShader:L,defines:f.defines,customVertexShaderID:nt,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:ut,batching:O,batchingColor:O&&G._colorsTexture!==null,instancing:Et,instancingColor:Et&&G.instanceColor!==null,instancingMorph:Et&&G.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:V,matcap:mt,envMap:_t,envMapMode:_t&&Z.mapping,envMapPMREM:J,envMapMaxLod:J?ne.length-1:null,envMapSize:J?ne[0].width:null,aoMap:xt,lightMap:yt,bumpMap:Ut,normalMap:Ft,displacementMap:I,emissiveMap:X,normalMapObjectSpace:Ft&&f.normalMapType===Xh,normalMapTangentSpace:Ft&&f.normalMapType===Vr,packedNormalMap:Ft&&f.normalMapType===Vr&&Lg(f.normalMap.format),metalnessMap:ht,roughnessMap:$,anisotropy:K,anisotropyMap:Ct,clearcoat:R,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:bt,diffuseRoughnessMap:gt,dispersion:rt,retroreflection:Lt,iridescence:Y,iridescenceMap:st,iridescenceThicknessMap:Mt,sheen:Jt,sheenColorMap:Tt,sheenRoughnessMap:ot,specularMap:at,specularColorMap:ft,specularIntensityMap:Ot,transmission:Rt,transmissionMap:U,thicknessMap:ct,gradientMap:At,opaque:f.transparent===!1&&f.blending===Ns&&f.alphaToCoverage===!1,alphaMap:It,alphaTest:Nt,alphaHash:Ht,combine:f.combine,mapUv:V&&p(f.map.channel),aoMapUv:xt&&p(f.aoMap.channel),lightMapUv:yt&&p(f.lightMap.channel),bumpMapUv:Ut&&p(f.bumpMap.channel),normalMapUv:Ft&&p(f.normalMap.channel),displacementMapUv:I&&p(f.displacementMap.channel),emissiveMapUv:X&&p(f.emissiveMap.channel),metalnessMapUv:ht&&p(f.metalnessMap.channel),roughnessMapUv:$&&p(f.roughnessMap.channel),anisotropyMapUv:Ct&&p(f.anisotropyMap.channel),clearcoatMapUv:w&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(f.sheenRoughnessMap.channel),specularMapUv:at&&p(f.specularMap.channel),specularColorMapUv:ft&&p(f.specularColorMap.channel),specularIntensityMapUv:Ot&&p(f.specularIntensityMap.channel),transmissionMapUv:U&&p(f.transmissionMap.channel),thicknessMapUv:ct&&p(f.thicknessMap.channel),alphaMapUv:It&&p(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ft||K),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(V||It),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&Ft===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:F,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:V&&f.map.isVideoTexture===!0&&ye.getTransfer(f.map.colorSpace)===Ae,decodeVideoTextureEmissive:X&&f.emissiveMap.isVideoTexture===!0&&ye.getTransfer(f.emissiveMap.colorSpace)===Ae,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===si,flipSided:f.side===en,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Qt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&f.extensions.multiDraw===!0||O)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)S.push(P),S.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(m(S,f),_(S,f)),S.push(f.customProgramCacheKey),S.join()}function m(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function _(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let S=u[f.type],P;if(S){let C=li[S];P=lu.clone(C.uniforms)}else P=f.uniforms;return P}function E(f,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new Ig(i,S,f,r),c.push(P),d.set(S,P)),P}function M(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function Dg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,y,m,_){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:_},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=m,v.group=_),t++,v}function l(u,p,g,y,m,_,v){v.reversedDepth===!0&&(m=-m);let E=o(u,p,g,y,m,_);g.transmission>0?n.push(E):g.transparent===!0?r.push(E):e.push(E)}function c(u,p,g,y,m,_){let v=o(u,p,g,y,m,_);g.transmission>0?n.unshift(v):g.transparent===!0?r.unshift(v):e.unshift(v)}function d(u,p){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(p||Ru),r.length>1&&r.sort(p||Ru)}function h(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:d}}function Fg(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Cu,i.set(n,[a])):r>=s.length?(a=new Cu,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){let t=new Og,e=Bg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,s=new Te,a=new Te;function o(c){let d=0,h=0,u=0,p=0,g=0,y=0,m=0,_=0,v=0,E=0,M=0,A=0,T=0,f=0,S=0,P=0;c.sort(kg);for(let G=0,k=c.length;G<k;G++){let D=c[G],q=D.color,z=D.intensity,tt=D.distance,Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===zi?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=q.r*z,h+=q.g*z,u+=q.b*z;else if(D.isSunLight){let dt=t.get(D);if(dt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,vt=e.get(D);vt.shadowIntensity=ut.intensity,vt.shadowBias=ut.bias,vt.shadowNormalBias=ut.normalBias,vt.shadowRadius=ut.radius,vt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),n.sunShadow[g]=vt,n.sunShadowMap[g]=Z;let St=ut.getViewportCount();for(let Dt=0;Dt<St;Dt++)n.sunShadowMatrix[y+Dt]=ut.getMatrix(Dt),n.sunShadowCascade[y+Dt]=ut._cascadeData[Dt];y+=St,g++}n.sun[p]=dt,p++}else if(D.isDirectionalLight){let dt=t.get(D);if(dt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,vt=e.get(D);vt.shadowIntensity=ut.intensity,vt.shadowBias=ut.bias,vt.shadowNormalBias=ut.normalBias,vt.shadowRadius=ut.radius,vt.shadowMapSize=ut.mapSize,n.directionalShadow[m]=vt,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=dt,m++}else if(D.isSpotLight){let dt=t.get(D);dt.position.setFromMatrixPosition(D.matrixWorld),dt.color.copy(q).multiplyScalar(z),dt.distance=tt,dt.coneCos=Math.cos(D.angle),dt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),dt.decay=D.decay,n.spot[v]=dt;let ut=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,ut.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=ut.matrix,D.castShadow){let vt=e.get(D);vt.shadowIntensity=ut.intensity,vt.shadowBias=ut.bias,vt.shadowNormalBias=ut.normalBias,vt.shadowRadius=ut.radius,vt.shadowMapSize=ut.mapSize,n.spotShadow[v]=vt,n.spotShadowMap[v]=Z,f++}v++}else if(D.isRectAreaLight){let dt=t.get(D);dt.color.copy(q).multiplyScalar(z),dt.halfWidth.set(D.width*.5,0,0),dt.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=dt,E++}else if(D.isPointLight){let dt=t.get(D);if(dt.color.copy(D.color).multiplyScalar(D.intensity),dt.distance=D.distance,dt.decay=D.decay,D.castShadow){let ut=D.shadow,vt=e.get(D);vt.shadowIntensity=ut.intensity,vt.shadowBias=ut.bias,vt.shadowNormalBias=ut.normalBias,vt.shadowRadius=ut.radius,vt.shadowMapSize=ut.mapSize,vt.shadowCameraNear=ut.camera.near,vt.shadowCameraFar=ut.camera.far,n.pointShadow[_]=vt,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=D.shadow.matrix,T++}n.point[_]=dt,_++}else if(D.isHemisphereLight){let dt=t.get(D);dt.skyColor.copy(D.color).multiplyScalar(z),dt.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[M]=dt,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==f||C.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=m,C.pointLength=_,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=f,C.numSpotMaps=S,n.version=zg++)}function l(c,d){let h=0,u=0,p=0,g=0,y=0,m=0,_=d.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),h++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(_),u++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),a.identity(),s.copy(M.matrixWorld),s.premultiply(_),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),p++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new Gg(i),e=[],n=[],r=[];function s(h){d.camera=h,e.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hg(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Iu(i),t.set(r,[o])):s>=a.length?(o=new Iu(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Yg(i,t,e){let n=new Ii,r=new Gt,s=new Gt,a=new Le,o=new ja,l=new Qa,c={},d=e.maxTextureSize,h={[Oi]:en,[en]:Oi,[si]:si},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let _=this.type;this.render=function(T,f,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===fo&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),k=i.state;k.setBlending(es),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=_!==this.type;D&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(z=>z.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,z=T.length;q<z;q++){let tt=T[q],Z=tt.shadow;if(Z===void 0){oe("WebGLShadowMap:",tt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let dt=Z.getFrameExtents();r.multiply(dt),s.copy(Z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/dt.x),r.x=s.x*dt.x,Z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/dt.y),r.y=s.y*dt.y,Z.mapSize.y=s.y));let ut=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ut,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ls){if(tt.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Rn(r.x,r.y,{format:zi,type:Xn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),Z.map.texture.name=tt.name+".shadowMap",Z.map.depthTexture=new _i(r.x,r.y,Ln),Z.map.depthTexture.name=tt.name+".shadowMapDepth",Z.map.depthTexture.format=Qn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ke,Z.map.depthTexture.magFilter=ke}else tt.isPointLight?(Z.map=new qr(r.x),Z.map.depthTexture=new pr(r.x,Wn)):(Z.map=new Rn(r.x,r.y),Z.map.depthTexture=new _i(r.x,r.y,Wn)),Z.map.depthTexture.name=tt.name+".shadowMap",Z.map.depthTexture.format=Qn,this.type===Nr?(Z.map.depthTexture.compareFunction=ut?mc:pc,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ke,Z.map.depthTexture.magFilter=ke);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let vt=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();tt.isPointLight!==!0&&Z.updateMatrices(tt,S);let St=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let Dt=0;Dt<vt;Dt++){let kt=Z.getCamera(Dt);if(tt.isPointLight){let L=Z.camera,nt=Z.matrix,j=tt.distance||L.far;j!==L.far&&(L.far=j,L.updateProjectionMatrix()),Wr.setFromMatrixPosition(tt.matrixWorld),L.position.copy(Wr),Rc.copy(L.position),Rc.add(Xg[Dt]),L.up.copy(qg[Dt]),L.lookAt(Rc),L.updateMatrixWorld(),nt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Pu.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Pu,L.coordinateSystem,L.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(Z.map),i.clear());let L=Z.getViewport(Dt);a.set(s.x*L.x,s.y*L.y,s.x*L.z,s.y*L.w),k.viewport(a)}n=Z.getFrustum(Dt),M(f,S,kt,tt,St,this.type)}Z.isPointLightShadow!==!0&&this.type===Ls&&v(Z,S),Z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,G)};function v(T,f){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Rn(r.x,r.y,{format:zi,type:Xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(f,null,S,u,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(f,null,S,p,y,null)}function E(T,f,S,P){let C=null,G=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)C=G;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=C.uuid,D=f.uuid,q=c[k];q===void 0&&(q={},c[k]=q);let z=q[D];z===void 0&&(z=C.clone(),q[D]=z,f.addEventListener("dispose",A)),C=z}if(C.visible=f.visible,C.wireframe=f.wireframe,P===Ls?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:h[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=S}return C}function M(T,f,S,P,C,G){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===Ls)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let q=t.update(T),z=T.material;if(Array.isArray(z)){let tt=q.groups;for(let Z=0,dt=tt.length;Z<dt;Z++){let ut=tt[Z],vt=z[ut.materialIndex];if(vt&&vt.visible){let St=E(T,vt,P,G);T.onBeforeShadow(i,T,f,S,q,St,ut),i.renderBufferDirect(S,null,q,St,T,ut),T.onAfterShadow(i,T,f,S,q,St,ut)}}}else if(z.visible){let tt=E(T,z,P,G);T.onBeforeShadow(i,T,f,S,q,tt,null),i.renderBufferDirect(S,null,q,tt,T,null),T.onAfterShadow(i,T,f,S,q,tt,null)}}let D=T.children;for(let q=0,z=D.length;q<z;q++)M(D[q],f,S,P,C,G)}function A(T){T.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Zg(i,t){function e(){let U=!1,ct=new Le,At=null,It=new Le(0,0,0,0);return{setMask:function(Nt){At!==Nt&&!U&&(i.colorMask(Nt,Nt,Nt,Nt),At=Nt)},setLocked:function(Nt){U=Nt},setClear:function(Nt,Ht,Qt,wt,ne){ne===!0&&(Nt*=wt,Ht*=wt,Qt*=wt),ct.set(Nt,Ht,Qt,wt),It.equals(ct)===!1&&(i.clearColor(Nt,Ht,Qt,wt),It.copy(ct))},reset:function(){U=!1,At=null,It.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,At=null,It=null,Nt=null;return{setReversed:function(Ht){if(ct!==Ht){let Qt=t.get("EXT_clip_control");Ht?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ct=Ht;let wt=Nt;Nt=null,this.setClear(wt)}},getReversed:function(){return ct},setTest:function(Ht){Ht?F(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(Ht){At!==Ht&&!U&&(i.depthMask(Ht),At=Ht)},setFunc:function(Ht){if(ct&&(Ht=nu[Ht]),It!==Ht){switch(Ht){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Ht}},setLocked:function(Ht){U=Ht},setClear:function(Ht){Nt!==Ht&&(Nt=Ht,ct&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){U=!1,At=null,It=null,Nt=null,ct=!1}}}function r(){let U=!1,ct=null,At=null,It=null,Nt=null,Ht=null,Qt=null,wt=null,ne=null;return{setTest:function(Xt){U||(Xt?F(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Xt){ct!==Xt&&!U&&(i.stencilMask(Xt),ct=Xt)},setFunc:function(Xt,Bt,se){(At!==Xt||It!==Bt||Nt!==se)&&(i.stencilFunc(Xt,Bt,se),At=Xt,It=Bt,Nt=se)},setOp:function(Xt,Bt,se){(Ht!==Xt||Qt!==Bt||wt!==se)&&(i.stencilOp(Xt,Bt,se),Ht=Xt,Qt=Bt,wt=se)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){U=!1,ct=null,At=null,It=null,Nt=null,Ht=null,Qt=null,wt=null,ne=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,d={},h={},u={},p=new WeakMap,g=[],y=null,m=!1,_=null,v=null,E=null,M=null,A=null,T=null,f=null,S=new he(0,0,0),P=0,C=!1,G=null,k=null,D=null,q=null,z=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,dt=0,ut=i.getParameter(i.VERSION);ut.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(ut)[1]),Z=dt>=1):ut.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),Z=dt>=2);let vt=null,St={},Dt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),L=new Le().fromArray(Dt),nt=new Le().fromArray(kt);function j(U,ct,At,It){let Nt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(U,Ht),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<At;Qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ct+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ht}let Q={};Q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(i.DEPTH_TEST),a.setFunc(Ss),Ft(!1),I(Zl),F(i.CULL_FACE),yt(es);function F(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Et(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function O(U,ct){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ct&&u[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),u[i.DRAW_FRAMEBUFFER]=ct,u[i.READ_FRAMEBUFFER]=ct,!0):u[U]===ct?!1:(i.bindFramebuffer(U,ct),u[U]=ct,!0)}function V(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function mt(U,ct){let At=g,It=!1;if(U){At=p.get(ct),At===void 0&&(At=[],p.set(ct,At));let Nt=U.textures;if(At.length!==Nt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,Qt=Nt.length;Ht<Qt;Ht++)At[Ht]=i.COLOR_ATTACHMENT0+Ht;At.length=Nt.length,It=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,It=!0);It&&i.drawBuffers(At)}function _t(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let J={[ns]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};J[wh]=i.MIN,J[Ah]=i.MAX;let xt={[Rh]:i.ZERO,[Ch]:i.ONE,[Ih]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(U,ct,At,It,Nt,Ht,Qt,wt,ne,Xt){if(U===es){m===!0&&(Et(i.BLEND),m=!1);return}if(m===!1&&(F(i.BLEND),m=!0),U!==bh){if(U!==_||Xt!==C){if((v!==ns||A!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,A=ns),Xt)switch(U){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",U);break}else switch(U){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",U);break}E=null,M=null,T=null,f=null,S.set(0,0,0),P=0,_=U,C=Xt}return}Nt=Nt||ct,Ht=Ht||At,Qt=Qt||It,(ct!==v||Nt!==A)&&(i.blendEquationSeparate(J[ct],J[Nt]),v=ct,A=Nt),(At!==E||It!==M||Ht!==T||Qt!==f)&&(i.blendFuncSeparate(xt[At],xt[It],xt[Ht],xt[Qt]),E=At,M=It,T=Ht,f=Qt),(wt.equals(S)===!1||ne!==P)&&(i.blendColor(wt.r,wt.g,wt.b,ne),S.copy(wt),P=ne),_=U,C=!1}function Ut(U,ct){U.side===si?Et(i.CULL_FACE):F(i.CULL_FACE);let At=U.side===en;ct&&(At=!At),Ft(At),U.blending===Ns&&U.transparent===!1?yt(es):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let It=U.stencilWrite;o.setTest(It),It&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){G!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),G=U)}function I(U){U!==Mh?(F(i.CULL_FACE),U!==k&&(U===Zl?i.cullFace(i.BACK):U===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),k=U}function X(U){U!==D&&(Z&&i.lineWidth(U),D=U)}function ht(U,ct,At){U?(F(i.POLYGON_OFFSET_FILL),(q!==ct||z!==At)&&(q=ct,z=At,a.getReversed()&&(ct=-ct,At=-At),i.polygonOffset(ct,At))):Et(i.POLYGON_OFFSET_FILL)}function $(U){U?F(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function K(U){U===void 0&&(U=i.TEXTURE0+tt-1),vt!==U&&(i.activeTexture(U),vt=U)}function R(U,ct,At){At===void 0&&(vt===null?At=i.TEXTURE0+tt-1:At=vt);let It=St[At];It===void 0&&(It={type:void 0,texture:void 0},St[At]=It),(It.type!==U||It.texture!==ct)&&(vt!==At&&(i.activeTexture(At),vt=At),i.bindTexture(U,ct||Q[U]),It.type=U,It.texture=ct)}function bt(){let U=St[vt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(U){re("WebGLState:",U)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(U){re("WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){re("WebGLState:",U)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(U){re("WebGLState:",U)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){re("WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(U){re("WebGLState:",U)}}function w(){try{i.texStorage2D(...arguments)}catch(U){re("WebGLState:",U)}}function x(){try{i.texStorage3D(...arguments)}catch(U){re("WebGLState:",U)}}function B(){try{i.texImage2D(...arguments)}catch(U){re("WebGLState:",U)}}function gt(){try{i.texImage3D(...arguments)}catch(U){re("WebGLState:",U)}}function st(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function Mt(U,ct){h[U]!==ct&&(i.pixelStorei(U,ct),h[U]=ct)}function Tt(U){L.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),L.copy(U))}function ot(U){nt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),nt.copy(U))}function at(U,ct){let At=c.get(ct);At===void 0&&(At=new WeakMap,c.set(ct,At));let It=At.get(U);It===void 0&&(It=i.getUniformBlockIndex(ct,U.name),i.uniformBlockBinding(ct,It,It),At.set(U,It))}function ft(U,ct,At){let Nt=c.get(ct).get(U);l[Nt]!==At&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,At),l[Nt]=At)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},vt=null,St={},u={},l={},p=new WeakMap,g=[],y=null,m=!1,_=null,v=null,E=null,M=null,A=null,T=null,f=null,S=new he(0,0,0),P=0,C=!1,G=null,k=null,D=null,q=null,z=null,L.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:Et,bindFramebuffer:O,getBoundFramebuffer:V,drawBuffers:mt,useProgram:_t,setBlending:yt,setMaterial:Ut,setFlipSided:Ft,setCullFace:I,setLineWidth:X,setPolygonOffset:ht,setScissorTest:$,activeTexture:K,bindTexture:R,unbindTexture:bt,compressedTexImage2D:rt,compressedTexImage3D:Lt,texImage2D:B,texImage3D:gt,pixelStorei:Mt,getParameter:st,updateUBOMapping:at,uniformBlockBinding:ft,texStorage2D:w,texStorage3D:x,texSubImage2D:Y,texSubImage3D:Jt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ct,scissor:Tt,viewport:ot,reset:Ot}}function Jg(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,d=new WeakMap,h=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,x){return m?new OffscreenCanvas(w,x):ir("canvas")}function v(w,x,B){let gt=1,st=Ct(w);if((st.width>B||st.height>B)&&(gt=B/Math.max(st.width,st.height)),gt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Mt=Math.floor(gt*st.width),Tt=Math.floor(gt*st.height);u===void 0&&(u=_(Mt,Tt));let ot=x?_(Mt,Tt):u;return ot.width=Mt,ot.height=Tt,ot.getContext("2d").drawImage(w,0,0,Mt,Tt),oe("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Mt+"x"+Tt+")."),ot}else return"data"in w&&oe("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),w;return w}function E(w){return w.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,B,gt,st,Mt=!1){if(w!==null){if(i[w]!==void 0)return i[w];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Tt;gt&&(Tt=t.get("EXT_texture_norm16"),Tt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=x;if(x===i.RED&&(B===i.FLOAT&&(ot=i.R32F),B===i.HALF_FLOAT&&(ot=i.R16F),B===i.UNSIGNED_BYTE&&(ot=i.R8),B===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.R16_EXT),B===i.SHORT&&Tt&&(ot=Tt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ot=i.R8UI),B===i.UNSIGNED_SHORT&&(ot=i.R16UI),B===i.UNSIGNED_INT&&(ot=i.R32UI),B===i.BYTE&&(ot=i.R8I),B===i.SHORT&&(ot=i.R16I),B===i.INT&&(ot=i.R32I)),x===i.RG&&(B===i.FLOAT&&(ot=i.RG32F),B===i.HALF_FLOAT&&(ot=i.RG16F),B===i.UNSIGNED_BYTE&&(ot=i.RG8),B===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RG16_EXT),B===i.SHORT&&Tt&&(ot=Tt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(ot=i.RG8UI),B===i.UNSIGNED_SHORT&&(ot=i.RG16UI),B===i.UNSIGNED_INT&&(ot=i.RG32UI),B===i.BYTE&&(ot=i.RG8I),B===i.SHORT&&(ot=i.RG16I),B===i.INT&&(ot=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),B===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),B===i.UNSIGNED_INT&&(ot=i.RGB32UI),B===i.BYTE&&(ot=i.RGB8I),B===i.SHORT&&(ot=i.RGB16I),B===i.INT&&(ot=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),B===i.UNSIGNED_INT&&(ot=i.RGBA32UI),B===i.BYTE&&(ot=i.RGBA8I),B===i.SHORT&&(ot=i.RGBA16I),B===i.INT&&(ot=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGB16_EXT),B===i.SHORT&&Tt&&(ot=Tt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),x===i.RGBA){let at=Mt?nr:ye.getTransfer(st);B===i.FLOAT&&(ot=i.RGBA32F),B===i.HALF_FLOAT&&(ot=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ot=at===Ae?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGBA16_EXT),B===i.SHORT&&Tt&&(ot=Tt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function f(w,x){let B;return w?x===null||x===Wn||x===is?B=i.DEPTH24_STENCIL8:x===Ln?B=i.DEPTH32F_STENCIL8:x===Ds&&(B=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Wn||x===is?B=i.DEPTH_COMPONENT24:x===Ln?B=i.DEPTH_COMPONENT32F:x===Ds&&(B=i.DEPTH_COMPONENT16),B}function S(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==ke&&w.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),y.register(w,x,x)}function C(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function G(w){D(w.target)}function k(w){q(w.target)}function D(w){w.removeEventListener("dispose",G),C(w),tt(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&h.delete(w)}function q(w){w.removeEventListener("dispose",k),C(w),dt(w)}function z(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?q(x):D(x))}g.clear(),h.clear()}function tt(w){let x=n.get(w);if(x.__webglInit===void 0)return;let B=w.source,gt=p.get(B);if(gt){let st=gt[x.__cacheKey];st.usedTimes--,st.usedTimes===0&&Z(w),Object.keys(gt).length===0&&p.delete(B)}n.remove(w)}function Z(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let B=w.source,gt=p.get(B);delete gt[x.__cacheKey],a.memory.textures--}function dt(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&D(B),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(x.__webglFramebuffer[st]))for(let Mt=0;Mt<x.__webglFramebuffer[st].length;Mt++)i.deleteFramebuffer(x.__webglFramebuffer[st][Mt]);else i.deleteFramebuffer(x.__webglFramebuffer[st]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[st])}else{if(Array.isArray(x.__webglFramebuffer))for(let st=0;st<x.__webglFramebuffer.length;st++)i.deleteFramebuffer(x.__webglFramebuffer[st]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let st=0;st<x.__webglColorRenderbuffer.length;st++)x.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[st]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let gt=w.textures;for(let st=0,Mt=gt.length;st<Mt;st++){let Tt=n.get(gt[st]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(gt[st])}n.remove(w)}let ut=0;function vt(){ut=0}function St(){return ut}function Dt(w){ut=w}function kt(){let w=ut;return w>=r.maxTextures&&oe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),ut+=1,w}function L(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function nt(w,x){let B=n.get(w);if(w.isVideoTexture&&Jt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let gt=w.image;if(gt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(B,w,x);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function j(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){yt(B,w,x);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Q(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){yt(B,w,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function F(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Ut(B,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Et={[Ci]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},O={[ke]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},V={[Yh]:i.NEVER,[gc]:i.ALWAYS,[Zh]:i.LESS,[pc]:i.LEQUAL,[Jh]:i.EQUAL,[mc]:i.GEQUAL,[Kh]:i.GREATER,[$h]:i.NOTEQUAL};function mt(w,x){let B=x.magFilter,gt=x.minFilter;if(x.type===Ln&&x.format!==Qn&&x.format!==ai&&t.has("OES_texture_float_linear")===!1&&((B!==ke||gt!==ke&&gt!==mo)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ke,gt=gt!==ke&&gt!==pn&&x.mipmaps.length>0?mo:ke),i.texParameteri(w,i.TEXTURE_WRAP_S,Et[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Et[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Et[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,O[B]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,O[gt]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,V[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==oc&&x.minFilter!==yi||x.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function _t(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",G),P(x));let gt=x.source,st=p.get(gt);st===void 0&&(st={},p.set(gt,st));let Mt=L(x);if(Mt!==w.__cacheKey){st[Mt]===void 0&&(st[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),st[Mt].usedTimes++;let Tt=st[w.__cacheKey];Tt!==void 0&&(st[w.__cacheKey].usedTimes--,Tt.usedTimes===0&&Z(x)),w.__cacheKey=Mt,w.__webglTexture=st[Mt].texture}return B}function J(w,x,B){return Math.floor(Math.floor(w/B)/x)}function xt(w,x,B,gt){let Mt=w.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,gt,x.data);else{Mt.sort((Ot,U)=>Ot.start-U.start);let Tt=0;for(let Ot=1;Ot<Mt.length;Ot++){let U=Mt[Tt],ct=Mt[Ot],At=U.start+U.count,It=J(ct.start,x.width,4),Nt=J(U.start,x.width,4);ct.start<=At+1&&It===Nt&&J(ct.start+ct.count-1,x.width,4)===It?U.count=Math.max(U.count,ct.start+ct.count-U.start):(++Tt,Mt[Tt]=ct)}Mt.length=Tt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ot=0,U=Mt.length;Ot<U;Ot++){let ct=Mt[Ot],At=Math.floor(ct.start/4),It=Math.ceil(ct.count/4),Nt=At%x.width,Ht=Math.floor(At/x.width),Qt=It,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ht,Qt,wt,B,gt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function yt(w,x,B){let gt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(gt=i.TEXTURE_3D);let st=_t(w,x),Mt=x.source;e.bindTexture(gt,w.__webglTexture,i.TEXTURE0+B);let Tt=n.get(Mt);if(Mt.version!==Tt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let wt=ye.getPrimaries(ye.workingColorSpace),ne=x.colorSpace===Mi?null:ye.getPrimaries(x.colorSpace),Xt=x.colorSpace===Mi||wt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let at=v(x.image,!1,r.maxTextureSize);at=Rt(x,at);let ft=s.convert(x.format,x.colorSpace),Ot=s.convert(x.type),U=T(x.internalFormat,ft,Ot,x.normalized,x.colorSpace,x.isVideoTexture);mt(gt,x);let ct,At=x.mipmaps,It=x.isVideoTexture!==!0,Nt=Tt.__version===void 0||st===!0,Ht=Mt.dataReady,Qt=S(x,at);if(x.isDepthTexture)U=f(x.format===ai,x.type),Nt&&(It?e.texStorage2D(i.TEXTURE_2D,1,U,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,U,at.width,at.height,0,ft,Ot,null));else if(x.isDataTexture)if(At.length>0){It&&Nt&&e.texStorage2D(i.TEXTURE_2D,Qt,U,At[0].width,At[0].height);for(let wt=0,ne=At.length;wt<ne;wt++)ct=At[wt],It?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ct.width,ct.height,ft,Ot,ct.data):e.texImage2D(i.TEXTURE_2D,wt,U,ct.width,ct.height,0,ft,Ot,ct.data);x.generateMipmaps=!1}else It?(Nt&&e.texStorage2D(i.TEXTURE_2D,Qt,U,at.width,at.height),Ht&&xt(x,at,ft,Ot)):e.texImage2D(i.TEXTURE_2D,0,U,at.width,at.height,0,ft,Ot,at.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){It&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,U,At[0].width,At[0].height,at.depth);for(let wt=0,ne=At.length;wt<ne;wt++)if(ct=At[wt],x.format!==qn)if(ft!==null)if(It){if(Ht)if(x.layerUpdates.size>0){let Xt=Tc(ct.width,ct.height,x.format,x.type);for(let Bt of x.layerUpdates){let se=ct.data.subarray(Bt*Xt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*Xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Bt,ct.width,ct.height,1,ft,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ct.width,ct.height,at.depth,ft,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,U,ct.width,ct.height,at.depth,0,ct.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ct.width,ct.height,at.depth,ft,Ot,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,U,ct.width,ct.height,at.depth,0,ft,Ot,ct.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{It&&Nt&&e.texStorage2D(i.TEXTURE_2D,Qt,U,At[0].width,At[0].height);for(let wt=0,ne=At.length;wt<ne;wt++)ct=At[wt],x.format!==qn?ft!==null?It?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,U,ct.width,ct.height,0,ct.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ct.width,ct.height,ft,Ot,ct.data):e.texImage2D(i.TEXTURE_2D,wt,U,ct.width,ct.height,0,ft,Ot,ct.data)}else if(x.isDataArrayTexture)if(It){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,U,at.width,at.height,at.depth),Ht)if(x.layerUpdates.size>0){let wt=Tc(at.width,at.height,x.format,x.type);for(let ne of x.layerUpdates){let Xt=at.data.subarray(ne*wt/at.data.BYTES_PER_ELEMENT,(ne+1)*wt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,at.width,at.height,1,ft,Ot,Xt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,ft,Ot,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,at.width,at.height,at.depth,0,ft,Ot,at.data);else if(x.isData3DTexture)It?(Nt&&e.texStorage3D(i.TEXTURE_3D,Qt,U,at.width,at.height,at.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,ft,Ot,at.data)):e.texImage3D(i.TEXTURE_3D,0,U,at.width,at.height,at.depth,0,ft,Ot,at.data);else if(x.isFramebufferTexture){if(Nt)if(It)e.texStorage2D(i.TEXTURE_2D,Qt,U,at.width,at.height);else{let wt=at.width,ne=at.height;for(let Xt=0;Xt<Qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,U,wt,ne,0,ft,Ot,null),wt>>=1,ne>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let wt=i.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==wt){wt.appendChild(at),h.add(x),wt.onpaint=se=>{let xe=se.changedElements;for(let Tn of h)xe.includes(Tn.image)&&(Tn.needsUpdate=!0)},wt.requestPaint();return}let ne;try{ne=wt.getElementImageDefaultSize(at)}catch(se){if(se.name!=="InvalidStateError")throw se;wt.requestPaint();return}let Xt=Math.ceil(ne.width),Bt=Math.ceil(ne.height);if(Xt===0||Bt===0)return;(Nt||w.__width!==Xt||w.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Xt,w.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Xt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(It&&Nt){let wt=Ct(At[0]);e.texStorage2D(i.TEXTURE_2D,Qt,U,wt.width,wt.height)}for(let wt=0,ne=At.length;wt<ne;wt++)ct=At[wt],It?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ft,Ot,ct):e.texImage2D(i.TEXTURE_2D,wt,U,ft,Ot,ct);x.generateMipmaps=!1}else if(It){if(Nt){let wt=Ct(at);e.texStorage2D(i.TEXTURE_2D,Qt,U,wt.width,wt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ot,at)}else e.texImage2D(i.TEXTURE_2D,0,U,ft,Ot,at);E(x)&&x.mipmapsAutoUpdate===!0&&M(gt),Tt.__version=Mt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ut(w,x,B){if(x.image.length!==6)return;let gt=_t(w,x),st=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let Mt=n.get(st);if(st.version!==Mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+B);let Tt=ye.getPrimaries(ye.workingColorSpace),ot=x.colorSpace===Mi?null:ye.getPrimaries(x.colorSpace),at=x.colorSpace===Mi||Tt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,Ot=x.image[0]&&x.image[0].isDataTexture,U=[];for(let Bt=0;Bt<6;Bt++)!ft&&!Ot?U[Bt]=v(x.image[Bt],!0,r.maxCubemapSize):U[Bt]=Ot?x.image[Bt].image:x.image[Bt],U[Bt]=Rt(x,U[Bt]);let ct=U[0],At=s.convert(x.format,x.colorSpace),It=s.convert(x.type),Nt=T(x.internalFormat,At,It,x.normalized,x.colorSpace),Ht=x.isVideoTexture!==!0,Qt=Mt.__version===void 0||gt===!0,wt=st.dataReady,ne=S(x,ct);mt(i.TEXTURE_CUBE_MAP,x);let Xt;if(x.isDepthTexture){if(Nt=f(x.format===ai,x.type),Qt)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ct.width,ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,ct.width,ct.height,0,At,It,null)}else if(ft){Ht&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,ct.width,ct.height);for(let Bt=0;Bt<6;Bt++){Xt=U[Bt].mipmaps;for(let se=0;se<Xt.length;se++){let xe=Xt[se];x.format!==qn?At!==null?Ht?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se,0,0,xe.width,xe.height,At,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se,Nt,xe.width,xe.height,0,xe.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se,0,0,xe.width,xe.height,At,It,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se,Nt,xe.width,xe.height,0,At,It,xe.data)}}}else{if(Xt=x.mipmaps,Ht&&Qt){Xt.length>0&&ne++;let Bt=Ct(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ot){Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,U[Bt].width,U[Bt].height,At,It,U[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,U[Bt].width,U[Bt].height,0,At,It,U[Bt].data);for(let se=0;se<Xt.length;se++){let Tn=Xt[se].image[Bt].image;Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se+1,0,0,Tn.width,Tn.height,At,It,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se+1,Nt,Tn.width,Tn.height,0,At,It,Tn.data)}}else{Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,At,It,U[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,At,It,U[Bt]);for(let se=0;se<Xt.length;se++){let xe=Xt[se];Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se+1,0,0,At,It,xe.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,se+1,Nt,At,It,xe.image[Bt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Mt.__version=st.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ft(w,x,B,gt,st,Mt){let Tt=s.convert(B.format,B.colorSpace),ot=s.convert(B.type),at=T(B.internalFormat,Tt,ot,B.normalized,B.colorSpace),ft=n.get(x),Ot=n.get(B);if(Ot.__renderTarget=x,!ft.__hasExternalTextures){let U=Math.max(1,x.width>>Mt),ct=Math.max(1,x.height>>Mt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Mt,at,U,ct,x.depth,0,Tt,ot,null):e.texImage2D(st,Mt,at,U,ct,0,Tt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Y(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,st,Ot.__webglTexture,0,Lt(x)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,st,Ot.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(w,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let gt=x.depthTexture,st=gt&&gt.isDepthTexture?gt.type:null,Mt=f(x.stencilBuffer,st),Tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(x),Mt,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(x),Mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,w)}else{let gt=x.textures;for(let st=0;st<gt.length;st++){let Mt=gt[st],Tt=s.convert(Mt.format,Mt.colorSpace),ot=s.convert(Mt.type),at=T(Mt.internalFormat,Tt,ot,Mt.normalized,Mt.colorSpace);Y(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(x),at,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(w,x,B){let gt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(x.depthTexture);st.__renderTarget=x;let Mt=gt?x.depthTexture.image[0]:x.depthTexture.image;(!st.__webglTexture||Mt.width!==x.width||Mt.height!==x.height)&&(Mt.width=x.width,Mt.height=x.height,x.depthTexture.needsUpdate=!0),gt?F(x.depthTexture,0):nt(x.depthTexture,0);let Tt=st.__webglTexture,ot=Lt(x),at=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ft=x.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Qn)Y(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,Tt,0);else if(x.depthTexture.format===ai)Y(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(w){let x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let gt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),gt){let st=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,gt.removeEventListener("dispose",st)};gt.addEventListener("dispose",st),x.__depthDisposeCallback=st}x.__boundDepthTexture=gt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let gt=0;gt<6;gt++)X(x.__webglFramebuffer[gt],w,gt);else w.texture.mipmaps.length>0?X(x.__webglFramebuffer[0],w,0):X(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[gt]),x.__webglDepthbuffer[gt]===void 0)x.__webglDepthbuffer[gt]=i.createRenderbuffer(),I(x.__webglDepthbuffer[gt],w,!1);else{let st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=x.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Mt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),I(x.__webglDepthbuffer,w,!1);else{let st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,x,B){let gt=n.get(w);x!==void 0&&Ft(gt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ht(w)}function K(w){let x=w.texture,B=n.get(w),gt=n.get(x);w.addEventListener("dispose",k),P(w);let st=w.textures,Mt=w.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=x.version,a.memory.textures++),Mt){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let at=0;at<x.mipmaps.length;at++)B.__webglFramebuffer[ot][at]=i.createFramebuffer()}else B.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)B.__webglFramebuffer[ot]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ot=0,at=st.length;ot<at;ot++){let ft=n.get(st[ot]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Y(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<st.length;ot++){let at=st[ot];B.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);let ft=s.convert(at.format,at.colorSpace),Ot=s.convert(at.type),U=T(at.internalFormat,ft,Ot,at.normalized,at.colorSpace,w.isXRRenderTarget===!0),ct=Lt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,U,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),I(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),mt(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps.length>0)for(let at=0;at<x.mipmaps.length;at++)Ft(B.__webglFramebuffer[ot][at],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else Ft(B.__webglFramebuffer[ot],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ot=0,at=st.length;ot<at;ot++){let ft=st[ot],Ot=n.get(ft),U=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ot.__webglTexture),mt(U,ft),Ft(B.__webglFramebuffer,w,ft,i.COLOR_ATTACHMENT0+ot,U,0),E(ft)&&M(U)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,gt.__webglTexture),mt(ot,x),x.mipmaps.length>0)for(let at=0;at<x.mipmaps.length;at++)Ft(B.__webglFramebuffer[at],w,x,i.COLOR_ATTACHMENT0,ot,at);else Ft(B.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ot,0);E(x)?M(ot):x.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&ht(w)}function R(w){let x=w.textures;for(let B=0,gt=x.length;B<gt;B++){let st=x[B];if(E(st)&&st.mipmapsAutoUpdate===!0){let Mt=A(w),Tt=n.get(st).__webglTexture;e.bindTexture(Mt,Tt),M(Mt),e.unbindTexture()}}}let bt=[];function rt(w){if(w.samples>0){if(Y(w)===!1){let x=w.textures,B=w.width,gt=w.height,st=i.COLOR_BUFFER_BIT,Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(w),ot=x.length>1;if(ot)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[ft]);let Ot=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,B,gt,0,0,B,gt,st,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&bt.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[ft]);let Ot=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Lt(w){return Math.min(r.maxSamples,w.samples)}function Y(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Jt(w){let x=a.render.frame;d.get(w)!==x&&(d.set(w,x),w.update())}function Rt(w,x){let B=w.colorSpace,gt=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==er&&B!==Mi&&(ye.getTransfer(B)===Ae?(gt!==qn||st!==En)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",B)),x}function Ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=vt,this.getTextureUnits=St,this.setTextureUnits=Dt,this.setTexture2D=nt,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=F,this.rebindTextures=$,this.setupRenderTarget=K,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Y,this.dispose=z}function Kg(i,t){function e(n,r=Mi){let s,a=ye.getTransfer(r);if(n===En)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===qn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===vo)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===Or||n===Br||n===zr||n===kr)if(a===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Eo||n===To||n===wo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Gr||n===Lo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ao||n===Ro)return a===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Co)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return s.COMPRESSED_R11_EAC;if(n===Po)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return s.COMPRESSED_RG11_EAC;if(n===Lo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===No||n===Do||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===qo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===No)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Jo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yo)return a===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===$o||n===Hr||n===jo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function t_(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Sc(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function r(m,_,v,E,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),h(m,_)):_.isMeshPhongMaterial?(s(m,_),d(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),u(m,_),_.isMeshPhysicalMaterial&&p(m,_,M)):_.isMeshMatcapMaterial?(s(m,_),g(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),y(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,v,E):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===en&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===en&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),E=v.envMap,M=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,E){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=E*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function d(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function y(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function e_(i,t,e,n){let r={},s={};function a(v,E){let M=E.program;n.uniformBlockBinding(v,M,r[v.id])}function o(v,E){let M=r[v.id];M===void 0&&(g(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(v,A);let T=t.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){let E=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=r[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,f=M.length;T<f;T++){let S=M[T];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)d(S[P],T,P,A);else d(S,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,E,M,A){if(u(v,E,M,A)===!0){let T=v.__offset,f=v.value;if(Array.isArray(f)){let S=0;for(let P=0;P<f.length;P++){let C=f[P],G=y(C,!0);h(C,v.__data,S),S+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function h(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,A){let T=v.value,f=E+"_"+M;if(Array.isArray(T)){A[f]===void 0&&(A[f]=[]);let S=A[f],P=!1;for(let C=0;C<T.length;C++)p(T[C],S,C)===!0&&(P=!0);return P}return p(T,A,f)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let A=E[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,A=16;for(let f=0,S=E.length;f<S;f++){let P=Array.isArray(E[f])?E[f]:[E[f]];for(let C=0,G=P.length;C<G;C++){let k=P[C],D=Array.isArray(k.value)?k.value:[k.value],q=Array.isArray(E[f])||Array.isArray(k.value),z=M;for(let Z=0,dt=D.length;Z<dt;Z++){let ut=D[Z],vt=y(ut,q),St=M%A,Dt=St%vt.boundary,kt=St+Dt;M+=Dt,kt!==0&&A-kt<vt.storage&&(M+=A-kt),Z===0&&(z=M),M+=vt.storage}let tt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new tt((M-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function y(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function _(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:_}}function i_(){return oi===null&&(oi=new hr(n_,16,16,zi,Xn),oi.name="DFG_LUT",oi.minFilter=pn,oi.magFilter=pn,oi.wrapS=$n,oi.wrapT=$n,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var _f,xf,vf,yf,Mf,Sf,bf,Ef,Tf,wf,Af,Rf,Cf,If,Pf,Lf,Nf,Df,Uf,Ff,Of,Bf,zf,kf,Gf,Hf,Vf,Wf,Xf,qf,Yf,Zf,Jf,Kf,$f,jf,Qf,tp,ep,np,ip,sp,rp,ap,op,lp,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,vp,yp,Mp,Sp,bp,Ep,Tp,wp,Ap,Rp,Cp,Ip,Pp,Lp,Np,Dp,Up,Fp,Op,Bp,zp,kp,Gp,Hp,Vp,Wp,Xp,qp,Yp,Zp,Jp,Kp,$p,jp,Qp,tm,em,nm,im,sm,rm,am,om,lm,cm,hm,um,dm,fm,pm,mm,gm,_m,xm,vm,ym,Mm,Sm,bm,Em,Tm,wm,Am,Rm,Cm,Im,Pm,Lm,Nm,Dm,Um,Fm,Om,Bm,zm,km,Gm,Hm,Vm,Wm,Xm,qm,Ym,Zm,Jm,de,qr,nl,Km,fu,$m,Cc,Yt,li,tl,Qm,Nu,pu,r0,a0,Du,Uu,o0,l0,c0,Os,y0,Fu,Ou,Bu,zu,ku,Gu,mu,gu,_u,xu,vu,Ic,Pc,Lc,Ac,Fs,cg,hg,Su,pg,el,yg,Sg,Eg,wg,Rg,Pg,Dc,Uc,zg,Vg,Wg,Xg,qg,Pu,Wr,Rc,$g,jg,Fc,Oc,Qg,Hu,n_,oi,sl,ks=$r(()=>{wc();wc();_f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,pp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,em=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,km=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Hm=`#define TOON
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
}`,Vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:_f,alphahash_pars_fragment:xf,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:wf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:If,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:zf,common:kf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Kf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,lightprobes_pars_fragment:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:wp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Ip,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Np,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Vp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:am,specularmap_pars_fragment:om,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:_m,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:ym,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distance_vert:Em,distance_frag:Tm,equirect_vert:wm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Im,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Nm,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:km,meshphysical_frag:Gm,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Jm},qr=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new fr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pi(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:es});s.uniforms.tEquirect.value=e;let a=new ee(r,s),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=pn),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new ee(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Km=256,fu=256,$m=512,Cc=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Qo(6/s),16),Km),o=Math.min(2*a,fu),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=il(a,!1,!1),n.texture.minFilter=pn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jm());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===vi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Qo(r),fu),$m);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Yt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},li={basic:{uniforms:hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:hn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:hn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:hn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:hn([Yt.points,Yt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:hn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:hn([Yt.common,Yt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:hn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:hn([Yt.sprite,Yt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:hn([Yt.common,Yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:hn([Yt.lights,Yt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};li.physical={uniforms:hn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};tl={r:0,b:0,g:0},Qm=new Te,Nu=new ce;Nu.set(-1,0,0,0,1,0,0,0,1);pu=256,r0=3,a0=20,Du=256,Uu=16,o0=3,l0=new W,c0=new he,Os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=l0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(c0));let m=new Ps(n,r,d);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,Qo(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Bi?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-r0;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h0(),this._integrationMaterial=u0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-o0)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d0());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};y0={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[Dr]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};Fu=new nn,Ou=new _i(1,1),Bu=new pr(1),zu=new sr,ku=new Ha,Gu=new fr,mu=[],gu=[],_u=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lg(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};cg=37297,hg=0;Su=new ce;pg={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[Dr]:"Neutral",[sc]:"Custom"};el=new W;yg=/^[ \t]*#include +<([\w\d./]+)>/gm;Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Eg={[Nr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};wg={[Bi]:"ENVMAP_MODE_REFRACTION"};Rg={[po]:"ENVMAP_BLENDING_MULTIPLY",[Gh]:"ENVMAP_BLENDING_MIX",[Hh]:"ENVMAP_BLENDING_ADD"};Pg=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uc(t),e.set(t,n)),n}},Uc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};zg=0;Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],qg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Pu=new Te,Wr=new W,Rc=new W;$g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:$g,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends ti{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Fc,_={},v=e.getContextAttributes(),E=null,M=null,A=[],T=[],f=new Gt,S=null,P=null,C=new fn;C.viewport=new Le;let G=new fn;G.viewport=new Le;let k=[C,G],D=new uo,q=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let nt=A[L];return nt===void 0&&(nt=new ws,A[L]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(L){let nt=A[L];return nt===void 0&&(nt=new ws,A[L]=nt),nt.getGripSpace()},this.getHand=function(L){let nt=A[L];return nt===void 0&&(nt=new ws,A[L]=nt),nt.getHandSpace()};function tt(L){let nt=T.indexOf(L.inputSource);if(nt===-1)return;let j=A[nt];j!==void 0&&(j.update(L.inputSource,L.frame,c||a),j.dispatchEvent({type:L.type,data:L.inputSource}))}function Z(){r.removeEventListener("select",tt),r.removeEventListener("selectstart",tt),r.removeEventListener("selectend",tt),r.removeEventListener("squeeze",tt),r.removeEventListener("squeezestart",tt),r.removeEventListener("squeezeend",tt),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",dt);for(let L=0;L<A.length;L++){let nt=T[L];nt!==null&&(T[L]=null,A[L].disconnect(nt))}q=null,z=null,m.reset();for(let L in _)delete _[L];if(t.setRenderTarget(E),p=null,u=null,h=null,r=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),P!==null){let L=P.camera;L.fov=P.fov,L.zoom=P.zoom,L.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",tt),r.addEventListener("selectstart",tt),r.addEventListener("selectend",tt),r.addEventListener("squeeze",tt),r.addEventListener("squeezestart",tt),r.addEventListener("squeezeend",tt),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",dt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Q=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?ai:Qn,Q=v.stencil?is:Wn);let Et={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Et),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Rn(u.textureWidth,u.textureHeight,{format:qn,type:En,depthTexture:new _i(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Rn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),kt.setContext(r),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function dt(L){for(let nt=0;nt<L.removed.length;nt++){let j=L.removed[nt],Q=T.indexOf(j);Q>=0&&(T[Q]=null,A[Q].disconnect(j))}for(let nt=0;nt<L.added.length;nt++){let j=L.added[nt],Q=T.indexOf(j);if(Q===-1){for(let Et=0;Et<A.length;Et++)if(Et>=T.length){T.push(j),Q=Et;break}else if(T[Et]===null){T[Et]=j,Q=Et;break}if(Q===-1)break}let F=A[Q];F&&F.connect(j)}}function ut(L,nt){nt===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(nt.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let nt=L.near,j=L.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(j=m.depthFar)),D.near=G.near=C.near=nt,D.far=G.far=C.far=j,(q!==D.near||z!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,z=D.far),D.layers.mask=L.layers.mask|6,C.layers.mask=D.layers.mask&-5,G.layers.mask=D.layers.mask&-3;let Q=L.parent,F=D.cameras;ut(D,Q);for(let Et=0;Et<F.length;Et++)ut(F[Et],Q);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&L.isPerspectiveCamera&&(P={camera:L,fov:L.fov,zoom:L.zoom}),vt(L,D,Q)};function vt(L,nt,j){j===null?L.matrix.copy(nt.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(nt.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(nt.projectionMatrix),L.projectionMatrixInverse.copy(nt.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=za*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(L){l=L,u!==null&&(u.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(L){return _[L]};let St=null;function Dt(L,nt){if(d=nt.getViewerPose(c||a),g=nt,d!==null){let j=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Q=!1;j.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let V=0;V<j.length;V++){let mt=j[V],_t=null;if(p!==null)_t=p.getViewport(mt);else{let xt=h.getViewSubImage(u,mt);_t=xt.viewport,V===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let J=k[V];J===void 0&&(J=new fn,J.layers.enable(V),J.viewport=new Le,k[V]=J),J.matrix.fromArray(mt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(mt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(_t.x,_t.y,_t.width,_t.height),V===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(J)}let F=r.enabledFeatures;if(F&&F.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let V=h.getDepthInformation(j[0]);V&&V.isValid&&V.texture&&m.init(V,r.renderState)}if(F&&F.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let V=0;V<j.length;V++){let mt=j[V].camera;if(mt){let _t=_[mt];_t||(_t=new mr,_[mt]=_t);let J=h.getCameraImage(mt);_t.sourceTexture=J}}}}for(let j=0;j<A.length;j++){let Q=T[j],F=A[j];Q!==null&&F!==void 0&&F.update(Q,nt,c||a)}St&&St(L,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let kt=new Lu;kt.setAnimationLoop(Dt),this.setAnimationLoop=function(L){St=L},this.dispose=function(){}}},Qg=new Te,Hu=new ce;Hu.set(-1,0,0,0,1,0,0,0,1);n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;sl=class{constructor(t={}){let{canvas:e=Qh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=p,m=new Set([So,Mo,yo]),_=new Set([En,Wn,Ds,is,_o,xo]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,f=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,k=null,D=null,q=null,z=null;this._outputColorSpace=Oe;let tt=0,Z=0,dt=null,ut=-1,vt=null,St=new Le,Dt=new Le,kt=null,L=new he(0),nt=0,j=e.width,Q=e.height,F=1,Et=null,O=null,V=new Le(0,0,j,Q),mt=new Le(0,0,j,Q),_t=!1,J=new Ii,xt=new Va,yt=!1,Ut=!1,Ft=new Te,I=new W,X=new Le,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function K(){return dt===null?F:1}let R=n;function bt(b,H){return e.getContext(b,H)}let rt,Lt,Y,Jt,Rt,Ct,w,x,B,gt,st,Mt,Tt,ot,at,ft,Ot,U,ct,At,It,Nt,Ht;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),R===null){let H="webgl2";if(R=bt(H,b),R===null)throw bt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(b){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),re("WebGLRenderer: "+b.message),b}function Qt(){rt=new p0(R),rt.init(),It=new Kg(R,rt),Lt=new i0(R,rt,t,It),Y=new Zg(R,rt),Lt.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),D=R.createFramebuffer(),q=R.createFramebuffer(),z=R.createFramebuffer(),Jt=new _0(R),Rt=new Dg,Ct=new Jg(R,rt,Y,Rt,Lt,It,Jt),w=new f0(C),x=new gf(R),Nt=new e0(R,x),B=new m0(R,x,Jt,Nt),gt=new v0(R,B,x,Nt,Jt),U=new x0(R,Lt,Ct),at=new s0(Rt),st=new Ng(C,w,rt,Lt,Nt,at),Mt=new t_(C,Rt),Tt=new Fg,ot=new Hg(rt),Ot=new t0(C,w,Y,gt,g,l),ft=new Yg(C,gt,Lt),Ht=new e_(R,Jt,Lt,Y),ct=new n0(R,rt,Jt),At=new g0(R,rt,Jt),Jt.programs=st.programs,C.capabilities=Lt,C.extensions=rt,C.properties=Rt,C.renderLists=Tt,C.shadowMap=ft,C.state=Y,C.info=Jt}y!==En&&(P=new M0(y,e.width,e.height,o,r,s));let wt=new Oc(C,R);this.xr=wt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b===void 0||b===F||(F=b,this.setSize(j,Q,!1))},this.getSize=function(b){return b.set(j,Q)},this.setSize=function(b,H,pt=!0){if(wt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,Q=H,e.width=Math.floor(b*F),e.height=Math.floor(H*F),pt===!0&&(e.style.width=b+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(j*F,Q*F).floor()},this.setDrawingBufferSize=function(b,H,pt){j=b,Q=H,F=pt,e.width=Math.floor(b*pt),e.height=Math.floor(H*pt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(y===En){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(St)},this.getViewport=function(b){return b.copy(V)},this.setViewport=function(b,H,pt,it){b.isVector4?V.set(b.x,b.y,b.z,b.w):V.set(b,H,pt,it),Y.viewport(St.copy(V).multiplyScalar(K()).round())},this.getScissor=function(b){return b.copy(mt)},this.setScissor=function(b,H,pt,it){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,H,pt,it),Y.scissor(Dt.copy(mt).multiplyScalar(K()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(b){Y.setScissorTest(_t=b)},this.setOpaqueSort=function(b){Et=b},this.setTransparentSort=function(b){O=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,pt=!0){let it=0;if(b){let lt=!1;if(dt!==null){let Vt=dt.texture.format;lt=m.has(Vt)}if(lt){let Vt=dt.texture.type,Zt=_.has(Vt),Wt=Ot.getClearColor(),qt=Ot.getClearAlpha(),te=Wt.r,le=Wt.g,ve=Wt.b;Zt?(v[0]=te,v[1]=le,v[2]=ve,v[3]=qt,R.clearBufferuiv(R.COLOR,0,v)):(E[0]=te,E[1]=le,E[2]=ve,E[3]=qt,R.clearBufferiv(R.COLOR,0,E))}else it|=R.COLOR_BUFFER_BIT}H&&(it|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(it|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&R.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),P!==null&&P.dispose(),Ot.dispose(),Tt.dispose(),ot.dispose(),Ct.dispose(),Rt.dispose(),w.dispose(),gt.dispose(),B.dispose(),Nt.dispose(),Ht.dispose(),st.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",yn),wt.removeEventListener("sessionend",Mn),N.stop()};function ne(b){b.preventDefault(),vc("WebGLRenderer: Context Lost."),G=!0}function Xt(){vc("WebGLRenderer: Context Restored."),G=!1;let b=Jt.autoReset,H=ft.enabled,pt=ft.autoUpdate,it=ft.needsUpdate,lt=ft.type;Qt(),Jt.autoReset=b,ft.enabled=H,ft.autoUpdate=pt,ft.needsUpdate=it,ft.type=lt}function Bt(b){re("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let H=b.target;H.removeEventListener("dispose",se),xe(H)}function xe(b){Tn(b),Rt.remove(b)}function Tn(b){let H=Rt.get(b).programs;H!==void 0&&(H.forEach(function(pt){st.releaseProgram(pt)}),(b.isShaderMaterial||b.isNodeMaterial)&&st.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,pt,it,lt,Vt){H===null&&(H=ht);let Zt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Wt=Sn(b,H,pt,it,lt);Y.setMaterial(it,Zt);let qt=pt.index,te=1;if(it.wireframe===!0){if(qt=B.getWireframeAttribute(pt),qt===void 0)return;te=2}let le=pt.drawRange,ve=pt.attributes.position,$t=le.start*te,pe=(le.start+le.count)*te;Vt!==null&&($t=Math.max($t,Vt.start*te),pe=Math.min(pe,(Vt.start+Vt.count)*te)),qt!==null?($t=Math.max($t,0),pe=Math.min(pe,qt.count)):ve!=null&&($t=Math.max($t,0),pe=Math.min(pe,ve.count));let Ge=pe-$t;if(Ge<0||Ge===1/0)return;Nt.setup(lt,it,Wt,pt,qt);let Pe,Ie=ct;if(qt!==null&&(Pe=x.get(qt),Ie=At,Ie.setIndex(Pe)),lt.isMesh)it.wireframe===!0?(Y.setLineWidth(it.wireframeLinewidth*K()),Ie.setMode(R.LINES)):Ie.setMode(R.TRIANGLES);else if(lt.isLine){let rn=it.linewidth;rn===void 0&&(rn=1),Y.setLineWidth(rn*K()),lt.isLineSegments?Ie.setMode(R.LINES):lt.isLineLoop?Ie.setMode(R.LINE_LOOP):Ie.setMode(R.LINE_STRIP)}else lt.isPoints?Ie.setMode(R.POINTS):lt.isSprite&&Ie.setMode(R.TRIANGLES);if(lt.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let rn=lt._multiDrawStarts,Kt=lt._multiDrawCounts,dn=lt._multiDrawCount,we=qt?x.get(qt).bytesPerElement:1,Vi=Rt.get(it).currentProgram.getUniforms();for(let an=0;an<dn;an++)Vi.setValue(R,"_gl_DrawID",an),Ie.render(rn[an]/we,Kt[an])}else if(lt.isInstancedMesh)Ie.renderInstances($t,Ge,lt.count);else if(pt.isInstancedBufferGeometry){let rn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Kt=Math.min(pt.instanceCount,rn);Ie.renderInstances($t,Ge,Kt)}else Ie.render($t,Ge)};function Jr(b,H,pt,it){k!==null&&b.isNodeMaterial&&k.setObject(it,b),yt===!0&&at.setState(b,pt,!1),b.transparent===!0&&b.side===si&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,ge(b,H,it),b.side=Oi,b.needsUpdate=!0,ge(b,H,it),b.side=si):ge(b,H,it)}this.compile=function(b,H,pt=null){pt===null&&(pt=b),k!==null&&k.renderStart(b,H,pt),T=ot.get(pt),T.init(H),S.push(T),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(H.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),b!==pt&&b.traverseVisible(function(lt){lt.isLight&&lt.layers.test(H.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Ut=this.localClippingEnabled,yt=at.init(this.clippingPlanes,Ut),yt===!0&&at.setGlobalState(this.clippingPlanes,H),k!==null&&ft.render(T.state.shadowsArray,pt,H);let it=new Set;return b.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Vt=lt.material;if(Vt)if(Array.isArray(Vt))for(let Zt=0;Zt<Vt.length;Zt++){let Wt=Vt[Zt];Jr(Wt,pt,H,lt),it.add(Wt)}else Jr(Vt,pt,H,lt),it.add(Vt)}),T=S.pop(),k!==null&&k.renderEnd(),it},this.compileAsync=function(b,H,pt=null){let it=this.compile(b,H,pt);return new Promise(lt=>{function Vt(){if(it.forEach(function(Zt){let qt=Rt.get(Zt).currentProgram;(qt===void 0||qt.isReady())&&it.delete(Zt)}),it.size===0){lt(b);return}setTimeout(Vt,10)}rt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Be=null;function bi(b){Be&&Be(b)}function yn(){N.stop()}function Mn(){N.start()}let N=new Lu;N.setAnimationLoop(bi),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(b){Be=b,wt.setAnimationLoop(b),b===null?N.stop():N.start()},wt.addEventListener("sessionstart",yn),wt.addEventListener("sessionend",Mn),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;k!==null&&k.renderStart(b,H);let pt=wt.enabled===!0&&wt.isPresenting===!0,it=P!==null&&(dt===null||pt)&&P.begin(C,dt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(H),H=wt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,H,dt),T=ot.get(b,S.length),T.init(H),T.state.textureUnits=Ct.getTextureUnits(),S.push(T),Ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?xt.setFromArrayCamera(H):J.setFromProjectionMatrix(Ft,Un,H.reversedDepth),Ut=this.localClippingEnabled,yt=at.init(this.clippingPlanes,Ut),A=Tt.get(b,f.length),A.init(),f.push(A),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Zt=C.xr.getDepthSensingMesh();Zt!==null&&et(Zt,H,-1/0,C.sortObjects)}et(b,H,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Et,O),$=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,$&&Ot.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),yt===!0&&at.beginShadows();let lt=T.state.shadowsArray;if(ft.render(lt,b,H),yt===!0&&at.endShadows(),(it&&P.hasRenderPass())===!1){let Zt=A.opaque,Wt=A.transmissive;if(T.setupLights(),H.isArrayCamera){let qt=H.cameras;if(Wt.length>0)for(let te=0,le=qt.length;te<le;te++){let ve=qt[te];zt(Zt,Wt,b,ve)}$&&Ot.render(b);for(let te=0,le=qt.length;te<le;te++){let ve=qt[te];Pt(A,b,ve,ve.viewport)}}else Wt.length>0&&zt(Zt,Wt,b,H),$&&Ot.render(b),Pt(A,b,H)}dt!==null&&Z===0&&(Ct.updateMultisampleRenderTarget(dt),Ct.updateRenderTargetMipmap(dt)),it&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,H),Nt.resetDefaultState(),ut=-1,vt=null,S.pop(),S.length>0?(T=S[S.length-1],Ct.setTextureUnits(T.state.textureUnits),yt===!0&&at.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,k!==null&&k.renderEnd()};function et(b,H,pt,it){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)pt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Zt=H.isArrayCamera?xt:J;if(!b.frustumCulled||b.intersectsFrustum(Zt)){it&&X.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ft);let Wt=gt.update(b),qt=b.material;qt.visible&&A.push(b,Wt,qt,pt,X.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){let Zt=H.isArrayCamera?xt:J;if(!b.frustumCulled||b.intersectsFrustum(Zt)){let Wt=gt.update(b),qt=b.material;if(it&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),X.copy(b.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),X.copy(Wt.boundingSphere.center)),X.applyMatrix4(b.matrixWorld).applyMatrix4(Ft)),Array.isArray(qt)){let te=Wt.groups;for(let le=0,ve=te.length;le<ve;le++){let $t=te[le],pe=qt[$t.materialIndex];pe&&pe.visible&&A.push(b,Wt,pe,pt,X.z,$t,H)}}else qt.visible&&A.push(b,Wt,qt,pt,X.z,null,H)}}}let Vt=b.children;for(let Zt=0,Wt=Vt.length;Zt<Wt;Zt++)et(Vt[Zt],H,pt,it)}function Pt(b,H,pt,it){let{opaque:lt,transmissive:Vt,transparent:Zt}=b;T.setupLightsView(pt),yt===!0&&at.setGlobalState(C.clippingPlanes,pt),it&&Y.viewport(St.copy(it)),lt.length>0&&ae(lt,H,pt),Vt.length>0&&ae(Vt,H,pt),Zt.length>0&&ae(Zt,H,pt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function zt(b,H,pt,it){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[it.id]===void 0){let $t=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[it.id]=new Rn(1,1,{generateMipmaps:!0,type:$t?Xn:En,minFilter:yi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Vt=T.state.transmissionRenderTarget[it.id],Zt=it.viewport||St;Vt.setSize(Zt.z*C.transmissionResolutionScale,Zt.w*C.transmissionResolutionScale);let Wt=C.getRenderTarget(),qt=C.getActiveCubeFace(),te=C.getActiveMipmapLevel();C.setRenderTarget(Vt),C.getClearColor(L),nt=C.getClearAlpha(),nt<1&&C.setClearColor(16777215,.5),C.clear(),$&&Ot.render(pt);let le=C.toneMapping;C.toneMapping=ri;let ve=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),T.setupLightsView(it),yt===!0&&at.setGlobalState(C.clippingPlanes,it),ae(b,pt,it),Ct.updateMultisampleRenderTarget(Vt),Ct.updateRenderTargetMipmap(Vt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let pe=0,Ge=H.length;pe<Ge;pe++){let Pe=H[pe],{object:Ie,geometry:rn,material:Kt,group:dn}=Pe;if(Kt.side===si&&Ie.layers.test(it.layers)){let we=Kt.side;Kt.side=en,Kt.needsUpdate=!0,fe(Ie,pt,it,rn,Kt,dn),Kt.side=we,Kt.needsUpdate=!0,$t=!0}}$t===!0&&(Ct.updateMultisampleRenderTarget(Vt),Ct.updateRenderTargetMipmap(Vt))}C.setRenderTarget(Wt,qt,te),C.setClearColor(L,nt),ve!==void 0&&(it.viewport=ve),C.toneMapping=le}function ae(b,H,pt){let it=H.isScene===!0?H.overrideMaterial:null;for(let lt=0,Vt=b.length;lt<Vt;lt++){let Zt=b[lt],{object:Wt,geometry:qt,group:te}=Zt,le=Zt.material;le.allowOverride===!0&&it!==null&&(le=it),Wt.layers.test(pt.layers)&&fe(Wt,H,pt,qt,le,te)}}function fe(b,H,pt,it,lt,Vt){k!==null&&lt.isNodeMaterial&&k.setObject(b,lt),b.onBeforeRender(C,H,pt,it,lt,Vt),b.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),lt.onBeforeRender(C,H,pt,it,b,Vt),lt.transparent===!0&&lt.side===si&&lt.forceSinglePass===!1?(lt.side=en,lt.needsUpdate=!0,C.renderBufferDirect(pt,H,it,lt,b,Vt),lt.side=Oi,lt.needsUpdate=!0,C.renderBufferDirect(pt,H,it,lt,b,Vt),lt.side=si):C.renderBufferDirect(pt,H,it,lt,b,Vt),b.onAfterRender(C,H,pt,it,lt,Vt)}function Ne(b){let H=0;for(let pt of b)pt.texture!==null&&H++;return H}function ge(b,H,pt){H.isScene!==!0&&(H=ht);let it=Rt.get(b),lt=T.state.lights,Vt=T.state.shadowsArray,Zt=lt.state.version,Wt=st.getParameters(b,lt.state,Vt,H,pt,T.state.lightProbeGridArray),qt=st.getProgramCacheKey(Wt),te=it.programs;it.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,it.fog=H.fog;let le=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;it.envMap=w.get(b.envMap||it.environment,le),it.envMapRotation=it.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,te===void 0&&(b.addEventListener("dispose",se),te=new Map,it.programs=te,it.programVariants=new Map);let ve=te.get(qt);if(ve!==void 0){if(it.currentProgram===ve&&it.lightsStateVersion===Zt)return De(b,Wt),ve}else Wt.uniforms=st.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,pt,Wt),b.onBeforeCompile(Wt,C),ve=st.acquireProgram(Wt,qt),te.set(qt,ve),it.uniforms=Wt.uniforms;let $t=it.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($t.clippingPlanes=at.uniform),De(b,Wt),it.needsLights=sn(b),it.lightsStateVersion=Zt,it.needsLights&&($t.ambientLightColor.value=lt.state.ambient,$t.sunLights.value=lt.state.sun,$t.sunLightShadows.value=lt.state.sunShadow,$t.directionalLights.value=lt.state.directional,$t.directionalLightShadows.value=lt.state.directionalShadow,$t.spotLights.value=lt.state.spot,$t.spotLightShadows.value=lt.state.spotShadow,$t.rectAreaLights.value=lt.state.rectArea,$t.ltc_1.value=lt.state.rectAreaLTC1,$t.ltc_2.value=lt.state.rectAreaLTC2,$t.pointLights.value=lt.state.point,$t.pointLightShadows.value=lt.state.pointShadow,$t.hemisphereLights.value=lt.state.hemi,$t.sunShadowMatrix.value=lt.state.sunShadowMatrix,$t.sunShadowCascade.value=lt.state.sunShadowCascade,$t.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,$t.spotLightMatrix.value=lt.state.spotLightMatrix,$t.spotLightMap.value=lt.state.spotLightMap,$t.pointShadowMatrix.value=lt.state.pointShadowMatrix),it.numLightProbeGrids=Ne(T.state.lightProbeGridArray),it.currentProgram=ve,it.uniformsList=null,ve}function Ke(b,H,pt,it,lt){let Vt=Rt.get(b),Zt=Vt.currentProgram.id+","+it+","+lt,Wt=Vt.programVariants.get(Zt);return Wt===void 0?(Wt=ge(b,H,pt),Vt.programVariants.set(Zt,Wt)):(Vt.currentProgram=Wt,Vt.uniformsList=null,Vt.outputColorSpace=it,Vt.toneMapping=lt),Wt}function $e(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Fs.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function De(b,H){let pt=Rt.get(b);pt.outputColorSpace=H.outputColorSpace,pt.batching=H.batching,pt.batchingColor=H.batchingColor,pt.instancing=H.instancing,pt.instancingColor=H.instancingColor,pt.instancingMorph=H.instancingMorph,pt.skinning=H.skinning,pt.morphTargets=H.morphTargets,pt.morphNormals=H.morphNormals,pt.morphColors=H.morphColors,pt.morphTargetsCount=H.morphTargetsCount,pt.numClippingPlanes=H.numClippingPlanes,pt.numIntersection=H.numClipIntersection,pt.vertexAlphas=H.vertexAlphas,pt.vertexTangents=H.vertexTangents,pt.toneMapping=H.toneMapping}function Sn(b,H,pt,it,lt){H.isScene!==!0&&(H=ht),Ct.resetTextureUnits();let Vt=H.fog,Zt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?H.environment:null,Wt=dt===null?C.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ye.workingColorSpace,qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,te=w.get(it.envMap||Zt,qt),le=it.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ve=!!pt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),$t=!!pt.morphAttributes.position,pe=!!pt.morphAttributes.normal,Ge=!!pt.morphAttributes.color,Pe=ri;it.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let Ie=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,rn=Ie!==void 0?Ie.length:0,Kt=Rt.get(it),dn=T.state.lights;if(yt===!0&&(Ut===!0||b!==vt)){let Ue=b===vt&&it.id===ut;at.setState(it,b,Ue)}let we=!1,Vi=!1;it.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==dn.state.version||lt.isBatchedMesh&&Kt.batching===!1||!lt.isBatchedMesh&&Kt.batching===!0||lt.isBatchedMesh&&Kt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Kt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Kt.instancing===!1||!lt.isInstancedMesh&&Kt.instancing===!0||lt.isSkinnedMesh&&Kt.skinning===!1||!lt.isSkinnedMesh&&Kt.skinning===!0||lt.isInstancedMesh&&Kt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Kt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Kt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Kt.instancingMorph===!1&&lt.morphTexture!==null||Kt.envMap!==te||it.fog===!0&&Kt.fog!==Vt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==at.numPlanes||Kt.numIntersection!==at.numIntersection)||Kt.vertexAlphas!==le||Kt.vertexTangents!==ve||Kt.morphTargets!==$t||Kt.morphNormals!==pe||Kt.morphColors!==Ge||Kt.morphTargetsCount!==rn||Kt.numLightProbeGrids!==Ne(T.state.lightProbeGridArray)?we=!0:(Kt.outputColorSpace!==Wt||Kt.toneMapping!==Pe)&&(Vi=!0):(we=!0,Kt.__version=it.version);let an=Kt.currentProgram;(we===!0||Vi===!0)&&(an=Vi===!0?Ke(it,H,lt,Wt,Pe):ge(it,H,lt),k&&it.isNodeMaterial&&k.onUpdateProgram(it,an,Kt));let Kr=!1,Ei=!1,Wi=!1,Ee=an.getUniforms(),je=Kt.uniforms;if(Y.useProgram(an.program)&&(Kr=!0,Ei=!0,Wi=!0),it.id!==ut&&(ut=it.id,Ei=!0),Kr||vt!==b){Y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ee.setValue(R,"projectionMatrix",b.projectionMatrix),Ee.setValue(R,"viewMatrix",b.matrixWorldInverse);let qe=Ee.map.cameraPosition;qe!==void 0&&qe.setValue(R,I.setFromMatrixPosition(b.matrixWorld)),Lt.logarithmicDepthBuffer&&Ee.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ee.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),vt!==b&&(vt=b,Ei=!0,Wi=!0)}if(Kt.needsLights&&(dn.state.sunShadowMap.length>0&&Ee.setValue(R,"sunShadowMap",dn.state.sunShadowMap,Ct),dn.state.directionalShadowMap.length>0&&Ee.setValue(R,"directionalShadowMap",dn.state.directionalShadowMap,Ct),dn.state.spotShadowMap.length>0&&Ee.setValue(R,"spotShadowMap",dn.state.spotShadowMap,Ct),dn.state.pointShadowMap.length>0&&Ee.setValue(R,"pointShadowMap",dn.state.pointShadowMap,Ct)),lt.isSkinnedMesh){Ee.setOptional(R,lt,"bindMatrix"),Ee.setOptional(R,lt,"bindMatrixInverse");let Ue=lt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ee.setValue(R,"boneTexture",Ue.boneTexture,Ct))}lt.isBatchedMesh&&(Ee.setOptional(R,lt,"batchingTexture"),Ee.setValue(R,"batchingTexture",lt._matricesTexture,Ct),Ee.setOptional(R,lt,"batchingIdTexture"),Ee.setValue(R,"batchingIdTexture",lt._indirectTexture,Ct),Ee.setOptional(R,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ee.setValue(R,"batchingColorTexture",lt._colorsTexture,Ct));let Bn=pt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&U.update(lt,pt,an),(Ei||Kt.receiveShadow!==lt.receiveShadow)&&(Kt.receiveShadow=lt.receiveShadow,Ee.setValue(R,"receiveShadow",lt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&H.environment!==null&&(je.envMapIntensity.value=H.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=i_()),Ei){if(Ee.setValue(R,"toneMappingExposure",C.toneMappingExposure),Kt.needsLights&&Ve(je,Wi),Vt&&it.fog===!0&&Mt.refreshFogUniforms(je,Vt),Mt.refreshMaterialUniforms(je,it,F,Q,T.state.transmissionRenderTarget[b.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ue=M,qe=0;for(let Zn of T.state.lightProbeGridArray)Zn.texture!==null&&(Ue.textures[qe]=Zn.texture,Ue.min[qe]=Zn.boundingBox.min,Ue.max[qe]=Zn.boundingBox.max,Ue.resolution[qe]=Zn.resolution,Ue.intensity[qe]=Zn.intensity,qe++);for(let Zn in Ue)Ue[Zn].length=qe;je.probesSH.value=Ue.textures,je.probesMin.value=Ue.min,je.probesMax.value=Ue.max,je.probesResolution.value=Ue.resolution,je.probesIntensity.value=Ue.intensity}Fs.upload(R,$e(Kt),je,Ct)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Fs.upload(R,$e(Kt),je,Ct),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ee.setValue(R,"center",lt.center),Ee.setValue(R,"modelViewMatrix",lt.modelViewMatrix),Ee.setValue(R,"normalMatrix",lt.normalMatrix),Ee.setValue(R,"modelMatrix",lt.matrixWorld),it.uniformsGroups!==void 0){let Ue=it.uniformsGroups;for(let qe=0,Zn=Ue.length;qe<Zn;qe++){let Bc=Ue[qe];Ht.update(Bc,an),Ht.bind(Bc,an)}}return an}function Ve(b,H){b.ambientLightColor.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function sn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(b,H,pt){let it=Rt.get(b);it.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Rt.get(b.texture).__webglTexture=H,Rt.get(b.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:pt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let pt=Rt.get(b);pt.__webglFramebuffer=H,pt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,pt=0){dt=b,tt=H,Z=pt;let it=null,lt=!1,Vt=!1;if(b){let Wt=Rt.get(b);if(Wt.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(R.FRAMEBUFFER,Wt.__webglFramebuffer),St.copy(b.viewport),Dt.copy(b.scissor),kt=b.scissorTest,Y.viewport(St),Y.scissor(Dt),Y.setScissorTest(kt),ut=-1;return}else if(Wt.__webglFramebuffer===void 0)Ct.setupRenderTarget(b);else if(Wt.__hasExternalTextures)Ct.rebindTextures(b,Rt.get(b.texture).__webglTexture,Rt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let le=b.depthTexture;if(Wt.__boundDepthTexture!==le){if(le!==null&&Rt.has(le)&&(b.width!==le.image.width||b.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(b)}}let qt=b.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Vt=!0);let te=Rt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(te[H])?it=te[H][pt]:it=te[H],lt=!0):b.samples>0&&Ct.useMultisampledRTT(b)===!1?it=Rt.get(b).__webglMultisampledFramebuffer:Array.isArray(te)?it=te[pt]:it=te,St.copy(b.viewport),Dt.copy(b.scissor),kt=b.scissorTest}else St.copy(V).multiplyScalar(F).round(),Dt.copy(mt).multiplyScalar(F).round(),kt=_t;if(pt!==0&&(it=D),Y.bindFramebuffer(R.FRAMEBUFFER,it)&&Y.drawBuffers(b,it),Y.viewport(St),Y.scissor(Dt),Y.setScissorTest(kt),lt){let Wt=Rt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Wt.__webglTexture,pt)}else if(Vt){let Wt=H;for(let qt=0;qt<b.textures.length;qt++){let te=Rt.get(b.textures[qt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+qt,te.__webglTexture,pt,Wt)}}else if(b!==null&&pt!==0){let Wt=Rt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Wt.__webglTexture,pt)}ut=-1};function Xe(b){let H=Rt.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=Lt.textureFormatReadable(b.format),H.__typeReadable=Lt.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,pt,it,lt,Vt,Zt,Wt=0){if(!(b&&b.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt){let te=Y.getBoundFramebuffer(R.READ_FRAMEBUFFER);Y.bindFramebuffer(R.READ_FRAMEBUFFER,qt);try{let le=b.textures[Wt],ve=le.format,$t=le.type;b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Wt);let pe=Xe(le);if(pe.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-it&&pt>=0&&pt<=b.height-lt&&R.readPixels(H,pt,it,lt,It.convert(ve),It.convert($t),Vt)}finally{Y.bindFramebuffer(R.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(b,H,pt,it,lt,Vt,Zt,Wt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(H>=0&&H<=b.width-it&&pt>=0&&pt<=b.height-lt){let te=Y.getBoundFramebuffer(R.READ_FRAMEBUFFER);Y.bindFramebuffer(R.READ_FRAMEBUFFER,qt);let le=b.textures[Wt],ve=le.format,$t=le.type;b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Wt);let pe=Xe(le);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ge),R.bufferData(R.PIXEL_PACK_BUFFER,Vt.byteLength,R.STREAM_READ),R.readPixels(H,pt,it,lt,It.convert(ve),It.convert($t),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(R.READ_FRAMEBUFFER,te);let Pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await eu(R,Pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ge),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Vt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ge),R.deleteSync(Pe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,pt=0){let it=Math.pow(2,-pt),lt=Math.floor(b.image.width*it),Vt=Math.floor(b.image.height*it),Zt=H!==null?H.x:0,Wt=H!==null?H.y:0;Ct.setTexture2D(b,0),Y.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,pt,0,0,Zt,Wt,lt,Vt),Y.unbindTexture()},this.copyTextureToTexture=function(b,H,pt=null,it=null,lt=0,Vt=0){let Zt,Wt,qt,te,le,ve,$t,pe,Ge,Pe=b.isCompressedTexture?b.mipmaps[Vt]:b.image;if(pt!==null)Zt=pt.max.x-pt.min.x,Wt=pt.max.y-pt.min.y,qt=pt.isBox3?pt.max.z-pt.min.z:1,te=pt.min.x,le=pt.min.y,ve=pt.isBox3?pt.min.z:0;else{let Ee=Math.pow(2,-lt);Zt=Math.floor(b.width*Ee),Wt=Math.floor(b.height*Ee),b.isDataArrayTexture?qt=Pe.depth:b.isData3DTexture?qt=Math.floor(Pe.depth*Ee):qt=1,te=0,le=0,ve=0}it!==null?($t=it.x,pe=it.y,Ge=it.z):($t=0,pe=0,Ge=0);let Ie=It.convert(H.format),rn=It.convert(H.type),Kt;H.isData3DTexture?(Ct.setTexture3D(H,0),Kt=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ct.setTexture2DArray(H,0),Kt=R.TEXTURE_2D_ARRAY):(Ct.setTexture2D(H,0),Kt=R.TEXTURE_2D),Y.activeTexture(R.TEXTURE0),Y.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),Y.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Y.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let dn=Y.getParameter(R.UNPACK_ROW_LENGTH),we=Y.getParameter(R.UNPACK_IMAGE_HEIGHT),Vi=Y.getParameter(R.UNPACK_SKIP_PIXELS),an=Y.getParameter(R.UNPACK_SKIP_ROWS),Kr=Y.getParameter(R.UNPACK_SKIP_IMAGES);Y.pixelStorei(R.UNPACK_ROW_LENGTH,Pe.width),Y.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pe.height),Y.pixelStorei(R.UNPACK_SKIP_PIXELS,te),Y.pixelStorei(R.UNPACK_SKIP_ROWS,le),Y.pixelStorei(R.UNPACK_SKIP_IMAGES,ve);let Ei=b.isDataArrayTexture||b.isData3DTexture,Wi=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let Ee=Rt.get(b),je=Rt.get(H),Bn=Rt.get(Ee.__renderTarget),Ue=Rt.get(je.__renderTarget);Y.bindFramebuffer(R.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Y.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let qe=0;qe<qt;qe++)Ei&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rt.get(b).__webglTexture,lt,ve+qe),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,Vt,Ge+qe)),R.blitFramebuffer(te,le,te+Zt,le+Wt,$t,pe,$t+Zt,pe+Wt,R.DEPTH_BUFFER_BIT,R.NEAREST);Y.bindFramebuffer(R.READ_FRAMEBUFFER,null),Y.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(lt!==0||b.isRenderTargetTexture||Rt.has(b)){let Ee=Rt.get(b),je=Rt.get(H);Y.bindFramebuffer(R.READ_FRAMEBUFFER,q),Y.bindFramebuffer(R.DRAW_FRAMEBUFFER,z);for(let Bn=0;Bn<qt;Bn++)Ei?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.__webglTexture,lt,ve+Bn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ee.__webglTexture,lt),Wi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,je.__webglTexture,Vt,Ge+Bn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,je.__webglTexture,Vt),lt!==0?R.blitFramebuffer(te,le,te+Zt,le+Wt,$t,pe,$t+Zt,pe+Wt,R.COLOR_BUFFER_BIT,R.NEAREST):Wi?R.copyTexSubImage3D(Kt,Vt,$t,pe,Ge+Bn,te,le,Zt,Wt):R.copyTexSubImage2D(Kt,Vt,$t,pe,te,le,Zt,Wt);Y.bindFramebuffer(R.READ_FRAMEBUFFER,null),Y.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Wi?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Kt,Vt,$t,pe,Ge,Zt,Wt,qt,Ie,rn,Pe.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Kt,Vt,$t,pe,Ge,Pe.width,Pe.height,qt,Ie,Pe.data):R.texSubImage3D(Kt,Vt,$t,pe,Ge,Zt,Wt,qt,Ie,rn,Pe):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Vt,$t,pe,Zt,Wt,Ie,rn,Pe.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Vt,$t,pe,Pe.width,Pe.height,Ie,Pe.data):R.texSubImage2D(R.TEXTURE_2D,Vt,$t,pe,Zt,Wt,Ie,rn,Pe);Y.pixelStorei(R.UNPACK_ROW_LENGTH,dn),Y.pixelStorei(R.UNPACK_IMAGE_HEIGHT,we),Y.pixelStorei(R.UNPACK_SKIP_PIXELS,Vi),Y.pixelStorei(R.UNPACK_SKIP_ROWS,an),Y.pixelStorei(R.UNPACK_SKIP_IMAGES,Kr),Vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&R.generateMipmap(Kt),Y.unbindTexture()},this.initRenderTarget=function(b){Rt.get(b).__webglFramebuffer===void 0&&Ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ct.setTextureCube(b,0):b.isData3DTexture?Ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ct.setTexture2DArray(b,0):Ct.setTexture2D(b,0),Y.unbindTexture()},this.resetState=function(){tt=0,Z=0,dt=null,Y.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}});var Re,ie,jt,_e,ki,Wu,Fn,Ce,vn,Vu,Yn,Gi,Si,ll,Gs=$r(()=>{ks();Re=(i=0,t=0,e=0)=>new W(i,t,e),ie=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),jt=(i,t,e)=>i+(t-i)*e,_e=i=>(i=ie(i),i*i*(3-2*i)),ki=i=>1-(1-ie(i))**3,Wu=i=>ie(i)**2,Fn=i=>{i=ie(i);let t=1.9;return 1+(t+1)*(i-1)**3+t*(i-1)**2},Ce=(i,t,e)=>ie((i-t)/(e-t)),vn=i=>{let t=i*1103515245+12345>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Vu=Math.PI/180,Yn=i=>Math.log(Math.tan(Math.PI/4+i*Vu/2))/Vu,Gi=i=>((i+150+540)%360+360)%360-180,Si=i=>-Yn(i),ll=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
`});var $u={};ed($u,{hud:()=>u_});function u_(i,t,e,{P:n,O:r,G:s,act:a,fl:o,real:l,peso:c,TL:d}){let h=t/1920,u=(L,nt,j,Q,F,Et)=>{let[O,V,mt,_t]=c_[Et],J=F*.085;L.lineJoin="round",L.textBaseline="alphabetic";for(let[Ut,Ft]of[[.34,.1],[.26,.13],[.18,.16]])L.strokeStyle=`rgba(0,3,13,${Ft})`,L.lineWidth=F*Ut,L.strokeText(nt,j+J*.2,Q+J*2);let xt=Math.max(3,Math.round(J/2));for(let Ut=xt;Ut>=0;Ut--)L.strokeStyle=Ws(_t,.55+.45*(1-Ut/xt)),L.lineWidth=F*.17,L.strokeText(nt,j,Q+J*Ut/xt*1.15);L.strokeStyle=Ws(_t.map(Ut=>Ut*1.5+.03)),L.lineWidth=F*.15,L.strokeText(nt,j,Q);let yt=L.createLinearGradient(0,Q-F*.78,0,Q+F*.08);yt.addColorStop(0,Ws(O)),yt.addColorStop(.34,Ws(V)),yt.addColorStop(.52,Ws(V,.96)),yt.addColorStop(1,Ws(mt)),L.fillStyle=yt,L.fillText(nt,j,Q)},p=new Map,g=L=>`${L}px Fr`,y=(L,nt,j)=>{let Q=L+"|"+nt+j,F=p.get(Q);if(F)return F;let Et=nt*h;i.font=g(Et);let O=i.measureText(L).width,V=Et*.45+6;F=document.createElement("canvas"),F.width=Math.ceil(O+2*V),F.height=Math.ceil(Et*1.25+2*V);let mt=F.getContext("2d");return mt.font=g(Et),u(mt,L,V,V+Et*.92,Et,j),F.w=O,p.set(Q,F),p.size>260&&p.delete(p.keys().next().value),F},m=(L,nt,j,Q,F="blanco",Et=1,O="center")=>{let V=y(String(L),Q,F),mt=(V.width-V.w)/2;i.save(),i.translate(nt,j),i.scale(Et,Et),i.drawImage(V,O=="left"?-mt:-V.width/2,-V.height/2),i.restore()},_=(L,nt,j,Q,F="#fff",Et="left",O=0)=>{i.font=g(Q*h),i.textAlign=Et,i.textBaseline="alphabetic",O&&(i.lineJoin="round",i.strokeStyle="rgba(0,0,13,.6)",i.lineWidth=O*h,i.strokeText(L,nt,j)),i.fillStyle=F,i.fillText(L,nt,j)},v=L=>L>=999.95?Math.floor(L/1e3)+","+String((L%1e3).toFixed(1)).padStart(5,"0")+" kg":L>=1?L.toFixed(1)+" kg":L>=.0095?Math.round(L*1e3)+" g":(L*1e3).toFixed(L*1e3<1?1:0)+" g",E=L=>Math.round(L).toLocaleString("en-US"),M={US:"UNITED STATES",CD:"DR CONGO",KR:"SOUTH KOREA",NL:"NETHERLANDS",RU:"RUSSIA",VA:"VATICAN CITY",GL:"GREENLAND"},A=L=>M[L]||s[L].n.toUpperCase(),T={},f=L=>{if(T[L])return T[L];let nt=300,j=document.createElement("canvas");j.width=j.height=nt;let Q=j.getContext("2d"),F=o["_"+L]||o[L],Et=Math.min(F.width,F.height);Q.beginPath(),Q.arc(nt/2,nt/2,nt/2-1,0,7),Q.clip(),Q.drawImage(F,L=="US"||L=="CN"?0:(F.width-Et)/2,(F.height-Et)/2,Et,Et,0,0,nt,nt);let O=Q.createRadialGradient(nt*.35,nt*.27,0,nt*.35,nt*.27,nt*.75);return O.addColorStop(0,"rgba(255,255,255,.38)"),O.addColorStop(.45,"rgba(255,255,255,.02)"),O.addColorStop(1,"rgba(0,0,20,.42)"),Q.fillStyle=O,Q.fillRect(0,0,nt,nt),T[L]=j},S=(L,nt,j,Q)=>{i.fillStyle="#fff",i.beginPath(),i.arc(nt,j,Q+3.5*h,0,7),i.fill(),i.drawImage(f(L),nt-Q,j-Q,2*Q,2*Q)},P=(L,nt,j=24)=>{for(let[F,Et]of[[22,.1],[13,.14],[6,.18]])i.fillStyle=`rgba(0,3,15,${Et})`,i.beginPath(),i.roundRect(-F*.3*h,(6-F*.3)*h,L+F*.6*h,nt+F*.6*h,26*h),i.fill();let Q=i.createLinearGradient(0,0,0,nt);Q.addColorStop(0,"rgba(33,48,107,.94)"),Q.addColorStop(1,"rgba(11,18,51,.94)"),i.fillStyle=Q,i.beginPath(),i.roundRect(0,0,L,nt,j*h),i.fill(),Q=i.createLinearGradient(0,0,L,0),Q.addColorStop(0,"#ffcc42"),Q.addColorStop(.5,"#fff"),Q.addColorStop(1,"#ffcc42"),i.strokeStyle=Q,i.lineWidth=3.4*h,i.stroke()},C=(L,nt,j,Q,F)=>{if(i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.roundRect(L,nt,j,Q,Q/2),i.fill(),j*F>2){i.save(),i.beginPath(),i.roundRect(L,nt,j,Q,Q/2),i.clip();let Et=i.createLinearGradient(L,0,L+j,0);Et.addColorStop(0,"#5ce38c"),Et.addColorStop(.6,"#ffd640"),Et.addColorStop(1,"#ff5c42"),i.fillStyle=Et,i.fillRect(L,nt,j*F,Q),i.restore()}},G=(L,nt,j)=>Math.min(Fn((L-nt)/.28),1-_e((L-j+.16)/.16)),k="#ffcc42",D=(L,nt,j,Q,F,Et)=>{let O=590*h,V=178*h;i.save(),i.translate(40*h,36*h),i.scale(Et,Et),P(O,V),L&&S(L,66*h,62*h,43*h);let mt=(L?128:30)*h,_t=50;for(i.font=g(_t*h);i.measureText(nt).width>O-mt-26*h;)_t-=2,i.font=g(_t*h);_(nt,mt,56*h,_t),_(v(Q),mt,101*h,42,Q>1300?"#ff6b5a":k);let J=ie(Q/1477);C(24*h,124*h,O-162*h,28*h,J),_(J>=.0995?(J*100).toFixed(0)+"%":J>=5e-4?(J*100).toFixed(1)+"%":"0%",O-124*h,150*h,33),i.restore(),Et>.6&&_(F,66*h,245*h,23,`rgba(255,255,255,${.94*ie(Et)})`,"left",5)},q=240,z=135,tt=document.createElement("canvas");tt.width=q,tt.height=z;let Z=tt.getContext("2d"),dt=Z.createImageData(q,z),ut=document.createElement("canvas");ut.width=q,ut.height=z;{let L=ut.getContext("2d"),nt=L.createImageData(q,z);for(let j=0;j<z;j++)for(let Q=0;Q<q;Q++){let F=.4*Math.pow(ie((Math.hypot((Q*8-960)/1920,(j*8-540)/1080)-.36)/.42),1.5);nt.data[(j*q+Q)*4+3]=F*255}L.putImageData(nt,0,0)}let vt=vn(9),St=[...Array(34)].map(()=>[vt()*t,vt()*e,vt()*4+1.4,vt()*6.28]),Dt=L=>{for(let nt=0,j=0;nt<z;nt++)for(let Q=0;Q<q;Q++,j+=4){let F=Q*8+160,Et=nt*8+140,O=Math.atan2(Et,F),V=Math.hypot(F,Et),mt=.5+.5*Math.sin(O*23+L*.22)*Math.sin(O*41-L*.31+1)*Math.sin(O*11+L*.13);mt=mt*mt*Math.exp(-V/1150)*.3,dt.data[j]=255*mt,dt.data[j+1]=175*mt,dt.data[j+2]=120*mt,dt.data[j+3]=255}Z.putImageData(dt,0,0),i.save(),i.globalCompositeOperation="lighter",i.imageSmoothingQuality="high",i.drawImage(tt,0,0,t,e);for(let[nt,j,Q,F]of St){let Et=(nt+L*9*Q/2+30*Math.sin(L*.4+F))%t,O=((j-L*6*Q/2)%e+e)%e,V=Q*h*2,mt=i.createRadialGradient(Et,O,0,Et,O,V);mt.addColorStop(0,`rgba(255,242,224,${.16+.08*Math.sin(L*1.3+F)})`),mt.addColorStop(1,"rgba(255,236,216,0)"),i.fillStyle=mt,i.fillRect(Et-V,O-V,2*V,2*V)}i.restore(),i.drawImage(ut,0,0,t,e)},kt=(L,nt,j,Q="blanco",F="oro",Et=null,O=150,V=0)=>{let mt=(128-260*(1-L))*h;m(nt,t/2-(265+V*.4)*h,mt,O,Q),m(j,t/2+(225+V)*h,mt+4*h,112,F),Et&&m(Et,t/2,mt+106*h,44,"blanco")};return(L,nt)=>{Dt(L);let j=0;for(let O of n.cards){if(L<O.t0||L>O.t1)continue;j=1;let V=s[O.c].w,mt=O.vivo?0:ki((L-O.t0)/.7),_t=O.vivo?Math.min(V,l(L)):V*mt;D(O.c,A(O.c),0,_t,O.sub||E(V*1e6)+" PEOPLE",G(L,O.t0,O.t1))}let Q=n.ov.find(O=>O[0]=="gente"&&L>O[1]&&L<O[2]);if(Q&&L<n.A("f14")+.6){let O=r.cuenta(L),V=r.crowd.slice(0,O).reduce((mt,_t)=>mt+s[_t].w,0);D(null,O+(O==1?" COUNTRY":" COUNTRIES"),0,V,"OF THE LIMIT",G(L,Q[1],Q[2]))}for(let O of n.ov){if(L<O[1]||L>O[2])continue;let V=G(L,O[1],O[2]);if(O[0]=="serie"){let[,mt,_t,J,xt,yt,Ut]=O,Ft=_e(Ce(L,yt,Ut)),I=xt.length-1,X=Ft*I,ht=Math.min(I-1,Math.floor(X)),$=X-ht,K=Math.round(jt(xt[ht][0],xt[ht+1][0],$)),R=jt(xt[ht][1],xt[ht+1][1],$);kt(V,K,R.toFixed(1)+" kg",K>2026?"hielo":"blanco",R>=xt[0][1]?"oro":"rojo",K>2026?"UN PROJECTION":A(J))}if(O[0]=="mundo"){let mt=_e(Ce(L,O[3],O[4])),_t=[[1950,2.49],[1960,3.02],[1970,3.7],[1980,4.45],[1990,5.33],[2e3,6.17],[2010,7.02],[2020,7.89],[2026,8.3]],J=jt(1950,2026,mt),xt=8.3;for(let yt=1;yt<_t.length;yt++)if(J<=_t[yt][0]){xt=jt(_t[yt-1][1],_t[yt][1],Ce(J,_t[yt-1][0],_t[yt][0]));break}kt(V,Math.round(J),E(Math.round(xt*100)*10)+" kg")}if(O[0]=="dias"){let mt=Math.min(11,1+Math.floor((L-O[1]-.3)/.27)),_t=1476.626+.0352*Math.max(0,mt);L>O[1]+.1&&(S("IN",t/2-560*h,(128-260*(1-V))*h,56*h),kt(V,"DAY "+Math.max(1,mt),_t.toFixed(3).replace("1","1,")+" kg","blanco",_t>1477?"rojo":"oro",null,120,90))}}let F=r.bal;if(F&&L>F.t0&&L<F.t1){let[O,V]=F.val(L),mt=L>F.d0,_t=mt?jt(2026,2100,_e(Ce(L,F.d0,F.d1))):F.an(L);m(Math.round(_t),t/2,122*h,190,mt?"hielo":"blanco"),mt&&m("UN PROJECTION",t/2,248*h,46,"blanco");for(let[xt,yt,Ut]of[["CN",O,40],["IN",V,1420]])mt&&xt=="IN"||(i.save(),i.translate(Ut*h,36*h),P(460*h,178*h),S(xt,66*h,62*h,43*h),_(A(xt),128*h,56*h,46),_(E(yt)+" kg",128*h,103*h,44,k),C(24*h,124*h,412*h,28*h,ie(yt/1477)),i.restore());F.an(L)>=2022.9&&!mt&&m("INDIA TAKES THE LEAD!",t/2,e*.89,104,"oro")}for(let O of n.rot){if(L<O.t0||L>O.t1)continue;let V=(L-O.t0)/.26,mt=Fn(V),_t=_e((O.t1-L)/.14),J=Math.round(O.k*1.16),xt=h_[O.c]||"blanco",yt=O.x*t;i.font=g(J*h);let Ut=i.measureText(O.s).width*1.06,Ft=(j||Q&&L<n.A("f14")+.6)&&O.y<.3,I=Ft?665*h:t*.03,X=t*.975;Ut>X-I&&(J=Math.floor(J*(X-I)/Ut),Ut=X-I),yt=Math.max(I+Ut/2,Math.min(X-Ut/2,yt)),i.save(),i.globalAlpha=_t,i.translate(yt,O.y*e),i.rotate(O.r||0),m(O.s,0,0,J,xt,Math.max(.02,mt)*(1+.012*Math.sin(L*5))),i.restore()}let Et=L-r.tB;Et>=0&&Et<.35&&(i.save(),i.globalAlpha=.85*(1-Et/.35),i.fillStyle="#fff",i.fillRect(0,0,t,e),i.restore())}}var c_,Ws,h_,ju=$r(()=>{Gs();c_={oro:[[1,.97,.72],[1,.82,.28],[.93,.6,.1],[.34,.17,.02]],blanco:[[1,1,1],[.95,.97,1],[.74,.8,.9],[.1,.13,.26]],rojo:[[1,.8,.76],[1,.36,.34],[.8,.1,.16],[.28,.02,.06]],hielo:[[1,1,1],[.72,.93,1],[.36,.7,.98],[.03,.16,.4]]},Ws=(i,t=1,e=1)=>`rgba(${i.map(n=>Math.min(255,n*t*255|0)).join()},${e})`,h_={"#ffd84a":"oro","#ffb03a":"oro","#ff5a5a":"rojo","#ff7a7a":"rojo","#ff8a8a":"rojo","#9fe0ff":"hielo"}});ks();Gs();ks();var Hs=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Xu={meh:[.42,0,0,0,0],feliz:[0,.18,.1,.9,0],enfado:[.3,-.12,-.55,-.6,0],susto:[-.02,.42,.16,0,.35],triste:[.4,.1,.48,-.75,0],listo:[.48,.12,-.1,.75,0],orgullo:[.44,.1,-.06,.85,0],miedo:[-.02,.34,.5,-.5,.16],panico:[-.03,.46,.52,-.6,.75],grito:[-.05,.5,.42,-.3,1.5],euforia:[-.02,.4,.1,1,.85],ilusion:[-.03,.36,.14,.95,.3],duda:[.24,.2,.3,-.25,0],dientes:[.08,.1,.4,0,-1],mareo:[0,.2,.45,-.6,.35],atento:[0,.12,.05,.25,0],mira:[-.01,.26,.08,.1,.18],asco:[.36,-.05,-.2,-.6,0],verguenza:[.4,.1,.48,-.5,0]};function Hi(i,t,e){let n=Xu[t]||Xu.atento,r=e.t,s="rgb(34,19,14)";i.clearRect(0,0,1024,1024),i.save(),i.lineCap="round",i.lineJoin="round";let a=1+.07*Math.exp(-(e.u||0)*9)*Math.cos((e.u||0)*28),o=Hs(e.h||0),l=455*a,c=1+.03*Math.sin(r*2.2+(e.sd||0))+.1*o;i.translate(512,520),i.scale(l/Math.sqrt(c),l*c);let d=.055,h=t=="grito"||t=="panico",[u,p,g,y,m]=n,_=(r+(e.sd||0)*1.7)%3.3,v=_<.16&&!h?Math.sin(_/.16*Math.PI):0,E=-.27,M=.285,A=.355+Math.max(0,-u)*1.1;u=Math.max(u,v);let T=e.pc||[120,30,30],f=k=>`rgb(${T.map(D=>D*k|0).join()})`,S=(k,D=1)=>{for(let[q,z]of[[.3,.03],[.21,.05],[.13,.1]])i.strokeStyle=`rgba(26,13,10,${z*D})`,i.lineWidth=d+q,k(),i.stroke()};for(let k of[-1,1]){let D=k*.355,q=()=>{i.beginPath(),i.ellipse(D,E,M,A,0,0,7)};S(q),i.save(),q(),i.clip();let z=E-A+2*A*Hs(u),tt=i.createRadialGradient(D-.05,E+.02,0,D-.05,E+.02,A*1.15);if(tt.addColorStop(0,"#fffcf2"),tt.addColorStop(.62,"#faf5e6"),tt.addColorStop(1,"#ccbdad"),i.fillStyle=tt,i.fillRect(D-1,E-1,2,2),t=="mareo"){i.strokeStyle=s,i.lineWidth=.036,i.beginPath();for(let St=0;St<90;St++){let Dt=St*.21+r*9*k,kt=St/90*M*.9;i[St?"lineTo":"moveTo"](D+Math.cos(Dt)*kt,E+Math.sin(Dt)*kt)}i.stroke()}else{let St=h?.006*Math.sin(r*50+k):0,Dt=u>-.03?.142:.112,kt=D+Hs(e.mx||0,-1,1)*.135+St,L=E-Hs(e.my||0,-1,1)*.17+(u>.2?.05:0);u>.05&&(L=Math.max(L,z+.045)),tt=i.createRadialGradient(kt,L+Dt*.35,0,kt,L+Dt*.35,Dt*1.1),tt.addColorStop(0,"rgb(117,66,38)"),tt.addColorStop(.5,"rgb(56,29,18)"),tt.addColorStop(1,"rgb(18,9,8)"),i.fillStyle=tt,i.beginPath(),i.arc(kt,L,Dt,0,7),i.fill(),i.fillStyle="#080405",i.beginPath(),i.arc(kt,L,Dt*.52,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(kt-Dt*.32,L-Dt*.4,Dt*.32,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.7)",i.beginPath(),i.arc(kt+Dt*.36,L+Dt*.36,Dt*.14,0,7),i.fill()}tt=i.createLinearGradient(0,z,0,z+.13),tt.addColorStop(0,"rgba(26,10,10,.42)"),tt.addColorStop(1,"rgba(26,10,10,0)"),i.fillStyle=tt,i.fillRect(D-1,E-A-.1,2,z-(E-A)+.23),u>.02&&(tt=i.createLinearGradient(0,E-A,0,z),tt.addColorStop(0,f(.75)),tt.addColorStop(1,f(1)),i.fillStyle=tt,i.fillRect(D-1,E-A-.1,2,z-(E-A)+.1),i.beginPath(),i.moveTo(D-M*1.1,z),i.bezierCurveTo(D-.1,z+.035,D+.1,z+.035,D+M*1.1,z),i.strokeStyle=s,i.lineWidth=d*1.2,i.stroke()),i.restore(),q(),i.strokeStyle=s,i.lineWidth=d*1.25,i.stroke();let Z=E-A-.135-p*.4-o*.14,dt=Z-g*.27*k,ut=Z+g*.27*k,vt=()=>{i.beginPath(),i.moveTo(D-.23,dt),i.bezierCurveTo(D-.09,(2*dt+ut)/3-.075,D+.09,(dt+2*ut)/3-.075,D+.23,ut)};S(vt,.9),vt(),i.strokeStyle=s,i.lineWidth=d*2.35,i.stroke(),i.strokeStyle="rgba(107,64,46,.75)",i.lineWidth=d*.75,i.stroke()}let P=.4,C=Hs(Math.max(o,m*.55)),G=o>.05?.3+.65*(.5+.5*Math.sin(r*9.3)):h?.8:.6;if(m<0&&o<.07){let k=()=>{i.beginPath(),i.moveTo(-.19,P),i.lineTo(.19,P)};S(k),k(),i.strokeStyle=s,i.lineWidth=.22,i.stroke(),i.strokeStyle="#f8f2e6",i.lineWidth=.135,i.stroke(),i.strokeStyle=s,i.lineWidth=.016,i.stroke(),i.beginPath();for(let D=-2;D<3;D++)i.moveTo(D*.075,P-.065),i.lineTo(D*.075,P+.065);i.stroke()}else if(C<.07){let k=.2+.08*Math.abs(y),D=()=>{i.beginPath(),i.moveTo(-k,P-y*.085),i.bezierCurveTo(-k*.45,P+y*.125,k*.45,P+y*.125,k,P-y*.085)};S(D),D(),i.strokeStyle=s,i.lineWidth=d*1.5,i.stroke()}else{let k=.125+.15*G+.05*C,D=.05+.28*C,q=-y*.05*Hs(1-C*.5),z=()=>{i.beginPath(),i.moveTo(-k,P+q),i.bezierCurveTo(-k,P-D*.75,k,P-D*.75,k,P+q),i.bezierCurveTo(k,P+D*1.25,-k,P+D*1.25,-k,P+q),i.closePath()};S(z),i.save(),z(),i.clip();let tt=i.createRadialGradient(0,P+D*.1,0,0,P+D*.1,k*1.5);tt.addColorStop(0,"rgb(51,5,13)"),tt.addColorStop(1,"rgb(107,15,26)"),i.fillStyle=tt,i.fillRect(-1,P-1,2,2),tt=i.createLinearGradient(0,P+D*.4,0,P+D*1.2),tt.addColorStop(0,"rgb(255,133,133)"),tt.addColorStop(1,"rgb(219,66,87)"),i.fillStyle=tt,i.beginPath(),i.ellipse(0,P+D*1.02,k*.8,D*.6,0,0,7),i.fill(),C>.22&&G>.25&&(i.fillStyle="#f6f4f2",i.fillRect(-k*.86,P-D*.95,k*1.72,D*.56)),i.restore(),z(),i.strokeStyle=s,i.lineWidth=d*1.35,i.stroke()}if(i.restore(),h||t=="miedo")for(let k=0;k<3;k++){let D=(r*1.5+k*.37)%1;i.globalAlpha=1-D,i.fillStyle="#bfe9ff",i.strokeStyle="#2c6fb0",i.lineWidth=7;let q=[120,905,860][k],z=[330,360,240][k]+D*130;i.beginPath(),i.moveTo(q,z-38),i.quadraticCurveTo(q+26,z,q,z+18),i.quadraticCurveTo(q-26,z,q,z-38),i.fill(),i.stroke(),i.globalAlpha=1}}Gs();var cl=Math.PI/180,s_=6371/111;function qu(i,t,e,n){let r=n*cl,s=Math.hypot(i,t);if(s<1e-7)return[e,n];let a=2*Math.asin(Math.min(1,s/(2*s_))),o=Math.asin(Math.cos(a)*Math.sin(r)+t*Math.sin(a)*Math.cos(r)/s);return[e+Math.atan2(i*Math.sin(a),s*Math.cos(r)*Math.cos(a)-t*Math.sin(r)*Math.sin(a))/cl,o/cl]}var r_=new Me({color:"#20203a",roughness:.6}),a_=new Me({color:"#f7f3ea",roughness:.45}),o_=new He(1,1,1,10),l_=new tn(1,14,10);function Vs(i,t,e,n){let r=t.map(A=>{let T=new ii;for(let f=0;f<A.length;f+=2)T[f?"lineTo":"moveTo"](A[f],A[f+1]);return T}),s=new xi(r,{depth:e,bevelEnabled:n>0,bevelThickness:n,bevelSize:n*.8,bevelOffset:-n*.35,bevelSegments:2,curveSegments:1}),a=s.attributes.position,o=s.attributes.uv,l=a.count,c=new Float32Array(l*3),[d,h,u,p]=i.b,g=u-d,y=p-h,m=1.5,_=g/y,v=_>m?1:_/m,E=_>m?m/_:1,M=Yn(i.la);for(let A=0;A<l;A++){let T=a.getX(A),f=a.getY(A),[S,P]=qu(T,f,i.lo,i.la);c[3*A]=S-i.lo-T,c[3*A+1]=Yn(ie(P,-84,84))-M-f,o.setXY(A,(T-d)/g,(f-h)/y)}return s.morphAttributes.position=[new Qe(c,3)],s.morphTargetsRelative=!0,s}var Yr=class{constructor(t,e,n,r,s={}){this.c=t,this.g=e,this.k=s.k||1,this.S=Math.sqrt(e.a),this.poco=s.poco;let a=ie(this.S/12,4e-4,1.15);this.dep=a*(s.poco?1.1:1),this.bev=a*.26;let o=this.G=new be;o.visible=!1,r.add(o);let l=this.B=new be;o.add(l),this.mF=new Me({map:n,roughness:.5,metalness:0}),this.mL=new Me({color:"#1b120e",roughness:.55}),this.par=[];let c=s.piezas?e.p.map(p=>[p]):[e.p];for(let p of c){let g=new ee(Vs(e,p,this.dep,this.bev),[this.mF,this.mL]);g.morphTargetInfluences=[0],g.castShadow=g.receiveShadow=!s.poco||!0,g.frustumCulled=!1,l.add(g),this.par.push(g)}if(t=="RU"&&!s.poco){let p=Yn(e.la),g=e.p.map(f=>{let S=[];for(let P=0;P<f.length;P+=2){let[C,G]=qu(f[P],f[P+1],e.lo,e.la);S.push(C-e.lo,Yn(G)-p)}return S}),y=g.map(f=>{let S=new ii;for(let P=0;P<f.length;P+=2)S[P?"lineTo":"moveTo"](f[P],f[P+1]);return S}),m=new xi(y,{depth:this.dep,bevelEnabled:!0,bevelThickness:this.bev,bevelSize:this.bev*.8,bevelOffset:-this.bev*.35,bevelSegments:2,curveSegments:1}),_=m.attributes.position,v=m.attributes.uv,E=1e9,M=-1e9,A=1e9,T=-1e9;for(let f=0;f<_.count;f++)E=Math.min(E,_.getX(f)),M=Math.max(M,_.getX(f)),A=Math.min(A,_.getY(f)),T=Math.max(T,_.getY(f));for(let f=0;f<_.count;f++)v.setXY(f,(_.getX(f)-E)/(M-E),(_.getY(f)-A)/(T-A));this.fM=new ee(m,[this.mF,this.mL]),this.fM.castShadow=this.fM.receiveShadow=!0,this.fM.frustumCulled=!1,this.fM.visible=!1,l.add(this.fM)}let[d,h,u]=e.f;if(this.fs=Math.max(u*2.35,this.S*.42)*(s.cara||1),!s.poco){let p=this.cv=document.createElement("canvas");p.width=p.height=512,this.x=p.getContext("2d"),this.x.scale(.5,.5),this.tx=new bn(p),this.tx.colorSpace=Oe,this.tx.generateMipmaps=!0,this.tx.minFilter=yi}this.fm=new gn({map:this.tx||null,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.F=new ee(new _n(1,1),this.fm),this.F.position.set(d,h-(1024/2-1024*.47)/1024*0,this.dep+this.bev+.03*a+.01*this.S),this.F.scale.setScalar(this.fs),this.F.renderOrder=2,l.add(this.F),s.poco||(this.L=[0,1].map(p=>{let g=new ee(o_,r_),y=new ee(l_,a_);return g.castShadow=y.castShadow=!0,o.add(g,y),[g,y]})),this.pl=s.pata??ie(this.S*.17,0,3.4),this.base=Math.min(e.pie[0][1],e.pie[1][1]),this.seg=[],this.ex=[[-9,"atento"]],this.lk=[[-9,0,0]],this.X=Gi(e.lo),this.Z=Si(e.la),this.sd=t.charCodeAt(0)*.13+t.charCodeAt(1)*.37}en(t){let e=null;for(let n of this.seg)if(n.t<=t)e=n;else break;return e}add(t,e){return this.seg.push({t,f:e}),this.seg.sort((n,r)=>n.t-r.t),this}est(t){let e=this.en(t);return e?e.f(t):null}expr(...t){for(let e=0;e<t.length;e+=2)this.ex.push([t[e],t[e+1]]);return this.ex.sort((e,n)=>e[0]-n[0]),this}mira(...t){for(let e=0;e<t.length;e+=3)this.lk.push([t[e],t[e+1],t[e+2]]);return this.lk.sort((e,n)=>e[0]-n[0]),this}pon(t,e){let n=this.est(t);if(!n||n.v===0)return this.G.visible=!1,null;let r=n.f||0,s=(n.k??1)*this.k,a=this.G,o=this.B;a.visible=!0;let l=n.sq||0,c=this.poco||n.sin?0:this.pl*(1-r),d=1-l,h=1+l*.55;for(let p=0;p<this.par.length;p++){let g=this.par[p];g.morphTargetInfluences[0]=n.m||0;let y=n.pz&&n.pz(p);y?(g.visible=y[3]>.001,g.position.set(y[0],y[1],y[2]),g.scale.setScalar(Math.max(y[3],.001))):(g.visible=!0,g.position.set(0,0,0),g.scale.setScalar(1))}if(this.fM){let p=r>.99&&(n.m||0)>.99;if(this.fM.visible=p,p)for(let g of this.par)g.visible=!1}a.position.set(n.p[0],n.p[1],n.p[2]),a.scale.setScalar(s),a.rotation.set(0,(n.ry||0)*(1-r),0);let u=c-this.base*d;if(o.position.set(0,jt(u,0,r)+(n.dy||0)/s,0),o.rotation.set(-Math.PI/2*r+(n.rx||0),0,n.rz||0,"XZY"),o.scale.set(h,d,1),n.rz){let p=(this.g.b[1]+this.g.b[3])/2*d,g=Math.cos(n.rz),y=Math.sin(n.rz);o.position.x+=y*p,o.position.y+=p-g*p}if(this.L)for(let p=0;p<2;p++){let[g,y]=this.L[p],m=c>.02&&!n.vol;if(g.visible=y.visible=m,!m)continue;let _=this.g.pie[p][0]*h,v=n.pie?n.pie[p]:[0,0],E=_,M=this.g.pie[p][1]*d+u+(n.dy||0)/s+this.pl*.25,A=_+v[0]*this.pl,T=v[1]*this.pl+0,f=this.S*.028+.05,S=this.dep*.5,P=E-A,C=Math.max(.01,M-T-f),G=Math.hypot(P,C);g.position.set((E+A)/2,T+f+C/2,S),g.scale.set(f,G,f),g.rotation.z=-Math.atan2(P,C),y.position.set(A+f*.2,T+f*1.05,S+f*1),y.scale.set(f*1.7,f*1.15,f*2.5)}{let p=n.pz&&n.pz(0),g=p&&Math.abs(p[0])>1;if(this.F0||(this.F0=this.F.position.clone()),this.F.position.copy(this.F0),p&&Math.abs(p[0])>.01&&(this.F.position.x+=p[0],this.F.position.y+=p[1]),g&&this.L)for(let[y,m]of this.L)y.visible=m.visible=!1}if(this.F.scale.setScalar(this.fs*jt(1,.85/Math.cos(this.g.la*cl),n.m||0)),this.x){let p=this.ex[0];for(let v of this.ex)v[0]<=t&&(p=v);let g=this.lk[0],y=g;for(let v of this.lk)v[0]<=t&&(y=g,g=v);let m=_e((t-g[0])/.18),_=e||0;this.F.visible=r<.98||n.cara,Hi(this.x,p[1],{t,u:Math.max(0,t-p[0]),h:_,mx:jt(y[1],g[1],m)+.05*Math.sin(t*1.3+this.sd),my:jt(y[2],g[2],m),sd:this.sd,pc:this.pc}),this.tx.needsUpdate=!0}return n}centro(){return this.B.localToWorld(Re((this.g.b[0]+this.g.b[2])/2,(this.g.b[1]+this.g.b[3])/2,this.dep))}};ks();Gs();ks();var Zr=new W;function On(i,t,e,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Zr.copy(t),Zr[n]=0,Zr.normalize();let c=.5*a/(a+o),d=1-Zr.angleTo(i)/l;return Math.sign(Zr[e])===1?d*c:o/(a+o)+c+c*(1-d)}var un=class i extends Pi{constructor(t=1,e=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,d=new W(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,y=new W,m=.5/a;for(let _=0,v=0;_<h.length;_+=3,v+=2)switch(l.fromArray(h,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[_+0]=d.x*Math.sign(l.x)+c.x*s,h[_+1]=d.y*Math.sign(l.y)+c.y*s,h[_+2]=d.z*Math.sign(l.z)+c.z*s,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/g)){case 0:y.set(1,0,0),p[v+0]=On(y,c,"z","y",s,n),p[v+1]=1-On(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),p[v+0]=1-On(y,c,"z","y",s,n),p[v+1]=1-On(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),p[v+0]=1-On(y,c,"x","z",s,t),p[v+1]=On(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[v+0]=1-On(y,c,"x","z",s,t),p[v+1]=1-On(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[v+0]=1-On(y,c,"x","y",s,t),p[v+1]=1-On(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),p[v+0]=On(y,c,"x","y",s,t),p[v+1]=1-On(y,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ue=22,Nn=15,as=1400;function Yu(i,t,e){let n={t:{value:0},cie:{value:0},Cg:{value:new W(0,-as,0)},geo:{value:new ce},res:{value:new Gt(1,1)},tier:{value:e.dim},p1:{value:e.p1},p2:{value:e.p2}},r={U:n},s=new ee(new tn(900,40,24),new xn({side:en,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ll+`varying vec3 p;uniform float t,cie;uniform vec3 Cg;uniform vec2 res;
 void main(){vec3 d=normalize(p);vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;vec2 q=s*vec2(1920.,1080.);float g=exp(-pow(length((q-vec2(80.,-60.))/vec2(980.,680.)),1.6)),g2=exp(-pow(length((q-vec2(1700.,700.))/vec2(900.,700.)),2.));vec2 u=vec2(atan(d.z,d.x)*2.2,d.y*4.);float n=fbm(u*1.6+3.),m=fbm(u*3.1-7.);
 vec3 c=vec3(9.,13.,30.)+g*vec3(104.,66.,50.)+max(n-.36,0.)*2.2*g2*vec3(40.,26.,74.)+max(m-.38,0.)*1.3*vec3(26.,36.,72.)+max(n-.5,0.)*1.0*vec3(46.,24.,70.);
 vec3 w=c*vec3(1.25,.80,.85)+vec3(30.,4.,10.);c=mix(c,w,min(cie,1.));c=mix(c,c*vec3(.95,.62,.70),clamp(cie-1.,0.,1.));
 vec3 oc=cameraPosition-Cg;float pd=dot(oc,d),bb=sqrt(max(dot(oc,oc)-pd*pd,0.))/1400.,e=(bb-1.)*3.;if(pd<0.&&e>0.){float gg=(exp(-e/.0085)*.95+exp(-e/.045)*.30)*.9,cap=(1.-smoothstep(.050,.054,e))*(.10+.16*smoothstep(0.,.052,e))+exp(-pow((e-.0505)/.0028,2.))*.30;c+=vec3((gg+cap*.8)*92.,(gg+cap)*172.,(gg+cap)*250.);}
 gl_FragColor=vec4(c/255.,1.);}`}));i.add(s),r.cielo=s,s.renderOrder=-10;{let h=vn(7),u=1500,p=new Float32Array(u*3),g=new Float32Array(u*3),y=new Float32Array(u);for(let v=0;v<u;v++){let E=h()*6.283,M=h()*2-1,A=Math.sqrt(1-M*M),T=h()**3.2;p.set([Math.cos(E)*A*850,M*850,Math.sin(E)*A*850],v*3);let f=[[.84,.92,1],[1,1,1],[1,.88,.78]][v%3],S=.35+.65*T;g.set(f.map(P=>P*S),v*3),y[v]=1.3+3.6*T}let m=new Ye;m.setAttribute("position",new Qe(p,3)),m.setAttribute("co",new Qe(g,3)),m.setAttribute("z",new Qe(y,1));let _=new dr(m,new xn({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"attribute vec3 co;attribute float z;varying vec3 c;uniform vec2 res;uniform float t;void main(){c=co*(.78+.22*sin(t*3.+z*40.));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=z*res.y/1080.*1.6;}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,smoothstep(1.,.35,r));}"}));_.frustumCulled=!1,_.renderOrder=-9,i.add(_),r.st=_}let a=new Ar({color:"#fff"});a.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float t;uniform vec3 Cg;uniform mat3 geo;uniform sampler2D tier,p1,p2;`+ll).replace("#include <map_fragment>",`vec3 nW=normalize(vW-Cg),X=geo*nW;vec2 uv=vec2(atan(X.y,X.x)/6.2831853+.5,asin(clamp(X.z,-1.,1.))/3.14159265+.5),dx=dFdx(uv),dy=dFdy(uv);dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);vec3 q=textureGrad(tier,uv,dx,dy).rgb;vec2 gr=vec2((uv.x-.5)*360.,(uv.y-.5)*180.);vec4 b1=vec4(-32.,28.,42.,28.),b2=vec4(68.,4.,42.,28.);
  {vec2 v=(gr-b1.xy)/b1.zw;float e=min(min(v.x,1.-v.x),min(v.y,1.-v.y));if(e>0.)q=mix(q,textureGrad(p1,v,dx*vec2(360.,180.)/b1.zw,dy*vec2(360.,180.)/b1.zw).rgb,smoothstep(0.,.02,e));v=(gr-b2.xy)/b2.zw;e=min(min(v.x,1.-v.x),min(v.y,1.-v.y));if(e>0.)q=mix(q,textureGrad(p2,v,dx*vec2(360.,180.)/b2.zw,dy*vec2(360.,180.)/b2.zw).rgb,smoothstep(0.,.02,e));}float ag=step(q.g*1.12,q.b)*step(q.r*2.4,q.b),ce=smoothstep(240.,40.,length(cameraPosition-vW));vec2 w=vW.xz;float o=vn(w*.55+vec2(t*.55,t*.3))+.6*vn(w*1.3-vec2(t*.7,-t*.4));q+=ag*ce*(vec3(.10,.30,.55)*smoothstep(1.05,1.36,o)*.10+vec3(.0,.008,.022)*(o-.8));diffuseColor.rgb=q;`).replace("#include <opaque_fragment>",`float nv=clamp(dot(normalize(vViewPosition),normalize(normal)),0.,1.),fr=pow(1.-nv,10.);outgoingLight+=vec3(.06,.29,.68)*fr;
#include <opaque_fragment>`)};let o=new ee(new tn(as,300,260,0,6.2832,0,.5),a);o.position.y=-as,o.receiveShadow=!0,i.add(o),r.g=o,r.sitio=(h,u,p,g=0)=>{let y=Math.PI/180;h*=y,u*=y,p*=y;let m=[Math.cos(u)*Math.cos(h),Math.cos(u)*Math.sin(h),Math.sin(u)],_=[-Math.sin(h),Math.cos(h),0],v=[-Math.sin(u)*Math.cos(h),-Math.sin(u)*Math.sin(h),Math.cos(u)],E=v.map((A,T)=>A*Math.cos(p)+_[T]*Math.sin(p)),M=_.map((A,T)=>A*Math.cos(p)-v[T]*Math.sin(p));n.geo.value.set(M[0],m[0],-E[0],M[1],m[1],-E[1],M[2],m[2],-E[2]),o.position.z=g,n.Cg.value.set(0,-as,g)};let l=new Is("#fff4e2",2.9);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.06,l.shadow.radius=3,i.add(l,l.target),r.sol=l;let c=new Ir("#dfeaff","#3c62a8",1.35);i.add(c),r.he=c;let d=new Is("#6fb4ff",1.2);d.position.set(80,50,-90),i.add(d),r.re=d;{let h=new $i;h.add(new ee(new tn(50,24,12),new xn({side:en,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 c=mix(vec3(.10,.30,.75),vec3(.10,.10,.22),smoothstep(-.2,.4,p.y));c+=vec3(3.8)*smoothstep(.88,.95,dot(normalize(p),normalize(vec3(-.5,.75,.6))));gl_FragColor=vec4(c,1.);}"})));let u=new Os(t);i.environment=u.fromScene(h,.04).texture,i.environmentIntensity=.42}return r}var rs=(i,t={})=>new Me({color:i,roughness:.42,metalness:0,...t});function Zu(i){let t={},e=new be;i.add(e),t.G=e;let n=(O,V,mt,_t=0,J=0,xt=0)=>{let yt=new ee(O,V);return yt.position.set(_t,J,xt),yt.castShadow=yt.receiveShadow=!0,mt.add(yt),yt},r=t.rojo=rs("#e8323c",{roughness:.32}),s=rs("#fff2dc"),a=rs("#2a2740"),o=rs("#c9d2de",{metalness:.75,roughness:.28}),l=rs("#ffc83d",{roughness:.35}),c=t.C=new be;e.add(c),n(new un(27,18.6,17,5,2.6),r,c,0,9.2,0),n(new un(28.4,2.6,18.4,4,1.1),s,c,0,1.2,0),n(new un(28,1.5,18,4,.7),s,c,0,17.6,0);for(let O of[-10,10])for(let V of[-6,6])n(new He(2.2,2.6,2,18),a,c,O,-.4,V);let d=t.D=new be;d.position.set(0,5.9,8.62),d.scale.setScalar(.86),c.add(d),n(new Ni(5.3,.55,14,48),l,d);let h=document.createElement("canvas");h.width=h.height=1024;let u=h.getContext("2d");u.fillStyle="#fffaf0",u.fillRect(0,0,1024,1024);let p=O=>Math.PI*(.75+1.5*O/1600),g=(O,V,mt,_t,J)=>{u.strokeStyle=mt,u.lineWidth=J,u.beginPath(),u.arc(512,512,_t,p(O),p(V)),u.stroke()};g(0,900,"#4ccf6a",440,46),g(900,1300,"#ffc83d",440,46),g(1300,1600,"#f0303c",440,46),u.fillStyle="#22203a",u.textAlign="center",u.textBaseline="middle";for(let O=0;O<=1600;O+=50){let V=p(O),mt=O%200==0?74:O%100==0?50:28;u.strokeStyle="#22203a",u.lineWidth=O%200==0?13:7,u.beginPath(),u.moveTo(512+Math.cos(V)*468,512+Math.sin(V)*468),u.lineTo(512+Math.cos(V)*(468-mt),512+Math.sin(V)*(468-mt)),u.stroke(),O%200==0&&(u.font="74px Fr",u.fillText(O,512+Math.cos(V)*322,512+Math.sin(V)*330))}{let O=p(1477);u.strokeStyle="#b00018",u.lineWidth=16,u.beginPath(),u.moveTo(512+Math.cos(O)*500,512+Math.sin(O)*500),u.lineTo(512+Math.cos(O)*370,512+Math.sin(O)*370),u.stroke()}u.font="84px Fr",u.fillStyle="#e8323c",u.fillText("KG",512,770);let y=new bn(h);y.colorSpace=Oe,y.anisotropy=8,n(new ji(5.3,56),new Me({map:y,roughness:.6}),d,0,0,.05);let m=t.N=new be;m.position.z=.35,d.add(m);{let O=new ii;O.moveTo(-.28,-1.1),O.lineTo(.28,-1.1),O.lineTo(.05,4.4),O.lineTo(-.05,4.4),n(new xi(O,{depth:.14,bevelEnabled:!1}),rs("#d8101f"),m);let V=n(new He(.62,.62,.4,22),a,m,0,0,.1);V.rotation.x=Math.PI/2}let _=document.createElement("canvas");_.width=_.height=1024;let v=_.getContext("2d"),E=new bn(_);E.colorSpace=Oe;let M=t.F=new ee(new _n(9.2,9.2),new gn({map:E,transparent:!0,depthWrite:!1}));M.position.set(0,14,8.75),M.renderOrder=2,c.add(M);let A=document.createElement("canvas");A.width=1024,A.height=300;{let O=A.getContext("2d");O.fillStyle="#ffd84a",O.fillRect(0,0,1024,300),O.strokeStyle="#22203a",O.lineWidth=26,O.strokeRect(13,13,998,274),O.fillStyle="#22203a",O.textAlign="center",O.textBaseline="middle",O.font="146px Fr",O.fillText("MAX 1,477 KG",512,160)}let T=new bn(A);T.colorSpace=Oe,T.anisotropy=8;let f=t.Ca=new be;f.position.set(19.8,9.5,7),f.rotation.y=-.12,e.add(f),n(new un(11,3.4,.5,3,.2),a,f),n(new _n(10.7,3.13),new Me({map:T,roughness:.6}),f,0,0,.27),n(new He(.35,.35,12,10),a,f,0,-6,-.3);let S=t.Si=new be;S.position.set(-11.2,18.6,5.6),c.add(S),n(new He(1.1,1.3,.7,18),a,S),t.siM=new Me({color:"#ff5a4a",emissive:"#ff1a10",emissiveIntensity:0,transparent:!0,opacity:.9,roughness:.2}),n(new tn(1,18,12,0,7,0,1.6),t.siM,S,0,.35,0);let P=t.mu=new be;e.add(P);let C=(O,V,mt)=>{let _t=[];for(let J=0;J<=V*14;J++){let xt=J/14*Math.PI*2;_t.push(Re(Math.cos(xt)*O,J/(V*14)*mt,Math.sin(xt)*O))}return new ts(new Li(_t),V*18,.34,8)};n(C(3.4,4,1),o,P),n(new He(2,2,1,20),a,P,0,.5,0);let G=t.Pl=new be;e.add(G);let k=new He(Nn,Nn*.97,1.1,64,1),D=new wr(0,Nn-.7,64,8);D.rotateX(-Math.PI/2);let q=O=>{let V=O.attributes.position,mt=new Float32Array(V.count*3);for(let _t=0;_t<V.count;_t++){let J=Math.hypot(V.getX(_t),V.getZ(_t))/Nn;mt[3*_t+1]=-(1-J*J)}return O.morphAttributes.position=[new Qe(mt,3)],O.morphTargetsRelative=!0,O};t.dm=[];let z=(O,V,mt)=>{let _t=n(q(O),V,G,0,mt,0);return _t.morphTargetInfluences=[0],t.dm.push(_t),_t};z(k,o,-.55);{let O=document.createElement("canvas");O.width=O.height=512;let V=O.getContext("2d");V.fillStyle="#39364f",V.fillRect(0,0,512,512),V.fillStyle="#4b4866";for(let _t=0;_t<16;_t++)for(let J=0;J<16;J++)V.save(),V.translate(_t*32+16,J*32+16),V.rotate((_t+J)%2?.78:-.78),V.beginPath(),V.roundRect(-11,-3,22,6,3),V.fill(),V.restore();let mt=new bn(O);mt.wrapS=mt.wrapT=Ci,mt.repeat.set(2.2,2.2),mt.colorSpace=Oe,z(D,new Me({map:mt,roughness:.75}),.04)}{let O=document.createElement("canvas");O.width=1024,O.height=32;let V=O.getContext("2d");for(let J=0;J<64;J++)V.fillStyle=J%2?"#ffc83d":"#22203a",V.beginPath(),V.moveTo(J*32,0),V.lineTo(J*32+32,0),V.lineTo(J*32+16,32),V.lineTo(J*32-16,32),V.fill();let mt=new bn(O);mt.colorSpace=Oe;let _t=n(new He(Nn+.12,Nn+.12,1.3,64,1,!0),new Me({map:mt,roughness:.5}),G,0,-.55,0)}let tt=document.createElement("canvas");tt.width=tt.height=1024;let Z=tt.getContext("2d"),dt=new bn(tt),ut=t.Gr=new ee(new _n(26,17.5),new gn({map:dt,transparent:!0,depthWrite:!1}));ut.position.set(0,9.2,8.68),ut.renderOrder=1,c.add(ut);let vt=vn(77),St=[];for(let O=0;O<13;O++){let V=[[80+vt()*864,O%3==2?1024:0]],mt=O%3==2?-Math.PI/2:Math.PI/2;for(let _t=0;_t<16;_t++){mt+=(vt()-.5)*1.5;let J=V[V.length-1];V.push([J[0]+Math.cos(mt)*46,J[1]+Math.sin(mt)*46+(O%3==2?-14:14)])}St.push([vt()*.75,V])}let Dt=-1,kt=O=>{let V=Math.round(O*80);if(V!=Dt){Dt=V,Z.clearRect(0,0,1024,1024);for(let[mt,_t]of[["rgba(255,190,170,.55)",22],["#1a0a18",11]]){Z.strokeStyle=mt,Z.lineWidth=_t,Z.lineJoin="miter";for(let[J,xt]of St){let yt=ie((O-J*.8)/.25)*(xt.length-1);if(!(yt<=0)){Z.beginPath(),Z.moveTo(...xt[0]);for(let Ut=1;Ut<=yt;Ut++)Z.lineTo(...xt[Ut]);Z.stroke()}}}dt.needsUpdate=!0}};t.dk=new be,i.add(t.dk);let L=["#c98a4b","#b9783c","#d59a5a"].map(O=>rs(O,{roughness:.8}));for(let O of[-1,1]){for(let V=0;V<31;V++)n(new un(4.5,.9,24,2,.2),L[V%3],t.dk,O*(19.5+V*4.7),ue-.45,0);for(let V of[33,56,80,110,142])for(let mt of[-9,9]){let _t=Math.sqrt(as*as-V*V-mt*mt)-as,J=ue-_t+2;n(new He(1,1.2,J,12),a,t.dk,O*V,ue-1-J/2,mt),n(new Ni(1.6,.5,8,20),s,t.dk,O*V,_t+.6,mt).rotation.x=Math.PI/2}}let nt={t:{value:0}};t.eu=nt;let j=t.es=new ee(new _n(70,56,40,40),new xn({transparent:!0,depthWrite:!1,uniforms:nt,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,sqrt(1960000.-dot(u,u))-1400.+.16,1.);}",fragmentShader:ll+"varying vec2 u;uniform float t;void main(){vec2 q=max(abs(u)-vec2(12.,7.),0.);float d=length(q)-2.6;float n=fbm(u*.5+t*.2);float a=0.;for(int i=0;i<3;i++){float r=mod(t*1.6+float(i)*3.4,10.2);a+=smoothstep(.55,.0,abs(d-r-n*1.6+.6))*(1.-r/10.2);}a+=smoothstep(1.4,.0,d-n*1.2);gl_FragColor=vec4(vec3(.93,.99,1.),clamp(a,0.,1.)*.8);}"}));j.rotation.x=-Math.PI/2,j.position.y=.06,i.add(j),t.pon=(O,V)=>{let mt=V.s,_t=V.j||0;nt.t.value=O;let J=1-.13*mt-.05*V.gol,xt=1+.075*mt+.03*V.gol,yt=_t*Math.sin(O*61)*.35,Ut=_t*Math.sin(O*47+1)*.2;c.scale.set(xt,J,xt),e.position.set(yt,-.9*mt+(V.hun||0)+.18*Math.sin(O*1.3),Ut),e.rotation.z=.006*Math.sin(O*1.1)+_t*.012*Math.sin(O*39);let Ft=ue-.55-(5*mt+.9*V.gol)+0,I=18.2*J;G.position.y=Ft,P.position.y=I,P.scale.y=Math.max(.15,Ft-1-I);let X=1.1*mt**2*2.1+.5*V.gol;for(let ht of t.dm)ht.morphTargetInfluences[0]=X;t.yp=(ht,$)=>e.position.y+Ft+.08-X*Math.max(0,1-(ht*ht+$*$)/Nn/Nn),m.rotation.z=Math.PI*1.25*1-1.5*Math.PI*V.w/1600-Math.PI/2,r.color.setRGB(.8+.12*mt,.045+.03*(1-mt),.055),r.emissive.setRGB(.35*mt*mt*(.6+.4*Math.sin(O*9)),0,0),t.siM.emissiveIntensity=V.sir?1.5+1.5*Math.sin(O*14):0,kt(V.gri||0),Hi(v,V.ex,{t:O,u:V.exu,h:V.h||0,mx:V.mx||0,my:V.my||0,sd:2,hal:1,pc:[150,18,26]}),E.needsUpdate=!0};let Q=t.Z=new be;Q.visible=!1,i.add(Q);let F=vn(5);t.tz=[];let Et=(O,V,mt,_t,J=0)=>{Q.add(O),O.castShadow=!0,t.tz.push({o:O,p:V,v:mt,w:_t,t0:J})};for(let O=0;O<20;O++){let V=O%5==0,mt=new ee(new un(3+F()*6,2.5+F()*4,2+F()*5,2,.5),V?s:r);Et(mt,Re((F()-.5)*22,3+F()*14,(F()-.5)*12),Re((F()-.5)*46,16+F()*30,(F()-.35)*34),Re(F()*6-3,F()*6-3,F()*6-3))}for(let O=0;O<8;O++){let V=new ii;V.absarc(0,0,Nn,O*Math.PI/4,(O+1)*Math.PI/4),V.lineTo(0,0);let mt=new xi(V,{depth:1,bevelEnabled:!1});mt.rotateX(-Math.PI/2);let _t=(O+.5)*Math.PI/4;Et(new ee(mt,o),Re(0,17,0),Re(Math.cos(_t)*24,18+F()*12,-Math.sin(_t)*24),Re(F()*3-1.5,F()*2,F()*3-1.5))}for(let O=0;O<3;O++){let V=new ee(C(1.6,5,7),o);Et(V,Re(O*3-3,14,3),Re((O-1)*20,38+O*5,14),Re(3+O,2,4))}{let O=d.clone(!0);O.position.set(0,0,0);let V=new be;V.add(O),Et(V,Re(0,7,9),Re(9,30,30),Re(2.2,1,3.3)),t.dTz=V}return t}function Ju(i,t=1500){let e=new Tr(1,1),n=new Me({roughness:.6}),r=new gi(e,n,t);r.instanceMatrix.setUsage(_c),r.frustumCulled=!1,r.setColorAt(0,new he(1,1,1)),i.add(r);let s=new Te,a=new cn,o=new he;return{I:r,pon(l,c){let d=0,h=(u,p,g,y,m)=>{d>=t||y<=.001||(s.compose(Re(u,p,g),a,Re(y,y,y)),r.setMatrixAt(d,s),o.set(m),r.setColorAt(d,o),d++)};for(let u of c){let p=l-u.t;if(p<0||p>(u.d||2.2))continue;let g=vn(Math.floor(u.t*97)+3),y=u.n||40,m=u.f||1,_={polvo:["#fff","#e9f3fb","#cfe3ee"],agua:["#eafcff","#9fe4f5","#ffffff"],chispa:["#ffd84a","#ff9a2a","#fff3b0"],vapor:["#fff","#f0f4f8"],confeti:["#ff4d5a","#ffc83d","#4ccf6a","#3fa9ff","#b06cff","#fff"],tuerca:["#aab3c2","#8d96a8"]}[u.k];for(let v=0;v<y;v++){let E=g()*6.283,M=g(),A=g(),T=_[Math.floor(g()*_.length)],f=g(),S=g();if(u.k=="polvo"){let P=(u.r||6)*(.6+.4*M)+ki(p/1.2)*9*m*A,C=(.5+f*1.1)*m*(1-ie(p/1.25))*ie(p*12);h(u.x+Math.cos(E)*P,u.y+.4+ki(p)*2.4*A*m,u.z+Math.sin(E)*P*.6,C,T)}else if(u.k=="vapor"){let P=(p*1.2+S)%1,C=ie(p*4)*ie(((u.d||2.2)-p)*3);h(u.x+(u.dx||1)*P*9*(.6+M)+(M-.5)*3,u.y+P*4*A,u.z+(A-.5)*3,(.4+P*1.5)*(1-P)*C*m,T)}else{let P=(u.k=="confeti"?.9:.6)+.5*M,C=Math.cos(E)*(4+14*A)*m,G=Math.sin(E)*(4+14*A)*m*.7,k=(12+22*M)*m*P,D=u.k=="confeti"?14:34,q=u.y+k*p-D*p*p/2;if(q<(u.sue??-.5))continue;h(u.x+C*p+(u.r||0)*Math.cos(E),q,u.z+G*p+(u.r||0)*Math.sin(E)*.6,(u.k=="chispa"?.16:u.k=="tuerca"?.5:.22+.4*f)*m**.5*(1-.6*ie(p/(u.d||2.2))),T)}}}r.count=d,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}Gs();function Ku(i,t,e,n){let r={};for(let N of i.L)r[N.id]=N;let s=N=>r[N].a,a=N=>r[N].b,o=(N,et)=>r[N].w[Math.min(et,r[N].w.length-1)],l=[],c=[],d=[],h=[],u=[],p=[],g=[],y=[[-9,"atento"]],m=[],_=[],v=[[0,0]],E=[],M=[],A=t,T=N=>t[N].w,f={L:r,A:s,B:a,WIN:[],cam:l,cargas:c,golpes:d,parts:h,rot:u,cards:p,sbE:y,sbL:m,sfx:_,mood:v,noche:E,ov:M,reg:g},S=(N,et,Pt=1,zt={})=>_.push({t:+N.toFixed(3),n:et,g:Pt,...zt}),P=(N,et,Pt=0,zt=0,ae=null)=>{d.push([N,et]),et>.25&&h.push({t:N,k:"polvo",x:Pt,y:ae??ue,z:zt,r:4+et*4,n:20+et*40|0,f:.6+et*.6}),S(N,et>1.1?"boom":et>.5?"pisada":"paso",ie(.35+et*.5,.2,1.1))},C=n.suelo,G=t,k=N=>(G[N].b[2]-G[N].b[0])*e[N].k,D=N=>(G[N].b[3]-G[N].b[1])*e[N].k+e[N].pl*e[N].k,q=(N,et)=>({sq:.012*Math.sin(N*2.6+et)}),z=(N,et,Pt,zt,ae={})=>e[N].add(et,fe=>{let Ne=n.habla(e[N].c,fe),ge=ae.f2?ae.f2(fe):{};return{p:[Pt,ae.y??C(Pt,zt),zt],...q(fe,e[N].sd),dy:Ne*D(N)*.02,rz:.02*Math.sin(fe*1.7+e[N].sd)+(Ne>.05?.03*Math.sin(fe*9):0),k:ae.k,...ge}}),tt={pisa:{p:.62,a:.05,h:.9,r:.075,g:.75},corre:{p:.2,a:.03,h:.8,r:.12,g:.12},puntas:{p:.3,a:.015,h:.4,r:.03,g:0},pato:{p:.32,a:.02,h:.5,r:.17,g:.2},marcha:{p:.4,a:.03,h:1.1,r:.05,g:.4},tranqui:{p:.5,a:.02,h:.5,r:.05,g:.25}},Z=(N,et,Pt,zt,ae,fe,Ne,ge="tranqui",Ke={})=>{let $e=tt[ge],De=Math.max(1,Math.round((Pt-et)/$e.p)),Sn=(Pt-et)/De,Ve=D(N);if($e.g&&!Ke.mudo)for(let sn=1;sn<=De;sn++){let Xe=sn/De;P(et+sn*Sn-.03,$e.g*ie(Ve/30,.08,1)*(Ke.g||1),jt(zt,fe,Xe),jt(ae,Ne,Xe)+2)}e[N].add(et,sn=>{let Xe=ie((sn-et)/Sn,0,De-1e-4),b=Math.floor(Xe),H=Xe-b,pt=ge=="pisa"?_e(ie(H*1.5)):H,it=(b+pt)/De,lt=b%2?1:-1,Vt=Math.sin(Math.PI*ie(H*1.35)),Zt=jt(zt,fe,it),Wt=jt(ae,Ne,it),qt=Math.sign(fe-zt)||1;return{p:[Zt,Ke.y??C(Zt,Wt),Wt],dy:Vt*Ve*$e.a,rz:lt*$e.r*Math.sin(Math.PI*H)-(ge=="corre"?.14*qt:0),sq:.05*Math.exp(-H*9)*(b>0?1:0),pie:lt>0?[[0,Vt*$e.h],[0,0]]:[[0,0],[0,Vt*$e.h]],k:Ke.k}})},dt=(N,et,Pt,zt,ae,fe,Ne,ge={})=>{let Ke=ge.h??Math.max(6,D(N)*.45),$e=Pt-et;S(et,ge.snd||"salto",.5),e[N].add(et-.18,De=>{let Sn=Ce(De,et-.18,et),Ve=(De-et)/$e;if(Ve<0)return{p:[zt,ge.y0??C(zt,ae),ae],sq:.16*Sn,k:ge.k};if(Ve<1){let b=ge.y0??C(zt,ae),H=ge.y1??C(fe,Ne),pt=ge.pesado?Ve**1.5:Ve;return{p:[jt(zt,fe,Ve),jt(b,H,Ve)+Ke*4*pt*(1-pt)+0,jt(ae,Ne,Ve)],sq:-.07*Math.sin(Math.PI*Ve),rz:(ge.gira||0)*Math.PI*2*_e(Ve),vol:ge.gira?1:0,pie:[[-.2,.3],[.2,.3]],k:ge.k}}let sn=De-Pt,Xe=(ge.sq??.2)*Math.exp(-sn*6)*Math.cos(sn*17);return{p:[fe,ge.y1??C(fe,Ne),Ne],sq:Xe,rz:0,k:ge.k}})},ut=(N,et,Pt={})=>{let zt=e[N];S(et,"pop",.6),zt.add(et,ae=>{let fe=Fn((ae-et)/.55);return{p:[zt.X,.7+1.6*Math.sin(Math.PI*ie((ae-et)/.55)),zt.Z],f:1,m:1,k:Math.max(.02,fe)/zt.k,cara:1}})},vt=(N,et,Pt,zt,ae,fe={})=>{let Ne=e[N],ge=Pt-et,Ke=fe.h??46;S(et,"vuelo",.6,{d:ge}),Ne.add(et,$e=>{let De=ie(($e-et)/ge),Sn=_e(De),Ve=1-_e(De/(fe.pf||.32)),sn=1-_e((De-(fe.m0||0))/(fe.m1||.6)),Xe=$e-Pt;return De>=1?{p:[zt,C(zt,ae),ae],sq:(fe.sq??.2)*Math.exp(-Xe*6)*Math.cos(Xe*17),k:1}:{p:[jt(Ne.X,zt,Sn),jt(.7,C(zt,ae),Sn)+Ke*4*Sn*(1-Sn),jt(Ne.Z,ae,Sn)],f:Ve,m:sn,k:jt(1/Ne.k,1,_e(De*1.4)),rz:(fe.gira||0)*6.283*_e(De),pie:[[-.2,.3],[.2,.3]]}})},St=(N,et)=>e[N].add(et,()=>({v:0})),Dt=(N,et,Pt,zt=0)=>c.push({t:N,c:et,k:Pt,d:zt}),kt=(N,et)=>c.push({t:N,c:et,k:0,d:0,fin:1}),L=(N,et,Pt,zt={})=>{P(N,Pt,zt.x||0,zt.z||0),Dt(N,et,zt.kg??T(et),0),S(N+.02,"aguja",.35),Pt>.6&&S(N+.05,"muelle",.5*Pt)},nt=(N,et,Pt,zt={})=>p.push({t0:N,t1:et,c:Pt,...zt}),j=(N,et,Pt,zt={})=>u.push({t0:N,t1:et,s:Pt,...zt}),Q=(...N)=>{for(let et=0;et<N.length;et+=2)y.push([N[et],N[et+1]]);y.sort((et,Pt)=>et[0]-Pt[0])},F=(N,et,Pt,zt,ae,fe=6,Ne=0,ge={})=>l.push({t:N,x:et,y:Pt,z:zt,d:ae,el:fe,az:Ne,...ge}),Et=(N,et,Pt,zt={})=>{let ae=(zt.x??e[et]?.X??Gi(G[et].lo))+(zt.dx||0),fe=(zt.z??Si(G[et].la))+(zt.dz||0);F(N,ae,0,fe,Pt/1.02,zt.el??58,zt.az??0,{vz:-Pt*.018,...zt})},O=(N,et,Pt={})=>F(N,Pt.x||0,Pt.y??26,Pt.z||0,et,Pt.el??5,Pt.az??0,{vd:-et*.012,...Pt}),V=(N,et={})=>F(N,et.x??0,et.y??13.5,8,et.d??36,et.el??3,et.az??0,{vd:-.6,...et}),mt=(N,et={})=>F(N,0,6.4,8,et.d??23,2,0,{vd:-.7,...et}),_t=(N,et,Pt={})=>{let zt=D(et);F(N,Pt.x||0,ue+zt*(Pt.yy??.5),0,Math.max(zt*1.75,k(et)*1.05,Pt.min||16)*(Pt.f||1.12),Pt.el??3,Pt.az??0,{vd:-.35,...Pt})},J=40,xt=1.36;e.CA.add(0,N=>{let et=ie(N/xt),Pt=N-xt,zt=33*(1-et**1.7);return et<1?{p:[0,C(0,0)+zt,0],rz:.16*Math.sin(N*9)*(1-et),vol:1}:{p:[0,C(0,0),0],sq:.26*Math.exp(-Pt*5)*Math.cos(Pt*16)}}),e.CA.expr(0,"panico",xt,"feliz",s("a5")-.05,"duda",s("a4"),"verguenza",s("a7"),"feliz").mira(0,0,-.9,xt+.4,.5,-.4,s("a5"),0,-.6),F(0,0,42,0,118,0,-7,{vaz:5,vd:-6}),Q(0,"grito",xt+.02,"mareo",xt+1,"duda",s("a4")-.1,"listo",s("a7"),"orgullo",s("a9")-.1,"miedo"),m.push([0,0,1],[xt+.9,0,.9],[s("a7"),0,0]),M.push(["sir",0,xt+.5]),L(xt,"CA",2.6),h.push({t:xt,k:"agua",x:0,y:0,z:10,r:15,n:130,f:2},{t:xt,k:"chispa",x:0,y:ue-2,z:8,r:12,n:50,f:1}),j(xt,xt+.75,"BOOM!",{x:.5,y:.17,k:190,c:"#ff5a5a",r:-.05}),F(xt+.02,0,24,4,72,2,7,{vaz:-4,vd:2}),nt(s("a1")-.12,s("a7")-.1,"CA"),_t(s("a1")-.1,"CA",{f:1,yy:.45,az:-5}),j(o("a1",2),o("a1",5),"CANADA",{x:.5,y:.16,k:140}),j(o("a1",4),a("a1")-.05,"2ND BIGGEST COUNTRY ON EARTH",{x:.6,y:.88,k:78,c:"#ffd84a"}),mt(o("a1",6)-.1,{d:25}),_t(s("a5")-.08,"CA",{f:.86,yy:.45,az:6}),j(s("a5")+.05,a("a5")+.3,"40 KG?!",{x:.8,y:.85,k:130,c:"#ffd84a"}),V(s("a4")-.06,{d:30}),_t(s("a6")-.08,"CA",{f:1,yy:.45,az:-6}),z("CA",xt+1.2,0,0),F(s("a7")-.15,20,0,-22,235,64,0,{f:1,vd:-6,vx:-5});let yt=o("a7",11);j(s("a7")+.4,yt-.1,"EVERY COUNTRY ON EARTH",{x:.5,y:.13,k:92}),F(yt-.25,19.8,10.2,8,27,3,-8,{vd:-.8,f:0}),F(yt+2,3.6,4.5,8,10,2,0,{vd:-.7}),F(o("a7",20)-.12,19.8,10.4,8,22,2,14,{vd:-1.2,vaz:-4}),j(o("a7",20)-.05,a("a7")+.2,"NOT ONE GRAM MORE",{x:.5,y:.16,k:80,c:"#ff5a5a"}),mt(s("a8")-.05,{d:20}),_.push({t:s("a8"),n:"sirena",g:.35,d:a("a8")-s("a8")}),M.push(["sir",s("a8")-.1,s("a9")+.2]),M.push(["ag",s("a8")+.2,a("a8")-.2,1477]),j(o("a8",6),a("a8")+.1,"WHO?",{x:.16,y:.2,k:150,c:"#ffd84a"}),V(s("a9")-.1),kt(s("a7"),"CA"),O(s("b1")-.25,46,{y:28,f:.7}),n.lluvia(s("b1")+.2,o("b1",7)),L(o("b1",7)+.35,"x1",.7,{kg:1}),j(s("b1")+.5,a("b1")+.9,"1,000,000 PEOPLE",{x:.33,y:.16,k:92}),j(o("b1",7),a("b1")+.9,"= 1 KG",{x:.7,y:.16,k:112,c:"#ffd84a"}),Q(s("b1"),"ilusion",s("b3")-.1,"susto",s("b4")-.1,"grito",a("b4")+.3,"atento"),m.push([s("b1"),0,1],[s("b5"),-.8,.3]),St("CA",s("a7")),kt(s("b2")-.1,"x1"),F(s("b2")-.1,0,ue+3,0,15,4,0,{vd:-.7}),j(o("b2",1),a("b2")+.3,"YOU: 1 MILLIGRAM",{x:.5,y:.17,k:92}),n.uno(s("b2")-.1,a("b2")+.45),F(s("b3")-.1,0,36,0,104,1,0,{vd:3,f:.8}),n.globo({t0:s("b3")-.1,t1:a("b4")+.5,y:[92,52,47],k:19}),j(o("b3",4),a("b4")+.2,"8,300 KG",{x:.22,y:.3,k:140,c:"#ff5a5a"}),V(s("b4")-.1);let Ut=["RU","GL","AU","KZ","CA"],Ft=[-150,-108,-76,-52,-28];e.AU.k=e.AU.k;for(let N=0;N<5;N++){let et=Ut[N],Pt=s("b5")-.5+N*.14;e[et].add(Pt-.05,zt=>{let ae=zt-Pt;return{p:[Ft[N],ue+(ae<.35?14*(1-ae/.35)**2:0),-3-N*.2],sq:.14*Math.exp(-Math.max(0,ae-.35)*6)*Math.cos((ae-.35)*16)*(ae>.35?1:0)+.01*Math.sin(zt*2+N),rz:.02*Math.sin(zt*1.6+N)}}),e[et].expr(Pt,"orgullo",a("b5")-1.1,N%2?"susto":"miedo"),St(et,s("c1")-.12),P(Pt+.35,.5,Ft[N],0)}F(s("b5")-.35,-28,33,0,86,3,-10,{f:0,vx:-17}),F(o("b5",7)-.1,-150,40,0,92,2,14,{vx:15});let I=s("c1")-.12;z("CA",I,0,0),Dt(I,"CA",T("CA")),_t(I,"CA",{f:.95,yy:.42}),nt(I,a("c1")+.1,"CA"),j(o("c1",14),a("c1")+.35,"CALIFORNIA: 39.2 KG",{x:.72,y:.86,k:54,c:"#ffd84a"}),e.CA.expr(I,"duda",s("c3"),"verguenza").mira(I,0,.1),Et(s("c2")-.1,"CA",118,{f:.9,z:Si(58),el:66,az:-4}),E.push([s("c2")+.2,s("c3")-.1,"CA"]),n.contorno("CA",s("c2"),s("c3")-.1),j(o("c2",9),a("c2")+.3,"ALMOST EVERYONE LIVES HERE",{x:.5,y:.8,k:62,c:"#ffd84a"}),_t(s("c3")-.1,"CA",{f:.9,yy:.4});let X=a("c4")+.62;for(let N=0;N<3;N++)dt("AU",s("c4")-.1+N*.52,s("c4")+.32+N*.52,-92+N*18,0,-74+N*18,0,{h:12,sq:.14});P(s("c4")+.32,.5,-74),P(s("c4")+.84,.5,-56),P(s("c4")+1.36,.5,-38),z("AU",s("c4")+1.6,-38,0),dt("AU",X-.55,X,-38,0,0,0,{h:15,sq:.24}),e.AU.expr(s("c4"),"orgullo",X+.5,"susto",s("c5")-.1,"grito",a("c5")+.2,"duda",s("c8")-.1,"enfado"),dt("CA",X-.12,X+.75,0,0,58,-6,{h:26,gira:-1,y1:ue}),e.CA.expr(X-.1,"panico",X+1,"mareo"),z("CA",X+1.4,58,-6,{y:ue}),kt(X-.1,"CA"),L(X,"AU",1.2),nt(X+.3,s("c6")+1.4,"AU"),S(X+.76,"boing",.6),O(s("c4")-.15,116,{y:29,x:-16,f:0,vx:3}),_t(s("c5")-.12,"AU",{f:.95}),Q(s("c4"),"atento",X,"dientes",X+.7,"listo"),dt("AU",o("c6",2)-.1,o("c6",2)+.75,0,0,44,-2,{h:16}),z("AU",o("c6",2)+1.3,44,-2),kt(o("c6",2)-.05,"AU"),P(o("c6",2)+.75,.7,44),St("CA",o("c6",2)-.2);let ht=s("c7")-.25;Z("NP",o("c6",3),ht-.5,-44,1,-17,1,"marcha"),dt("NP",ht-.42,ht,-17,1,0,1,{h:7}),L(ht,"NP",.8),nt(ht+.1,s("c10")-.1,"NP"),e.NP.expr(o("c6",3),"feliz",s("c7")-.1,"orgullo",s("c9")-.1,"listo").mira(s("c8"),.9,.2),e.AU.mira(o("c6",2)+.8,-.9,-.1),O(o("c6",3)-.1,66,{y:26,x:-14,vx:4}),_t(s("c7")-.3,"NP",{min:18,f:1,yy:.45}),j(o("c6",7),a("c6")+.5,"52\xD7 SMALLER",{x:.5,y:.17,k:84,c:"#ffd84a"}),F(s("c8")-.05,41,36,-2,56,3,8,{}),_t(s("c9")-.1,"NP",{min:16,f:.95,yy:.45}),Q(ht,"dientes",ht+.8,"ilusion"),z("NP",ht+.7,0,1),St("AU",s("c10")-.1),St("NP",s("c10")-.1),kt(s("c10")-.1,"NP"),ut("GL",s("c10")+.35),Et(s("c10")-.1,"GL",185,{f:0,dz:34,el:62,vz:-3}),e.GL.expr(s("c10")-.1,"orgullo",a("c11")+1.2,"susto",s("c12")+5,"verguenza"),j(o("c10",7),a("c11")+.2,"GREENLAND",{x:.5,y:.84,k:120});let $=a("c11")+1.15;e.GL.add($-1.1,N=>{let et=ie((N-$+1.1)/1.1),Pt=N-$;return et<1?{p:[0,C(0,0)+46*(1-et**1.6),0],vol:1,rz:.2*Math.sin(N*4)*(1-et)}:{p:[0,C(0,0),0],sq:.1*Math.exp(-Pt*6)*Math.cos(Pt*17)}}),F($-1.1,0,33,0,88,3,0,{vd:-8}),L($,"GL",.15),z("GL",$+.8,0,0),nt(o("c12",14)-.1,s("c14")-.1,"GL",{sub:"TERRITORY OF DENMARK"}),j($+.1,$+.9,"plink",{x:.62,y:.3,k:70,c:"#ffffff"}),_t(s("c12")+1.2,"GL",{f:1.05,yy:.45}),Q($-.6,"miedo",$+.4,"duda",s("c13")-.1,"listo",a("c13")+.6,"atento"),mt(o("c12",14)-.35,{d:21}),_t(a("c12")-.35,"GL",{f:1}),V(s("c13")-.1,{d:31});let K=a("c14")+.62;St("GL",s("c14")-.1),kt(s("c14")-.1,"GL");for(let N=0;N<4;N++)dt("MN",s("c14")-.3+N*.44,s("c14")+.06+N*.44,-84+N*14,0,-70+N*14,0,{h:7,sq:.12}),P(s("c14")+.06+N*.44,.3,-70+N*14);z("MN",s("c14")+1.5,-28,0),dt("MN",K-.5,K,-28,0,0,0,{h:12}),L(K,"MN",.5),nt(K+.2,s("c16")-.05,"MN"),z("MN",K+.8,0,0),e.MN.expr(0,"euforia",o("c15",5),"verguenza"),O(s("c14")-.12,84,{y:28,x:-22,vx:6,f:0}),_t(K-.1,"MN",{f:1.15}),n.ciudad(o("c15",5),a("c15")+.4);let R=a("c16")+.62;St("MN",s("c16")-.12),kt(s("c16")-.12,"MN"),Z("KZ",s("c16")-.1,R-.6,-70,0,-26,0,"marcha"),dt("KZ",R-.5,R,-26,0,0,0,{h:10}),L(R,"KZ",.9),nt(R+.25,o("c17",3)+1.6,"KZ"),e.KZ.expr(s("c16")-.2,"orgullo",s("c17")+.6,"duda",s("c18"),"susto"),O(s("c16")-.12,92,{y:28,x:-18,vx:5,f:0}),_t(R-.1,"KZ",{f:1.12}),dt("KZ",o("c17",3),o("c17",3)+.8,0,0,42,-2,{h:13}),kt(o("c17",3)+.1,"KZ"),z("KZ",o("c17",3)+1.4,42,-2),e.KZ.mira(o("c17",3)+.8,-.9,-.2);let bt=a("c17")+.55;e.NL.add(o("c17",4)-.2,N=>{let et=Ce(N,o("c17",4)-.2,bt-.45);return{p:[jt(-60,-17,et),ue,2],vol:1,rz:-et*14,dy:Math.abs(Math.sin(N*9))*.4}}),dt("NL",bt-.42,bt,-17,2,0,2,{h:7}),L(bt,"NL",.7),nt(bt+.1,s("d1")-.1,"NL"),z("NL",bt+.6,0,2),e.NL.expr(0,"euforia"),O(o("c17",4)-.1,60,{y:26,x:-14,vx:5}),_t(bt-.15,"NL",{min:17,f:1,yy:.45}),j(o("c17",7),a("c17")+.4,"65\xD7 SMALLER",{x:.5,y:.17,k:84,c:"#ffd84a"}),V(s("c19")-.1),Q(bt,"dientes",bt+.7,"atento",s("c19")-.1,"listo",a("c19")+.3,"atento"),St("KZ",s("d1")-.1),St("NL",s("d1")-.1),kt(s("d1")-.1,"NL"),e.RU.X=Gi(100),Et(s("d1")-.1,"RU",215,{f:0,z:Si(58),x:Gi(100),el:60,vz:-6}),ut("RU",o("d1",2)),e.RU.expr(0,"orgullo",s("d1")-.1,"orgullo",a("d5")+.5,"feliz",s("d7")-.2,"mira",s("d10")-.3,"duda",s("d11")-.2,"grito",s("d13")-.2,"duda",s("d15")-.2,"miedo"),e.RU.add(s("d2")-.15,N=>{let et=N-s("d2")+.15;return{p:[-66,ue+(et<.4?40*(1-et/.4)**2:0),0],sq:et>.4?.15*Math.exp(-(et-.4)*5)*Math.cos((et-.4)*15):-.05,rz:.012*Math.sin(N*1.5)}}),P(s("d2")+.25,1.5,-66),F(s("d2")-.15,-60,38,0,88,-3,-10,{});let rt=a("d4")+.6;Z("RU",s("d3")-.05,s("d4")-.1,-66,0,-46,0,"pisa",{g:1.6}),F(s("d3")-.1,-34,34,0,128,2,-14,{f:.6,vx:4}),j(o("d3",1),a("d3")+.6,"11 TIME ZONES",{x:.5,y:.14,k:88}),z("RU",s("d4")-.1,-46,0),V(s("d4")-.1,{d:33}),Q(s("d3"),"panico",s("d4")-.1,"miedo"),dt("RU",rt-.6,rt,-46,0,0,0,{h:16,pesado:1,sq:.26}),O(a("d4")+.02,150,{y:34,x:-8}),L(rt,"RU",1.9),h.push({t:rt,k:"agua",x:0,y:0,z:10,r:16,n:90,f:1.5}),nt(rt+.3,s("d6")+.3,"RU"),z("RU",rt+1,0,0),_t(s("d5")+.1,"RU",{f:.86,yy:.42}),Q(rt,"grito",rt+1,"dientes");let Lt=-24;e.BD.expr(0,"feliz",s("d8")-.1,"ilusion",s("d10")+.5,"verguenza",s("d12")-.1,"listo").mira(s("d6"),.8,.7,s("d10")+.6,0,0,s("d12"),.6,.1),Z("BD",a("d5")-.2,s("d6")+.3,-44,8,Lt,8,"corre"),z("BD",s("d6")+.3,Lt,8),e.RU.mira(s("d7")-.4,-.8,-.9,s("d10")-.3,-.1,-.8),F(s("d6")-.1,Lt+3,ue+3.4,8,19,3,0,{vd:-.4}),F(s("d7")-.1,-8,34,0,82,6,-6,{}),F(s("d8")-.1,Lt+2,ue+3.2,8,16,2,0,{}),Et(s("d9")-.1,"RU",205,{f:0,z:Si(60),x:Gi(98),el:66,vz:-3}),n.suelto("RU",s("d9")-.1,s("d10")-1),n.relleno(o("d9",5),o("d9",8)+.6,a("d9")+1.3),j(o("d9",3),a("d9")+1.3,"115\xD7",{x:.5,y:.86,k:170,c:"#ffd84a"});let Y=s("d10")-.03;dt("RU",Y-1,Y-.35,0,0,62,-4,{h:18}),P(Y-.35,.9,62),kt(Y-.95,"RU"),z("RU",Y+.4,62,-4),e.RU.mira(Y-.3,-.8,-.6),dt("BD",Y-.5,Y,Lt,8,0,2,{h:16,sq:.3}),z("BD",Y+.9,0,2),L(Y,"BD",2),h.push({t:Y,k:"agua",x:0,y:0,z:10,r:15,n:110,f:1.8},{t:Y,k:"chispa",x:0,y:ue-2,z:8,r:12,n:40,f:.9}),nt(Y+.15,s("d13")-.1,"BD"),F(Y-.98,2,30,2,82,4,0,{f:0}),F(Y+.03,0,20,4,62,3,0,{vd:-1}),Q(Y,"grito",a("d10")+.5,"mareo"),j(Y,Y+.6,"BOOM!",{x:.5,y:.2,k:170,c:"#ff5a5a",r:.05}),F(s("d11")-.1,60,40,-4,70,2,8,{}),F(s("d12")-.1,0,ue+3,2,19,3,0,{}),St("RU",s("d13")-.1),St("BD",s("d13")-.1),kt(s("d13")-.1,"BD"),n.densidad(s("d13")-.1,s("d14")-.1,o("d13",5),o("d13",12)),F(s("d13")-.1,-14,5,400,46,13,0,{vd:-.5}),F(o("d13",7)-.15,14,5,400,46,13,0,{f:.45,vd:-.4}),F(a("d13")-.5,0,6,400,74,12,0,{f:.5}),j(o("d13",5),s("d14")-.15,"9",{x:.29,y:.17,k:170,mundo:1}),j(o("d13",12),s("d14")-.15,"1,366",{x:.71,y:.17,k:170,c:"#ffd84a",mundo:1}),Et(s("d14")-.1,"RU",205,{f:0,z:Si(60),x:Gi(98),el:62,vz:-4}),n.suelto("RU",s("d14")-.1,s("d15")-.1),n.lleno(s("d14")+.3,a("d14")+.6),M.push(["cuenta",s("d14")+.3,a("d14")+.7,0,22.4,"PEOPLE IN RUSSIA AT THAT DENSITY"]),e.RU.add(s("d15")-.1,N=>({p:[0,C(0,0),0],...q(N,1)})),_t(s("d15")-.1,"RU",{f:.8,yy:.42}),Dt(s("d15")-.1,"RU",T("RU")),kt(s("e1")-.15,"RU"),St("RU",s("e1")-.15);let Jt=[["JP",-26],["EG",-40],["BD",-51],["PH",-60],["VN",-70]];for(let[N,et]of Jt)e[N]&&!e[N].poco&&(e[N].add(s("e1")-.15,Pt=>({p:[et,ue,0],...q(Pt,et),rz:.05*Math.sin(Pt*2.2+et)})),e[N].expr(s("e1")-.15,"listo"));O(s("e1")-.15,76,{y:28,x:-26,vx:4,f:0}),Q(s("e1")-.1,"miedo"),m.push([s("e1"),-.9,.6],[s("e2"),0,.8]);let Rt=s("e2")+1.05;e.JP.add(s("e2")-.1,N=>({p:[-20,ue,0],rz:-.42*Math.sin(Math.PI*ie((N-s("e2"))/.85))})),e.JP.expr(s("e2")-.1,"feliz",s("e3"),"atento",o("e3",7),"miedo",s("e4")-.1,"verguenza"),dt("JP",Rt-.42,Rt,-20,0,0,0,{h:9}),L(Rt,"JP",1.1),nt(Rt+.1,o("e3",7),"JP"),z("JP",Rt+.7,0,0),_t(s("e2")-.1,"JP",{x:-12,f:1.35}),_t(s("e3")-.2,"JP",{f:1.1}),j(o("e3",4),o("e3",7)-.1,"RUSSIA: 45\xD7 BIGGER",{x:.72,y:.2,k:60,c:"#ffd84a"});let Ct=o("e3",7),w=a("e3")+.9;M.push(["serie",Ct,s("e5")-.9,"JP",[[2010,128.1],[2026,122.4],[2100,76.8]],Ct+.2,w]),e.JP.add(Ct,N=>{let et=n.serie([[0,128.1],[.25,122.4],[1,76.8]],Ce(N,Ct+.2,w));return{p:[0,C(0,0),0],k:Math.sqrt(et/122.4),sq:.02*Math.sin(N*9)}});let x=s("e5")-.02;St("JP",x-.45),kt(x-.45,"JP"),Z("EG",x-1.5,x-.46,-46,0,-18,0,"tranqui"),dt("EG",x-.42,x,-18,0,0,0,{h:9}),L(x,"EG",1.1),nt(x+.1,s("e6")-.1,"EG"),e.EG.expr(x-1.5,"orgullo"),z("EG",x+.7,0,0),_t(x-.9,"EG",{x:-3,f:1.2}),_t(x+.05,"EG",{f:1.12}),Et(s("e6")-.1,"EG",22,{f:0,el:70,x:e.EG.X+.7,z:Si(27)}),E.push([s("e6")-.05,s("e7")-.1,"EG"]),n.contorno("EG",s("e6"),s("e7")-.1),j(o("e6",5),a("e6")+.4,"THE NILE",{x:.72,y:.42,k:80,c:"#ffd84a"}),St("EG",s("e6")-.1),St("BD",s("e6")-.1),kt(s("e6")-.1,"EG");let B=s("e7")+.5,gt=e.PH.par.length,st=N=>B+.35+N*((a("e8")+.3-B)/gt);e.PH.expr(0,"feliz",s("e8"),"verguenza",s("e9"),"orgullo"),e.PH.add(s("e7")-.1,N=>({p:[0,C(0,0),0],rz:0,pz:et=>{let Pt=(N-st(et)+.5)/.5;return et==0&&Pt<0?[-26,0,0,1]:Pt<=0?[-24-et*.9,Math.abs(Math.sin(N*7+et))*1.2-e.PH.g.p[et][1]*0,0,1]:Pt<1?[(-24-et*.9)*(1-Pt),14*Pt*(1-Pt)*2,0,1]:[0,0,0,1]}}));for(let N=0;N<gt;N++)Dt(st(N),"PH"+N,T("PH")*(N==0?.5:.5/(gt-1))),(N%3==0||N<4)&&P(st(N),N==0?.6:.2);z("PH",a("e8")+.5,0,0),F(s("e7")-.1,-12,30,0,56,4,0,{vx:2.4}),V(s("e8")-.1,{d:40,y:18}),Q(s("e7"),"susto",s("e8")-.1,"grito",a("e8")+.2,"mareo"),_t(s("e9")-.1,"PH",{f:1.15}),nt(s("e9")-.1,s("e10")-.05,"PH");for(let N=0;N<gt;N++)kt(s("e10")-.1,"PH"+N);St("PH",s("e10")-.1),e.ID.expr(0,"orgullo",s("e12"),"verguenza");let Mt=a("e10")+.75,Tt=e.ID.par.length;F(s("e10")-.1,0,58,0,78,2,-10,{}),e.ID.add(s("e10")-.1,N=>{let et=N<Mt-.35?26+Math.sin(N*2):26*(1-Wu((N-Mt+.35)/.35));return{p:[0,C(0,0)+et,0],pz:Pt=>{let zt=Math.sin(Pt*7.3);return[0,(1-ie((N-Mt+.35-Math.abs(zt)*0)/.35))*(2+2*Math.sin(N*3+Pt)),0,1]},vol:1,sq:N>Mt?.2*Math.exp(-(N-Mt)*6)*Math.cos((N-Mt)*17):0}}),O(Mt-.6,88,{y:28}),L(Mt,"ID",2.1),h.push({t:Mt,k:"agua",x:0,y:0,z:10,r:15,n:110,f:1.8},{t:Mt,k:"tuerca",x:0,y:ue-3,z:8,r:12,n:9,f:1}),z("ID",Mt+.8,0,0),nt(Mt+.3,s("e12")-.05,"ID"),_t(s("e11")+.5,"ID",{f:.95}),j(o("e11",1),o("e11",4),"17,000 ISLANDS",{x:.5,y:.13,k:88,c:"#ffd84a"}),V(s("e12")-.1,{d:34,y:16}),Q(Mt,"grito",s("e12")-.1,"mareo",s("f1"),"feliz"),St("ID",s("f1")-.1),kt(s("f1")-.1,"ID");let ot=n.crowd,at=[[s("f2")-.05,1],[o("f6",0)+.2,2],[o("f6",3)+.1,3],[o("f6",5)+.1,6],[a("f6")+.2,10],[s("f7")+.6,20],[s("f8")+.7,50],[s("f9")+3.2,100],[a("f12")+.3,100],[s("f13")+1.1,142]];n.gente(at,s("f14")+.55,s("f2")-.45);let ft=N=>ot.slice(0,N).reduce((et,Pt)=>et+T(Pt),0);for(let N=1;N<at.length;N++)at[N][1]>at[N-1][1]&&c.push({t:at[N-1][0],c:"g"+N,k:ft(at[N][1])-ft(at[N-1][1]),d:at[N][0]-at[N-1][0]+.2});for(let N=1;N<at.length;N++)kt(s("f14")+.7,"g"+N);O(s("f1")-.1,60,{y:23,f:.8}),m.push([s("f1"),0,.5]),F(s("f2")-.4,0,ue+1.4,2,7.5,4,0,{}),V(s("f3")-.1,{d:34,y:16}),Q(s("f3")-.1,"duda",s("f6"),"listo",s("f9"),"dientes",s("f12"),"miedo",s("f14")-.1,"grito",s("f14")+1.9,"mareo"),F(s("f4")-.1,0,ue+1.4,2,8,5,0,{}),nt(o("f4",2)-.1,s("f6")-.2,"VA"),F(s("f6")-.1,0,ue+2,0,17,10,0,{vd:1.2}),F(o("f6",6)-.1,0,ue+2.5,0,30,14,0,{f:.6,vd:2.5}),O(s("f8")-.1,54,{y:26,el:14,f:.7,vd:2}),M.push(["gente",s("f6")-.1,s("f14")+.7]),F(s("f9")+2.9,0,25,0,62,12,-16,{f:.5,vaz:4}),e.US.expr(0,"listo",s("f11"),"orgullo",s("g5")-.1,"enfado",a("g5")+.4,"duda",s("g5c")+1.6,"susto"),Z("US",s("f10")-.75,s("f10")-0,96,-4,42,-4,"pisa",{g:.6}),z("US",s("f10"),42,-4),e.US.mira(s("f10"),-.7,-.4),F(s("f10")-.1,40,36,-4,76,3,10,{}),F(s("f11")-.1,16,28,0,104,6,6,{}),j(o("f11",5),a("f11")+.4,"105 COUNTRIES = 1 USA",{x:.5,y:.12,k:84,c:"#ffd84a"}),F(s("f12")-.1,0,26,0,58,9,0,{vd:-2}),["50?","80?","120?"].forEach((N,et)=>j(a("f12")+.15+et*.45,a("f12")+.6+et*.45,N,{x:.3+.2*et,y:.2,k:130,c:"#fff"})),O(s("f13")-.1,72,{y:28,el:12,vd:2.4}),j(s("f13")+.1,a("f13")+1,"142 COUNTRIES",{x:.5,y:.13,k:130,c:"#ffd84a"}),V(s("f14")-.1,{d:34,y:16}),O(s("f14")+.5,92,{y:32}),S(s("f14")+.55,"boing",1),d.push([s("f14")+.55,1.2]),h.push({t:s("f14")+.6,k:"confeti",x:0,y:ue,z:0,n:120,f:1.2});let Ot=a("g2")-.35;St("US",s("g1")-.1),O(s("g1")-.1,78,{y:27,f:0}),Q(s("g1")-.1,"atento"),e.NG.expr(0,"euforia",o("g4",4),"ilusion");for(let N=0;N<4;N++)dt("NG",s("g2")-.35+N*.46,s("g2")+.03+N*.46,-66+N*12,0,-54+N*12,0,{h:6,sq:.1,gira:N==2?1:0});dt("NG",Ot+.02,Ot+.45,-18,0,0,0,{h:9}),L(Ot+.45,"NG",1.3),nt(Ot+.6,o("g4",0)-.1,"NG"),z("NG",Ot+1.1,0,0),F(s("g2")-.12,-30,29,0,58,4,-8,{vx:8}),_t(Ot+.3,"NG",{f:1.25}),j(o("g3",3),a("g3")+.3,"HALF ARE UNDER 19",{x:.72,y:.2,k:64,c:"#ffd84a"});let U=s("g4")+.1,ct=o("g4",5)+.6,At=(N,et,Pt,zt,ae)=>e[N].add(et,fe=>{let Ne=jt(zt,ae,_e(Ce(fe,et,Pt)));return{p:[0,C(0,0),0],k:Math.sqrt(Ne/zt),sq:.05*Math.sin(fe*11)*(fe<Pt?1:0),rz:.03*Math.sin(fe*3)}});At("NG",U,ct,242.4,476.7),M.push(["serie",U,s("g5")-.05,"NG",[[2026,242.4],[2100,476.7]],U,ct]),c.push({t:U,c:"NGx",k:476.7-242.4,d:ct-U}),F(U,0,33,0,66,4,0,{f:1.2,vd:1.2}),e.US.add(s("g5")-.6,N=>({p:[44,ue,-3],...q(N,2),rz:.03*Math.sin(N*4)})),j(o("g4",6),a("g4")+.5,"USA: 421",{x:.78,y:.86,k:70}),F(s("g5")-.12,42,37,-3,66,2,8,{}),e.US.mira(s("g5")-.2,-.8,.1);let It=a("g5b")+.4;dt("NG",It-.75,It-.15,0,0,-44,-3,{h:14,k:1.4}),z("NG",It+.3,-44,-3,{k:1.4}),kt(It-.7,"NG"),kt(It-.7,"NGx"),Z("CD",s("g5b")-.7,It-.5,-66,3,-22,2,"tranqui",{}),dt("CD",It-.45,It,-22,2,0,1,{h:10}),L(It,"CD",1.2),e.CD.expr(0,"listo",s("g5c")+1,"feliz"),F(s("g5b")-.1,-14,30,0,72,4,-4,{vx:4}),_t(It+.02,"CD",{f:1.25});let Nt=o("g5c",7),Ht=o("g5c",11)+.7;M.push(["serie",Nt-.6,s("g6")-.1,"CD",[[2026,116.5],[2100,430.7]],Nt,Ht]),nt(It+.2,Nt-.65,"CD"),z("CD",It+.7,0,1),At("CD",Nt,Ht,116.5,430.7),c.push({t:Nt,c:"CDx",k:314,d:Ht-Nt}),F(Nt,0,36,0,84,3,0,{f:1,vd:1}),St("NG",s("g6")-.1),St("CD",s("g6")-.1),kt(s("g6")-.1,"CD"),kt(s("g6")-.1,"CDx"),St("US",s("g6")-.1),e.KR.expr(0,"atento",o("g6",5),"miedo",s("g7")-.1,"verguenza"),z("KR",s("g6")-.1,0,2),Dt(s("g6")-.1,"KR",51.6),_t(s("g6")-.1,"KR",{min:14,f:1.25});let Qt=o("g6",7),wt=a("g6")+.6;e.KR.add(Qt,N=>{let et=jt(51.6,21.8,_e(Ce(N,Qt,wt)));return{p:[0,C(0,2),2],k:Math.sqrt(et/51.6),sq:.04*Math.sin(N*15)*(N<wt?1:0),rz:.02*Math.sin(N*3)}}),c.push({t:Qt,c:"KRx",k:-29.8,d:wt-Qt}),M.push(["serie",Qt-.8,s("g7")-.05,"KR",[[2026,51.6],[2100,21.8]],Qt,wt]),F(s("g7")-.1,0,ue+2.6,2,13,3,0,{}),St("KR",s("g8")-.1),kt(s("g8")-.1,"KR"),kt(s("g8")-.1,"KRx"),n.globo({t0:s("g8")-.1,t1:s("g9")-.1,y:[50,50,50],k:21,crece:[s("g8")+.6,o("g8",10)+.2]}),F(s("g8")-.1,0,44,0,92,3,0,{vd:.6}),M.push(["mundo",s("g8")+.1,s("g8b")-.05,s("g8")+.6,o("g8",10)+.2]),n.hamsters(o("g8b",6),s("g9")-.1),F(o("g8b",9)-.1,0,66,0,42,10,0,{f:.6}),j(o("g8b",9),s("g9")-.2,"+190 G EVERY DAY",{x:.5,y:.9,k:88,c:"#ffd84a"}),V(s("g9")-.1),Q(s("g8"),"susto",s("g9")-.1,"enfado",s("h1"),"dientes"),O(s("h1")-.1,120,{y:33,vd:-3,f:0}),v.push([s("h1")-1,0],[s("h1"),.35]),j(s("h1")+.2,a("h1")+.9,"THE HEAVYWEIGHTS",{x:.5,y:.14,k:130,c:"#ffd84a"}),[["BR",-46],["PK",-72],["US",48],["CN",86]].forEach(([N,et],Pt)=>{e[N].add(s("h1")-.1,zt=>{let ae=zt-s("h1")-.1-Pt*.16;return{p:[et,ue+(ae<.35?50*(1-ie(ae/.35))**2:0),-4],sq:ae>.35?.13*Math.exp(-(ae-.35)*5)*Math.cos((ae-.35)*15):0,rz:.02*Math.sin(zt*2+Pt)}}),N!="CN"&&P(s("h1")+.55+Pt*.16,.8,et)}),St("CN",s("h1")-.05);let ne=s("h2")-.02;e.BR.expr(0,"euforia"),Z("BR",ne-1,ne-.5,-46,-2,-34,0,"corre"),dt("BR",ne-.45,ne,-34,0,0,0,{h:16,gira:1}),L(ne,"BR",1.7),nt(ne+.1,s("h3")-.8,"BR"),z("BR",ne+.9,0,0),_t(ne+.05,"BR",{f:1.05});let Xt=s("h3")-.02;dt("BR",Xt-.8,Xt-.2,0,0,54,-8,{h:18}),z("BR",Xt+.3,54,-8),kt(Xt-.75,"BR"),Z("PK",Xt-1.5,Xt-.46,-72,-3,-20,0,"corre",{}),dt("PK",Xt-.42,Xt,-20,0,0,0,{h:9}),L(Xt,"PK",1.9),e.PK.expr(0,"orgullo"),nt(Xt+.1,s("h4")-.6,"PK"),z("PK",Xt+.8,0,0),F(Xt-.82,2,30,0,90,4,0,{}),_t(Xt+.3,"PK",{f:1.15}),Q(ne,"grito",ne+.8,"dientes",Xt,"grito",Xt+.8,"mareo");let Bt=s("h4")-.02;St("PK",Bt-.5),kt(Bt-.5,"PK"),St("BR",Bt-.7),e.US.add(Bt-1.5,N=>{let et=Ce(N,Bt-1.5,Bt-.5);return{p:[jt(60,24,et),ue,-2],rz:.12,pie:[[Math.sin(N*14)*.5,0],[-Math.sin(N*14)*.5,0]]}}),dt("US",Bt-.45,Bt,24,-2,0,0,{h:16}),L(Bt,"US",2.3),e.US.expr(Bt-1.5,"orgullo",Bt,"euforia",s("h5")-.1,"duda",s("h6"),"atento",s("h7")-.1,"miedo",s("h8"),"panico"),h.push({t:Bt,k:"agua",x:0,y:0,z:10,r:15,n:120,f:2},{t:Bt,k:"confeti",x:0,y:ue+20,z:4,n:110,f:1.2}),nt(Bt+.15,s("h6")+.2,"US"),z("US",Bt+.9,0,0),F(Bt-1,10,32,0,100,4,6,{}),_t(Bt+.05,"US",{f:1.02}),V(s("h5")-.1),Q(Bt,"grito",s("h5")-.1,"listo",s("h7"),"susto",s("h9")-.1,"panico"),_t(s("h6")-.1,"US",{f:1.25}),j(o("h6",0),o("h6",4)+.3,"3RD PLACE",{x:.5,y:.13,k:110,c:"#ffd84a"}),j(o("h6",14)-.3,a("h7"),"1,064 KG GAP",{x:.72,y:.2,k:84,c:"#ff5a5a"}),_t(s("h7")-.1,"US",{f:.95}),v.push([s("h6"),.35],[s("h8")-.2,1.35]),e.US.mira(s("h7")+.4,-.9,.5),e.CN.k=e.CN.k,e.CN.expr(0,"listo",s("h13")-.1,"atento",s("h16")-.1,"verguenza"),Z("CN",a("h7")+.1,s("h8")+.1,-120,-4,-78,-3,"pisa",{g:1.8}),z("CN",s("h8")+.1,-78,-3),F(s("h8")-.55,-74,38,-3,74,-3,-14,{}),V(s("h9")-.1,{d:33}),dt("US",s("h9")+.15,s("h9")+.9,0,0,66,-6,{h:20,gira:-1}),z("US",s("h9")+1.4,66,-6),kt(s("h9")+.2,"US"),e.US.mira(s("h9")+1,-.8,.2);let se=s("h10")-.15;Z("CN",a("h9")+.05,se-.35,-78,-3,-26,0,"pisa",{g:1.7}),O(a("h9")-.05,150,{y:36,x:-14,vx:5}),e.CN.add(se-.34,N=>{let et=Ce(N,se-.34,se+4.6),Pt=jt(-26,0,_e(et*1.6));return{p:[Pt,jt(ue,C(Pt,0),_e(et*2)),0],sq:.03*Math.sin(N*4)*(1-et),pie:[[0,.5*Math.max(0,Math.sin(et*9.4))],[0,.5*Math.max(0,-Math.sin(et*9.4))]]}});let xe=[o("h10",1),o("h10",2),o("h10",3),o("h10",4)];c.push({t:se,c:"CN",k:400,d:xe[0]-se+.1},{t:xe[0]+.1,c:"CN2",k:400,d:xe[1]-xe[0]},{t:xe[1]+.1,c:"CN3",k:400,d:xe[2]-xe[1]},{t:xe[2]+.2,c:"CN4",k:212.9,d:xe[3]-xe[2]});for(let N of xe)P(N+.1,1.3),h.push({t:N+.1,k:"tuerca",x:0,y:ue-4,z:8,r:12,n:6,f:1},{t:N+.1,k:"vapor",x:14,y:12,z:6,d:1.6,n:26,f:1.1},{t:N+.1,k:"vapor",x:-14,y:12,z:6,dx:-1,d:1.6,n:26,f:1.1}),S(N+.1,"crujido",.7);nt(se+.1,s("h13")-.05,"CN",{vivo:1}),mt(xe[0]-.6,{d:25,vd:-.2}),F(xe[1]-.1,0,24,0,66,4,14,{vaz:-3}),F(xe[2]-.1,0,30,0,92,3,-8,{vaz:3}),F(a("h10")+.05,0,34,0,112,4,0,{}),M.push(["sir",xe[2],a("h12")+.3]),Q(se,"grito",a("h10")+.6,"dientes",s("h11")-.1,"mareo",s("h12")+1.8,"verguenza"),z("CN",se+4.7,0,0),V(s("h11")-.1,{d:32,y:14}),F(s("h12")-.1,0,31,0,100,4,0,{}),j(o("h12",0),a("h12")+.3,"64 KG FROM THE LIMIT",{x:.5,y:.12,k:80,c:"#ff5a5a"}),_t(s("h13")-.1,"CN",{f:.95,yy:.45}),v.push([s("h14")-.2,1.35],[s("h14")-.1,.4]);let Tn=o("h14",15)-.1,Jr=o("h14",26)+.2;St("CN",s("h14")-.1),n.balancin(s("h14")-.1,s("h17")-.1,Tn,Jr,o("h15",7)-.2,o("h15",11)+.2),F(s("h14")-.1,0,18,400,96,6,0,{vd:-1.2}),F(o("h14",3)-.12,-19,25,400,58,4,-10,{vd:-1.5,vaz:1.5}),F(o("h14",10)-.12,20,24,400,50,4,10,{vd:-1.5,vaz:-1.5}),F(o("h14",15)-.12,0,18,400,96,6,0,{vd:-1}),F(o("h14",22)-.12,0,19,400,82,3,-9,{vd:-1.5,vaz:4}),F(o("h15",0)-.05,-16,20,400,66,5,-6,{f:.6});for(let N of["CN","CN2","CN3","CN4"])kt(s("h14")-.1,N);St("US",s("h14")-.1),V(s("h17")-.1),Q(s("h17")-.1,"ilusion",a("h17")+.3,"duda",s("i1")+.6,"susto",s("i2")-.1,"grito",s("i3"),"miedo"),v.push([s("h17")-.2,.4],[s("h17"),.2],[s("i1")-.4,.2],[s("i1")+1.2,1.75]),m.push([s("h17"),0,.1],[a("h17")+.35,-.9,.8]),F(s("i1")-.15,-70,30,0,96,-3,-12,{f:0}),e.IN.expr(0,"listo",s("i3")-.1,"feliz",s("i4"),"atento",s("i9")-.1,"feliz",n.tB-0,"grito").mira(s("i1"),.6,-.3,s("i4"),.1,-.8),e.IN.add(s("i1")-.15,N=>{let et=_e(Ce(N,s("i1")-.15,s("i1")+1.6));return{p:[jt(-108,-72,et),ue,0],...q(N,3),pie:[[0,.5*Math.max(0,Math.sin(N*9))*(et<1?1:0)],[0,.5*Math.max(0,-Math.sin(N*9))*(et<1?1:0)]]}}),j(o("i1",0),a("i1")+.4,"INDIA",{x:.5,y:.14,k:150,c:"#ffb03a"});for(let N=0;N<4;N++)P(s("i1")+.1+N*.4,.8,-90);V(s("i2")-.1,{d:31}),_t(s("i3")-.1,"IN",{x:-72,f:1.05});let Be=[o("i4",0)+.8,o("i4",2)+.3,o("i4",3)+.3,o("i4",4)+.5],bi=s("i4")-.75;Z("IN",a("i3")+.1,bi,-72,0,-24,0,"tranqui",{}),O(a("i3")+.02,126,{y:32,x:-14}),e.IN.add(bi,N=>{let et=Ce(N,bi,Be[3]),Pt=jt(-24,0,_e(et*1.3));return{p:[Pt,jt(ue,C(Pt,0),_e(et*2.4)),0],rz:.03*Math.sin(N*1.7),pie:[[0,.7*Math.max(0,Math.sin(et*7))],[0,.7*Math.max(0,-Math.sin(et*7))]]}}),c.push({t:bi,c:"IN",k:1e3,d:Be[0]-bi},{t:Be[0],c:"IN2",k:300,d:Be[1]-Be[0]},{t:Be[1],c:"IN3",k:100,d:Be[2]-Be[1]},{t:Be[2],c:"IN4",k:70,d:Be[3]-Be[2]},{t:s("i5")+.2,c:"IN5",k:6.626,d:a("i5")-s("i5")}),z("IN",Be[3]+.1,0,0,{f2:N=>({sq:.01*Math.sin(N*2),dy:0})});for(let N of Be)P(N-.05,1.1),h.push({t:N,k:"tuerca",x:0,y:ue-4,z:8,r:12,n:8,f:1.1},{t:N,k:"chispa",x:0,y:ue-4,z:8,r:12,n:26,f:.8},{t:N,k:"vapor",x:14,y:12,z:6,d:2.4,n:34,f:1.3},{t:N,k:"vapor",x:-14,y:12,z:6,dx:-1,d:2.4,n:34,f:1.3}),S(N,"crujido",1);M.push(["sir",Be[1],s("i6")-.1]),nt(bi+.1,a("j3")+.78,"IN",{vivo:1}),mt(Be[0]-1,{d:25,vd:-.3}),F(Be[0]+.35,0,24,0,60,2,16,{vaz:-4}),F(Be[1]+.15,8,17,8,30,4,24,{vaz:-3}),F(Be[2]+.1,0,30,0,96,3,-6,{vaz:2}),F(s("i5")-.1,0,12,6,54,2,0,{vd:-3}),mt(o("i5",1)+.6,{d:19,vd:-.25}),Q(s("i4"),"dientes",Be[1],"grito",s("i5"),"mareo",s("i6")-.1,"miedo",s("i8")+1.6,"ilusion",s("j1")+.3,"susto",s("j2")-.1,"grito",a("j2")+.5,"panico"),V(s("i6")-.1,{d:29,vd:-.35}),e.US.add(s("i7")-.2,N=>({p:[50,ue,-3],...q(N,2)})),e.US.expr(s("i7")-.3,"susto",s("i8"),"ilusion",s("j3"),"miedo",n.tB,"panico").mira(s("i7"),-.8,.1),F(s("i7")-.1,47,37,-3,58,2,8,{}),F(s("i8")-.1,0,31,0,104,4,0,{vd:-1.5}),j(o("i8",2),o("i8",5)+.3,"374 G LEFT",{x:.5,y:.12,k:90,c:"#ff5a5a"}),h.push({t:o("i8",7),k:"confeti",x:0,y:ue+24,z:4,n:200,f:1.4}),v.push([s("i8"),1.75],[s("i8")+2,.4]),_t(s("i9")-.1,"IN",{f:.95,yy:.45});let yn=a("j3")+.55;e.IS.expr(0,"euforia",s("j2")-.1,"susto",s("j3")-.1,"feliz",yn+1.2,"atento",n.tB,"grito",s("j4")-.3,"verguenza").mira(s("j1"),-.3,.3,s("j4"),0,0),Z("IS",s("j1")-.6,s("j1")+.3,46,8,27,8,"corre"),z("IS",s("j1")+.3,27,8),F(s("j1")-.1,24,ue+3.4,8,17,3,4,{}),V(s("j2")-.1,{d:26,vd:-2}),d.push([s("j2"),.5]),F(s("j3")-.1,24,ue+3.2,8,15,3,0,{}),dt("IS",yn-.5,yn,27,8,9.5,8,{h:7,sq:.15}),P(yn,.1,9.5,8),z("IS",yn+.6,9.5,8),c.push({t:yn,c:"IS",k:.4024,d:1.1}),nt(yn+.25,n.tB,"IS"),F(yn-.45,14,28,6,36,6,8,{vd:-.4}),mt(yn+.35,{d:15,vd:-.5}),S(yn+1.15,"tic",1),V(yn+1.45,{d:24,vd:-.2}),n.rompe();let Mn=n.tB;F(Mn-.04,0,30,0,96,3,0,{vd:7}),F(Mn+1.15,0,26,0,128,9,14,{vaz:-7}),F(Mn+2.75,0,20,0,110,6,-6,{vaz:3}),j(Mn,Mn+.9,"CRAAACK!",{x:.5,y:.22,k:210,c:"#ff5a5a",r:-.05}),S(Mn,"rotura",1.2),S(Mn+.05,"boom",1.2),S(Mn+1.9,"splash",1),d.push([Mn,3.2]),F(s("j4")-.45,8,5,10,20,7,0,{}),v.push([Mn-.2,.4],[Mn+2,0]),F(s("k1")-.1,4,8,8,74,9,-8,{vaz:3}),j(o("k1",0),o("k1",2)-.05,"NOT CHINA",{x:.5,y:.14,k:100}),j(o("k1",2),o("k1",4)-.05,"NOT INDIA",{x:.5,y:.14,k:100}),j(o("k1",4),a("k1")+.4,"ICELAND: 402 GRAMS",{x:.5,y:.14,k:120,c:"#ffd84a"}),F(s("k2")-.1,-8,10,4,64,6,6,{}),M.push(["dias",o("k2",2),a("k2")+.3]),F(s("k3")-.1,-15,3.4,13,24,5,0,{}),F(s("k4")-.1,14,0,-20,215,60,0,{f:.7,vd:-5}),j(s("k4")+.35,i.total+1,"HOW MUCH DOES YOUR COUNTRY WEIGH?",{x:.5,y:.5,k:92,c:"#ffd84a",fin:1});for(let N in e)e[N].seg.sort((et,Pt)=>et.t-Pt.t);l.forEach((N,et)=>N.i=et),l.sort((N,et)=>N.t-et.t||N.i-et.i);{let N=i.L.flatMap(Pt=>[Pt.a,...Pt.w]),et=[];for(let Pt=0;Pt<l.length;Pt++){let zt=l[Pt],ae=Pt+1<l.length?l[Pt+1].t:i.total,fe=ae-zt.t;if(fe<=4.35||zt.t<1||zt.t>i.total-8)continue;let Ne=Math.ceil(fe/3.7);for(let ge=1;ge<Ne;ge++){let Ke=zt.t+fe*ge/Ne,$e=N.filter(Xe=>Math.abs(Xe-Ke)<.55&&Xe-zt.t>(zt.f||0)+.9&&ae-Xe>1.2).sort((Xe,b)=>Math.abs(Xe-Ke)-Math.abs(b-Ke))[0];if($e&&(Ke=$e-.08),Ke-zt.t<(zt.f||0)+.8)continue;let De=Ke-zt.t,Sn=ge%2?.76:1.03,Ve=ge%2?1:-1,sn=zt.el>40;et.push({...zt,t:Ke,f:0,x:zt.x+(zt.vx||0)*De,y:zt.y+(zt.vy||0)*De,z:zt.z+(zt.vz||0)*De,d:(zt.d+(zt.vd||0)*De)*Sn,el:zt.el+(sn?-6*Ve:2.5*(ge%2)),az:zt.az+(zt.vaz||0)*De+(sn?5:9)*Ve*(Pt%2?1:-1),vaz:(zt.vaz||0)-(Pt%2?1:-1)*Ve*1.3,vd:(zt.vd||0)-zt.d*.008})}}for(let Pt of et)l.push(Pt);l.sort((Pt,zt)=>Pt.t-zt.t)}return d.sort((N,et)=>N[0]-et[0]),m.sort((N,et)=>N[0]-et[0]),v.sort((N,et)=>N[0]-et[0]),f.WIN=[["ola",s("a7")-.15,o("a7",11)-.25],["noche_ca",s("c2")-.1,s("c3")-.1],["gl",s("c10")-.1,$-1.1],["ru",s("d1")-.1,s("d2")-.15],["x115",s("d9")-.1,s("d10")-1.01],["denso",s("d14")-.1,s("d15")-.1],["nilo",s("e6")-.1,s("e7")-.1],["fin",s("k4")-.1,i.total]],f}var d_="CA AU NP GL MN KZ NL RU BD JP EG PH ID VA US NG CD KR BR PK CN IN IS".split(" ");async function Qu(i,t,e){let{geo:n,tl:r,im:s,fl:a,tono:o}=e,l=new sl({antialias:!0,preserveDrawingBuffer:!0});l.setSize(i,t,!1),l.shadowMap.enabled=!0,l.shadowMap.type=fo,l.toneMapping=Dr,l.toneMappingExposure=1.02;let c=new $i,d=new fn(34,i/t,.5,2500),h=(I,X=8)=>{let ht=new nn(I);return ht.colorSpace=Oe,ht.anisotropy=X,ht.needsUpdate=!0,ht},u={dim:h(s.globo_dim,16),globo:h(s.globo),p1:h(s.p1,16),p2:h(s.p2,16)};u.dim.wrapS=Ci;let p=Yu(c,l,u),g=Zu(c),y=Ju(c),m={};for(let I in a)I[0]!="_"&&(m[I]=h(a[I],4));let _={BD:4.4,NP:4.4,NL:4.2,IS:4.2,VA:1.5,KR:4.6,NG:11,PH:11,JP:7},v={};for(let I of d_){let X=Math.sqrt(n[I].a);v[I]=new Yr(I,n[I],m[I],c,{piezas:I=="PH"||I=="ID",k:_[I]?Math.max(1,_[I]/X):1,cara:{JP:1.6,PH:1.7,ID:1.25,PK:1.2,NP:1.15,VA:1}[I],pata:I=="ID"?0:void 0}),v[I].pc=o[I]}let E={};for(let I in n)E[I]=new Yr(I,n[I],m[I],c,{poco:1});let M=Object.keys(n).filter(I=>!["GL","XK","TW","EH"].includes(I)).sort((I,X)=>n[I].w-n[X].w),A=["euforia","ilusion","atento","dientes","susto"].map((I,X)=>{let ht=document.createElement("canvas");ht.width=ht.height=256;let $=ht.getContext("2d");$.scale(.25,.25);let K=new bn(ht);return K.colorSpace=Oe,{e:I,x:$,t:K,i:X}});Object.values(E).forEach((I,X)=>{I.fm.map=A[X%4].t,I.fm.needsUpdate=!0,I.ci=X%4,I.fs=Math.max(I.g.f[2]*2.6,I.S*.75)});let T=0,f={crowd:M,capas:[],tB:0},S=r.ENV,P=I=>Math.round(I*60);f.habla=(I,X)=>{let ht=I.toLowerCase(),$=S[ht];if(!$)return 0;let K=P(X);return(($[K]||0)*2+($[K-1]||0)+($[K+1]||0))/4},f.suelo=(I,X)=>Math.hypot(I,X)<Nn+1.5?g.yp(I,X):ue,f.serie=(I,X)=>{for(let ht=1;ht<I.length;ht++)if(X<=I[ht][0])return jt(I[ht-1][1],I[ht][1],Ce(X,I[ht-1][0],I[ht][0]));return I[I.length-1][1]};let C=(I,X,ht,$=null)=>{f.capas.push({t0:I,t1:X,f:ht,o:$}),$&&($.visible=!1,c.add($))};f.ola=(I,X)=>{for(let ht in E){let $=E[ht];ht=="GL";let K=Math.hypot($.X,$.Z)/150;$.add(I+K,R=>{if(R>X)return{v:0};let bt=R-I-K,rt=Fn(bt/.5);return{p:[$.X,.1+7*Math.sin(Math.PI*ie(bt/.6))+.5*Math.sin(R*3+$.X*.1),$.Z],f:1,m:1,k:Math.max(.02,rt)/$.k,cara:1}})}};let G=(I,X,ht=.16)=>{let $=new gi(new tn(ht,8,6),new Me({color:"#fff",roughness:.5,emissive:"#ffffff",emissiveIntensity:.12}),I);$.frustumCulled=!1;let K=vn(9);for(let R=0;R<I;R++)$.setColorAt(R,new he(X[Math.floor(K()*X.length)]));return $},k=new Te,D=new cn,q=()=>{let I=new be,X=new Me({color:"#ffc53a",metalness:.7,roughness:.25}),ht=new ee(new He(1.7,2,2.6,32),X);ht.position.y=1.3;let $=new ee(new He(.6,.8,.7,20),X);$.position.y=2.9;let K=new ee(new tn(.85,20,14),X);K.position.y=3.6;let R=document.createElement("canvas");R.width=512,R.height=256;let bt=R.getContext("2d");bt.font="180px Fr",bt.textAlign="center",bt.textBaseline="middle",bt.fillStyle="#3a2200",bt.fillText("1 KG",256,138);let rt=h(R),Lt=new ee(new He(1.86,1.9,1.3,32,1,!0,-.62,1.24),new gn({map:rt,transparent:!0}));return Lt.position.y=1.35,I.add(ht,$,K,Lt),I.traverse(Y=>{Y.isMesh&&(Y.castShadow=!0)}),Lt.castShadow=!1,I};f.lluvia=(I,X)=>{let $=G(2600,["#ffd84a","#ff7d5a","#6fd0ff","#8be08b","#fff","#d59bff"]),K=vn(4),R=[...Array(2600)].map(()=>[K()*6.283,Math.sqrt(K()),K(),K()]),bt=q(),rt=new be;rt.add($,bt),C(I-.2,z(X)+2.2,Lt=>{let Y=X+.15,Jt=_e(Ce(Lt,X-.35,Y));for(let w=0;w<2600;w++){let[x,B,gt,st]=R[w],Mt=I+st*(X-I-.9),Tt=Lt-Mt,ot=f.suelo(0,0),at=Math.max(.16+gt*1.3*(1-B)*2,34-30*Tt*Tt-6*Tt),ft=Math.cos(x)*B*6.2,Ot=Math.sin(x)*B*6.2,U=Tt>0&&Lt<Y;k.compose(Re(jt(ft,ft*.24,Jt),ot+jt(at,1.4+gt*2-1,Jt),jt(Ot,Ot*.24,Jt)),D,Re(1,1,1).multiplyScalar(U?1:1e-4)),$.setMatrixAt(w,k)}$.instanceMatrix.needsUpdate=!0;let Rt=Lt-Y;bt.visible=Rt>-.05,bt.position.set(0,f.suelo(0,0)+(Rt<.2?3*(1-ie(Rt/.2))*ie(Rt*9):0),0);let Ct=1+.3*Math.exp(-Math.max(0,Rt)*7)*Math.cos(Rt*18);bt.scale.set(1/Ct**.5,Ct,1/Ct**.5).multiplyScalar(1.35*Math.max(.01,Fn(ie(Rt/.25))))},rt)};let z=I=>I;f.uno=(I,X)=>{let ht=new ee(new tn(.16,20,14),new Me({color:"#ffd84a",emissive:"#ff9a10",emissiveIntensity:.6})),$=new be;$.add(ht);let K=new ee(new Ni(1.35,.14,12,40),new Me({color:"#22203a"})),R=new ee(new He(.13,.16,1.5,12),new Me({color:"#e8323c"})),bt=new ee(new ji(1.3,40),new gn({color:"#cfeeff",transparent:!0,opacity:.22})),rt=new ee(new tn(.62,24,18),ht.material);R.position.set(1.42,-1.42,0),R.rotation.z=.78,$.add(K,R,bt,rt);let Lt=document.createElement("canvas");Lt.width=Lt.height=512;let Y=Lt.getContext("2d");Y.scale(.5,.5);let Jt=h(Lt),Rt=new ee(new _n(1.5,1.5),new gn({map:Jt,transparent:!0,depthWrite:!1}));$.add(Rt),C(I,X,Ct=>{let w=f.suelo(0,0),x=Ct-I;ht.position.set(0,w+.16+Math.abs(Math.sin(x*5))*.5,0);let B=Fn(ie((x-.35)/.4)),gt=0,st=w+2.9;for(let Mt of[K,R,bt,rt,Rt])Mt.scale.setScalar(Math.max(.01,B)*1.25);K.position.set(gt,st,1.4),bt.position.set(gt,st,1.4),R.position.set(gt+1.95,st-1.95,1.4),rt.position.set(gt,st-.1+Math.abs(Math.sin(x*5))*.35,1),Rt.position.set(gt,st-.02+Math.abs(Math.sin(x*5))*.35,1.72),Hi(Y,"susto",{t:Ct,u:x,h:0,mx:.3*Math.sin(Ct*3),my:0,sd:1,hal:0}),Jt.needsUpdate=!0},$)};let tt=new ee(new tn(1,64,40),new Me({map:u.globo,roughness:.55}));tt.castShadow=!0;let Z=document.createElement("canvas");Z.width=Z.height=1024;let dt=Z.getContext("2d"),ut=h(Z),vt=new ee(new _n(1.7,1.7),new gn({map:ut,transparent:!0,depthWrite:!1}));vt.position.z=1.04,vt.renderOrder=3,f.globo=I=>{let X=new be,ht=tt.clone(),$=vt.clone();X.add(ht,$),C(I.t0,I.t1,K=>{let R=Ce(K,I.t0,I.t1),bt=I.crece?I.y[0]:R<.5?jt(I.y[0],I.y[1],ki(R*2)):jt(I.y[1],I.y[2],_e(R*2-1)),rt=I.k*(I.crece?jt(.55,1,_e(Ce(K,...I.crece))):1);X.position.set(0,bt+Math.sin(K*1.6)*.8,0),X.scale.setScalar(rt*(1+.012*Math.sin(K*3))),ht.rotation.y=K*.35,ht.rotation.z=.15,Hi(dt,I.crece?K>I.crece[1]?"orgullo":"ilusion":"feliz",{t:K,u:K-I.t0,h:0,mx:.4*Math.sin(K),my:-.5,sd:3,hal:1}),ut.needsUpdate=!0},X)};let St=(I,X,ht=.28)=>{let $=[],K=v[I]||E[I],R=n[I];Vs(R,R.p,.1,0).attributes;let rt=new be;return R.p.slice(0,8).forEach(Lt=>{let Y=[];for(let B=0;B<Lt.length;B+=2)Y.push([Lt[B],Lt[B+1]]);let Jt=Vs(R,[Lt],.1,0),Rt=Jt.attributes.position,Ct=Jt.morphAttributes.position[0],w=new Map;for(let B=0;B<Rt.count;B++)w.set(Rt.getX(B).toFixed(3)+"_"+Rt.getY(B).toFixed(3),[Rt.getX(B)+Ct.getX(B),Rt.getY(B)+Ct.getY(B)]);let x=Y.map(B=>w.get(B[0].toFixed(3)+"_"+B[1].toFixed(3))).filter(Boolean).map(B=>Re(B[0],.35,-B[1])).filter((B,gt,st)=>!gt||B.distanceTo(st[gt-1])>.012);if(x.length>1&&x[0].distanceTo(x[x.length-1])<.012&&x.pop(),x.length>4){let B=new Li(x,!0,"catmullrom",.1);rt.add(new ee(new ts(B,Math.max(400,Math.min(1200,x.length*2)),ht,5,!0),new gn({color:X,fog:!1})))}}),rt.position.set(K.X,0,K.Z),rt};f.contorno=(I,X,ht)=>{let $=St(I,"#ffd84a",I=="EG"?.11:.32);C(X,ht,K=>{$.children.forEach(R=>R.geometry.setDrawRange(0,Math.floor(R.geometry.index.count/3*_e(Ce(K,X,X+1.1)))*3))},$)},f.suelto=(I,X,ht)=>{let $=v[I];$.add(X,K=>K>ht?{v:0}:{p:[$.X,.7,$.Z],f:1,m:1,k:1/$.k,cara:0})},f.ciudad=(I,X)=>{let ht=new be,$=vn(3),K=["#ffd9a0","#ff9d7a","#9fd4ff","#fff"].map(R=>new Me({color:R}));for(let R=0;R<16;R++){let bt=1+$()*2.6,rt=new ee(new un(.7,bt,.7,2,.1),K[R%4]);rt.position.set(($()-.5)*4.4,bt/2,($()-.5)*2),rt.castShadow=!0,rt.userData.d=$()*.5,ht.add(rt)}C(I,X,R=>{ht.position.set(9,f.suelo(9,6)+.1,6),ht.children.forEach(bt=>{let rt=Math.max(.01,Fn((R-I-bt.userData.d)/.35));bt.scale.set(rt,rt,rt)})},ht)};let Dt=(()=>{let I=null;return(X,ht)=>{if(!I){let K=Vs(n.RU,[n.RU.p[0]],.1,0),R=K.attributes.position,bt=K.morphAttributes.position[0],rt=new Map;for(let Y=0;Y<R.count;Y++)rt.set(R.getX(Y).toFixed(3)+"_"+R.getY(Y).toFixed(3),[R.getX(Y)+bt.getX(Y),R.getY(Y)+bt.getY(Y)]);I=[];let Lt=n.RU.p[0];for(let Y=0;Y<Lt.length;Y+=2){let Jt=rt.get(Lt[Y].toFixed(3)+"_"+Lt[Y+1].toFixed(3));Jt&&I.push(Jt)}}let $=!1;for(let K=0,R=I.length-1;K<I.length;R=K++){let[bt,rt]=I[K],[Lt,Y]=I[R];rt>ht!=Y>ht&&X<(Lt-bt)*(ht-rt)/(Y-rt)+bt&&($=!$)}return $}})();f.relleno=(I,X,ht)=>{let $=n.BD,K=[],R=3.31;for(let Rt=0;Rt<12&&K.length<115;Rt++){K.length=0;for(let Ct=42;Ct<76;){let w=Math.cos(Ct*Math.PI/180),x=R/w,B=Yn(Ct)-Yn(n.RU.la);for(let gt=-85+K.length%2*x/2;gt<100;gt+=x)Dt(gt,B)&&K.push([gt,B,1/w]);Ct+=R*.98}R*=.965}let bt=vn(8),rt=K.map(Rt=>[bt(),Rt]).sort((Rt,Ct)=>Rt[0]-Ct[0]).map(Rt=>Rt[1]).slice(0,115),Lt=Vs($,[$.p[0]],.25,.05);Lt.morphAttributes={};let Y=new gi(Lt,[v.BD.mF,v.BD.mL],rt.length);Y.frustumCulled=!1,Y.castShadow=!0;let Jt=new cn().setFromEuler(new Cn(-Math.PI/2,0,0));C(I-.1,ht,Rt=>{rt.forEach((Ct,w)=>{let x=Rt-I-(X-I)*w/rt.length,B=x<0?1e-4:Fn(x/.3)*.92;k.compose(Re(v.RU.X+Ct[0],1.1+4*Math.max(0,1-x/.25),v.RU.Z-Ct[1]),Jt,Re(B*Ct[2],B*Ct[2],B)),Y.setMatrixAt(w,k)}),Y.instanceMatrix.needsUpdate=!0},Y),f.nBD=rt.length},f.lleno=(I,X)=>{let ht=vn(12),$=[];for(;$.length<5200;){let R=-82+ht()*180,bt=Yn(41+ht()*36)-Yn(n.RU.la);Dt(R,bt)&&ht()<Math.cos(60*Math.PI/180)*2&&$.push([R,bt,ht()])}let K=G($.length,["#ffd84a","#ffb52e","#ff8a3a","#fff3c0"],.62);C(I,X+3,R=>{let bt=Ce(R,I,X-.4);$.forEach((rt,Lt)=>{let Y=ie((bt*1.05-Lt/$.length)*30);k.compose(Re(v.RU.X+rt[0],1.4+.5*Math.abs(Math.sin(R*5+rt[2]*9)),v.RU.Z-rt[1]),D,Re(1,1,1).multiplyScalar(Math.max(1e-4,Y))),K.setMatrixAt(Lt,k)}),K.instanceMatrix.needsUpdate=!0},K),f.finLleno=X},f.densidad=(I,X,ht,$)=>{let K=new be,R=new Me({color:"#7ccf5a",roughness:.9}),bt=new Me({color:"#8a5a34",roughness:.9});for(let st of[-1,1]){let Mt=new ee(new un(24,1,24,3,.4),R),Tt=new ee(new un(24,4,24,3,.6),bt);Mt.position.set(st*14,3,400),Tt.position.set(st*14,.7,400),Mt.receiveShadow=Tt.castShadow=Mt.castShadow=!0,K.add(Mt,Tt)}let rt=vn(2);for(let st=0;st<26;st++){let Mt=-25+rt()*22,Tt=389+rt()*22,ot=new ee(new As(.9,2.6,8),new Me({color:"#2f8f4e"}));ot.position.set(Mt,4.8,Tt),ot.castShadow=!0,K.add(ot)}let Lt=(st,Mt,Tt)=>{let ot=new gi(new tn(Tt,10,8),new Me({map:m[Mt],roughness:.5}),st);return ot.frustumCulled=!1,ot.castShadow=!0,K.add(ot),ot},Y=9,Jt=1366,Rt=Lt(Y,"RU",.42),Ct=Lt(Jt,"BD",.31),w=[...Array(Y)].map((st,Mt)=>[-14+(Mt%3-1)*7.4+(rt()-.5)*3,400+(Math.floor(Mt/3)-1)*7.4+(rt()-.5)*3]),x=Math.ceil(Math.sqrt(Jt)),B=[...Array(Jt)].map((st,Mt)=>[14+(Mt%x/(x-1)-.5)*22.6,400+(Math.floor(Mt/x)/(x-1)-.5)*22.6,rt()]),gt=new cn().setFromEuler(new Cn(0,-1.57,0));C(I,X,st=>{w.forEach((Tt,ot)=>{let at=Math.max(1e-4,Fn((st-ht+.5-ot*.05)/.3));k.compose(Re(Tt[0]+Math.sin(st*1.3+ot*2)*1.1,3.92+Math.abs(Math.sin(st*6+ot))*.35,Tt[1]+Math.cos(st+ot)*.9),gt,Re(at,at,at)),Rt.setMatrixAt(ot,k)}),Rt.instanceMatrix.needsUpdate=!0;let Mt=Ce(st,$-1,$+.9);B.forEach((Tt,ot)=>{let at=Math.max(1e-4,ie((Mt*1.03-Tt[2])*18));k.compose(Re(Tt[0],3.81+Math.abs(Math.sin(st*7+Tt[2]*30))*.25,Tt[1]),gt,Re(at,at,at)),Ct.setMatrixAt(ot,k)}),Ct.instanceMatrix.needsUpdate=!0},K)},f.gente=(I,X,ht)=>{let K=vn(21),R=[];for(let rt=0;rt<142;rt++){let Lt=1;for(;I[Lt]&&I[Lt][1]<=rt;)Lt++;let Y=I[Lt-1]||I[0],Jt=I[Lt]||I[I.length-1];R[rt]=rt==0?ht+.4:jt(Y[0],Jt[0],(rt+1-Y[1])/Math.max(1,Jt[1]-Y[1]))-.02}f.tt=R;let bt=rt=>{let Lt=0;for(;Lt<142&&R[Lt]<=rt;)Lt++;return Lt};f.cuenta=bt;for(let rt=0;rt<142;rt++){let Lt=M[rt],Y=Lt=="VA"?v.VA:E[Lt],Jt=rt==0?1:jt(1.7,3.3,Math.pow(rt/142,.7))*(.9+.2*K()),Rt=rt==0?1:Jt/Y.S*Math.min(1,1.15*Y.S/Math.max(Y.g.b[2]-Y.g.b[0],(Y.g.b[3]-Y.g.b[1])*.85)),Ct=Nn*.9*Math.sqrt((rt+.35)/142),w=rt*2.39996,x=rt==0?0:Math.cos(w)*Ct,B=rt==0?1.5:Math.sin(w)*Ct,gt=K()<.5?-1:1,st=(K()-.5)*70,Mt=(K()-.2)*50,Tt=26+K()*26,ot=(K()-.5)*16,at=K()*6;rt==0&&Y.expr(0,"feliz",X-3,"dientes"),Y.add(R[rt]-.42,ft=>{let Ot=(ft-R[rt]+.42)/.42,U=6.5*(1-Ct/Nn)*_e((bt(ft)-18)/90),ct=f.suelo(x,B)+U;if(ft>=X){let Nt=ft-X;return Nt>2.4?{v:0}:{p:[x+st*Nt,ct+Tt*Nt-22*Nt*Nt,B+Mt*Nt],k:rt?Rt/Y.k*Y.k/Y.k:1,rz:ot*Nt}}if(Ot<1){let Nt=x+gt*(20+K.length);return{p:[jt(Nt,x,Ot),ct+9*4*Ot*(1-Ot)+(1-Ot)*3,jt(B,B,Ot)],k:rt?Rt/Y.k:1,rz:gt*(1-Ot)*2}}let At=ft-R[rt],It=Math.max(0,Math.sin(ft*(3+at*.35)+at));return{p:[x,ct+It*.35*(Jt/3),B],k:rt?Rt/Y.k:1,sq:.2*Math.exp(-At*7)*Math.cos(At*18)+.03*Math.sin(ft*5+at),rz:.1*Math.sin(ft*2.4+at)}})}};let kt=()=>{let I=new be,X=new Me({color:"#f0a95a",roughness:.8}),ht=new Me({color:"#fff3e2",roughness:.8}),$=new Me({color:"#1c1626",roughness:.25}),K=new Me({color:"#ff9aa8",roughness:.6}),R=new tn(1,20,14),bt=(rt,Lt,Y,Jt,Rt,Ct,w)=>{let x=new ee(R,rt);x.position.set(Lt,Y,Jt),x.scale.set(Rt,Ct,w),x.castShadow=!0,I.add(x)};bt(X,0,1,0,1.05,1.05,.95),bt(ht,0,.75,.35,.8,.75,.68);for(let rt of[-1,1])bt(X,rt*.62,1.95,-.1,.3,.32,.16),bt(K,rt*.62,1.95,.02,.19,.21,.1),bt(ht,rt*.42,1.02,.72,.32,.27,.26),bt($,rt*.36,1.38,.8,.13,.16,.1),bt(K,rt*.35,.62,.95,.14,.12,.12),bt(K,rt*.42,.08,.7,.22,.12,.3);return bt(K,0,1.2,1,.1,.08,.08),I};f.hamsters=(I,X)=>{let ht=new be,$=9,K=[...Array($)].map(()=>{let rt=kt();return ht.add(rt),rt}),R=50,bt=21;C(I-.3,X,rt=>{K.forEach((Lt,Y)=>{let Jt=I+Y*.36,Rt=(rt-Jt)/.4,Ct=Y==0?0:(Y-1)/8*6.283+.4,w=Y==0?0:9.5,x=Math.cos(Ct)*w,B=Math.sin(Ct)*w*.8+(Y==0?2:0),gt=R+Math.sin(rt*1.6)*.8+Math.sqrt(Math.max(0,bt*bt-x*x-B*B))-.4;Lt.visible=Rt>0,Lt.position.set(x,gt+(Rt<1?22*(1-Rt)**2:Math.abs(Math.sin(rt*6+Y))*.7),B);let st=Rt>1?.25*Math.exp(-(rt-Jt-.4)*8)*Math.cos((rt-Jt-.4)*20):-.1;Lt.scale.set(2.3*(1+st*.5),2.3*(1-st),2.3*(1+st*.5)),Lt.rotation.y=.5*Math.sin(rt*2+Y)-x*.03})},ht);for(let rt=0;rt<$;rt++)f.P0.push({t0:I+rt*.36+.36,t1:I+rt*.36+.74,s:"DAY "+(rt+1),x:.82,y:.3,k:96,c:"#fff"})},f.P0=[];let L=[[1950,544,346],[1960,654,436],[1970,822,546],[1980,983,687],[1990,1154,865],[2e3,1270,1058],[2010,1352,1244],[2020,1426,1403],[2023,1423,1438],[2026,1413,1477]];f.hist=I=>{for(let X=1;X<L.length;X++)if(I<=L[X][0]){let ht=Ce(I,L[X-1][0],L[X][0]);return[jt(L[X-1][1],L[X][1],ht),jt(L[X-1][2],L[X][2],ht)]}return L[L.length-1].slice(1)},f.balancin=(I,X,ht,$,K,R)=>{let bt=new be,rt=new ee(new un(66,1.4,8,3,.5),new Me({color:"#ffc83d",roughness:.45})),Lt=new ee(new As(5,8.5,4),new Me({color:"#e8323c",roughness:.4})),Y=new ee(new He(15,18,2,40),new Me({color:"#e8cf98",roughness:.9}));Lt.rotation.y=Math.PI/4,Lt.position.set(0,5,400),Y.position.set(0,0,400),rt.castShadow=Lt.castShadow=Y.receiveShadow=!0,bt.add(rt,Lt,Y),f.bal={t0:I,t1:X,r0:ht,r1:$,d0:K,d1:R};let Jt=x=>jt(1950,2026,Ce(x,ht,$)),Rt=x=>{let[B,gt]=f.hist(Jt(x));return[jt(B,633,_e(Ce(x,K,R))),gt]},Ct=x=>{let[B,gt]=Rt(x);return ie((B-gt)/420,-1,1)*.13+.012*Math.sin(x*3)};f.bal.val=Rt,f.bal.an=Jt;let w=(x,B,gt)=>v[x].add(I,st=>{let[...Mt]=Rt(st),Tt=Ct(st),ot=.8*Math.sqrt(Mt[gt]/1413),at=B*21;return{p:[at*Math.cos(Tt)-B*0,9.9+at*Math.sin(Tt)+.7,400],k:ot,rz:Tt,sq:.015*Math.sin(st*5+B),pie:null}});w("CN",-1,0),w("IN",1,1),v.CN.add(X,()=>({v:0})),v.IN.add(X,()=>({v:0})),C(I,X,x=>{rt.position.set(0,9.9,400),rt.rotation.z=Ct(x)},bt)},f.rompe=()=>{let I=f.tB,X=$=>$<.12?$*.9:$<1.1?.108+($-.12)*.34:.441+($-1.1)*1.15;f.lento=X,v.IN.add(I,$=>{let K=X($-I),R=24+10*K-32*K*K,bt=-9+.6*Math.sin($*1.8);return{p:[-K*13>-24?-K*13:-24,Math.max(R,bt),-10*ie(K)],rz:R>bt?.5*K:.1*Math.sin($*1.2),sin:0}}),v.IN.expr(I+2.6,"verguenza"),v.IS.add(I,$=>{let K=X($-I),R=24+26*K-30*K*K,bt=1.6+.4*Math.sin($*2);return{p:[jt(9.5,8,ie(K)),Math.max(R,bt),jt(8,11,ie(K))],rz:R>bt?K*7.6:.06*Math.sin($*1.7)}}),v.US.add(I+2.4,$=>({p:[50,ue,-3]}));let ht=X(1.9);f.parRot=[{t:I,k:"chispa",x:0,y:14,z:6,r:8,n:160,f:1.7,d:1.8},{t:I,k:"polvo",x:0,y:14,z:6,r:8,n:110,f:2.2,d:1.5},{t:I+1.7,k:"agua",x:-10,y:0,z:8,r:16,n:240,f:2.3,d:2.4},{t:I+2.1,k:"agua",x:14,y:0,z:6,r:12,n:160,f:1.8,d:2.2}]};let nt=new ee(new un(9,.8,6,3,.3),new Me({color:"#c98a4b",roughness:.8}));nt.castShadow=!0,nt.visible=!1,c.add(nt);let j=new be;{let I=new ee(new un(15,11,9,4,2),g.rojo);I.castShadow=!0,j.add(I);let X=g.F.clone();X.position.set(0,.4,4.7),X.scale.setScalar(.95),j.add(X),j.visible=!1,c.add(j)}f.tB=r.L.find(I=>I.id=="j3").b+2.55,v.VA.L.forEach(([I,X])=>{I.visible=X.visible=!1});let Q=Ku(r,n,v,f);Q.rot.push(...f.P0),Q.parts.push(...f.parRot||[]),Q.sfx.push(...f.P0.map(I=>({t:I.t0,n:"pop",g:.6}))),Q.sfx.sort((I,X)=>I.t-X.t);let F=(I,X)=>{let ht=I[0],$=0;for(let K=0;K<I.length&&I[K][0]<=X;K++)ht=I[K],$=K;return[ht,$]},Et=I=>{let X=0,ht=0,$={};for(let K of Q.cargas)if(!(K.t>I)){if(K.fin){$[K.c]=[0,K.t,$[K.c]?$[K.c][0]*1:0];continue}$[K.c]=[K.k,K.t,0,K.d]}for(let K in $){let[R,bt,rt,Lt]=$[K],Y=I-bt;Lt?X+=R*_e(Y/Lt)*1:rt?X+=rt*Math.exp(-Y*7)*Math.cos(Y*6):X+=R*(1-Math.exp(-Y*5.5)*Math.cos(Y*12))}return Math.max(0,X)},O=I=>{let X=0,ht={};for(let $ of Q.cargas)$.t>I||($.fin?delete ht[$.c]:ht[$.c]=$);for(let $ in ht){let K=ht[$];X+=K.d?K.k*_e((I-K.t)/K.d):K.k*ki((I-K.t)/.8)}return X},V=I=>{let X=(R,bt)=>({x:R.x+(R.vx||0)*bt,y:R.y+(R.vy||0)*bt,z:R.z+(R.vz||0)*bt,d:Math.max(4,R.d+(R.vd||0)*bt),el:R.el+(R.vel||0)*bt,az:R.az+(R.vaz||0)*bt}),ht=Q.cam,$=0;for(;$+1<ht.length&&ht[$+1].t<=I+1e-6;)$++;let K=(R,bt)=>{let rt=ht[R],Lt=X(rt,bt-rt.t);if(!(rt.f>0)||bt>=rt.t+rt.f||R==0)return Lt;let Y=K(R-1,bt),Jt=_e((bt-rt.t)/rt.f),Rt=Math.hypot(Y.x-Lt.x,Y.z-Lt.z),Ct={};for(let w in Lt)Ct[w]=jt(Y[w],Lt[w],Jt);return Ct.d=Math.exp(jt(Math.log(Y.d),Math.log(Lt.d),Jt))+(Rt>60?Rt*.35*Math.sin(Math.PI*Jt):0),Ct};return K($,I)},mt=(I,X)=>{let[ht,$]=F(I,X),K=I[$+1];return K?jt(ht[1],K[1],_e(Ce(X,ht[0],K[0]))):ht[1]};p.U.res.value.set(i,t);let _t=r.N,J=document.createElement("canvas");J.width=i,J.height=t;let xt=J.getContext("2d"),Ut=(await Promise.resolve().then(()=>(ju(),$u))).hud(xt,i,t,{P:Q,O:f,G:n,act:v,fl:a,real:O,peso:Et,TL:r,camara:V});function Ft(I){p.U.t.value=I;let X=I>=f.tB,ht=Et(I);for(let ft of Q.ov)ft[0]=="ag"&&I>ft[1]&&I<ft[2]&&(ht=ft[3]*_e((I-ft[1])/.7)*(1-_e((I-ft[2]+.35)/.35))+8*Math.sin(I*30)*Ce(I,ft[1]+.7,ft[1]+.8));let $=ie(ht/1477,0,1.03),K=0,R=0;for(let[ft,Ot]of Q.golpes){let U=I-ft;if(U<0)break;U<1.4&&(K+=Ot*Math.exp(-U*7)*Math.cos(U*16)*.5,R+=Ot*Math.exp(-U*6))}K=ie(K,-1.2,1.2);let[bt,rt]=F(Q.sbE,I),[Lt]=F(Q.sbL,I),Y=I<z(Q.A("h8"))?0:I<Q.A("i3")?.32*Ce(I,Q.A("h10"),Q.B("h10")+.4):jt(.32,1,Ce(I,Q.A("i4"),Q.B("i5"))),Jt=Q.ov.some(ft=>ft[0]=="sir"&&I>ft[1]&&I<ft[2]),Rt=I>Q.A("i5")&&I<f.tB;if(g.pon(I,{s:$,w:ht,gol:K,j:($>.75?($-.75)*2.4:0)*(Rt&&I>Q.B("i5")+.8?.35:1),ex:bt[1],exu:I-bt[0],h:f.habla("SC",I),mx:Lt[1],my:Lt[2],gri:Y,sir:Jt}),g.G.visible=!X,g.Z.visible=X,j.visible=X,nt.visible=X,X){let ft=f.lento(I-f.tB);for(let ct of g.tz){let At=ct.p.y+ct.v.y*ft-32*ft*ft,It=ct.p.x*0-.9+.3*Math.sin(I*1.6+ct.v.x),Nt=At<It,Ht=Nt?(ct.v.y+Math.sqrt(ct.v.y**2+128*(ct.p.y+.9)))/64:ft;ct.o.position.set(ct.p.x+ct.v.x*Math.min(ft,Ht),Math.max(At,It),ct.p.z+ct.v.z*Math.min(ft,Ht));let Qt=ct.o.position.x,wt=ct.o.position.z;ct.o.visible=!(Nt&&Math.abs(Qt+15)<9&&wt>7&&wt<34)&&!(Nt&&Math.abs(Qt-8)<6&&wt>12&&wt<30),ct.o.rotation.set(ct.w.x*Math.min(ft,Ht)*1.6,ct.w.y*Math.min(ft,Ht),ct.w.z*Math.min(ft,Ht)*1.6)}let Ot=12+22*ft-32*ft*ft,U=1.4+.5*Math.sin(I*1.5);j.position.set(jt(0,-15,ie(ft*.9)),Math.max(Ot,U),jt(3,9,ie(ft))),j.rotation.z=Ot>U?-ft*5.6:.14*Math.sin(I*1.1)+.12,nt.position.set(8,.9+.4*Math.sin(I*2),11),nt.rotation.z=.05*Math.sin(I*1.7)}for(let ft of A)ft.x.clearRect(0,0,1024,1024),Hi(ft.x,ft.e,{t:I+ft.i,u:9,h:0,mx:.35*Math.sin(I*.9+ft.i),my:.1,sd:ft.i,pc:[90,60,50]}),ft.t.needsUpdate=!0;for(let ft in v)v[ft].pon(I,f.habla(ft,I));for(let ft in E)E[ft].seg.length&&E[ft].pon(I,0);for(let ft of f.capas){let Ot=I>=ft.t0&&I<ft.t1;ft.o&&(ft.o.visible=Ot),Ot&&ft.f(I)}y.pon(I,Q.parts);let Ct=window.MD??mt(Q.mood,I);p.U.cie.value=Ct;let w=0;p.sol.intensity=2.9*(1-w*.85)*(Ct<1?jt(1,.75,Ct):jt(.75,.42,Ct-1)),p.sol.color.set("#fff1da").lerp(new he("#ff9a5a"),Ct<1?Ct*.7:.7*(2-Ct)).lerp(new he("#9fb4ff"),Ct>1?(Ct-1)*.8:0),p.he.intensity=1.25*(1-w*.75)*(Ct<1?1:jt(1,.7,Ct-1)),c.environmentIntensity=.42*(1-w*.8)*(Ct<1?1:jt(1,.6,Ct-1));let x={...window.CAM||V(I)};!window.CAM&&x.el<40&&(x.el+=4.2*_e((x.d-24)/40));let B=x.el*Math.PI/180,gt=x.az*Math.PI/180,st=Math.min(R,3.4)*x.d*.0055,Mt=st*Math.sin(I*71),Tt=st*Math.sin(I*59+1);d.position.set(x.x+Math.sin(gt)*Math.cos(B)*x.d+Mt,Math.max(.8,x.y+Math.sin(B)*x.d+Tt),x.z+Math.cos(gt)*Math.cos(B)*x.d),d.lookAt(x.x+Mt,x.y+Tt,x.z),d.rotateZ(st*.0016*Math.sin(I*43)),p.st.position.copy(d.position),p.st.rotation.y=I*.004;{let ft=f.bal&&I>=f.bal.t0&&I<f.bal.t1,Ot=!ft&&x.z>200;ft?p.sitio(88.5,12,6,400):Ot?p.sitio(88,14,-14,400):p.sitio(-14.6,43,92,0),g.dk.visible=g.es.visible=!(ft||Ot),(ft||Ot)&&(g.G.visible=!1)}let ot=ie(x.d*.62,14,150);p.sol.position.set(x.x-ot*.75,x.y+ot*1.9+20,x.z+ot*1.15),p.sol.target.position.set(x.x,x.y*.6,x.z);let at=p.sol.shadow.camera;at.left=-ot,at.right=ot,at.top=ot,at.bottom=-ot,at.near=1,at.far=ot*5+60,at.updateProjectionMatrix(),p.cielo.position.copy(d.position)}return{P:Q,O:f,N:_t,TL:r,cam:d,cuadro(I){return Ft(I),l.render(c,d),xt.drawImage(l.domElement,0,0),window.SH||Ut(I,d),J},info:()=>({N:_t,tris:l.info.render.triangles,calls:l.info.render.calls,nBD:f.nBD})}}window.arranca=async(i,t,e)=>{let n=c=>new Promise((d,h)=>{let u=new Image;u.onload=()=>d(u),u.onerror=()=>h(new Error(c)),u.src=c}),r=async c=>(await fetch(c)).json();for(let[c,d]of[["Li","lilita.ttf"],["Fr","fredoka.ttf"]]){let h=new FontFace(c,`url(${d})`);await h.load(),document.fonts.add(h)}let s=await r("geo.json"),a=await r("tl.json"),o={};await Promise.all(Object.keys(s).map(async c=>{o[c]=await n(`fl/${c.toLowerCase()}.jpg`),o["_"+c]=await n(`fp/${c.toLowerCase()}.jpg`)}));let l={};for(let c of["globo_dim","globo","p1","p2"])l[c]=await n(c+".jpg");return window.E=await Qu(t,e,{geo:s,tl:a,im:l,fl:o,tono:await r("tono.json")}),{N:window.E.N}};window.foto=(i,t,e)=>window.E.cuadro(i).toDataURL("image/jpeg",e).slice(23);window.plano=()=>({win:window.E.P.WIN,sir:window.E.P.ov.filter(i=>i[0]=="sir"),cr:window.E.O.tt.filter((i,t)=>t%3==0),sfx:window.E.P.sfx,cam:window.E.P.cam.map(i=>[+i.t.toFixed(2),i.f||0,i.vx||0,i.vd||0,i.vaz||0,+i.d.toFixed(0)]),rot:window.E.P.rot,tB:window.E.O.tB});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

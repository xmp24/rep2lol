// utilidades de escena compartidas
import * as E from './eng.mjs';import * as F from './fondos.mjs';import {geoOrthographic,geoPath,geoDistance} from 'd3-geo';
const{c,W,H,cl,mix,ss,sm,pop,txt,ic,caja,TAU,S2,INK,YEL,GO,WG,hs,Path2D}=E;
// gestor de escenas: [idLinea,desfase,fn,{sin,lado,mapa}]  con K (claves de camara) cada tramo de mapa tiene su propia camara
const capa=()=>{const k=E.createCanvas(E.cv.width,E.cv.height);return[k,k.getContext('2d')]};let CA=null;
const copia=()=>{CA??=capa();CA[1].setTransform(1,0,0,1,0,0);CA[1].clearRect(0,0,CA[0].width,CA[0].height);CA[1].drawImage(E.cv,0,0);return CA[0]};
export const camAt=t=>camAt.f[E.esc.i](t);
export function escenas(T,L,{K=null,enc=1}={}){let s=L.map(([k,d,f,o={}])=>({t:T.a(k)+d,f,o,m:o.mapa??/\bmapa[TO]?\(|^t=>\{const f=Math/.test(String(f))})).sort((a,b)=>a.t-b.t);camAt.f=[];
 if(K){for(const k of K)if(k[4]=='corte'){let i=0;while(i+1<s.length&&s[i+1].t<=k[0]+.01)i++;const fin=s[i+1]?.t??T.total;if(s[i].m&&k[0]-s[i].t>.9&&fin-k[0]>.9)s.splice(i+1,0,{t:k[0],f:s[i].f,o:{},m:true,c:1,pad:s[i].pad??s[i].t})}
  let i=0;while(i<s.length){if(!s[i].m){i++;continue}let j=i;while(j+1<s.length&&s[j+1].m&&!s[j+1].c&&!K.some(k=>k[4]=='corte'&&Math.abs(k[0]-s[j+1].t)<.75)&&!s[j+1].o.corta)j++;const f=E.tramo(K,s[i].t,s[j+1]?.t??T.total);for(let z=i;z<=j;z++){camAt.f[z]=f;if(z>i)s[z].sigue=1}i=j+1}}
 // tipo de transicion
 let n=0;s.forEach((q,i)=>{if(!i||q.sigue){q.tr=0;return}const p=s[i-1];if(q.o.sin){q.tr=.5;q.ty='entra';q.tr=Math.min(q.tr,((s[i+1]?.t??T.total)-q.t)*.6);return}q.tr=.62;const de=f=>(String(f).match(/\b[ZB]\.\w+/)||[])[0];if(q.o.ty)q.ty=q.o.ty;else if(!p.m&&!q.m&&de(p.f)&&de(p.f)==de(q.f))q.ty='entra';else if(p.m&&q.m)q.ty='zoom';else if(p.m!=q.m)q.ty=q.m?'sale':'entra';else{q.ty=['der','izq','sube'][n%3];n++}q.tr=Math.min(q.tr,((s[i+1]?.t??T.total)-q.t)*.6)});
 const ini=i=>s[i].t,fin=i=>s[i+1]?.t??T.total;escenas.s=s;
 const A0=i=>{while(s[i].sigue)i--;return ini(i)},B0=i=>{while(s[i+1]?.sigue)i++;return fin(i)};s.forEach((q,i)=>{q.A=i?A0(i):-1;q.B=B0(i)});const pinta=(i,t)=>{const q=s[i],t0=q.pad??q.t;E.esc.i=i;E.esc.ini=q.A;E.esc.fin=q.B;const d=fin(i)-t0,u=t-t0;c.save();c.globalAlpha=1;if(!q.m){const v=cl(u/Math.max(d,2.4),-.1,1.15),g=i%2?1:-1;E.P.x=g*(v-.5)*44;F.medio(null);F.medio({t});const z=1.022+.03*(i%3==2?1-v:v);c.translate(W/2,H*.6);c.scale(z,z);c.translate(-W/2-E.P.x*.14,-H*.6);q.f(t,u,d,q.o.v);if(enc)F.delante(t,i);c.restore()}else{E.P.x=0;q.f(t,u,d);c.restore()}E.P.x=0;c.globalAlpha=1;c.setLineDash([])};
 return t=>{let i=0;while(i+1<s.length&&s[i+1].t<=t)i++;const q=s[i],u=t-q.t;
  if(!(i&&q.tr&&u<q.tr)){pinta(i,t);return}
  const p=u/q.tr,z=sm(p),sc=E.SC,Wp=E.cv.width,Hp=E.cv.height;pinta(i-1,t);const A=copia();pinta(i,t);
  c.save();
  if(q.ty=='fund'){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1-z;c.drawImage(A,0,0)}
  else if(q.ty=='der'||q.ty=='izq'||q.ty=='sube'){const B=capaB();B[1].setTransform(1,0,0,1,0,0);B[1].drawImage(E.cv,0,0);c.setTransform(1,0,0,1,0,0);const ve=16*p*p*(1-p)*(1-p),ver=q.ty=='sube',L_=ver?Hp:Wp,g=q.ty=='izq'?-1:1,X=-g*z*L_,pon=(im,x)=>ver?c.drawImage(im,0,x):c.drawImage(im,x,0);pon(A,X);pon(B[0],X+g*L_);const am=ve*L_*.062;if(am>5)for(const pa of[am/6,am/42]){if(pa<.7)continue;B[1].drawImage(E.cv,0,0);for(let k=1;k<=6;k++){const o=(k%2?1:-1)*Math.ceil(k/2)*pa;c.globalAlpha=1/(k+1);pon(B[0],o)}c.globalAlpha=1}}
  else{const B=capaB();B[1].setTransform(1,0,0,1,0,0);B[1].drawImage(E.cv,0,0);c.setTransform(1,0,0,1,0,0);const en=q.ty!='sale',zo=(im,k)=>c.drawImage(im,Wp*(1-k)/2,Hp*(1-k)/2,Wp*k,Hp*k),va=Math.min(1,p/.5)**3,vb=Math.min(1,(1-p)/.5)**3,
    capaZ=(im,k,fu)=>{const n=fu<.004?1:14;for(let j=0;j<n;j++){c.globalAlpha=1/(j+1);zo(im,k*(1+fu*j/14))}c.globalAlpha=1},pA=()=>capaZ(A,1+(en?.5:.14)*va,.16*va),pB=()=>capaZ(B[0],1+(en?.16:.5)*vb,.16*vb),cr=E.ss(p,.46,.54);
    if(cr<=0)pA();else if(cr>=1)pB();else{pB();CC??=capa();CC[1].setTransform(1,0,0,1,0,0);CC[1].drawImage(E.cv,0,0);pA();c.globalAlpha=cr;c.drawImage(CC[0],0,0);c.globalAlpha=1}}
  c.restore();c.globalAlpha=1;E.esc.i=i}}
let CB=null,CC=null;const capaB=()=>CB??=capa();
export const titulo=(s,t,d,{y=250,z=150,g=GO,sub='',x=W/2,rot=0}={})=>{const k=pop(t,d,.3,.22);if(k<=0)return;let q=z;const w=E.an(s,z);const hu=titulo.hud&&y<340&&x==W/2;if(hu)x=W/2+262;const mw=hu?1290:1700;if(w>mw)q=z*mw/w;txt(s,x,y,q,{g,k,rot:rot+S2(t*2)*.012});if(sub)txt(sub,x,y+q*.72,q*.4,{k:pop(t-.18,d-.18)})};
export const ciudad=(M,n,lo,la,t,d=1e9,{col='#fff',dx=0,dy=-46,z=44,ico='round-pushpin'}={})=>{const k=pop(t,d);if(k<=0)return;const[x,y]=M.pl(lo,la);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(x,y,11*k,0,TAU);c.fill();c.stroke();if(t<.8){c.strokeStyle=YEL;c.globalAlpha=1-t/.8;c.lineWidth=6;c.beginPath();c.arc(x,y,20+t*90,0,TAU);c.stroke();c.globalAlpha=1}txt(n,x+dx,y+dy,z,{k,f:col})};
// ---- globo
const G=E.J('data/globo.json').features.filter(f=>f.id!='KAS');for(const f of G){f.d=E.iso(f.id);f.P=f.geometry.coordinates.map(k=>{const r=k[0],n=r.length;let x=0,y=0,z=0;for(const[a,b]of r){const l=a*Math.PI/180,h=b*Math.PI/180;x+=Math.cos(h)*Math.cos(l);y+=Math.cos(h)*Math.sin(l);z+=Math.sin(h)}const m=Math.hypot(x,y,z)||1,ce=[Math.atan2(y,x)*180/Math.PI,Math.asin(z/m)*180/Math.PI];let R=0;for(const q of r)R=Math.max(R,geoDistance(q,ce));return{k,ce,R}})}
// solo los poligonos visibles: los pequenos junto al horizonte se descartan (d3 los invierte)
const visG=(f,lo,la)=>({type:'MultiPolygon',coordinates:f.P.filter(q=>q.R>.12||geoDistance(q.ce,[lo,la])<Math.PI/2-q.R-.02).map(q=>q.k)});
export class Globo{constructor(){this.p=geoOrthographic().clipAngle(90).precision(.4);this.col={}}
 colores(){this.col=E.J('assets/colores.json')}
 pon(cx,cy,r,lo,la,ro=0){this.p.translate([cx,cy]).scale(r).rotate([-lo,-la,ro]);this.r=r;this.cx=cx;this.cy=cy;this.lo=lo;this.la=la}
 pt(lo,la){return geoDistance([lo,la],[this.lo,this.la])<Math.PI/2*.985?this.p([lo,la]):null}
 dib(t,{frente=null,bandera='f_mx',caras=true,moods={},fuera=[],luz=0,rad=0}={}){const{cx,cy,r}=this,g=geoPath(this.p,c);
  const h=c.createRadialGradient(cx,cy,r*.96,cx,cy,r*1.16);h.addColorStop(0,'rgba(130,205,255,.75)');h.addColorStop(1,'rgba(130,205,255,0)');c.fillStyle=h;c.beginPath();c.arc(cx,cy,r*1.16,0,TAU);c.fill();
  const o=c.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);o.addColorStop(0,'#5db7ea');o.addColorStop(.65,'#2b78b4');o.addColorStop(1,'#17487a');c.fillStyle=o;c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();
  for(const f of G){f.v=visG(f,this.lo,this.la);c.beginPath();g(f.v);c.fillStyle=this.col[f.id];c.fill();c.lineWidth=2;c.strokeStyle='rgba(16,26,44,.7)';c.stroke()}
  if(frente){c.save();c.beginPath();g(frente);c.save();c.clip();c.globalAlpha=.9;c.drawImage(E.img(bandera),cx-r*1.15,cy-r,r*2.3,r*2);c.globalAlpha=1;for(const f of G){c.beginPath();g(f.v);c.fillStyle='rgba(10,24,50,.13)';c.fill();c.lineWidth=1.6;c.strokeStyle='rgba(16,26,44,.42)';c.stroke()}c.restore();c.lineJoin='round';c.strokeStyle='rgba(255,226,90,.55)';c.lineWidth=20+4*S2(t*5);c.stroke();c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.restore()}
  c.save();c.beginPath();c.arc(cx,cy,r,0,TAU);c.clip();const s=c.createRadialGradient(cx-r*.4,cy-r*.45,r*.2,cx,cy,r*1.05);s.addColorStop(0,'rgba(255,255,255,.2)');s.addColorStop(.5,'rgba(255,255,255,0)');s.addColorStop(1,'rgba(4,12,40,.55)');c.fillStyle=s;c.fillRect(cx-r,cy-r,2*r,2*r);c.restore();c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();
  if(caras)for(const[k,lo,la,q]of CG){if(fuera.includes(k))continue;const p=this.pt(lo,la);if(!p)continue;const z=Math.cos(geoDistance([lo,la],[this.lo,this.la]));if(z<.3)continue;const R=q*r*(.55+.45*z);const v=E.mov(k,t);E.cara(p[0]+v.x*R,p[1]+v.y*R,R,t,k,{m:moods[k]||'normal',rot:v.r*.6})}}
}
const CG=[['br',-52,-9,.13],['ar',-65,-36,.07],['us',-99,40,.14],['ca',-105,60,.13],['mx',-102,24,.07],['ru',95,63,.17],['cn',103,35,.13],['in',78,22,.09],['au',134,-25,.13],['dz',3,28,.09],['cd',23,-3,.08],['za',24,-30,.065],['sa',45,24,.075],['kz',67,48,.08],['es',-4,40,.045],['id',114,0,.05],['jp',138,37,.04],['gl',-42,73,.09],['co',-73,4,.05],['pe',-75,-10,.05],['mn',103,47,.05],['ir',54,32,.06],['eg',30,26,.05],['fr',2.5,47,.045],['ng',8,9.5,.05]];
// frente a D km desde un borde [lon,lat][] : poligono esferico por acimut (exacto a partir de D grande)
export function frenteDe(borde,lon0,lat0){const R=6371.0088,r=Math.PI/180;const v=(lo,la)=>[Math.cos(la*r)*Math.cos(lo*r),Math.cos(la*r)*S2(lo*r),S2(la*r)];const B=borde.map(p=>v(...p));const dist=(lo,la)=>{const q=v(lo,la);let m=-2;for(const b of B){const d=q[0]*b[0]+q[1]*b[1]+q[2]*b[2];if(d>m)m=d}return Math.acos(Math.min(1,m))*R};
 const dest=(az,d)=>{const f=lat0*r,l=lon0*r,e=d/R,la=Math.asin(S2(f)*Math.cos(e)+Math.cos(f)*S2(e)*Math.cos(az)),lo=l+Math.atan2(S2(az)*S2(e)*Math.cos(f),Math.cos(e)-S2(f)*S2(la));return[((lo/r+540)%360)-180,la/r]};
 const N=180,cache={};const uno=D=>{const o=[];for(let i=0;i<N;i++){const az=i/N*TAU;let a=D*.9,b=Math.min(D+2300,Math.PI*R*.9999);for(let k=0;k<12;k++){const m=(a+b)/2;dist(...dest(az,m))<D?a=m:b=m}o.push((a+b)/2)}return o};
 return D=>{const k=Math.round(D/40);cache[k]??=uno(k*40);const o=cache[k].map((x,i)=>dest(i/N*TAU,x));o.push(o[0]);return{type:'Polygon',coordinates:[o]}}}

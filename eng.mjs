// Motor Curioso: canvas 2D (Skia) 1920x1080@60
import {createCanvas,loadImage,GlobalFonts,Path2D} from '@napi-rs/canvas';
import fs from 'fs';import {gorroPNG,gorroDe,altoGorro,bigote} from './gorros.mjs';export {altoGorro};
export const W=1920,H=1080,FPS=60,ROOT=new URL('.',import.meta.url).pathname;
GlobalFonts.registerFromPath(ROOT+'assets/lilita.ttf','Lil');
export const SC=+(process.env.SC||1);export const cv=createCanvas(W*SC,H*SC);export const c=cv.getContext('2d');c.imageSmoothingQuality='high';
export {createCanvas,loadImage,Path2D};
export const J=f=>JSON.parse(fs.readFileSync(ROOT+f));
export const INK='#15202e',YEL='#ffc928',ORA='#ff8a1e',RED='#e8323c',CRE='#fff6dc',WHI='#ffffff',GRE='#39b54a',BLU='#2f7fd6';
const ISO=J('data/iso.json');export const iso=k=>ISO[k]?ISO[k][0]:k;export const A3=Object.fromEntries(Object.entries(ISO).filter(([k])=>k!='-99').map(([k,v])=>[v[0],k]));
// ---- mates
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,u)=>a+(b-a)*u,ss=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},sm=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10)};
export const eo=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);const s=1.35;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
export const pop=(u,d=1e9,i=.32,o=.2)=>u<0||u>d?0:Math.min(back(u/i),1.2)*(d-u<o?ss((d-u)/o):1);
export const hs=n=>{let s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
export const S2=Math.sin,TAU=Math.PI*2;
export const wob=(t,s,f=1)=>S2(t*f*1.7+s)*.6+S2(t*f*2.9+s*2.3)*.4;
// ---- imagenes
const IM={};export const img=k=>IM[k];
export async function carga(o){for(const[k,f]of Object.entries(o))if(!IM[k])IM[k]=await loadImage(ROOT+f)}
const FL=J('assets/fluent.json'),CI=J('assets/circle.json');
export async function icono(n,sz=384){const k='i_'+n;if(IM[k])return;const b=FL.icons[n]||FL.icons[FL.aliases?.[n]?.parent];if(!b)throw new Error('sin icono '+n);
 const s=b.width||FL.width||32,h=b.height||FL.height||32;const im=await loadImage(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 ${s} ${h}">${b.body}</svg>`));const k2=createCanvas(sz,sz);k2.getContext('2d').drawImage(im,0,0,sz,sz);IM[k]=k2}
export async function bola(n){const k='b_'+n;if(IM[k])return;const b=CI.icons[n]||CI.icons[CI.aliases?.[n]?.parent];if(!b)throw new Error('sin bandera '+n);const sz=600;
 const im=await loadImage(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 512 512">${b.body}</svg>`));const k2=createCanvas(sz,sz);k2.getContext('2d').drawImage(im,0,0,sz,sz);IM[k]=k2}
export async function band(n){const k='f_'+n;if(IM[k])return;let s=fs.readFileSync(ROOT+`assets/flags/${n}.svg`,'utf8').replace(/<svg /,'<svg width="1024" height="768" preserveAspectRatio="none" ');const im=await loadImage(Buffer.from(s));const k2=createCanvas(1024,768);k2.getContext('2d').drawImage(im,0,0,1024,768);IM[k]=k2}
export const pon=(k,v)=>{IM[k]=v};
// ---- dibujo base
export const G=(fn)=>{c.save();fn();c.restore()};
export function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
export function caja(x,y,w,h,{r=22,f=CRE,s=INK,lw=6,sh=8}={}){if(sh){c.fillStyle='rgba(10,18,30,.35)';rr(x+sh*.5,y+sh,w,h,r);c.fill()}rr(x,y,w,h,r);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=s;c.stroke()}}
export function txt(s,x,y,z,{f=WHI,o=INK,lw=.2,al='center',rot=0,k=1,a=1,g=null,base='middle'}={}){if(k<=.01||a<=0)return;c.save();c.globalAlpha*=a;c.translate(x,y);if(rot)c.rotate(rot);if(k!=1)c.scale(k,k);c.font=`${z}px Lil`;c.textAlign=al;c.textBaseline=base;c.lineJoin='round';
 if(lw){c.strokeStyle=o;c.lineWidth=z*lw;c.strokeText(s,0,z*.045);c.strokeText(s,0,0)}
 if(g){const q=c.createLinearGradient(0,-z*.5,0,z*.5);q.addColorStop(0,g[0]);q.addColorStop(1,g[1]);c.fillStyle=q}else c.fillStyle=f;c.fillText(s,0,0);c.restore()}
export const GO=['#ffe14d','#ff9a1a'],WG=['#ffffff','#e4ecf5'];
export const an=(s,z)=>{c.font=`${z}px Lil`;return c.measureText(s).width};
export function ic(n,x,y,z,{rot=0,k=1,a=1,fx=1,sy=1,sh=false}={}){const m=IM['i_'+n];if(!m)throw new Error('icono no cargado '+n);if(k<=.01||a<=0)return;c.save();c.globalAlpha*=a;c.translate(x,y);if(sh){c.save();c.globalAlpha*=.28;c.fillStyle='#061018';c.beginPath();c.ellipse(0,z*.46,z*.4*k,z*.1*k,0,0,TAU);c.fill();c.restore()}if(rot)c.rotate(rot);c.scale(k*fx,k*sy);c.drawImage(m,-z/2,-z/2,z,z);c.restore()}
// ---- movimientos propios de cada personaje
const EST={'in':'baile',pk:'bote',mm:'calma',np:'saltito',cn:'balanceo',bt:'calma',gb:'balanceo',de:'calma',nl:'bote',fr:'giro',it:'baile',pt:'balanceo',ru:'calma',py:'bote',br:'baile',ar:'balanceo',uy:'calma',bo:'saltito',cl:'temblor',pe:'giro',ec:'saltito',co:'baile',ve:'bote',mx:'balanceo',gt:'giro',sv:'temblor',hn:'calma',ni:'balanceo',cr:'calma',pa:'baile',us:'bote',es:'balanceo',jp:'calma',he:'temblor'};
export function mov(id,t,h=1){const s=(id.charCodeAt(0)*7+id.charCodeAt(1)*13)%17,e=EST[id]||['bote','baile','balanceo','calma','saltito','giro'][s%6],T=t+s*.37;let x=0,y=0,r=0,q=1;
 if(e=='bote'){const b=Math.pow(Math.abs(S2(T*3.5)),.85);y=-b*.12;q=1+(.5-b)*-.05;r=S2(T*1.75)*.05}else if(e=='baile'){x=S2(T*2.8)*.08;r=S2(T*2.8)*.12;y=-(.5-.5*Math.cos(T*5.6))*.05}else if(e=='balanceo'){r=S2(T*1.9)*.14;x=S2(T*1.9)*.05;y=-(.5-.5*Math.cos(T*3.8))*.02}else if(e=='calma'){y=S2(T*1.5)*.03;q=1+S2(T*1.5)*.018;r=S2(T*.8)*.04}
 else if(e=='saltito'){const p=(T*.95)%1,u=p/.45;if(u<1){const k=S2(u*Math.PI);y=-k*.2;q=1+k*.05}else{const v=(u-1)/(1/.45-1);q=1-.075*S2(Math.min(v*2.4,1)*Math.PI);r=S2(v*Math.PI)*.03}}else if(e=='temblor'){r=S2(T*2.4)*.08+S2(T*6.1)*.015;y=S2(T*3.1)*.03;x=S2(T*1.6)*.03}else if(e=='giro'){r=S2(T*2.1)*.15;y=-(.5-.5*Math.cos(T*4.2))*.05}
 return{x:x*h,y:y*h,r:r*h,q:1+(q-1)*h}}
// ---- cara
const PARP={orgullo:.3,sueno:.52,enojo:.3,triste:.2,duda:.22};
function ojos(r,t,id,{m='normal',look=[0,0]}){const s=hs(id.charCodeAt(0)+id.charCodeAt(1)*3)*7,pb=(t+s)%3.7,bl=pb<.17?Math.abs(pb-.085)/.085:1,gr_=r>22;const big=m=='miedo'||m=='sorpresa',ex=r*.36,ey=-r*.16,ew=r*(big?.34:.31),eh=r*(big?.41:.365);
 let op=bl;if(m=='dormido')op=.06+.05*S2(t*1.4);if(m=='sueno')op=Math.min(bl,.72+.14*S2(t*1.1));
 const lx=look[0]+S2(t*.9+s)*.15,ly=look[1]+S2(t*.7+s*2)*.12,cerr=(m=='feliz'&&(t+s)%4.2<1.1)||m=='risa';
 for(const d of[-1,1]){c.save();c.translate(d*ex,ey);
  if(cerr){c.lineCap='round';c.beginPath();c.arc(0,eh*.3,ew*.78,Math.PI*1.1,Math.PI*1.9);c.lineWidth=r*.19;c.strokeStyle='#fff';c.stroke();c.lineWidth=r*.1;c.strokeStyle=INK;c.stroke();if(gr_){c.lineWidth=r*.045;for(const q of[0,1]){c.beginPath();c.moveTo(d*ew*(.74+.02*q),eh*(.02+q*.16));c.lineTo(d*ew*(1.02+.05*q),eh*(-.1+q*.2));c.stroke()}}c.restore();continue}
  const hh=Math.max(eh*op,r*.03);
  if(gr_){c.save();c.globalAlpha*=.22;c.fillStyle='#0a1430';c.beginPath();c.ellipse(r*.02,r*.045,ew*1.1,hh*1.08,0,0,TAU);c.fill();c.restore()}
  c.beginPath();c.ellipse(0,0,ew,hh,0,0,TAU);c.fillStyle='#fff';c.fill();
  c.save();c.clip();
  if(op>.2){const pr=r*(m=='miedo'?.11:m=='sorpresa'?.14:.175),px=cl(lx,-1,1)*ew*.45,py=cl(ly,-1,1)*eh*.4;if(gr_){c.fillStyle='rgba(120,150,200,.28)';c.beginPath();c.ellipse(0,-hh*1.1,ew*1.2,hh*.62,0,0,TAU);c.fill()}c.fillStyle=INK;c.beginPath();c.arc(px,py,pr,0,TAU);c.fill();if(gr_){c.fillStyle='#4a6da8';c.beginPath();c.arc(px,py+pr*.3,pr*.62,0,TAU);c.fill();c.fillStyle=INK;c.beginPath();c.arc(px,py,pr*.6,0,TAU);c.fill()}c.fillStyle='#fff';c.beginPath();c.arc(px-pr*.36,py-pr*.42,pr*.36,0,TAU);c.fill();if(gr_){c.beginPath();c.arc(px+pr*.38,py+pr*.4,pr*.17,0,TAU);c.fill()}
   if(m=='triste'&&gr_){c.fillStyle='rgba(110,190,255,.75)';c.beginPath();c.ellipse(0,hh*.98,ew*.9,hh*(.26+.05*S2(t*3+d)),0,0,TAU);c.fill()}
   // parpado
   const L=m=='duda'&&d<0?0:PARP[m];if(L){const q=m=='enojo'?.34:m=='triste'?-.26:0,yl=-hh+hh*2*L;c.fillStyle='#c3cede';c.beginPath();c.moveTo(-ew*1.3,yl-d*-q*ew);c.lineTo(ew*1.3,yl+d*-q*ew);c.lineTo(ew*1.3,-hh*2);c.lineTo(-ew*1.3,-hh*2);c.fill();c.strokeStyle=INK;c.lineWidth=r*.055;c.beginPath();c.moveTo(-ew*1.3,yl-d*-q*ew);c.lineTo(ew*1.3,yl+d*-q*ew);c.stroke()}}
  c.restore();c.beginPath();c.ellipse(0,0,ew,hh,0,0,TAU);c.lineWidth=r*.055;c.strokeStyle=INK;c.stroke();if(gr_&&op>.3){c.beginPath();c.ellipse(0,0,ew,hh,0,Math.PI*1.12,Math.PI*1.88);c.lineWidth=r*.085;c.lineCap='round';c.stroke()}
  if(m!='normal'&&m!='dormido'){const q=m=='enojo'?.3:m=='triste'||m=='miedo'?-.28:m=='duda'?(d>0?-.24:.1):m=='sorpresa'?-.06:.0,yy=-eh-r*(m=='duda'&&d>0?.19:m=='sorpresa'?.17:m=='feliz'?.13:.1),X0=-d*ew*.9,X1=d*ew*.95,Y0=yy+q*ew*1.1,Y1=yy-q*ew*1.1,cu=m=='enojo'?.02:-.07;c.lineCap='round';c.lineJoin='round';c.fillStyle=INK;c.strokeStyle=INK;c.lineWidth=r*.035;c.beginPath();c.moveTo(X0,Y0-r*.045);c.quadraticCurveTo((X0+X1)/2,(Y0+Y1)/2+r*(cu-.05),X1,Y1);c.quadraticCurveTo((X0+X1)/2,(Y0+Y1)/2+r*(cu+.045),X0,Y0+r*.045);c.closePath();c.fill();c.stroke()}
  c.restore()}
 if(gr_&&(m=='feliz'||m=='risa'||m=='orgullo')){for(const d of[-1,1]){c.fillStyle='rgba(255,96,120,.34)';c.beginPath();c.ellipse(d*r*.64,r*.2,r*.13,r*.085,0,0,TAU);c.fill()}}
 if(m=='triste'&&r>40){const u=(t*.5+s)%1;if(u<.7){c.save();c.globalAlpha*=S2(u/.7*Math.PI);c.fillStyle='#8fd6ff';c.strokeStyle=INK;c.lineWidth=r*.025;const X=r*.46,Y=r*(.2+u*.6);c.beginPath();c.moveTo(X,Y-r*.12);c.quadraticCurveTo(X+r*.09,Y,X,Y+r*.05);c.quadraticCurveTo(X-r*.09,Y,X,Y-r*.12);c.fill();c.stroke();c.restore()}}}
function boca(r,t,id,{m='normal',talk=0}){const fel=m=='feliz'||m=='orgullo'||m=='risa',gr_=r>22;c.save();c.translate(0,r*.38);c.lineWidth=r*.06;c.strokeStyle=INK;c.lineCap='round';c.lineJoin='round';
 const dent=(w,h,y0)=>{if(!gr_)return;c.fillStyle='#fff';c.beginPath();c.roundRect(-w*.74,y0-r*.02,w*1.48,Math.min(h*.5,r*.085),r*.025);c.fill();c.strokeStyle='rgba(20,30,50,.25)';c.lineWidth=r*.012;c.beginPath();for(const q of[-.37,0,.37]){c.moveTo(w*q,y0);c.lineTo(w*q,y0+Math.min(h*.42,r*.07))}c.stroke();c.strokeStyle=INK;c.lineWidth=r*.06};
 if(talk>0||m=='risa'){const ta=talk>0?talk:.62+.1*S2(t*9),vo=talk>0?.3+.7*Math.abs(S2(t*15+S2(t*6)*1.2)):1,w=r*(fel?.3:.24+.05*S2(t*10)),h=r*.29*vo*ta+r*.035,camino=()=>{c.beginPath();if(fel){c.moveTo(-w,-h*.42);c.quadraticCurveTo(0,-h*.12,w,-h*.42);c.quadraticCurveTo(w*.86,h*1.25,0,h*1.35);c.quadraticCurveTo(-w*.86,h*1.25,-w,-h*.42)}else if(m=='enojo'||m=='triste'){c.moveTo(-w*.95,h*.55);c.quadraticCurveTo(-w*.7,-h*1.05,0,-h);c.quadraticCurveTo(w*.7,-h*1.05,w*.95,h*.55);c.quadraticCurveTo(0,h*1.05,-w*.95,h*.55)}else c.ellipse(0,0,w*.9,h,0,0,TAU)};camino();c.fillStyle='#4d0f1a';c.fill();c.save();c.clip();c.fillStyle='#f2687a';c.beginPath();c.ellipse(0,h*1.12,w*.66,h*.66,0,0,TAU);c.fill();if(gr_){c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-w*.16,h*.86,w*.2,h*.14,0,0,TAU);c.fill()}if(h>r*.09)dent(w,h,fel?-h*.36:m=='enojo'||m=='triste'?-h:-h*.96);c.restore();camino();c.stroke()}
 else{c.beginPath();if(fel){c.arc(0,-r*.1,r*.25,.13*Math.PI,.87*Math.PI);c.stroke();if(gr_){c.lineWidth=r*.045;for(const d of[-1,1]){c.beginPath();c.arc(d*r*.235,-r*.01,r*.055,d>0?-.9:Math.PI-.9+.0,d>0?.9:Math.PI+.9);c.stroke()}}c.restore();return}else if(m=='triste'||m=='miedo'){const z=m=='miedo'?r*.012*S2(t*14):0;c.moveTo(-r*.18,r*.09);c.bezierCurveTo(-r*.08,-r*.06+z,r*.08,-r*.06-z,r*.18,r*.09)}else if(m=='sorpresa'){c.ellipse(0,r*.02,r*.1,r*.13,0,0,TAU);c.fillStyle='#4d0f1a';c.fill()}else if(m=='dormido'){c.ellipse(0,0,r*.07,r*(.05+.03*S2(t*1.4)),0,0,TAU);c.fillStyle='#4d0f1a';c.fill()}else if(m=='enojo'){c.moveTo(-r*.18,r*.06);c.quadraticCurveTo(0,-r*.05,r*.18,r*.04)}else if(m=='duda'){c.moveTo(-r*.17,r*.03);c.quadraticCurveTo(-r*.02,-r*.03,r*.17,-r*.04)}else c.arc(0,-r*.18,r*.24,.28*Math.PI,.72*Math.PI);c.stroke()}
 c.restore()}
function mostacho(r,t){c.save();c.translate(0,r*.24);c.rotate(S2(t*3)*.03);c.fillStyle='#2a1c14';c.strokeStyle=INK;c.lineWidth=r*.02;for(const d of[-1,1]){c.beginPath();c.moveTo(0,-r*.03);c.quadraticCurveTo(d*r*.12,-r*.1,d*r*.22,0);c.quadraticCurveTo(d*r*.3,r*.05,d*r*.36,-r*.07);c.quadraticCurveTo(d*r*.35,r*.13,d*r*.18,r*.1);c.quadraticCurveTo(d*r*.06,r*.09,0,r*.03);c.fill();c.stroke()}c.restore()}
export function cara(x,y,r,t,id,o={}){c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);ojos(r,t,id,o);if(!o.sinboca)boca(r,t,id,o);c.restore()}
// cuerpo: bandera + volumen (se pinta una vez por pais)
const CU={};const cuerpo=f=>{if(CU[f])return CU[f];const n=720,k=createCanvas(n,n),z=k.getContext('2d'),R=n*.46,q=(x,y,r0,r1,...s)=>{const g=z.createRadialGradient(x*R,y*R,r0*R,x*R*.4,y*R*.4,r1*R);s.forEach(([a,b])=>g.addColorStop(a,b));z.fillStyle=g;z.fillRect(-R,-R,2*R,2*R)};z.translate(n/2,n/2);z.save();z.beginPath();z.arc(0,0,R,0,TAU);z.clip();z.drawImage(IM['b_'+f],-R,-R,2*R,2*R);
 q(-.4,-.5,.1,1.25,[0,'rgba(255,255,255,.34)'],[.42,'rgba(255,255,255,0)'],[.7,'rgba(10,18,50,.1)'],[1,'rgba(8,12,44,.62)']);
 z.globalCompositeOperation='lighter';z.lineWidth=R*.05;z.strokeStyle='rgba(150,190,255,.34)';z.beginPath();z.arc(0,0,R*.93,.12,1.25);z.stroke();z.globalCompositeOperation='source-over';
 z.save();z.rotate(-.72);z.filter='none';for(const[a,b,o]of[[.3,.13,.16],[.25,.1,.22],[.19,.07,.38]]){z.fillStyle=`rgba(255,255,255,${o})`;z.beginPath();z.ellipse(0,-R*.77,R*a,R*b,0,0,TAU);z.fill()}z.restore();z.fillStyle='rgba(255,255,255,.6)';z.beginPath();z.arc(-R*.8,-R*.2,R*.035,0,TAU);z.fill();z.restore();
 z.beginPath();z.arc(0,0,R,0,TAU);z.lineWidth=R*.08;z.strokeStyle=INK;z.stroke();return CU[f]={k,e:n/2/R}};
// guante con dedos
export function guante(x,y,r,d,a=0,ab=0){c.save();c.translate(x,y);c.rotate(a);c.scale(d,1);const q=r*.17;if(r<34){c.beginPath();c.arc(0,0,q*1.1,0,TAU);c.fillStyle='#fff';c.fill();c.lineWidth=r*.055;c.strokeStyle=INK;c.stroke();c.restore();return}
 const D=[[-.62,-.86,.42],[.06,-1.12,.44],[.7,-.86,.4]].map(([u,v,w])=>[u*(1+ab*.45),v*(1+ab*.34),w]),forma=()=>{c.beginPath();c.arc(0,0,q,0,TAU);for(const[u,v,w]of D){c.moveTo(u*q*.55,v*q*.4);c.lineTo(u*q,v*q);c.moveTo(u*q+w*q,v*q);c.arc(u*q,v*q,w*q,0,TAU)}c.moveTo(-q*.6,0);c.lineTo(-q*(1.15+ab*.3),-q*(.05+ab*.25));c.moveTo(-q*(1.15+ab*.3)+q*.36,-q*(.05+ab*.25));c.arc(-q*(1.15+ab*.3),-q*(.05+ab*.25),q*.36,0,TAU)};c.lineCap=c.lineJoin='round';
 forma();c.strokeStyle=INK;c.lineWidth=q*.86+r*.1;const rel=(w,f)=>{c.lineWidth=w;c.strokeStyle=f;for(const[u,v]of D){c.beginPath();c.moveTo(u*q*.55,v*q*.4);c.lineTo(u*q,v*q);c.stroke()}c.beginPath();c.moveTo(-q*.5,q*.1);c.lineTo(-q*(1.15+ab*.3),-q*(.05+ab*.25));c.stroke()};rel(q*.84+r*.1,INK);c.beginPath();c.arc(0,0,q+r*.05,0,TAU);c.fillStyle=INK;c.fill();rel(q*.84,'#fff');const g=c.createLinearGradient(-q,-q,q,q*1.2);g.addColorStop(0,'#fff');g.addColorStop(1,'#c9d5ea');c.beginPath();c.arc(0,0,q,0,TAU);c.fillStyle=g;c.fill();
 c.strokeStyle='rgba(21,32,46,.55)';c.lineWidth=r*.022;for(const u of[-.28,.36]){c.beginPath();c.moveTo(u*q,-q*.5);c.lineTo(u*q*1.25,-q*.95);c.stroke()}
 c.beginPath();c.ellipse(0,q*1.02,q*.78,q*.34,0,0,TAU);c.fillStyle='#eef3fb';c.fill();c.lineWidth=r*.045;c.strokeStyle=INK;c.stroke();c.restore()}
// envolvente suave de "esta hablando" para manos y cuerpo (sin saltos)
export const voz={L:null};const habS=(id,t)=>{if(!voz.L)return 0;let k=0;for(const l of voz.L)if(l.q==id&&t>l.a-.4&&t<l.b+.5)k=Math.max(k,ss(t,l.a-.3,l.a+.12)*(1-ss(t,l.b-.05,l.b+.4)));return k};
// ---- countryball con guantes, sombrero y volumen
export function ball(id,x,y,r,t,o={}){const{k=1,m='normal',talk=0,acc=null,gor=null,mano=null,mano2=null,h=1,rot=0,sombra=1,lados=1,flag=id}=o;if(k<=.01||r*k<2)return;const hb='talk'in o?habS(id,t):0,v=mov(id,t,h);c.save();c.translate(x,y+r*(1-k));c.scale(k,k);
 if(sombra){const g=c.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,'rgba(4,12,30,.5)');g.addColorStop(.6,'rgba(4,12,30,.3)');g.addColorStop(1,'rgba(4,12,30,0)');c.save();c.translate(v.x*r*.6,r*1.02);c.scale(1.08+v.y*.9,.19);c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.restore()}
 c.translate(v.x*r,v.y*r);c.translate(0,r);c.scale(2-v.q,v.q);c.translate(0,-r);
 const alz=(m=='miedo'||m=='sorpresa'?.55:0)+(o.arriba?.75:0),hv=d=>{const a=mix(S2(t*2.2+d)*.11,.16+S2(t*6.5+d*1.4)*.24,hb);return[d*r*(1.17+.05*S2(t*3+d)),r*(.24-a-alz)]};
 if(lados&&!(r<16))for(const d of[-1,1]){const[a,b]=hv(d);guante(a,b,r,d,d*(.16+S2(t*3.1+d)*.14*(1+hb)+(alz>.5?.22*S2(t*7+d):0)),cl(alz*1.2+hb*.5))}
 c.rotate(v.r+rot);const B=cuerpo(flag),R=r*B.e;c.drawImage(B.k,-R,-R,2*R,2*R);
 cara(0,0,r,t,id,o);if(bigote[id]&&r>26)mostacho(r,t);
 if(m=='miedo'&&r>20){for(let i=0;i<2;i++){const u=(t*1.1+i*.5)%1;c.save();c.globalAlpha*=S2(u*Math.PI);c.fillStyle='#9fdcff';c.strokeStyle=INK;c.lineWidth=r*.03;const X=(i?1:-1)*r*.8,Y=-r*.55+u*r*.7;c.beginPath();c.moveTo(X,Y-r*.15);c.quadraticCurveTo(X+r*.1,Y,X,Y+r*.07);c.quadraticCurveTo(X-r*.1,Y,X,Y-r*.15);c.fill();c.stroke();c.restore()}}
 const gi=S2(t*2.4+r)*.018-v.y*.25;if(gor&&gor[0]!='gorroMX')ic(gor[0],(gor[2]||0)*r,-r*(gor[3]??1.05),r*(gor[1]||1.1),{rot:(gor[4]||0)+gi});else if(gor!==false&&r>24&&!(id=='mx'&&!gor&&!lados)){const g=gorroPNG(gor?'mx':flag==id?id:flag);if(g){const[z,dx,dy,ro]=gorroDe(gor?'mx':flag==id?id:flag);c.save();c.translate(dx*r,-r*dy+v.y*r*.12);c.rotate(ro+gi);c.drawImage(g,-z*r/2,-z*r/2,z*r,z*r);c.restore()}}
 if(acc)ic(acc[0],(acc[2]||0)*r,(acc[3]||0)*r,r*(acc[1]||1));
 c.restore();
 if(mano||mano2){c.save();c.translate(x,y+r*(1-k));c.scale(k,k);c.translate(v.x*r,v.y*r);if(mano){const[a,b]=hv(1);ic(mano[0],a+r*.12,b-r*.15,r*(mano[1]||.9),{rot:(mano[2]||0)+S2(t*3)*.08});if(r>50){const[a2,b2]=hv(1);c.beginPath();for(const q of[-.1,0,.1]){c.moveTo(a2+r*(q+.05),b2+r*.02);c.arc(a2+r*q,b2+r*.02,r*.055,0,TAU)}c.fillStyle='#fff';c.fill();c.lineWidth=r*.03;c.strokeStyle=INK;c.stroke()}}if(mano2){const[a,b]=hv(-1);ic(mano2[0],a-r*.12,b-r*.15,r*(mano2[1]||.9),{rot:(mano2[2]||0)-S2(t*2.7)*.08})}c.restore()}
 if(m=='dormido'){for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;txt('Z',x+r*(.7+u*.8)*k,y-r*(.9+u*1.2)*k,r*(.25+.35*u),{rot:.2,a:S2(u*Math.PI)})}}}
// ---- bocadillo
const wrap=(s,z,mw)=>{const w=s.split(' '),o=[];let l='';for(const x of w){const n=l?l+' '+x:x;if(an(n,z)>mw&&l){o.push(l);l=x}else l=n}o.push(l);return o};
export function bocad(s,x,y,{k=1,z=46,mw=560,vis=1e9,lado=0,col=INK,f='#fff',grito=false}={}){if(k<=.01)return;const L=wrap(s,z,mw),w=Math.max(...L.map(l=>an(l,z)))+64,h=L.length*z*1.12+42;let bx=x-w/2+lado*w*.32,by=y-h-54;const px=x,py=y;bx=cl(bx,30,(bocad.dr||W-30)-w);if(by<(bocad.top||60))by=bocad.top||60;if(bocad.hud&&by<230&&bx<545)bx=545;
 c.save();c.translate(px,py);c.scale(k,k);c.translate(-px,-py);const tx=cl(px,bx+60,bx+w-60);
 const forma=()=>{c.beginPath();if(grito){const n=26,cx=bx+w/2,cy=by+h/2;for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU,q=i%2?1:1.16+hs(i)*.1;const X=cx+Math.cos(a)*w*.6*q,Y=cy+S2(a)*h*.62*q;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath()}else c.roundRect(bx,by,w,h,34)};
 const cola=()=>{c.beginPath();c.moveTo(tx-26,by+h-6);c.quadraticCurveTo(tx-10,by+h+20,px,py-4);c.quadraticCurveTo(tx+14,by+h+14,tx+24,by+h-6)};
 c.fillStyle='rgba(8,16,30,.3)';c.save();c.translate(5,10);forma();c.fill();c.restore();c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;forma();c.stroke();if(py>by+h){cola();c.stroke()}c.fillStyle=f;forma();c.fill();if(py>by+h){cola();c.fill()}
 c.font=`${z}px Lil`;c.textAlign='left';c.textBaseline='middle';let n=0;L.forEach((l,i)=>{let X=bx+w/2-an(l,z)/2;for(const p of l.split(' ')){const u=vis-n++;if(u>0){c.fillStyle=col;const q=cl(u*2);c.save();c.globalAlpha*=q;c.fillText(p,X,by+21+z*.6+i*z*1.12+(1-q)*10);c.restore()}X+=an(p+' ',z)}});c.restore()}
// ---- camara: muelle criticamente amortiguado sobre objetivos -> sin tirones
export function pista(ks,N,rig=3.6){ // ks: [t,x,y,w]
 ks=[...ks].sort((a,b)=>a[0]-b[0]);const o=new Float64Array(N*3);let i=0,x=ks[0][1],y=ks[0][2],z=Math.log(ks[0][3]),vx=0,vy=0,vz=0,dt=1/FPS;
 // doble filtro: objetivo suavizado (evita arranques secos) y muelle
 let ax=x,ay=y,az=z;
 for(let f=0;f<N;f++){const t=f*dt;while(i+1<ks.length&&ks[i+1][0]<=t){i++;if(ks[i][4]=='corte'){x=ax=ks[i][1];y=ay=ks[i][2];z=az=Math.log(ks[i][3]);vx=vy=vz=0}}
  const k=ks[i],q=1-Math.exp(-dt*7);ax+=(k[1]-ax)*q;ay+=(k[2]-ay)*q;az+=(Math.log(k[3])-az)*q;const w=k[5]||rig;
  vx+=(w*w*(ax-x)-2*w*vx)*dt;vy+=(w*w*(ay-y)-2*w*vy)*dt;vz+=(w*w*(az-z)-2*w*vz)*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;
  const W_=Math.exp(z);o[f*3]=x+W_*.004*S2(t*.42);o[f*3+1]=y+W_*.003*S2(t*.5+1);o[f*3+2]=W_*(1+.008*S2(t*.33))}
 return o}
// una camara por tramo visible: cada vez que el mapa vuelve, ya esta colocada
export const P={x:0,u:0};export const esc={i:0,ini:-1,fin:1e9};export const suya=l=>l.a<esc.fin-.12&&l.b>esc.ini+.05;
export function tramo(K,A,B){const ks=[...K].sort((a,b)=>a[0]-b[0]);let b=ks[0];for(const k of ks)if(k[0]<=A+.3)b=k;const sig=ks.find(k=>k[0]>A+.3&&k[0]<A+1.1);if(sig)b=sig;const dt=A-1,L=[[0,b[1],b[2],b[3]*1.07],[.9,b[1],b[2],b[3]]];for(const k of ks)if(k[0]>Math.max(A+.3,b[0])&&k[0]<B+.1)L.push([k[0]-dt,k[1],k[2],k[3],0,k[5]]);const N=Math.ceil((B-A+3)*FPS),o=pista(L,N,3.1);return t=>{const f=cl(Math.round((t-dt)*FPS),0,N-1);return[o[f*3],o[f*3+1],o[f*3+2]]}}
// ---- mapa
export class Mapa{constructor(n){const g=J(`data/geo_${n}.json`);this.g=g.c;this.O=g.O;this.A=g.A;this.n=n;this.P={};this.cam=[0,0,5000];this.capas=[]}
 async carga(l){for(const k of l){await carga({['m_'+k]:`assets/map_${k}.jpg`});this.capas.push({k,b:J(`data/rel_${k}.json`),im:IM['m_'+k]})}}
 path(k){if(!this.P[k]){const p=new Path2D();for(const pol of this.g[k].p)for(const h of pol){h.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath()}this.P[k]=p}return this.P[k]}
 km(lo,la){const R=6371.0088,f0=this.A*Math.PI/180,l=(lo-this.O)*Math.PI/180,p=la*Math.PI/180,d=1+Math.sin(f0)*Math.sin(p)+Math.cos(f0)*Math.cos(p)*Math.cos(l),k=Math.sqrt(2/d)*R;return[k*Math.cos(p)*Math.sin(l),-k*(Math.cos(f0)*Math.sin(p)-Math.sin(f0)*Math.cos(p)*Math.cos(l))]}
 get S(){return W/this.cam[2]}
 px([x,y]){const s=this.S;return[(x-this.cam[0])*s+W/2,(y-this.cam[1])*s+H/2]}
 pl(lo,la){return this.px(this.km(lo,la))}
 en(fn){const s=this.S;c.save();c.translate(W/2,H/2);c.scale(s,s);c.translate(-this.cam[0],-this.cam[1]);fn(s);c.restore()}
 fondo(t){c.fillStyle='#2c6892';c.fillRect(0,0,W,H);const s=this.S;for(const q of this.capas){const[X,Y,w,h]=q.b,K=q.im.width/w;const a=q.k.endsWith('w')?1:ss(s,K*.16,K*.36);if(a<=0)continue;const[x0,y0]=this.px([X,Y]),x1=x0+w*s,y1=y0+h*s;if(x1<0||y1<0||x0>W||y0>H)continue;
   // recorte de origen: solo lo visible
   const sx=Math.max(0,-x0/s*K),sy=Math.max(0,-y0/s*K),sw=Math.min(q.im.width-sx,(W-Math.max(0,x0))/s*K+2),sh=Math.min(q.im.height-sy,(H-Math.max(0,y0))/s*K+2);
   if(a<1)c.globalAlpha=a;c.drawImage(q.im,sx,sy,sw,sh,x0+sx/K*s,y0+sy/K*s,sw/K*s,sh/K*s);c.globalAlpha=1}
  // olas
  this.olas(t)}
 olas(t){const s=this.S,st=Math.pow(2,Math.round(Math.log2(260/s)));c.save();c.strokeStyle='rgba(255,255,255,.34)';c.lineCap='round';const x0=this.cam[0]-W/2/s,y0=this.cam[1]-H/2/s;for(let i=Math.floor(x0/st);i*st<x0+W/s+st;i++)for(let j=Math.floor(y0/st);j*st<y0+H/s+st;j++){const h=hs(i*17.3+j*91.7);if(h<.45)continue;const X=(i+hs(i+j*3.1))*st,Y=(j+hs(j+i*5.7))*st;if(this.tierra(X,Y))continue;const[a,b]=this.px([X,Y]),u=(t*.22+h*5)%1,e=S2(u*Math.PI);c.globalAlpha=e*.75;c.lineWidth=3;const l=17+h*12;c.beginPath();c.moveTo(a-l+u*22,b);c.quadraticCurveTo(a-l/2+u*22,b-7,a+u*22,b);c.quadraticCurveTo(a+l/2+u*22,b-7,a+l+u*22,b);c.stroke()}c.restore()}
 tierra(x,y){if(!this.T){const n=1500,q=createCanvas(n,n),z=q.getContext('2d');z.scale(.1,.1);z.translate(7500,7500);z.fillStyle='#fff';z.strokeStyle='#fff';z.lineWidth=55;for(const k in this.g){const p=this.path(k);z.fill(p);z.stroke(p)}const d=z.getImageData(0,0,n,n).data;this.T=new Uint8Array(n*n);for(let i=0;i<n*n;i++)this.T[i]=d[i*4+3]>60}const i=Math.floor((x+7500)*.1),j=Math.floor((y+7500)*.1);return i<0||j<0||i>=1500||j>=1500||this.T[j*1500+i]}
 ojos(t,{fuera=[],mood={},look=null,min=26,max=92,solo=null}={}){const s=this.S;for(const k in this.g){const i=iso(k);if(fuera.includes(i)||(solo&&!solo.includes(i)))continue;const q=this.g[k],r=Math.min(q.r*s*.5,max);if(r<min*.62)continue;const[x,y]=this.px(q.c);if(x<-r||y<-r||x>W+r||y>H+r)continue;const v=mov(i,t),a=ss(r,min*.62,min);let l=[0,0];if(look){const d=Math.hypot(look[0]-x,look[1]-y)||1;l=[(look[0]-x)/d,(look[1]-y)/d]}c.save();c.globalAlpha*=a;cara(x+v.x*r,y+v.y*r*1.3,r,t,i,{m:mood[i]||'normal',look:l,rot:v.r*.7});c.restore()}}
}

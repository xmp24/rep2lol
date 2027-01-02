// EL HINCHA: bolita que pregunta al final y que, al volver a empezar, es la que salta y pulsa su boton. Une el ultimo fotograma con el primero.
import {W,TAU,clamp,lerp,seg,eo,eio,back,cara,bola,pum,humo,icon,txt,sombra,BRILLO,YEL} from './lib.mjs';
/** c pais, b boton(es) que pulsa, o objeto que lleva */
export const AS={mxar:{c:'mx',b:['like'],o:'taco'},cove:{c:'co',b:['like'],o:'cheese-wedge'},clpe:{c:'cl',b:['like'],o:'sponge'},arbr:{c:'uy',b:['like','com'],o:'soccer-ball'},boec:{x:835,c:'bo',b:['like'],o:'dizzy'},gtsv:{c:'gt',b:['like'],o:'red-heart'},inus:{c:'in',b:['like'],o:'popcorn'},idin:{c:'in',b:['com'],o:'hot-pepper'},defr:{c:'fr',b:['com'],o:'baguette-bread'},plit:{c:'it',b:['com'],o:'pineapple'},itde:{c:'it',b:['like'],o:'sponge'}};
const QS=[[0,-112,-236,112],[1,112,-250,136],[2,-6,-330,96]],Y0=1440,R=126,BX={like:262,com:818},BY=640;
export function hincha(x,q,cu){const a=AS[q.k];if(!a)return;const X0=a.x||540;const t=q.t,tq=cu.tq,V=.42,b0=a.b[0],t1=cu[b0],t2=a.b[1]?cu[a.b[1]]:null;
 const pinta=(X,Y,o)=>bola(q,x,{c:a.c,x:X,y:Y,r:R,...o});
 // --- pregunta
 if(t>tq-.32){const e=clamp((t-tq+.32)/.34),X=X0,cae=seg(t,7.72,8);let Y=lerp(2080,Y0,back(e)),sy=1,sx=1,rot=0;
  if(e>=1){const b=Math.abs(Math.sin((t-tq)*TAU*1.15));Y-=b*34*(1-cae);rot=.1*Math.sin((t-tq)*TAU*1.15)*(1-cae);sy=1-.2*eo(cae);sx=1+.14*eo(cae)}
  sombra(x,X,Y0+R*.95,R*1.05);
  // halo para que se lea sobre la escena
  x.save();x.globalAlpha=.5*e;x.translate(X,Y);x.fillStyle='#fff6b0';for(let i=0;i<12;i++){const g=i/12*TAU+t*.785398*1;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(g)*225,Math.sin(g)*225);x.lineTo(Math.cos(g+.26)*225,Math.sin(g+.26)*225);x.fill()}x.restore();
  const du=t<tq+.7?1:0;pinta(X,Y,{rot,sx,sy,cara:cara(q,{w:[[1,'scared'],[2*du,'shock'],[3*cae,'happy']],gy:-.35*cae,sem:31,hab:t>tq&&t<(cu.fin||7.8)?1:0})});
  for(const[i,dx,dy,s] of QS){const u=t-tq-.12-i*.14;if(u>0)txt(x,'?',X+dx,Y0+dy-14*Math.abs(Math.sin(t*6.283185+i)),s*back(clamp(u/.18))*(1+.12*Math.sin(t*12.56637+i)),{fill:i%2?YEL:'#fff',sw:.24})}
  const p=back(clamp((t-tq)/.25));if(t>tq)icon(x,a.o,X+178,Y0+66-10*Math.abs(Math.sin(t*6.283185)),118*p,.2*Math.sin(t*6.283185));
  return}
 // --- respuesta: sale disparado en t=0
 const fin=(t2??t1)+.75;if(t>fin)return;
 if(t<.5){const u=t/.5;if(t<.15){x.save();x.globalAlpha=.5*(1-t/.15);x.translate(X0,Y0);x.fillStyle='#fff6b0';for(let i=0;i<12;i++){const g=i/12*TAU+t*.785398;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(g)*225,Math.sin(g)*225);x.lineTo(Math.cos(g+.26)*225,Math.sin(g+.26)*225);x.fill()}x.restore()}x.save();x.globalAlpha=(1-u)*.9;x.lineWidth=46*(1-u)+4;x.strokeStyle='#fff6b0';x.beginPath();x.arc(X0,Y0,R+eo(u)*620,0,TAU);x.stroke();x.restore();pum(x,X0,Y0+40,t,1.9,['#ffd42e','#fff'],7);
  for(const[i,dx,dy,s] of QS){const e=eo(u);txt(x,i==1?'!':'?',X0+dx*(1+2.2*e),Y0+dy*(1+2.4*e),Math.max(1,s*(1-u)),{fill:i%2?YEL:'#fff',sw:.24})}
  icon(x,a.o,X0+178+300*u,Y0+66-520*u+760*u*u,118*(1-u*.5),u*7)}
 const s1=Math.max(.36,t1-V);
 if(t<s1){const n=Math.max(1,Math.round(s1/.5)),h=s1/n,i=Math.floor(t/h),u=(t-i*h)/h,Y=Y0-Math.sin(u*Math.PI)*(i?150:330),gr=seg(t,0,.12);sombra(x,X0,Y0+R*.95,R*(1-.3*Math.sin(u*Math.PI)));return pinta(X0,Y,{cen:1,rot:i?.12*Math.sin(u*TAU):eio(u)*TAU,sy:lerp(.8,1.08,gr)-(u>.9?.1*(u-.9)/.1:0),sx:lerp(1.14,.96,gr),cara:cara(q,{w:[[1,'laugh']],sem:31})})}
 const vuelo=(ax,ay,bx,by,u,alt,gi)=>pinta(lerp(ax,bx,u),lerp(ay,by,u)-Math.sin(u*Math.PI)*alt,{cen:1,rot:gi*u*TAU,sy:1.1,sx:.94,cara:cara(q,{w:[[1,'laugh'],[1,'furious']],sem:31})});
 if(t<t1)return vuelo(X0,Y0,BX[b0],BY,eio((t-s1)/(t1-s1))*.5+.5*(t-s1)/(t1-s1),120,BX[b0]<540?-1:1);
 pum(x,BX[b0],BY-20,t-t1,1.3,['#fff','#ffd42e'],3);
 if(t2&&t<t2){const w=(t-t1)/(t2-t1);return vuelo(BX[b0],BY,BX[a.b[1]],BY,w,-420,2)}
 const tt=t2??t1,bb=a.b.at(-1);if(t2)pum(x,BX[bb],BY-20,t-t2,1.3,['#fff','#ffd42e'],5);
 const u=(t-tt)/.75,X=BX[bb]+(bb=='like'?1:-1)*300*u;pinta(X,BY+lerp(0,1550,u*u)-Math.sin(u*Math.PI)*260,{cen:1,rot:(bb=='like'?1:-1)*u*TAU*1.5,cara:cara(q,{w:[[1,'laugh']],sem:31})})}

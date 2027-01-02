# mezcla en BUCLE de 8 s (4 compases a 120): musica recortada a compases + percusion propia por region + efectos circulares + voz. -14 LUFS, pico -1
import json,subprocess as S,numpy as np,soundfile as sf,pyloudnorm as pn,os,warnings,sys
from scipy.signal import butter,sosfilt
from scipy.ndimage import maximum_filter1d,uniform_filter1d
from cfg import S as C
warnings.filterwarnings('ignore');SR=48000;L=8;n=L*SR;db=lambda v:10**(v/20);M=[m for m in json.load(open('musica2.json')) if m[0]==8];PI={os.path.basename(f):f for f in open('pistas2.txt').read().split('\n') if f}
ALIAS={'Pixel Peeker Polka':'Kevin MacLeod - 08 - Pixel Peeker Polka - slower.mp3'}
G=json.loads(S.run(['node','main.mjs','golpes'],capture_output=True,text=True,check=True).stdout);SF='/home/claude/frb/nv/sfx/';OUT='/dev/shm/shv/au';os.makedirs(OUT,exist_ok=True);cs={};rg=np.random.default_rng(7)
def ef(nm,ton=1,dur=None):
    k=(nm,ton,dur)
    if k not in cs:
        y,r=sf.read(SF+nm+'.flac',dtype='float32');y=y.mean(1) if y.ndim>1 else y
        i=np.arange(0,len(y)-1,r/SR*ton);y=np.interp(i,np.arange(len(y)),y).astype(np.float32);a=np.where(np.abs(y)>.02*np.abs(y).max())[0][0];y=y[max(0,a-60):]
        if dur:y=y[:int(dur*SR)].copy();f=min(len(y),int(.12*SR));y[-f:]*=np.linspace(1,0,f)
        cs[k]=y/np.abs(y).max()
    return cs[k]
# --- percusion sintetizada
T=lambda d:np.arange(int(d*SR))/SR
def fil(y,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),y)
def kick(f0=130,f1=48,d=.26):t=T(d);return np.sin(2*np.pi*(f1*t+(f0-f1)*.03*(1-np.exp(-t/.03))))*np.exp(-t/.085)
def palma():t=T(.16);e=sum(np.exp(-np.maximum(0,t-o)/.012)*(t>=o) for o in(0,.011,.022))+.5*np.exp(-t/.05);y=fil(rg.standard_normal(len(t)),900,3800)*e;return y/np.abs(y).max()
def shk(d=.05,a=5000):t=T(d);y=fil(rg.standard_normal(len(t)),a,13000)*np.minimum(1,t/.006)*np.exp(-t/(d/3));return y/np.abs(y).max()
def conga(f):t=T(.24);return np.sin(2*np.pi*f*t*(1+.06*np.exp(-t/.02)))*np.exp(-t/.07)+.15*shk(.24,1500)*np.exp(-t/.006)
def pand():t=T(.13);y=sum(np.sin(2*np.pi*f*t+i) for i,f in enumerate((5200,6700,8100,9700)))*np.exp(-t/.035)+1.2*fil(rg.standard_normal(len(t)),6000,14000)*np.exp(-t/.03);return y/np.abs(y).max()
# patrones de 16 semicorcheas: nombre -> [(sonido, pasos, db)]
PAT={'cumbia':[(kick(),[0,8],0),(kick(),[6,14],-5),(palma(),[4,12],-9),(shk(.09),[0,4,8,12],-15),(shk(),[2,3,6,7,10,11,14,15],-19),(conga(300),[3,11],-10),(conga(215),[6,7,14],-9)],
'dembow':[(kick(),[0,4,8,12],0),(palma(),[3,6,11,14],-7),(shk(),list(range(0,16,2)),-19),(conga(260),[7,15],-13)],
'polca':[(kick(),[0,4,8,12],-1),(palma(),[2,6,10,14],-10),(pand(),[2,6,10,14],-18),(pand(),[7,15],-22)],
'dhol':[(kick(150,62,.3),[0,6,8],0),(kick(170,75,.2),[3,11,14],-5),(conga(420),[2,4,5,10,12,13],-12),(palma(),[4,12],-9),(shk(),list(range(0,16,2)),-21)],
'marcha':[(kick(),[0,4,8,12],0),(palma(),[4,12],-7),(shk(),list(range(2,16,4)),-16),(pand(),[6,14],-22)]}
RIT=dict(a1='cumbia',a2='polca',a3='dhol',mxar='polca',cove='cumbia',clpe='marcha',arbr='dembow',boec='marcha',gtsv='dembow',inus='dhol',idin='dhol',defr='polca',plit='polca',itde='marcha')
def perc(k):
    X=np.zeros((n,2),np.float32)
    def p(y,t,d,pan=0):
        i=(np.arange(len(y))+round(t*SR))%n;np.add.at(X[:,0],i,(y*db(d)*(1-.3*pan)).astype(np.float32));np.add.at(X[:,1],i,(y*db(d)*(1+.3*pan)).astype(np.float32))
    for b in range(4):
        for j,(y,pa,d) in enumerate(PAT[RIT[k]]):
            for s in pa:p(y,b*2+s*.125,d-(1.5 if (s+b)%3==1 else 0),[0,0,.6,-.6,.4,-.4,.2][j%7])
    # redoble que empuja hacia la vuelta
    for i,s in enumerate((12,13,14,15)):p(conga([240,270,310,360][i]),6+s*.125,-9+i*1.5,.3)
    return X
INFM={}
def musica(k,c):
    q=ALIAS.get(c['mus'],c['mus']).lower();r=[m for m in M if m[1].lower()==q or m[1].lower()==q+'.mp3'][0];s,P=r[5],r[6]
    y=np.frombuffer(S.run(['ffmpeg','-v','error','-ss',str(max(0,s-1)),'-i',PI[r[1]],'-t',str(P+3),'-af',f'aresample=48000,atempo={P/L:.6f}','-ac','2','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
    a=round(min(1,s)*L/P*SR);w=2400;x=y[a-w:a].mean(1);best=max(range(-900,901,3),key=lambda d:float((x*y[a+n+d-w:a+n+d].mean(1)).sum()/(np.linalg.norm(y[a+n+d-w:a+n+d].mean(1))+1e-9)))
    z=y[a:a+n+best].copy()
    if best:z=np.stack([np.interp(np.linspace(0,len(z)-1,n),np.arange(len(z)),z[:,j]) for j in(0,1)],1).astype(np.float32)
    f=np.linspace(0,1,w)[:,None];z[-w:]=z[-w:]*np.cos(f*np.pi/2)+y[a-w:a]*np.sin(f*np.pi/2)
    # cuadra los golpes de la pista con la rejilla de 0,25 s girando el bucle
    h=240;e=uniform_filter1d((z.mean(1).reshape(-1,h)**2).mean(1),3,mode='wrap');o=np.maximum(0,np.log(e+1e-6)-np.roll(np.log(e+1e-6),2));B=[o[(np.arange(0,1600,50)+d)%1600].mean()+.6*o[(np.arange(0,1600,100)+d)%1600].mean() for d in range(-25,25)];d=int(np.argmax(B))-25
    z=np.roll(z,-d*h,0);INFM[k]=dict(pista=r[1],ini=s,dur=P,estira=round(P/L,3),giro_ms=d*5,pulso=round(B[d+25]/np.mean(B),2));return z
PT={'A':[('pop_in',-15,1),('crowd_ooh',-29,1)],'ring':[('impact_punch',-13,1)],'comida':[('mud_squelch',-14,1),('whoosh_fast',-24,1.1)],'futbol':[('volley_bump',-12,1)],'pan':[('baton_slap',-13,1)],'arepa':[('boing',-15,1),('impact_punch',-17,1)],'llamas':[('whoosh_passby',-19,1),('pop_in',-17,.8)],'baile':[('whoosh_fast',-19,1),('trophy_shine',-24,1)],'pulso':[('impact_big',-16,1)],'chile':[('whoosh_heavy',-14,1)],'espagueti':[('rope_strain',-20,1),('whoosh_fast',-23,.9)],'coches':[('impact_punch',-14,.8),('whoosh_passby',-19,1)]}
AMB={'ring':'amb_stadium','futbol':'amb_stadium','pulso':'amb_gym','A':'amb_gym'}
mt=pn.Meter(SR,block_size=.4);INF={};lu=lambda y:mt.integrated_loudness(np.tile(y,(2,1)))
AsK={'arbr':['like','com'],'idin':['com'],'defr':['com'],'plit':['com']}
for k,c in C.items():
    g=G[k];q=g['cu'];X=np.zeros((n,2),np.float32)
    def pon(nm,t,d,ton=1,dur=None,pan=0):
        y=ef(nm,ton,dur)*db(d);i=(np.arange(len(y))+round(t*SR))%n;p=.5+.28*pan;np.add.at(X[:,0],i,y*np.sqrt(1-p)*1.414);np.add.at(X[:,1],i,y*np.sqrt(p)*1.414)
    for j,(t,l) in enumerate(g['h']):
        for nm,d,to in PT[g['e']]:pon(nm,t,d,to*[1,1.08,.94,1.04][j%4],.9,l*-.6 if g['e']!='A' else 0)
    if g['e']=='A':
        pon('crowd_gasp',7.5,-24,1,.5);pon('whoosh_fast',7.72,-21);pon('crowd_cheer',0,-25,1,2.2);pon('trophy_shine',7.5,-24)
    else:
        for b in('like','com'):pon('pop_in',q[b],-13,1.2 if b=='like' else .9);pon('trophy_shine',q[b]+.03,-22)
        pon('whoosh_fast',q['f']-.05,-22);pon('boing',q['tq']-.12,-21,1.2,.5);pon('pop_in',q['tq']+.12,-20,1.3);pon('rewind',7.42,-25,1.3,.5)
        pon('cartoon_pew',0,-24,1,.5)
        for b in AsK.get(k,['like']):pon('whoosh_fast',q[b]-.4,-21,1.15);pon('impact_punch',q[b],-16,1.15,.5)
        if g['e']=='llamas':pon('footsteps_run_loop',0,-24,1,4);pon('footsteps_run_loop',4,-24,1,4)
        if g['e']=='chile':
            for t in(0,2,4,6):pon('whoosh_heavy',t,-22,.7,1.9)
    # golpe de la vuelta: barrido que acaba justo en la union y golpe en 0
    pon('slowmo_whoosh',7.35,-25,1.4,.62);pon('impact_big',0,-17,1.1,.9)
    t_=np.arange(SR//2)/SR;z_=fil(rg.standard_normal(SR//2),500,7000)*(t_/.5)**2.2;z_[-400:]*=np.linspace(1,0,400);z_*=db(-15)/np.abs(z_).max();X[-SR//2:]+=z_[:,None].astype(np.float32)
    a=AMB.get(g['e'])
    if a:
        y=ef(a);f=SR//2
        if len(y)>n+f:z=y[f:f+n].copy();z[-f:]=z[-f:]*np.linspace(1,0,f)+y[:f]*np.linspace(0,1,f);z*=db(-36)/(np.sqrt((z**2).mean())+1e-9);X+=z[:,None]
    mu=musica(k,c);mu=mu*db(-30.5-lu(mu));pe=perc(k);pe=pe*db(-34-lu(pe));mu=mu+pe;mu=mu*db(-29.5-lu(mu))
    for l in [c['or_']]+c['ext']:
        v,_=sf.read(f'voz/m/{k}_{l}.wav',dtype='float32');v=v*db(-15-lu(v[:,None]));V=np.repeat(v[:,None],2,1)
        e=uniform_filter1d(np.abs(v),4800,mode='wrap');duck=(1-.58*np.clip(e/.05,0,1))[:,None];fx=.42 if k=='plit' else .62
        for sfx,m in(('',mu),('_sinmusica',0)):
            y=V+X*fx*duck+m*(1-.12*np.clip(e/.05,0,1))[:,None]
            for _ in range(3):
                y=y*db(-14-lu(y));p=np.abs(y)
                if p.max()>.86:h=maximum_filter1d(p.max(1),481,mode='wrap');y=y*uniform_filter1d(np.minimum(1,.86/h),481,mode='wrap')[:,None]
            sf.write(f'{OUT}/{k}_{l}{sfx}.wav',y.astype(np.float32),SR,subtype='PCM_24')
            if not sfx:
                d=np.abs(np.diff(np.concatenate([y,y[:2]]),axis=0)).max(1);r=lambda a,b:round(float(20*np.log10(np.sqrt((np.concatenate([y,y])[a:b]**2).mean())+1e-9)),1)
                INF[f'{k}_{l}']=dict(lufs=round(lu(y),1),pico=round(20*np.log10(np.abs(y).max()),1),salto=round(float(d[n-1]),4),salto_p99=round(float(np.percentile(d,99)),4),salto_max=round(float(d.max()),4),antes=r(n-4800,n),despues=r(n,n+4800))
json.dump(dict(pistas=INFM,mez=INF),open('au2.json','w'),ensure_ascii=False,indent=0,default=float)
for a,b in INFM.items():print(a,b)
for a,b in INF.items():print(a,*b.values())

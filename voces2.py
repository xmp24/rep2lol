# monta cada pista de voz de 8 s exactos en bucle: respuesta/gritos en 0, frase, y pregunta que acaba pegada al final -> voz/m/*.wav + cfg.json
import json,re,os,subprocess as S,numpy as np,soundfile as sf
from cfg import S as C
SR=48000;os.makedirs('voz/m',exist_ok=True);O={};AS=json.load(open('voz/asr.json'));AN=json.load(open('voz/asrn.json'))
def lee(f):return sf.read(f,dtype='float32')[0]
def env(y,h=480):return np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1))
def islas(y,gap=12,th=.012):
    a=np.where(env(y)>th)[0];g=np.split(a,np.where(np.diff(a)>gap)[0]+1);return [(x[0]/100,(x[-1]+1)/100) for x in g if len(x)>3]
def corta(y,a,b):
    a=max(0,a-.02);b=min(len(y)/SR,b+.05);z=y[int(a*SR):int(b*SR)].copy();f=int(.012*SR);z[:f]*=np.linspace(0,1,f);f=int(.04*SR);z[-f:]*=np.linspace(1,0,f);return z
def junta(y,I,sep=.09):# quita pausas largas entre islas
    R=[corta(y,*I[0])];
    for p,q in zip(I,I[1:]):R+=[np.zeros(int(min(sep,max(0,q[0]-p[1]-.07))*SR),np.float32),corta(y,*q)]
    return np.concatenate(R)
def tempo(z,t):
    if abs(t-1)<.005:return z
    r=S.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={t:.4f}','-f','f32le','-'],input=z.astype(np.float32).tobytes(),capture_output=True,check=True);return np.frombuffer(r.stdout,np.float32).copy()
def niv(z,r=.09):
    e=env(z);e=e[e>.02];return z*(r/np.sqrt((e**2).mean()))
def hueco(y,lo,hi):# mayor silencio entre lo y hi
    e=env(y);b=(0,0);i=int(lo*100)
    while i<int(hi*100):
        j=i
        while j<len(e) and e[j]<.014:j+=1
        if j-i>b[0]:b=(j-i,(i+j)/200)
        i=max(j,i)+1
    return b
NA_={'a2':'','a3':''}
for k,c in C.items():
    for l in [c['or_']]+c['ext']:
        vn=lee(f'voz/n/{k}_{l}.wav');In=islas(vn);vr=lee(f'voz/r/{k}_{l}.wav');D=len(vr)/SR;V=np.zeros(8*SR,np.float32);w=AS[f'/home/claude/shv/voz/r/{k}_{l}.wav']
        def pon(z,t):
            i=int(t*SR);assert i+len(z)<=8*SR,(k,l,t,len(z)/SR);V[i:i+len(z)]+=z
        if c['t']=='A':
            W=AN[f'/home/claude/shv/voz/n/{k}_{l}.wav'];first={'es':'Entonces' if 1 else '','en':'So','de':'Also','fr':'Alors','it':'Allora','pl':'To','pt':'Então','hi':'तो','id':'Jadi','nl':'Dus','tr':'peki','ja':'じゃあ','ko':'그럼','ar':'إذن','ru':'Так','th':'แล','vi':'Vậy','tl':'Kaya','ur':'تو'}[l]
            s=next(x[0] for x in W if x[2].strip().startswith(first));qi=next(i for i,x in enumerate(In) if x[0]>=s-.3)
            c1=corta(vn,*In[0]);c2=junta(vn,[x for x in In[1:qi-1] if x[0]<2.1],.07);a,b=In[qi-1]
            if b-a>.95:
                e=env(vn);p=int((b-.95)*100);q=int((b-.5)*100);a=(p+int(e[p:q].argmin()))/100
            c3=corta(vn,a,b);g,m=hueco(vr,D*.25,D*.72);mid=corta(vr,*[(x[0],y[1]) for x,y in [(next(i for i in islas(vr) if i[0]>=m-.02),islas(vr)[-1])]][0]);q=junta(vn,In[qi:],.1)
            c1,c2,c3=niv(c1,.1),niv(c2,.1),niv(c3,.1);mid,q=niv(mid),niv(q)
            t2=tempo(c2,max(1,min(1.3,len(c2)/SR/1.15)));p2=.02+max(.7,min(.85,len(c1)/SR-.1));p3=max(1.72,p2+len(t2)/SR-.14);ini=max(2.5,p3+len(c3)/SR+.02)
            T=7.95-ini;f=max(1,(len(mid)+len(q))/SR/(T-.08));
            if f>1:mid,q=tempo(mid,f),tempo(q,f)
            pq=7.95-len(q)/SR;pm=ini+max(0,(pq-ini-len(mid)/SR)*.3);pon(c1,.02);pon(t2,p2);pon(c3,p3);pon(mid,pm);pon(q,pq)
            cu=dict(t2=round(pm,3),tq=round(pq,3),fin=7.85);inf=(f'2a={p2:.2f} 3a={p3:.2f} mid={pm:.2f} q={pq:.2f} hueco={g/100:.2f}@{m:.2f}/{D:.2f} x{f:.2f} x2:{len(c2)/SR/(len(t2)/SR):.2f}')
        else:
            # quita la primera pregunta de la toma anterior
            Ir=islas(vr)
            if l=='es':
                n1=next(w[i+1][0] for i,x in enumerate(w) if '?' in x[2]);e=env(vr);a=int((n1-.3)*100);b=int((n1+.14)*100);ee=e[a:b];g,m=int((ee<.014).sum()),0
                j=a+int(np.where(ee<=max(.014,ee.min()*1.05))[0][-1]);ini=j/100+.02
            else:g,m=hueco(vr,.85,2.1);ini=next(i for i in Ir if i[0]>=m-.02)[0]
            li=niv(corta(vr,ini,Ir[-1][1]));q=niv(junta(vn,In,.16));f=max(1,(len(li)+len(q))/SR/7.84)
            if f>1:li,q=tempo(li,f),tempo(q,f)
            pq=7.95-len(q)/SR;d=0
            if l==c['or_']:
                W=[re.sub(r'\W','',x[2].lower()) for x in w];h=next(i for i,x in enumerate(W) if x.startswith('com'));tf=(w[h+1][0]-ini)/f+.02;so=pq-len(li)/SR
                if so>.6:
                    d=min(.5,(so-.3)/2);e=env(li);p=int((tf-.12)*100);j=(p+int(e[p:p+24].argmin()))/100;i=int((j+.005)*SR);li=np.concatenate([li[:i],np.zeros(int(d*SR),np.float32),li[i:]])
            if l!=c['or_']:pq=max(.03+len(li)/SR+.04,min(pq,O[k]['cu']['tq']))
            pon(li,.02);pon(q,pq);inf=f'corte={ini:.2f}(h{g/100:.2f}) frase={len(li)/SR:.2f} q={pq:.2f}+{len(q)/SR:.2f} x{f:.2f}'
            if l==c['or_']:
                W=[re.sub(r'\W','',x[2].lower()) for x in w];T=lambda i:round(max(0,(w[i][0]-ini)/f)+.03,3);qq=next(i for i,x in enumerate(w) if '?' in x[2]);gg=next(i for i,x in enumerate(W) if x=='like');h=next(i for i,x in enumerate(W) if x.startswith('com'))
                cu=dict(n1=0,like=T(gg),n2=T(gg+1),com=T(h),f=round(T(h+1)+d,3),tq=round(pq,3),fin=round(pq+len(q)/SR,2));inf+=' '+json.dumps(cu)
        sf.write(f'voz/m/{k}_{l}.wav',V,SR);print(k,l,inf)
        if l==c['or_']:O[k]={**{a:b for a,b in c.items() if a!='ext'},'cu':cu}
json.dump(O,open('cfg.json','w'),ensure_ascii=False)

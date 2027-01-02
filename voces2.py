import json,re,numpy as np,soundfile as sf,warnings,subprocess as S,sys,os
warnings.filterwarnings('ignore');import corta2 as c,pyloudnorm as pn,librosa
SR=48000;G=json.load(open('lin.json'));c.L={g['id']:g for g in G};VJ=json.load(open('voz/viejas.json'));J1=json.load(open('voz/cortes_v1.json'));J={};m=pn.Meter(SR,block_size=.4)
def niv(z,v0,v1,ob):
    v=z[int(v0*SR):int(v1*SR)];l=m.integrated_loudness(np.tile(v,int(np.ceil(3*max(len(v),SR//2)/max(1,len(v))))));z=z*10**((ob-l)/20);return np.where(np.abs(z)>.7,np.sign(z)*(.7+.25*np.tanh((np.abs(z)-.7)/.25)),z)
def quita(z,v0,v1,lim): # recorta silencios internos
    h=240;e=20*np.log10(np.sqrt((z[:len(z)//h*h].reshape(-1,h)**2).mean(1))+1e-7);s=e<e.max()-38;x=int(v0*200)+1;n=int(v1*200)-2;o=[];u=0
    while x<n:
        if s[x]:
            q=x
            while q<len(s) and s[q]:q+=1
            d=(q-x)/200
            if q<n and d>lim+.03:o.append(z[u:int((x/200+lim/2)*SR)]);u=int((q/200-lim/2)*SR)
            x=q
        else:x+=1
    o.append(z[u:]);r=o[0]
    for w in o[1:]:
        k=min(240,len(r),len(w));t=np.linspace(0,1,k);r=np.concatenate([r[:-k],r[-k:]*(1-t)+w[:k]*t,w[k:]])
    return r,v0,v1-(len(z)-len(r))/SR
if __name__=='__main__':
    ids=[g['id'] for g in G if g['sp']=='in'];R=c.corta('INs',ids,log=True);F=[]
    for i in ids:
        q=R[i];z=q['z'].astype(float);tx=G[i]['tx'];ob=-17 if re.search('shout|yell|loud|furious|outraged',tx) else -18
        z=niv(z,q['v0'],q['v1'],ob);z,v0,v1=quita(z,q['v0'],q['v1'],.42 if i in(145,170,203,197) else .26);sf.write(f'voz/l/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16');J[i]=dict(v0=round(v0,3),v1=round(v1,3),len=len(z)/SR,tag='IN')
        f,vv,_=librosa.pyin(librosa.resample(z.astype(np.float32),orig_sr=SR,target_sr=16000),fmin=60,fmax=500,sr=16000,frame_length=1024);F+=list(f[vv])
    print('F0 India mediana',round(float(np.median(F))),'media',round(float(np.mean(F))),'p90',round(float(np.percentile(F,90))))
    for i,v in VJ.items():
        z,_=sf.read(f'voz/l_v1/{v}.wav');q=J1[str(v)];z,v0,v1=quita(z,q['v0'],q['v1'],.3);sf.write(f'voz/l/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16');J[int(i)]=dict(v0=round(v0,3),v1=round(v1,3),len=len(z)/SR,tag='v1')
    json.dump(J,open('voz/cortes.json','w'));print('voz neta',round(sum(j['v1']-j['v0'] for j in J.values()),1),len(J))

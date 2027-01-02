import json,numpy as np,soundfile as sf,os,sys
from corta import carga
SR=48000;D='/dev/shm/ind/hp/';os.makedirs(D,exist_ok=True);S={};I=[]
for k in sys.argv[1:]:
    y=carga(f'voz/{k}.mp3');e=(y[:len(y)//240*240].reshape(-1,240)**2).mean(1);db=10*np.log10(np.convolve(e,np.ones(3)/3,'same')+1e-10);pk=np.percentile(db,95);v=db>pk-36;R=[];j=0
    while j<len(v):
        if v[j]:
            q=j
            while q<len(v) and v[q:q+44].any():q+=1
            if q-j>=10:R.append((j*.005,q*.005))
            j=q
        else:j+=1
    S[k]=R
    for n,(a,b) in enumerate(R):
        f=f'{D}{k}_{n}.wav';sf.write(f,y[int(max(0,a-.06)*SR):int((b+.1)*SR)][::1],SR);I.append(f+':hi')
json.dump(S,open('/dev/shm/ind/hi/seg_'+sys.argv[1]+'.json','w'));open('/dev/shm/ind/hi/lista.txt','w').write(' '.join(I));print({k:len(v) for k,v in S.items()},len(I))

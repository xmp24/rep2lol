import json,numpy as np,soundfile as sf,os,subprocess as S
from corta import carga
SR=48000;os.makedirs('voz/w',exist_ok=True);o={};A=[]
for k in('hN','hin','hA','hB'):
    y=carga(f'voz/{k}s.mp3');e=10*np.log10(np.convolve((y[:len(y)//240*240].reshape(-1,240)**2).mean(1),np.ones(3)/3,'same')+1e-10);s=e<np.percentile(e,95)-36;R=[];i=0
    while i<len(s):
        if s[i]:
            q=i
            while q<len(s) and s[q]:q+=1
            if q-i>=44:R.append((q-i,(i+q)/2*.005))
            i=q
        else:i+=1
    t=0;T=len(y)/SR;n=0
    while t<T-.1:
        c=[(d,m) for d,m in R if t+5<m<t+10];b=max(c)[1] if c and t+10<T else min([m for d,m in R if m>t+5] or [T]) if t+10<T else T
        f=f'voz/w/{k}_{n}.wav';sf.write(f,y[int(t*SR):int(b*SR)],SR,subtype='PCM_16');o[os.path.abspath(f)]=(k,t);A.append(os.path.abspath(f)+':hi');t=b;n+=1
json.dump(o,open('voz/w/o.json','w'));open('voz/w/l.txt','w').write(' '.join(A));print(len(A))

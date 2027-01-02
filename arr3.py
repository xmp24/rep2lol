import json,numpy as np,soundfile as sf,pyloudnorm as pn
from corta import carga
from voces2 import niv,SR
y=carga('voz/INs.mp3').astype(float);J=json.load(open('voz/cortes.json'))
e=(y[int(68.98*SR):int(69.2*SR)].reshape(-1,48)**2).mean(1);e=np.convolve(e,np.ones(9)/9,'same');c0=68.98+(np.argmin(e[10:-10])+10)*.001;print('corte',c0)
for i,a,b in[(100,67.0,c0),(102,c0,69.7),(107,70.04,71.06)]:
    z=y[int(a*SR):int(b*SR)].copy();h=240;q=10*np.log10((z[:len(z)//h*h].reshape(-1,h)**2).mean(1)+1e-10);v=np.where(q>np.percentile(q,95)-34)[0];v0=v[0]*.005;v1=(v[-1]+1)*.005;z=niv(z,v0,v1,-18);z[:240]*=np.linspace(0,1,240);z[-960:]*=np.linspace(1,0,960);z=np.pad(z,(0,4800));sf.write(f'voz/l/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16');J[str(i)]=dict(v0=round(v0,3),v1=round(v1,3),len=len(z)/SR,tag='IN')
json.dump(J,open('voz/cortes.json','w'))

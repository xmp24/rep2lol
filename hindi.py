import json,re,os,numpy as np,soundfile as sf,sys
import corta2 as c
from voces2 import niv,quita,SR
G=json.load(open('lin.json'));H={int(k):v for k,v in json.load(open('hi.json')).items()};cap={i:re.sub(r'\[[^\]]*\]\s*','',t) for i,t in H.items()};c.L={i:dict(id=i,cap=t,sp=G[i]['sp']) for i,t in cap.items()}
nz=lambda w:w.replace('ज़','ज').replace('ड़','ड').replace('ढ़','ढ').replace('फ़','फ').replace('ख़','ख').replace('क़','क').replace('ग़','ग').replace('़','').replace('ँ','ं')
c.toks=lambda w:re.findall(r'[\u0900-\u0963\u0970-\u097F]+|[a-z]+|\d+',nz(w.lower()))
c.sim=lambda a,b:0 if a==b else (.35 if __import__('difflib').SequenceMatcher(None,a,b).ratio()>.55 else 1.3)
P=json.load(open('tts/hi_partes.json'));os.makedirs('voz/h',exist_ok=True);J={}
for k,p in P.items():
    R=c.corta(k+'s',p['ids'],log='v' in sys.argv)
    for i,q in R.items():
        z=niv(q['z'].astype(float),q['v0'],q['v1'],-17 if re.search('shout|scream|yell|furious|outraged',H[i]) else -18);z,v0,v1=quita(z,q['v0'],q['v1'],.24);sf.write(f'voz/h/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16');J[i]=dict(v0=round(v0,3),v1=round(v1,3),r=round(q['r'],2),dicho=q['dicho'])
json.dump(J,open('voz/cortes_h.json','w'),ensure_ascii=False)

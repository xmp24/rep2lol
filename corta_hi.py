import json,re,unicodedata,difflib,numpy as np,soundfile as sf,pyloudnorm as pn,warnings,librosa,sys
warnings.filterwarnings('ignore');import corta2 as c
H={int(k):v for k,v in json.load(open('hi/hi.json')).items()}
NU={'1':'एक','2':'दो','3':'तीन','4':'चार','5':'पाँच','8':'आठ','9':'नौ','10':'दस','20':'बीस','50':'पचास','80':'अस्सी','47':'सैंतालीस','100':'सौ','535':'पाँच सौ पैंतीस','200':'दो सौ','300':'तीन सौ','280':'दो सौ अस्सी','2000':'दो हज़ार','4000':'चार हज़ार','0':'ज़ीरो'}
def n1(w):
    w=unicodedata.normalize('NFD',w).replace('\u093c','').replace('ँ','ं').replace('ॉ','ा').replace('ॅ','े');return re.sub(r'(.)\1+',r'\1',re.sub(r'[^\u0900-\u0963a-z]','',w.lower()))
def toks(w):
    w=re.sub(r'[,.!?।]','',w);w=re.sub(r'\d+',lambda m:' '+NU.get(m[0],m[0])+' ',w);return [n1(x) for x in re.split(r'[\s\-…]+',w) if n1(x)]
c.toks=toks;c.sim=lambda a,b:0 if a==b else (.45 if difflib.SequenceMatcher(None,a,b).ratio()>.55 else 1.3)
for i in H:c.L[i]['cap']=H[i].replace('...',' ')
A=json.load(open('/dev/shm/ind/hi/asr.json'));P=json.load(open('hi/partes.json'));SR=48000;m=pn.Meter(SR,block_size=.4);J={};f0={};MAL=[]
G=json.load(open('lin.json'));OW=json.load(open('linea.json'))['L'];J1=json.load(open('voz/cortes.json'))
for p in P:
    R=c.corta(p['i'],p['ids'],W=[x[:3] for x in A[f"/dev/shm/ind/hi/{p['i']}.mp3"]],log=False)
    for i,q in R.items():
        want=''.join(toks(H[i].replace('...',' ')));got=''.join(toks(q['dicho']));r=difflib.SequenceMatcher(None,want,got).ratio()
        z=q['z'].astype(float);v=z[int(q['v0']*SR):int(q['v1']*SR)];n=max(len(v),SR//2);lu=m.integrated_loudness(np.tile(v,int(np.ceil(3*n/max(1,len(v))))));e=open and G[i]['tx'].split(']')[0].lower()
        ob=-18+(1.5 if re.search('loud|scream|shout',e) else -1.5 if re.search('whisper|low voice|softly',e) else 0);z=z*10**((ob-lu)/20);z=np.where(np.abs(z)>.7,np.sign(z)*(.7+.25*np.tanh((np.abs(z)-.7)/.25)),z)
        sf.write(f'/dev/shm/ind/hl/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16');J[i]=dict(v0=q['v0'],v1=q['v1'])
        if r<.72 or q['g0']<.05 or q['g1']<.05:MAL.append((i,G[i]['sp'],round(r,2),round(q['v1']-q['v0'],2),H[i],'<<',q['dicho'].strip()))
        f,vv,_=librosa.pyin(librosa.resample(v.astype(np.float32),orig_sr=SR,target_sr=16000),fmin=60,fmax=500,sr=16000,frame_length=1024);f=f[vv]
        if len(f)>8:f0.setdefault(G[i]['sp'],[]).append(int(np.median(f)))
json.dump(J,open('hi/cortes.json','w'));print('F0',{k:int(np.median(v)) for k,v in f0.items()})
for x in MAL:print(*x)
L=[]
for i in sorted(J):
    fin=OW[i+1]['t0'] if i<279 else 618.9;h=fin-OW[i]['t0']-.1;d=J[i]['v1']-J[i]['v0']
    if d/h>1:L.append((i,G[i]['sp'],round(d,2),round(h,2),round(d/h,2),H[i]))
print('largas',len(L));[print(*x) for x in L]

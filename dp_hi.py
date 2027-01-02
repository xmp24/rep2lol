import json,re,difflib,unicodedata,numpy as np
H={int(k):v for k,v in json.load(open('hi/hi.json')).items()};D='/dev/shm/ind/hi/'
S=json.load(open(D+'seg_h0.json'));A=json.load(open(D+'seg_asr.json'));P=json.load(open('hi/partes.json'))
def n1(w):
    w=unicodedata.normalize('NFD',w).replace('\u093c','').replace('ँ','ं').replace('ॉ','ा');return re.sub(r'[^\u0900-\u0963a-z0-9]','',w.lower())
import sys;sys.path.insert(0,'.')
from corta import carga
def parte(k,a,b,n):   # parte un segmento en n por sus silencios mas largos
    y=carga(f'voz/{k}.mp3')[int(a*48000):int(b*48000)];e=(y[:len(y)//240*240].reshape(-1,240)**2).mean(1);db=10*np.log10(np.convolve(e,np.ones(3)/3,'same')+1e-10);v=db>db.max()-33;R=[];j=0
    while j<len(v):
        if not v[j]:
            q=j
            while q<len(v) and not v[q]:q+=1
            if j>10 and q<len(v)-10:R.append((q-j,j,q))
            j=q
        else:j+=1
    print(k,round(a,1),'silencios',[(round(j*.005,2),round((q-j)*.005,2)) for _,j,q in sorted(R,reverse=True)[:8]]);return R
if __name__=='__main__':
    for k,n in (('h1',3),('h2',51),('h3',24),('h4',66)):parte(k,*S[k][n],2);print([ (round(x[0],2),round(x[1],2),x[2]) for x in A[f'/dev/shm/ind/hp/{k}_{n}.wav']])
    R={}
    for p in P:
        k=p['i'];ids=p['ids'];T=[n1(''.join(x[2] for x in A.get(f'/dev/shm/ind/hp/{k}_{n}.wav',[]))) for n in range(len(S[k]))]
        n,m=len(ids),len(T);F=np.full((n+1,m+1),1e9);F[0,0]=0;B={}
        for i in range(n):
            w=n1(H[ids[i]])
            for j in range(m+1):
                if F[i,j]>1e8:continue
                for q in range(j,min(m,j+12)+1):
                    if q==j:c=1.5
                    else:
                        d=S[k][q-1][1]-S[k][j][0];est=len(w)/13+.35*(q-j-1)
                        c=(1-difflib.SequenceMatcher(None,w,''.join(T[j:q]),autojunk=False).ratio())+.25*abs(np.log(max(d,.1)/max(est,.2)))
                    if F[i,j]+c<F[i+1,q]:F[i+1,q]=F[i,j]+c;B[i+1,q]=j
        q=m;o=[]
        for i in range(n,0,-1):o.append((ids[i-1],B[i,q],q));q=B[i,q]
        for i,a,b in o[::-1]:
            R[i]=[k,a,b];r=difflib.SequenceMatcher(None,n1(H[i]),''.join(T[a:b]),autojunk=False).ratio()
            if r<.75:print(k,i,a,b,round(r,2),H[i],'<<','|'.join(T[a:b]))
    json.dump(R,open('hi/asig.json','w'))

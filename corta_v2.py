# v2: recorta India (Bunty) + N nuevas -> voz/l0/<id>.wav ; reutiliza tomas v1 renumeradas. cortes0.json + frases.json
import json,os,shutil,numpy as np,soundfile as sf,pyloudnorm as pn,warnings,librosa
warnings.filterwarnings('ignore')
import corta2 as c
SR=48000;A=json.load(open('voz/asr_v2.json'));P=json.load(open('tts/partes.json'));M={int(k):v for k,v in json.load(open('voz/mapa_ids.json')).items()}
if not os.path.exists('voz/l0_v1'):os.rename('voz/l0','voz/l0_v1');os.rename('voz/l','voz/l_v1')
shutil.rmtree('voz/l0',ignore_errors=True);shutil.rmtree('voz/l',ignore_errors=True);os.makedirs('voz/l0')
J1=json.load(open('voz/cortes0_v1.json'));F1=json.load(open('voz/frases_v1.json'));J={};F={}
for n,o in M.items():
    if str(o) in J1:shutil.copy(f'voz/l0_v1/{o}.wav',f'voz/l0/{n}.wav');J[n]=J1[str(o)];F[n]=F1.get(str(o),[])
L=json.load(open('lin.json'));m=pn.Meter(SR,block_size=.4);f0={}
for p in P:
    W=[x[:3] for x in A[f"voz/{p['i']}.mp3"]];R=c.corta(p['i'],p['ids'],W=W,log=True)
    for i,q in R.items():
        z=q['z'].astype(float);v=z[int(q['v0']*SR):int(q['v1']*SR)];n=max(len(v),SR//2);lu=m.integrated_loudness(np.tile(v,int(np.ceil(3*n/max(1,len(v))))))
        tx=L[i]['tx'].split(']')[0].lower();ob=-18+(1.5 if 'loud' in tx else -1 if 'low voice' in tx else 0)
        z=z*10**((ob-lu)/20);z=np.where(np.abs(z)>.7,np.sign(z)*(.7+.25*np.tanh((np.abs(z)-.7)/.25)),z);sf.write(f'voz/l0/{i}.wav',z.astype(np.float32),SR,subtype='PCM_16')
        J[i]=dict(v0=round(q['v0'],3),v1=round(q['v1'],3),a=round(q['a'],3),len=len(z)/SR,tag=q['tag'],lu=round(lu,1),dicho=q['dicho']);F[i]=[[x[0]-q['a'],x[1]-q['a'],x[2]] for x in W if q['a']+q['v0']-.03<=(x[0]+x[1])/2<=q['a']+q['v1']+.03]
        f,vv,_=librosa.pyin(librosa.resample(v.astype(np.float32),orig_sr=SR,target_sr=16000),fmin=60,fmax=500,sr=16000,frame_length=1024);f=f[vv]
        if len(f)>8:f0[i]=int(np.median(f))
json.dump({k:J[k] for k in sorted(J)},open('voz/cortes0.json','w'));json.dump(F,open('voz/frases.json','w'),ensure_ascii=False);shutil.copytree('voz/l0','voz/l');shutil.copy('voz/cortes0.json','voz/cortes.json')
I=[v for k,v in f0.items() if L[k]['sp']=='in'];print('F0 India mediana',np.median(I),'p90',np.percentile(I,90),'altas',[(k,v,L[k]['cap'][:22]) for k,v in f0.items() if L[k]['sp']=='in' and v>215])
print('n',len(J),'sin voz',[(l['id'],l['cap']) for l in L if l['id'] not in J])

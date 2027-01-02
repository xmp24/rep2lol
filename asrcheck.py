import json,re,difflib
from num2words import num2words
A=json.load(open('/dev/shm/pla3/asr4.json'));G=json.load(open('/home/claude/pla3/lin.json'))['L'];LL=[l for l in json.load(open('/home/claude/pla3/linea.json'))['L'] if l]
for k,v in A.items():
    lg='es' if 'es' in k.split('/')[-1] else 'en'
    n=lambda s:re.sub(r'[^a-z0-9áéíóúñü]','',re.sub(r'\d+',lambda q:num2words(int(q[0]),lang=lg),s.lower()))
    W=[(w[0],n(w[2])) for w in v];mal=[]
    for l in LL:
        if G[l['i']]['t']=='x':continue
        a,b=l['t0']-.3,l['t0']+l['d']+.15;h=''.join(w for t,w in W if a<=t<=b);r=n(G[l['i']][lg]);s=difflib.SequenceMatcher(None,r,h).ratio()
        if s<.7:mal.append((l['i'],round(s,2),r[:50],h[:60]))
    print(lg,len(LL),'frases; por debajo de .7:',len(mal));[print(' ',m) for m in mal]

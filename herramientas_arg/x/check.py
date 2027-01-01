import json,re
from guion import G,A,CF
P=json.load(open('/home/claude/r1/src/arg_geo.json'))['P'];H=CF['pais'];cur=None;dead=set();by={}
for w,e,x,o in G:
    if 'r' in o: cur=o['r'];assert cur not in by,cur;by[cur]=[]
    if w!='N' and w not in A: assert w in P,w
    if w in A: assert w==cur,(w,cur)
    for c in re.findall(r'\{(\w\w)\}',x):
        assert c not in dead,c;assert P[c]['a']<A[cur][2],(c,cur);dead.add(c);by[cur].append(c)
    for q,z in re.findall(r'<([^:]*?)(\d+):\d>',x):
        if 'QUEDAN' in q: assert int(z)==195-len(dead),(z,195-len(dead),x)
ks=list(A);assert list(by)==ks,(set(ks)-set(by));assert [A[k][2] for k in ks]==sorted(A[k][2] for k in ks)
acc=set()
for k in ks:
    acc|=set(by[k]);m=[c for c in P if P[c]['a']<A[k][2] and c not in acc];assert not m,(k,m)
print(H,'rondas',len(ks),'borrados',len(dead),'quedan',195-len(dead),'mayores',sum(P[c]['a']>P[H]['a'] for c in P))
s=lambda x:re.sub(r'<[^>]*>|\{..\}|\[..\]','',x)
print('palabras N',sum(len(s(g[2]).split()) for g in G if g[0]=='N'),'otros',sum(len(s(g[2]).split()) for g in G if g[0]!='N'),'lineas',len(G),'chars',sum(len(s(g[2])) for g in G if g[0]=='N'),'hablan',sorted({g[0] for g in G if g[0]!='N'}))

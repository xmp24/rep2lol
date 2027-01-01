import json,re,os
from guion import G,WD
s=lambda x:re.sub(r'<[^>]*>|\{..\}|\[..\]','',x)
T={s(g[2]):i for i,g in enumerate(G) if g[0]=='N'};U={(g[1],g[2],g[0]):i for i,g in enumerate(G)}
from importlib import import_module
m=[];us=set()
for k in range(9):
    p=f'{WD}n{k}.txt'
    if not os.path.exists(p): break
    ids=[T[l] for l in open(p).read().split('\n') if l in T];us|=set(ids);m.append(dict(k=f'n{k}',ids=ids));assert len(ids)==len(open(p).read().split('\n'))
f=[i for i in T.values() if i not in us]
if f: open(f'{WD}n{len(m)}.txt','w').write('\n'.join(s(G[i][2]) for i in f));print('faltan:\n'+'\n'.join(s(G[i][2]) for i in f));m.append(dict(k=f'n{len(m)}',ids=f))
json.dump(m,open(WD+'narr.json','w'))
q=[]
for k in range(4):
    ids=[];j0=-1
    for l in open(f'{WD}q{k}.txt').read().split('\n'):
        x=l.split('] ',1)[1];j=[i for i,g in enumerate(G) if g[0]!='N' and g[2]==x and i>j0];ids.append(j[0]);j0=j[0]
    q.append(dict(k=f'q{k}',ids=ids))
json.dump(q,open(WD+'quo.json','w'));assert sorted(sum([x['ids'] for x in m+q],[]))==list(range(len(G)))

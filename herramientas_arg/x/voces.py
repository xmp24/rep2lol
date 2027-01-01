import hashlib,json,re
from guion import G,V as VID,WD
V=dict(ste='c2733ece161747cc97af3c90e3c84673',luc='f69bca092b674168a8d02d61ca20943c',de='86a132379c9e497785d53a4d1e05a2c1',col='de3042eb048a4d37baf2e61d10183e23',ind='1da86bba49dd4775a0d2f460cd2b4ce4',nic='955096f5cb2642dd98dbd5c0b2d3c9ab',mex='ec0718028a2445fb9be8e8bfb56a0150',ser='ad2a0e367c664e1a88208e0311ef97ee',sem='4e41be2d0c8d4c76b51198330fcac6ce',adr='d85aae3c4f4d4c70860997c27554f533',jam='08b4100b4c3747fe84ed8b57d26a95ba',por='73e1adcbbded457888ec1151a4e4dc70',kor='c57e2f9342954ccc9d676b25b676f92c',uru='98c283fc477f49e59341c6dcef7f816c',pab='1bd666ea8ada44c789e0fec21cf78f33',jav='b8623413606443d5b15cdb4c35ad3c9a',
p1='4bf918ff1a9449a596c12d00126be231',p2='479c3708011945d7aee773b498f0e15f',p3='95519456ff7d42fab504fb10589b8df2',p4='0730c38ccc12493baf7e3946cc29a20d',c1='c7a15a61f379424ca773a8eda073fdf0',c2='4aa3bdb4a90449dfbd7aba351b288858',c3='27e9a7e3bd8648cfbcd751e86a3d581f',c4='b46654f2e3ef4f48b5f7c9d22ae3f921')
Q=dict(x.split(':') for x in 'DE:de MC:luc LI:de JM:jam BB:col SG:ind QA:nic SV:mex BZ:jav BE:luc BT:ind NL:sem CH:de DO:adr CR:adr HR:ser IE:jam PA:col AT:de PT:por KR:kor GT:mex CU:adr EC:col UY:uru GH:jav NP:ind VN:kor NZ:jam GR:ste FI:sem GB:jam IT:ste JP:kor ES:pab SM:ste DM:jav LU:de TT:jav DJ:jav AL:ser EE:sem SL:jav JO:nic IS:sem'.split())
Q.update(dict(x.split(':') for x in ('cal:p2 tum:p4 tac:p3 lal:p1 caj:p4 lim:p1 anc:p3 are:p3 cus:p2 pun:p4 lor:p3 sam:p2 piu:p1 jun:p4' if VID=='pe' else 'sap:c3 bog:c1 qui:c2 ris:c2 lag:c4 vac:c3 ces:c4 cor:c4 san:c1 nar:c1 cho:c3 vau:c1 ant:c2 met:c4 vid:c1 ama:c4').split()))
EM=dict(sorpresa='[surprised, shouting]',chulo='[confident, cocky]',grito='[shouting, excited]',enfado='[angry]',duda='[confused]',risa='[laughing, excited]',triste='[sad, dramatic]')
s=lambda x:re.sub(r'<[^>]*>|\{..\}|\[..\]','',x)
def esc(k,tx): p=f'{WD}{k}.txt';open(p,'w').write(tx);print(k,len(tx),'sha256:'+hashlib.sha256(tx.encode()).hexdigest()+':'+p)
B=[];cur=[];n=0
for i,g in enumerate(G):
    if g[0]!='N': continue
    t=s(g[2])
    if n+len(t)>2450: B.append(cur);cur=[];n=0
    cur.append(i);n+=len(t)+1
B.append(cur);json.dump([dict(k=f'n{k}',ids=b) for k,b in enumerate(B)],open(WD+'narr.json','w'))
for k,b in enumerate(B): esc(f'n{k}','\n'.join(s(G[i][2]) for i in b))
gr=[['p1','p2','p3','p4'] if VID=='pe' else ['c1','c2','c3','c4'],['ste','de','sem','jam','ser'],['luc','col','ind','nic','mex'],['adr','jav','por','kor','pab','uru']]
m=[]
for n,vs in enumerate(gr):
    vs=[v for v in vs if v in {Q[g[0]] for g in G if g[0]!='N'}]
    ids=[i for i,g in enumerate(G) if g[0]!='N' and Q[g[0]] in vs];m.append(dict(k=f'q{n}',ids=ids));print(json.dumps([V[v] for v in vs]))
    esc(f'q{n}','\n'.join(f'<|speaker:{vs.index(Q[G[i][0]])}|>{EM[G[i][1]]} {G[i][2]}' for i in ids))
json.dump(m,open(WD+'quo.json','w'));assert sum(len(x['ids']) for x in m)==sum(g[0]!='N' for g in G)

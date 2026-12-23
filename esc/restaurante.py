import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico; TE = ML.tela
roj = P('ParedRoja', H('#9c2a26')); rojo2 = P('Rojo2', H('#7a1c1f')); techo = P('Techo', H('#4a221c')); osc = W('Osc', H('#6d3b22'), H('#3c1d10'), axis='X'); oscz = W('OscZ', H('#6d3b22'), H('#3c1d10'), axis='Z'); oscy = W('OscY', H('#6d3b22'), H('#3c1d10'), axis='Y'); sue = [W('Sue%d' % i, H(a), H(b), axis='X', ring=5, varnish=.4, seed=i) for i, (a, b) in enumerate((('#8a4f2c', '#5b2f19'), ('#7d4526', '#512916'), ('#96592f', '#64361c')))]; mad = W('Mad', H('#a9683a'), H('#6d3d20'), axis='X'); lat = L('Laton', H('#dba23a'), rough=.2); oro = L('Oro', H('#e2a62f'), rough=.22); ne = L('Negro', H('#1e1a1e')); hie = L('Hierro', H('#2c272b')); ace = L('Acero', H('#aab2b6'), rough=.2); aceo = L('AceroO', H('#6f787d'), rough=.25); bl = L('Blanco', H('#fbf3e2')); man = TE('Mantel', H('#fff3df')); man2 = TE('MantelR', H('#a32a2a')); ser = TE('Serv', H('#c43a30')); vel = TE('Terciopelo', H('#b8322e')); vel2 = TE('Terciopelo2', H('#8d2226')); cor = TE('Cortina', H('#8f1f26')); alf = TE('Alfombra', H('#7d1d22')); alf2 = TE('Alfombra2', H('#d99a3c')); por = ML.ceramica('Porc', H('#fdf8ec')); vid = L('Vidrio', H('#d9c7a6'), rough=.05); piz = P('Pizarra', H('#2b2422')); pap = ML.papel('Papel', H('#f8ecd2')); h1 = ML.hoja('Hoja1', H('#5a8f45'), H('#33602f')); h2 = ML.hoja('Hoja2', H('#7fa84a'), H('#4a7434')); az = [ML.azulejo('Az%d' % i, H(c)) for i, c in enumerate(('#eebf7c', '#e5ad64', '#f3cd92'))]; jun = P('Junta', H('#b89566')); vino = L('Vino', H('#6d1020'), rough=.1)
BO = [L('Bo%d' % i, H(c), rough=.08) for i, c in enumerate(('#3f6b35', '#8a3b1e', '#c98a2c', '#7a1a28', '#d8c79a', '#2f5560', '#b8562a'))]; CO = [PL('C%d' % i, H(c)) for i, c in enumerate(('#d8453a', '#e88f35', '#f0c04a', '#6f9a45', '#f4e6cc', '#8c4a2a'))]
rnd = random.Random(11); X, Y, Z = 9.0, 7.0, 3.1; N = F((0, Y, 0), 0); I = F((0, 0, 0), 90); D = F((X, 0, 0), -90); S = F((0, 0, 0), 180)
PP = (2.1, 6.3, 1.08, 2.18); PC = (6.65, 7.55, 0, 2.12); PE = (1.0, 2.2, 0, 2.2)
grupo('sala')
en('base', box, (X/2, Y/2, -.09), (X+.4, Y+.4, .1), ne, 0); ti = [[], [], []]
for j in range(int(Y/.16)+1):
    for i in range(8): ti[(i*5+j*7+j//3) % 3].append((-.3+(j*37 % 11)*.1+i*1.25, .08+j*.16, -.02))
[rejilla([c for c in ti[k] if -.1 < c[0] < X+.1], (1.246, .156, .04), sue[k], .003) for k in range(3)]
N.muro(0, X, Z, .2, roj, [PP, PC]); I.muro(0, Y, Z, .2, roj); D.muro(-Y, 0, Z, .2, roj); box((X/2, Y/2, Z+.06), (X+.4, Y+.4, .1), techo, 0); [box((X/2, .7+k*1.4, Z-.06), (X, .16, .16), osc, .015) for k in range(5)]; [box((q, Y/2, Z-.03), (.12, Y, .10), oscy, .01) for q in (2.2, 4.5, 6.8)]
def friso(f, a, b):
    w = b-a; c = (a+b)/2; f.box((c, -.012, .50), (w, .024, 1.0), osc, .004); f.box((c, -.030, 1.02), (w, .06, .06), osc, .014); f.box((c, -.025, .09), (w, .05, .18), osc, .012); f.box((c, -.02, Z-.10), (w, .04, .08), oro, .012); n = max(1, round(w/.62)); s = w/n
    for k in range(n): x = a+(k+.5)*s; f.box((x, -.026, .56), (s-.12, .012, .66), oscz, .008); f.box((x, -.034, .56), (s-.22, .012, .56), osc, .010)
friso(N, 0, PP[0]-.0); friso(N, PP[0], PP[1]); friso(N, PP[1], PC[0]-.08); friso(N, PC[1]+.08, X); friso(I, 0, Y); friso(D, -Y, 0)
# alfombra bajo la mesa protagonista
cyl((4.5, 3.2, .006), 1.75, .012, alf, seg=80); banda((4.5, 3.2, .012), 1.45, 1.55, .004, alf2, seg=80); banda((4.5, 3.2, .012), 1.30, 1.335, .004, alf2, seg=80); [esf((4.5+1.05*math.cos(a), 3.2+1.05*math.sin(a), .012), 1, alf2, (.09, .09, .005), sub=2) for a in [k*math.pi/6 for k in range(12)]]
grupo('cocina')
# marco del pasaplatos y encimera
c = (PP[0]+PP[1])/2; w = PP[1]-PP[0]; N.box((c, .02, PP[2]-.03), (w+.30, .52, .07), osc, .015); N.box((c, .10, PP[3]+.05), (w+.24, .26, .12), osc, .02); [N.box((q, .10, (PP[2]+PP[3])/2), (.12, .26, PP[3]-PP[2]), oscz, .015) for q in (PP[0]-.05, PP[1]+.05)]
N.box((c, -.05, 2.56), (2.7, .06, .40), ne, .03); N.box((c, -.045, 2.56), (2.78, .04, .48), oro, .03); N.texto('EL FOGÓN ROJO', (c, -.084, 2.56), .27, oro, .012)
# cocina y 7,2–9,4
K0, K1, KY = 1.2, 7.9, 9.4; box(((K0+K1)/2, 8.3, -.03), (K1-K0, 2.3, .06), ML.baldosa('SueC', H('#c98a5a')), 0); KF = F((0, KY, 0), 0); en('base', KF.muro, K0, K1, Z, .1, jun); azulejos(KF, K0, K1, .9, 2.7, .15, az); box((K0, 8.3, Z/2), (.1, 2.3, Z), az[0], 0); box((K1, 8.3, Z/2), (.1, 2.3, Z), az[0], 0); box(((K0+K1)/2, 8.3, Z+.05), (K1-K0, 2.4, .1), techo, 0)
box((4.2, 9.08, .45), (5.6, .62, .90), ace, .02); [box((1.75+k*.70, 8.765, .45), (.64, .02, .74), aceo, .012) for k in range(8)]; [tubo([(1.55+k*.70, 8.74, .72), (1.95+k*.70, 8.74, .72)], .010, ace) for k in range(8)]; box((4.2, 9.08, .915), (5.7, .66, .03), ace, .008)
box((4.2, 9.05, 2.45), (2.2, .70, .34), ace, .03); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=4, radius1=1.0, radius2=.42, depth=.45); bmesh.ops.rotate(bm, matrix=Matrix.Rotation(math.pi/4, 3, 'Z'), verts=bm.verts); bmesh.ops.scale(bm, vec=(1.45, .47, 1), verts=bm.verts); bmesh.ops.transform(bm, matrix=T((4.2, 9.05, 2.80)), verts=bm.verts); malla('Campana', bm, ace, False); box((4.2, 8.70, 2.33), (2.24, .03, .06), lat, .008)
for k in range(3): x = 3.45+k*.75; box((x, 9.03, .945), (.60, .52, .03), ne, .008); [box((x, 9.03+s*.12, .972), (.50, .015, .016), hie, .004) for s in (-1, 1)]; [box((x+s*.12, 9.03, .972), (.015, .44, .016), hie, .004) for s in (-1, 1)]
torno((3.45, 9.03, .985), [(.17, 0), (.18, .02), (.18, .20), (.19, .21), (.165, .21), (.16, .16), (.0005, .15)], ace, 30); [tubo([(3.45+s*.18, 9.03, 1.14), (3.45+s*.23, 9.03, 1.14), (3.45+s*.23, 9.03, 1.11), (3.45+s*.18, 9.03, 1.11)], .009, ne) for s in (-1, 1)]; [esf((3.45+.08*math.cos(k*2), 9.03+.08*math.sin(k*2), 1.14), .045, CO[k % 3], sub=2) for k in range(6)]
torno((4.95, 9.03, .985), [(.13, 0), (.14, .02), (.14, .26), (.15, .27), (.0005, .285)], lat, 28); esf((4.95, 9.03, 1.285), .022, ne)
torno((4.20, 9.03, 1.00), [(.12, 0), (.18, .05), (.175, .05), (.115, .01)], ne, 30); tubo([(4.2, 8.86, 1.04), (4.2, 8.58, 1.10)], .014, ne)      # sartén con llamarada
for z in (1.62, 2.02):
    for a, b in ((1.35, 2.95), (5.45, 7.05)): box(((a+b)/2, 9.23, z), (b-a, .30, .03), mad, .006); [box((q, 9.30, z-.07), (.03, .14, .12), hie, .006) for q in (a+.15, b-.15)]
for a in (1.35, 5.45):
    for k in range(3): [plato((a+.28+k*.40, 9.23, 1.637+j*.014), .13, por) for j in range(4+k % 2*3)]
    for k in range(6): u = a+.18+k*.25; (torno((u, 9.23, 2.037), [(.07, 0), (.075, .13), (.07, .14), (.02, .16)], (CO[1], CO[4], CO[5], CO[2])[k % 4], 18) if k % 2 else botella((u, 9.23, 2.037), .30, BO[k % 7], ne, pap))
tubo([(3.1, 8.62, 2.22), (5.3, 8.62, 2.22)], .012, lat); 
for k in range(9): x = 3.2+k*.25; (tubo([(x, 8.62, 2.21), (x, 8.62, 1.98)], .006, ace), (torno((x, 8.60, 1.90), [(.075, 0), (.085, .04), (.08, .04), (.07, .008)], (lat, ne, ace)[k % 3], 20, rot=R(90)) if k % 2 == 0 else esf((x, 8.62, 1.96), .035, ace, (1, .4, 1.4), sub=2)))
for k in range(4): x = 1.75+k*.30; esf((x, 9.02, 1.00), .07, (CO[0], CO[3], CO[1], CO[2])[k]); 
box((6.35, 9.05, .955), (.50, .34, .05), mad, .012); [esf((6.2+k*.09, 9.03, 1.01), .045, CO[0], sub=2) for k in range(3)]; box((6.52, 9.02, .99), (.16, .03, .02), ace, .004)
for k in range(5):      # platos listos en el pasaplatos y comandas colgando
    x = 2.55+k*.80
    if k in (0, 1, 3, 4): plato((x, 7.02, 1.087), .14, por, oro); esf((x, 7.02, 1.12), .055, (CO[0], CO[3], CO[2], CO[1])[k % 4], (1.2, 1, .7), sub=2); esf((x+.05, 7.05, 1.12), .035, CO[3], (1, 1, .7), sub=2)
torno((4.15, 7.0, 1.087), [(.055, 0), (.055, .012), (.05, .015), (.045, .04), (.02, .062), (.0005, .065)], lat, 24); esf((4.15, 7.0, 1.158), .010, lat, sub=2)
N.tubo([(2.4, .02, 2.08), (6.0, .02, 2.08)], .008, ace); [N.box((2.9+k*.55+.04*(k % 2), .02, 1.985), (.10, .003, .17), pap, 0, rot=R(0, (-4, 3, -2, 5, 0, -5)[k])) for k in range(6)]
for q in (PC[0]-.04, PC[1]+.04): N.box((q, .06, 1.08), (.10, .32, 2.16), oscz, .012)
N.box(((PC[0]+PC[1])/2, .06, 2.17), (1.08, .32, .10), osc, .012); xc = (PC[0]+PC[1])/2; N.box((xc, .07, 1.05), (.88, .05, 2.08), rojo2, .012); N.cyl((xc, .04, 1.58), .19, .03, lat, rot=R(90), seg=40); N.cyl((xc, .028, 1.58), .15, .02, BO[4], rot=R(90), seg=40); N.box((xc, .04, .20), (.80, .012, .28), lat, .006); N.box((xc+.33, .035, 1.08), (.09, .014, .30), lat, .006); N.box((xc, .035, 1.90), (.50, .012, .11), lat, .008); N.texto('COCINA', (xc, .026, 1.90), .072, ne, .001)
grupo('mesas')
def silla(x, y, rz, m=vel):
    f = F((x, y, 0), rz)     # el respaldo queda en +y local; se mira a -y local
    f.box((0, 0, .415), (.46, .46, .06), oscz, .016); f.box((0, -.005, .455), (.43, .43, .07), m, .032, 4); f.box((0, .225, .79), (.42, .055, .50), m, .026, 4, rot=R(-8)); f.box((0, .262, .80), (.47, .030, .60), oscz, .014, rot=R(-8))
    for s in (-1, 1): f.tubo([(s*.195, -.19, .40), (s*.200, -.20, 0)], .020, oscz); f.tubo([(s*.195, .20, .40), (s*.200, .245, 0)], .020, oscz); f.esf((s*.205, .305, 1.105), .026, oro, sub=2)
    [f.esf((q, .182+.0, z), .011, oro, sub=1) for q, z in ((-.09, .78), (.09, .78), (0, .88), (0, .68))]
def falda(x, y, r, h, m, cae=.30, seed=0):
    N_ = 96; bm = bmesh.new(); an = []
    for t in (0, .12, .5, 1.0): a = [bm.verts.new((x+(r+.012+.055*t*(.5+.5*math.sin(k*2*math.pi/N_*11+seed))+.02*t)*math.cos(k*2*math.pi/N_), y+(r+.012+.055*t*(.5+.5*math.sin(k*2*math.pi/N_*11+seed))+.02*t)*math.sin(k*2*math.pi/N_), h-.010*(t > 0)-cae*t)) for k in range(N_)]; an.append(a)
    for u, v in zip(an, an[1:]): [bm.faces.new((v[k], v[(k+1) % N_], u[(k+1) % N_], u[k])) for k in range(N_)]
    bm.faces.new(an[0]); malla('Mantel', bm, m)
def mesa(x, y, r, h=.74, prota=False, sillas=(), sd=0):
    cyl((x, y, h-.03), r-.02, .03, osc, seg=48); torno((x, y, 0), [(.26, 0), (.25, .03), (.07, .07), (.05, .20), (.06, .40), (.05, h-.05)], oscz, 24)
    falda(x, y, r, h-.002, man2, .42, sd); falda(x, y, r+.010, h, man, .19, sd); H0 = h
    torno((x, y, H0), [(.045, 0), (.05, .01), (.018, .03), (.014, .10), (.028, .115), (.028, .135), (.012, .135)], oro, 20); cyl((x, y, H0+.19), .011, .12, bl, seg=12, b=0)
    for a in sillas:
        q = math.radians(a); d = Vector((math.cos(q), math.sin(q), 0)); t = Vector((-d.y, d.x, 0)); silla(x+d.x*(r+.35), y+d.y*(r+.35), a-90, vel if not prota else vel); c0 = Vector((x, y, H0))+d*(r-.17); plato(c0, .125, por, oro); plato(c0+Vector((0, 0, .012)), .085, por, oro)
        for s, l_ in ((1, .17), (-1, .16)): box(c0+t*s*.155+Vector((0, 0, .003)), (l_, .012, .004), ace, .001, rot=R(0, 0, a))
        cs = c0+Vector((0, 0, .026)); poli([(-.05, -.035), (.05, -.035), (0, .075)], .012, ser, T(cs) @ R(0, 0, a-90) @ R(78)); copa(c0-d*.16+t*.13, vid); torno(c0-d*.16+t*.13+Vector((0, 0, .108)), [(.004, 0), (.024, .010), (.034, .034), (.0005, .034)], vino, 16)
    return H0
mesa(4.5, 3.2, .55, .74, True, (180, 0), 2)     # sillas en x=3,6 y x=5,4
torno((4.5, 3.42, .74), [(.035, 0), (.05, .03), (.045, .07), (.022, .10), (.03, .12), (.025, .12), (.018, .10)], por, 20); [(tubo([(4.5, 3.42, .82), (4.5+.05*math.cos(k*2.1), 3.42+.05*math.sin(k*2.1), .97)], .003, h1, 6), esf((4.5+.05*math.cos(k*2.1), 3.42+.05*math.sin(k*2.1), .985), .028, CO[0], (1, 1, .85), sub=2)) for k in range(3)]
box((4.5, 2.93, .752), (.10, .07, .02), mad, .006); [torno((4.5+s*.022, 2.93, .762), [(.013, 0), (.015, .03), (.010, .045), (.0005, .048)], (bl, ne)[s > 0], 12) for s in (-1, 1)]
OT = [(1.35, 1.75, .50, (90, 270)), (1.30, 4.25, .50, (90, 270)), (2.55, 5.80, .46, (180, 0)), (5.05, 5.75, .46, (180, 0)), (7.0, 1.20, .50, (180, 0))]
for k, (x, y, r, ss) in enumerate(OT): mesa(x, y, r, .74, False, ss, k*1.7)
grupo('barra')
# barra lateral: mostrador x 7,75–8,25, y 2,6–6,2; botellero en x=9
B0, B1 = 2.7, 5.9; yc = (B0+B1)/2; box((8.0, yc, .53), (.42, B1-B0, 1.06), osc, .015); box((7.98, yc, 1.085), (.62, B1-B0+.16, .06), oscy, .02, 3); [box((7.785, B0+.34+k*.63, .56), (.02, .52, .72), oscz, .010) for k in range(5)]; [box((7.772, B0+.34+k*.63, .56), (.014, .40, .60), rojo2, .010) for k in range(5)]; tubo([(7.68, B0, .20), (7.68, B1, .20)], .020, lat); [tubo([(7.78, y, .20), (7.68, y, .20)], .012, lat) for y in (B0+.1, yc, B1-.1)]
for k in range(4):      # taburetes
    y = B0+.42+k*.80; x = 7.25; torno((x, y, 0), [(.20, 0), (.20, .015), (.04, .05), (.028, .08), (.028, .70)], lat, 28); aro((x, y, .30), .15, .010, lat); [tubo([(x, y, .30), (x+.15*math.cos(a), y+.15*math.sin(a), .30)], .007, lat) for a in (0, 2.09, 4.19)]; torno((x, y, .70), [(.17, 0), (.19, .02), (.19, .07), (.15, .095), (.0005, .10)], vel, 30)
D.box((-yc, -.17, .50), (B1-B0, .34, 1.0), osc, .01); D.box((-yc, -.18, 1.02), (B1-B0+.06, .40, .04), oscy, .01); D.box((-yc, -.012, 1.85), (B1-B0, .02, 1.62), rojo2, .003); [D.box((-q, -.15, 1.85), (.05, .30, 1.66), oscz, .01) for q in (B0+.02, B0+1.08, B0+2.13, B1-.02)]; D.box((-yc, -.17, 2.72), (B1-B0+.12, .38, .10), osc, .02)
for j, z in enumerate((1.04, 1.52, 2.02)):
    if j: D.box((-yc, -.14, z-.015), (B1-B0-.06, .26, .03), oscy, .006)
    y = B0+.12
    while y < B1-.10:
        if all(abs(y-q) > .07 for q in (B0+1.08, B0+2.13)) and rnd.random() > .06: botella(D.p(-y, -.13, z), rnd.uniform(.28, .37), BO[rnd.randrange(7)], (oro, ne, CO[0])[rnd.randrange(3)], (pap, pap, CO[2])[rnd.randrange(3)])
        y += rnd.uniform(.10, .135)
torno((8.02, 3.05, 1.115), [(.10, 0), (.10, .01), (.03, .02), (.03, .10), (.15, .16), (.16, .20), (.15, .20)], oro, 28); [esf((8.02+.08*math.cos(k*2.4)*(k > 0), 3.05+.08*math.sin(k*2.4)*(k > 0), 1.33+.03*(k == 0)), .05, (CO[1], CO[2], CO[3])[k % 3], sub=2) for k in range(5)]
box((8.05, 5.45, 1.25), (.34, .44, .26), lat, .04, 4); box((8.05, 5.45, 1.42), (.30, .40, .07), ne, .02); [cyl((7.92, 5.35+s*.2*s+s*.10-.0, 1.21), .025, .06, ne, rot=R(0, 90)) for s in (0, 1)]; torno((8.05, 5.45, 1.455), [(.05, 0), (.05, .07), (.045, .07)], por, 18)     # cafetera
for k in range(6): y = 3.6+k*.16; copa((8.02+.05*(k % 2), y, 1.115), vid, 1.1)
tubo([(8.0, B0+.2, 2.25), (8.0, B1-.2, 2.25)], .014, lat); [tubo([(8.0, y, 2.25), (8.0, y, Z-.03)], .010, lat) for y in (B0+.25, B1-.25)]; [torno((8.0+.0, B0+.45+k*.20, 2.05), [(.031, 0), (.036, .05), (.020, .085), (.004, .10), (.004, .17), (.034, .18)], vid, 14, tapa=False) for k in range(13)]
grupo('deco')
# cuadros de la pared izquierda
def paisaje(f, x, z, w, h, k): c1, c2, c3 = ((CO[2], CO[1], rojo2), (CO[1], CO[0], ne), (pap, CO[3], osc))[k]; cuadro(f, (x, 0, z), w, h, oro, c1, [('e', w*.18, h*.16, h*.14, h*.14, CO[0] if k != 1 else CO[2]), ('e', -w*.18, -h*.44, w*.30, h*.42, c2), ('e', w*.24, -h*.46, w*.24, h*.34, c3), ('c', 0, -h*.45, w, h*.10, c3)], None, .07)
paisaje(I, 1.75, 1.95, .90, .64, 0); paisaje(I, 4.25, 1.95, .90, .64, 1); cuadro(I, (3.0, 0, 2.02), .46, .60, oro, pap, [('e', 0, -.06, .10, .15, CO[1]), ('e', .0, .11, .02, .05, CO[3]), ('c', 0, -.24, .40, .05, rojo2)], None, .06); cuadro(I, (5.45, 0, 1.95), .50, .66, oro, CO[4], [('e', -.05, -.05, .09, .09, CO[0]), ('e', .09, -.08, .07, .07, CO[2]), ('e', .02, .08, .05, .09, CO[3])], None, .06)
cuadro(D, (-1.25, 0, 1.92), 1.0, .70, oro, CO[1], [('e', 0, .05, .20, .20, CO[2]), ('c', 0, -.24, 1.0, .22, rojo2), ('e', -.22, -.13, .14, .05, ne), ('e', .24, -.17, .20, .05, ne)], None, .07)
# aplique dorados, macetones, pizarra del menú, atril de entrada, botellero
AP = [(I, .85), (I, 2.42), (I, 3.58), (I, 4.98), (I, 6.4), (D, -.55), (D, -2.05), (N, 1.0)]
for f, x in AP: f.box((x, -.02, 1.86), (.07, .04, .20), oro, .016); f.tubo([(x, -.03, 1.84), (x, -.12, 1.80), (x, -.14, 1.86)], .010, oro); torno(f.p(x, -.14, 1.86), [(.02, 0), (.045, .015), (.05, .02)], oro, 18)
planta((.48, 6.52, 0), .52, 1.5, h1, h2, 34, 3, lat); planta((8.55, 6.52, 0), .42, 1.35, h1, h2, 30, 6, lat); planta((8.55, .45, 0), .42, 1.25, h1, h2, 30, 9, lat); planta((.42, .42, 0), .42, 1.25, h1, h2, 30, 5, lat)
N.box((1.45, -.02, 1.72), (.78, .035, 1.05), mad, .012); N.box((1.45, -.040, 1.72), (.68, .012, .95), piz, .003); N.texto('MENÚ', (1.45, -.049, 2.07), .15, CO[2], .001); N.tubo([(1.18, -.049, 1.97), (1.72, -.049, 1.97)], .005, CO[0])
for k, (t, m) in enumerate((('Sopa de calabaza', bl), ('Lubina al horno', bl), ('Solomillo al vino', bl), ('Tarta de queso', CO[1]), ('¡Buen provecho!', CO[2]))): N.texto(t, (1.45, -.049, 1.87-k*.115), .068, m, .001, False)
grupo('frente')
# pared de entrada y=0 (grupo propio: se puede ocultar)
VF = [(3.1, 5.6, .75, 2.45), (6.2, 8.3, .75, 2.45)]; S.muro(-X, 0, Z, .2, roj, [(-b, -a, c_, d_) for a, b, c_, d_ in VF]+[(-PE[1], -PE[0], 0, PE[3])])
for a, b in ((-X, -PE[1]-.08), (-PE[0]+.08, 0)): S.box(((a+b)/2, -.012, .35), (b-a, .024, .70), osc, .004); S.box(((a+b)/2, -.03, .72), (b-a, .06, .06), osc, .014); S.box(((a+b)/2, -.025, .09), (b-a, .05, .18), osc, .012)
S.box((-X/2, -.02, Z-.10), (X, .04, .08), oro, .012)
for a, b, za, zb in VF:
    c = -(a+b)/2; w = b-a; [S.box((q, .06, (za+zb)/2), (.09, .26, zb-za+.09), oscz, .012) for q in (-a, -b)]; [S.box((c, .06, z), (w+.09, .26, .09), osc, .012) for z in (za, zb)]; [S.box((c+k*w/4, .08, (za+zb)/2), (.04, .05, zb-za), oscz, .006) for k in (-1, 0, 1)]; S.box((c, .08, 1.95), (w, .05, .04), osc, .006)
    S.tubo([(c-w/2-.35, -.10, 2.62), (c+w/2+.35, -.10, 2.62)], .016, oro); [S.esf((c+s*(w/2+.37), -.10, 2.62), .035, oro, sub=2) for s in (-1, 1)]; cortina(S, c-w/2-.30, c-w/2+.22, .12, 2.60, cor, -.10, .04, 5); cortina(S, c+w/2-.22, c+w/2+.30, .12, 2.60, cor, -.10, .04, 5)
c = -(PE[0]+PE[1])/2; [S.box((q, .04, 1.12), (.10, .28, 2.24), oscz, .012) for q in (-PE[0]+.03, -PE[1]-.03)]; S.box((c, .04, 2.24), (1.40, .28, .10), osc, .012)
for s in (-1, 1): x = c+s*.295; S.box((x, .06, .45), (.57, .05, .88), rojo2, .01); S.box((x, .06, 2.06), (.57, .05, .24), rojo2, .01); [S.box((x+u*.235, .06, 1.42), (.10, .05, 1.10), rojo2, .01) for u in (-1, 1)]; S.box((x, .03, .45), (.38, .02, .56), osc, .012); S.tubo([(c+s*.07, .0, .95), (c+s*.07, -.05, .98), (c+s*.07, -.05, 1.38), (c+s*.07, .0, 1.41)], .012, lat)
box((2.75, .60, .55), (.10, .10, 1.10), oscz, .02); box((2.75, .60, .03), (.44, .40, .06), osc, .02); box((2.75, .62, 1.14), (.50, .40, .05), osc, .012, rot=R(-18)); box((2.75, .625, 1.175), (.36, .27, .025), pap, .004, rot=R(-18))
grupo('fuera')
no = P('Noche1', H('#2a2140')); no2 = P('Noche2', H('#33264a')); box((4.5, -4, -.08), (24, 8, .1), ML.piedra('Acera', '#4a4458'), 0)
for k in range(6): x = -5+k*4; h = 6+(k*37 % 4); box((x, -10, h/2), (3.8, 4, h), no if k % 2 else no2, .02)
grupo('emis_a'); bom = emisor('Bombilla', '#ffc46b', 16); lla = emisor('Llama', '#ffb545', 14); fue = emisor('Fuego', '#ff7a1e', 9); fu2 = emisor('Fuego2', '#ffd24a', 14); tub = emisor('TuboC', '#ffe2ac', 3); vn = emisor('VentN', '#ffbe66', 1.6)
def lla_(x, y, z, k=1): torno((x, y, z), [(.0005, 0), (.009*k, .012*k), (.010*k, .020*k), (.005*k, .040*k), (.0005, .058*k)], lla, 10, tapa=False)
for x, y in [(4.5, 3.2)]+[(q[0], q[1]) for q in OT]: lla_(x, y, .74+.252)
for f, x in AP: esf(f.p(x, -.14, 1.925), .042, bom, (1, 1, 1.25)); punto(f.p(x, -.22, 1.95), 7, (1, .60, .28), .06)
for k in range(7): u = (k-3)/3; h_ = .30*(1-.55*abs(u))+.05*(k % 2); torno((4.2+u*.11, 9.03+.03*(k % 2), 1.03), [(.0005, 0), (.045, h_*.22), (.040, h_*.42), (.016, h_*.75), (.0005, h_)], fu2 if k in (2, 3, 4) else fue, 12, tapa=False)
for x in (3.45, 4.95): [esf((x+.12*math.cos(a), 9.03+.12*math.sin(a), .975), .012, fue, (1, 1, 1.5), sub=1) for a in [k*.7854 for k in range(8)]]
box((4.2, 8.95, 2.275), (1.8, .10, .02), tub, .004); box((4.2, 7.75, Z-.02), (5.4, .20, .03), tub, .004); D.box((-yc, -.30, 2.655), (B1-B0-.1, .03, .02), tub, .004)
[box((-5+k*4+(j-1)*1.1, -7.98, 1.6+i*1.5), (.6, .04, .8), vn, 0) for k in range(6) for i in range(3) for j in range(3) if (k*3+i*5+j*7) % 4]
LA = [(4.5, 3.2, 1.98)]+[(x, y, 2.05) for x, y, r, s in OT]+[(7.9, 3.4, 2.02+.45), (7.9, 5.2, 2.47)]
for x, y, z in LA: esf((x, y, z+.06), .062, bom, (1, 1, 1.1))
grupo('lamparas')
for x, y, z in LA: torno((x, y, z), [(.215, 0), (.215, .012), (.15, .11), (.055, .19), (.03, .22), (.0005, .225)], rojo2, 36, tapa=False); torno((x, y, z+.001), [(.205, 0), (.145, .105), (.05, .18), (.0005, .19)], oro, 36, tapa=False); aro((x, y, z+.004), .212, .008, oro); tubo([(x, y, z+.22), (x, y, Z)], .007, ne)
for x, y, z in LA: foco((x, y, z+.02), (x, y, 0), 75 if y != 3.2 else 105, (1, .66, .34), 118, .07, .6); punto((x, y, z-.05), 7, (1, .66, .36), .07)
for x, y in [(4.5, 3.2)]+[(q[0], q[1]) for q in OT]: punto((x, y, 1.03), 2.2, (1, .62, .28), .02)
area((4.2, 7.9, 2.95), (4.2, 8.4, 0), (4.5, .5), 48, (1, .80, .52)); punto((4.2, 8.75, 1.25), 35, (1, .45, .14), .1); area((8.72, yc, 2.62), (8.95, yc, 1.2), (.1, 2.8), 14, (1, .72, .40)); area((4.5, 3.0, Z-.2), (4.5, 3.0, 0), (7, 5), 34, (1, .55, .36)); area((4.4, -.4, 1.7), (4.4, 3, 1.0), (2.4, 1.6), 16, (.45, .50, 1))
cielo('#3a2a5c', '#141030', .5)
hornear('restaurante', {'base': 512, 'sala': 4096, 'cocina': 2048, 'mesas': 4096, 'barra': 2048, 'deco': 2048, 'frente': 1024, 'fuera': 512, 'lamparas': 1024}, [((4.5, .35, 1.45), (4.5, 3.6, 1.20), 50), ((1.6, .7, 1.75), (6.5, 5, .95), 58), ((6.3, 2.4, 1.55), (1.5, 4.0, 1.1), 58), ((3.0, 6.2, 1.7), (5, .4, 1.1), 60)], 1.15, vol=[(.3, .2, .3, 7.4, 6.8, 2.8), (.3, .2, 1.0, 8.7, 6.8, 2.2)])

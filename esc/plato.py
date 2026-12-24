import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico; TE = ML.tela
sue = L('SueloNegro', H('#0f1330'), rough=.08, wear=0, coat=.8); sue2 = L('SueloNegro2', H('#161b42'), rough=.08, wear=0, coat=.8); esa = L('Escena1', H('#1c2a78'), rough=.10, wear=0, coat=.8); esb = L('Escena2', H('#27389a'), rough=.10, wear=0, coat=.8); esc_ = L('Escena3', H('#3a1f7c'), rough=.10, wear=0, coat=.8); can = L('Canto', H('#10143a'), wear=0); fon = P('Fondo', H('#141a4a')); fon2 = P('Fondo2', H('#1e2866')); ale = P('Aleta', H('#2a3a92')); hie = L('Truss', H('#7f8bb0'), wear=0); hio = L('Hierro', H('#1b1f33'), wear=0); ne = L('Negro', H('#12131f'), wear=0); gra = P('Grada', H('#1a2256')); gra2 = P('Grada2', H('#232e74')); asi = TE('Asiento', H('#c42d8c')); asi2 = TE('Asiento2', H('#3a4fd0')); vel = TE('Sillon', H('#e0359a')); vel2 = TE('SillonO', H('#a81f75')); oro = L('Oro', H('#e8b43c'), rough=.2); bl = L('Blanco', H('#f2f2fb'), wear=0); gri = L('Gris', H('#4a5070'), wear=0); cri = L('Cristal', H('#a9d6f2'), rough=.05, wear=0); pap = ML.papel('Papel', H('#fbf8f2')); lat = L('Laton', H('#d9a441'), rough=.2, wear=0)
azul = emisor('NeonAzul', '#1f86ff', 5); mag = emisor('NeonMag', '#ff1590', 5); cian = emisor('NeonCian', '#35d8ff', 4); vio = emisor('NeonVio', '#7a35ff', 6); cal = emisor('LuzCal', '#fff0dc', 7); rojo = emisor('Piloto', '#ff3030', 7); PANT = emisor('Pantalla', '#101c5e', .5)
E0 = .30; Z = 6.2; CG = (0, 1.0)      # altura del escenario; techo técnico; centro de las gradas
def em(g, fn, *a, **k): q = CUR[0]; CUR[0] = g; fn(*a, **k); CUR[0] = q
grupo('escenario')
en('base', box, (0, -1, -.05), (24, 23, .1), sue, 0); [box((-11.4+i*1.2, -11.9+j*1.2, .001), (1.19, 1.19, .004), sue2, 0) for i in range(20) for j in range(19) if (i+j) % 2]
banda((0, 0, 0), .0005, 3.4, E0-.02, can, seg=128); banda((0, 0, E0-.02), .0005, 1.0, .02, esb, seg=96); banda((0, 0, E0-.02), 1.05, 2.25, .02, esa, seg=128); banda((0, 0, E0-.02), 2.30, 3.4, .02, esc_, seg=128); banda((0, 0, E0-.022), 2.2, 2.35, .02, ne, seg=128); banda((0, 0, E0-.022), .95, 1.1, .02, ne, seg=96); banda((0, 0, E0-.05), 3.38, 3.46, .055, hie, seg=128); banda((0, 0, 0), 3.40, 3.47, .05, hie, seg=128)
[box((2.82*math.cos(a), 2.82*math.sin(a), E0+.0005), (.80, .035, .003), hie, 0, rot=R(0, 0, math.degrees(a))) for a in [k*math.pi/12+.13 for k in range(24)]]
poli(estrella(.72), .003, oro, T((0, 0, E0))); poli(estrella(.50), .003, esb, T((0, 0, E0+.002)))
banda((0, 0, 0), 3.44, 3.86, .15, can, 270-17, 270+17, 200); banda((0, 0, .145), 3.45, 3.84, .008, esa, 270-16.6, 270+16.6, 200)      # escalón de entrada
[em('emis_neon', aro, (0, 0, z), 3.435, g, m, None, 128) for z, g, m in ((E0-.075, .020, mag), (.09, .016, azul))]; em('emis_neon', banda, (0, 0, E0-.004), 2.25, 2.30, .008, cian, seg=128); em('emis_neon', banda, (0, 0, E0-.004), 1.0, 1.05, .008, mag, seg=96); em('emis_neon', aro, (0, 0, .13), 3.865, .010, cian, None, 200, 270-16.5, 270+16.5)
grupo('fondo')
# ciclorama curvo con aletas y neones verticales
banda((0, 0, 0), 7.6, 7.8, Z, fon, -8, 188, 120)
for k in range(33):
    a = math.radians(-6+k*6); r = 7.45; M_ = R(0, 0, math.degrees(a)); box((r*math.cos(a), r*math.sin(a), 2.7), (.30, .10, 5.4), ale, .02, rot=M_)
    if k % 2 == 0 and not 10 <= k <= 22: em('emis_neon', box, (7.27*math.cos(a), 7.27*math.sin(a), 2.6), (.035, .05, 4.4), (azul, mag, vio)[k//2 % 3], .01, rot=M_)
    b = math.radians(-3+k*6)
    if k < 32: [box((7.57*math.cos(b), 7.57*math.sin(b), .55+j*1.0), (.06, .56, .86), fon2 if (j+k) % 3 else ale, .03, 2, rot=R(0, 0, math.degrees(b))) for j in range(5)]
# pantalla gigante: cara lisa en y=3,6 (x -3..3, z 0,9..3,8)
box((0, 3.72, 2.35), (6.24, .22, 3.14), ne, .03); box((0, 3.95, 2.35), (5.2, .30, 2.4), hio, .04); [box((s*3.07, 3.66, 2.35), (.10, .16, 3.10), hio, .02) for s in (-1, 1)]; [box((0, 3.66, z), (6.24, .16, .10), hio, .02) for z in (.85, 3.85)]
[box((s*2.3, 3.95, .45), (.24, .5, .9), hio, .03) for s in (-1, 1)]; box((0, 3.95, .06), (5.6, .9, .12), hio, .03); em('emis_pantalla', box, (0, 3.605, 2.35), (6.0, .010, 2.9), PANT, 0)
em('emis_neon', tubo, [(-3.17, 3.56, .76), (3.17, 3.56, .76), (3.17, 3.56, 3.94), (-3.17, 3.56, 3.94), (-3.17, 3.56, .74)], .024, mag); em('emis_neon', tubo, [(-3.29, 3.60, .64), (3.29, 3.60, .64), (3.29, 3.60, 4.06), (-3.29, 3.60, 4.06), (-3.29, 3.60, .62)], .016, azul)
# rótulo del programa (ambiente)
box((0, 3.72, 4.66), (4.7, .16, .78), can, .12, 4); em('emis_neon', texto, 'NOCHE ELÉCTRICA', (0, 3.625, 4.66), .50, cal, None, .012, bold=True); em('emis_neon', tubo, [(-2.25, 3.62, 4.34), (2.25, 3.62, 4.34)], .012, mag); em('emis_neon', tubo, [(-2.25, 3.62, 4.98), (2.25, 3.62, 4.98)], .012, cian); [tubo([(s*1.8, 3.72, 5.0), (s*1.8, 3.72, 5.6)], .02, hie) for s in (-1, 1)]
# columnas LED escalonadas a los lados de la pantalla
for s in (-1, 1):
    for k, (x, y, h) in enumerate(((3.85, 3.35, 3.6), (4.55, 2.95, 2.9), (5.20, 2.45, 2.2))):
        a = -s*(10+12*k); f = F((s*x, y, 0), a); f.box((0, 0, h/2), (.50, .22, h), can, .03); f.box((0, -.115, h/2), (.40, .02, h-.16), fon2, .01); [em('emis_neon', f.box, (0, -.13, .30+j*.30), (.30-.05*abs((j % 5)-2), .014, .10), (azul, cian, vio, mag)[(j+k) % 4], .004) for j in range(int((h-.4)/.30))]
grupo('torres')
def truss(p, q, w=.26, n=None, m=hie):
    p, q = Vector(p), Vector(q); d = (q-p); LL = d.length; d.normalize(); u = d.orthogonal().normalized(); v = d.cross(u); u, v = (u+v).normalized(), (u-v).normalized(); n = n or max(2, round(LL/.42)); C = [(u, v), (v, -u), (-u, -v), (-v, u)]
    for a, b in C:
        A0 = a*w*.5; B0 = b*w*.5; tubo([p+A0, q+A0], .020, m, 8); tubo([(p+d*LL*k/n)+(A0 if k % 2 else B0) for k in range(n+1)], .009, m, 6)
    [tubo([q_+u*w*.5, q_+v*w*.5, q_-u*w*.5, q_-v*w*.5, q_+u*w*.5], .012, m, 6) for q_ in (p, q)]
TO = [(-5.9, 1.4), (5.9, 1.4), (-5.3, -.9), (5.3, -.9)]
for x, y in TO: box((x, y, .04), (.70, .70, .08), hio, .015); truss((x, y, .08), (x, y, 5.55)); [box((x+a*.3, y+b*.3, .10), (.08, .08, .06), oro, .01) for a in (-1, 1) for b in (-1, 1)]
truss((-5.9, 1.4, 5.62), (5.9, 1.4, 5.62)); truss((-5.3, -.9, 5.62), (5.3, -.9, 5.62)); truss((-5.9, 1.4, 5.62), (-5.3, -.9, 5.62)); truss((5.9, 1.4, 5.62), (5.3, -.9, 5.62)); truss((-6.5, -4.3, 5.62), (6.5, -4.3, 5.62)); truss((-5.3, -.9, 5.62), (-6.5, -4.3, 5.62)); truss((5.3, -.9, 5.62), (6.5, -4.3, 5.62))
aro((0, 0, 5.1), 2.3, .05, hie); aro((0, 0, 5.1), 2.0, .05, hie); [tubo([(2.0*math.cos(a), 2.0*math.sin(a), 5.1), (2.3*math.cos(a), 2.3*math.sin(a), 5.1)], .02, hie) for a in [k*math.pi/8 for k in range(16)]]; [tubo([(2.15*math.cos(a), 2.15*math.sin(a), 5.1), (2.15*math.cos(a), 1.4 if math.sin(a) > 0 else -.9, 5.6)], .010, hie) for a in (.7, 2.44, 3.84, 5.58)]; em('emis_neon', aro, (0, 0, 5.03), 2.15, .030, azul, None, 96)
def proyector(p, a, k=1, lz=cal):
    p, a = Vector(p), Vector(a); d = (a-p).normalized(); M_ = d.to_track_quat('Z', 'Y').to_matrix().to_4x4(); torno(p, [(.07*k, -.20*k), (.10*k, -.16*k), (.11*k, .02*k), (.135*k, .16*k), (.12*k, .16*k), (.10*k, .10*k), (.0005, .10*k)], ne, 20, rot=M_); q = p+Vector((0, 0, .26*k)); s = (M_ @ Vector((1, 0, 0))).normalized()*.13*k; tubo([p+s, q+s*.6, q-s*.6, p-s], .012*k, hio, 6); cyl(q+Vector((0, 0, .03)), .03*k, .10*k, hio, seg=10); em('emis_focos', cyl, p+d*.115*k, .098*k, .012, lz, rot=M_, seg=20, b=0)
for k in range(9): x = -4.8+k*1.2; proyector((x, 1.25, 5.25), (x*.35, -.2, .8), 1.0, (cal, azul, mag)[k % 3])
for k in range(8): x = -4.4+k*1.257; proyector((x, -1.0, 5.25), (x*.3, .3, 1.0), 1.0, (cal, mag, cian)[k % 3])
for k in range(8): x = -5.6+k*1.6; proyector((x, -4.35, 5.25), (x*.25, 0, 1.2), 1.15, (cal, azul, cal, vio)[k % 4])
for x, y in TO:
    for j, z in enumerate((1.5, 2.8, 4.1)): proyector((x-.30*(1 if x > 0 else -1), y-.12, z), (0, 0, 1.0+.4*j), 1.05, (mag, azul, cian)[(j+(x > 0)) % 3]); em('emis_neon', box, (x, y, .75+j*1.3), (.10, .10, .55), (azul, mag, vio)[(j+(y > 0)) % 3], .02)
grupo('gradas')
# 5 filas curvas, centro (0, 1), radio interior 6,4; tres bloques con dos pasillos
BL = [(270-60, 270-20.5), (270-12.5, 270+12.5), (270+20.5, 270+60)]; PS = [(270-20.5, 270-12.5), (270+12.5, 270+20.5)]; st = {0: [], 1: []}; bk = {0: [], 1: []}; pie = []
for i in range(5):
    r = 6.4+i*.85; h = .32*(i+1)
    for a, b in BL:
        banda((CG[0], CG[1], 0), r, r+.86, h-.03, gra, a, b, 200); banda((CG[0], CG[1], h-.03), r-.02, r+.86, .03, gra2, a, b, 200); em('emis_neon', banda, (CG[0], CG[1], h-.075), r-.022, r+.002, .022, (mag, azul)[i % 2], a+.3, b-.3, 200)
        rs = r+.50; n = int(math.radians(b-a)*rs/.56)
        for k in range(n):
            t = a+(k+.5)*(b-a)/n; q = math.radians(t); c = (i+k//3) % 2; u = (math.cos(q), math.sin(q)); st[c].append(((CG[0]+u[0]*rs, CG[1]+u[1]*rs, h+.42), t)); bk[c].append(((CG[0]+u[0]*(rs+.235), CG[1]+u[1]*(rs+.235), h+.70), t)); pie.append(((CG[0]+u[0]*rs, CG[1]+u[1]*rs, h+.18), t))
    for a, b in PS: banda((CG[0], CG[1], 0), r, r+.86, h, gra2, a+.05, b-.05, 200); banda((CG[0], CG[1], 0), r-.42, r, h-.16, gra2, a+.05, b-.05, 200); [em('emis_neon', banda, (CG[0], CG[1], z-.012), rr-.004, rr+.022, .016, cian, a+.4, b-.4, 200) for rr, z in ((r, h), (r-.42, h-.16))]
[rejilla(st[c], (.43, .47, .09), (asi, asi2)[c], .035, 3, smooth=True) for c in st]; [rejilla(bk[c], (.08, .46, .50), (asi, asi2)[c], .035, 3, smooth=True) for c in bk]; rejilla(pie, (.10, .34, .36), hio, .01)
for a in (BL[0][0], BL[2][1]):
    q = math.radians(a+(.8 if a > 270 else -.8)); u = Vector((math.cos(q), math.sin(q), 0)); c = Vector((CG[0], CG[1], 0)); g = lambda r, z: tuple(c+u*r+Vector((0, 0, z))); tubo([g(6.45, 0), g(6.45, 1.25), g(10.6, 2.85), g(10.6, 0)], .028, hie); tubo([g(6.45, .80), g(10.6, 2.40)], .016, hie); [tubo([g(6.45+k*.83, 0), g(6.45+k*.83, 1.25+k*.32)], .018, hie) for k in range(1, 5)]
banda((CG[0], CG[1], 0), 10.75, 10.9, 4.2, fon, 270-62, 270+62, 160); [em('emis_neon', box, (CG[0]+10.72*math.cos(a), CG[1]+10.72*math.sin(a), 3.0), (.03, .05, 1.5), (mag, azul)[k % 2], .008, rot=R(0, 0, math.degrees(a))) for k, a in enumerate([math.radians(270-54+j*12) for j in range(10)])]
grupo('mob')
# sillón del invitado (centro -1,1 / 0,3; mira a -y girado hacia el atril; asiento a 0,45 sobre la tarima)
f = F((-1.1, .3, E0), 14); f.box((0, .02, .27), (.80, .70, .22), vel2, .07, 5); f.box((0, -.03, .405), (.62, .62, .13), vel, .06, 5); f.box((0, .34, .74), (.82, .20, .86), vel, .09, 6, rot=R(-8)); [f.box((s*.42, 0, .44), (.18, .74, .42), vel, .085, 6) for s in (-1, 1)]; [f.cyl((s*.42, -.372, .54), .055, .012, oro, rot=R(90)) for s in (-1, 1)]; [f.cyl((s*.32, q*.26, .08), .022, .16, oro, r2=.032) for s in (-1, 1) for q in (-1, 1)]; [f.esf((q*.17, .235-.045*(z-.8)+.0, z), .016, oro, sub=2) for q in (-1, 0, 1) for z in (.72, .95)]
torno((-2.05, .15, E0), [(.17, 0), (.17, .015), (.03, .03), (.025, .50), (.21, .515), (.21, .54)], oro, 32); torno((-2.10, .12, E0+.54), [(.030, 0), (.034, .11), (.031, .11), (.028, .01)], cri, 18, tapa=False); cyl((-2.10, .12, E0+.58), .029, .07, cri, seg=18, b=0); box((-1.98, .20, E0+.548), (.10, .15, .012), pap, .002, rot=R(0, 0, 20))
# atril del presentador (centro 1,3 / 0,2; se coloca detrás, en y≈0,75; tablero a 1,10 sobre la tarima)
f = F((1.3, .2, E0), -8); f.box((0, 0, .03), (.72, .46, .06), can, .02, 3); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=4, radius1=.36, radius2=.54, depth=.98); bmesh.ops.rotate(bm, matrix=Matrix.Rotation(math.pi/4, 3, 'Z'), verts=bm.verts); bmesh.ops.scale(bm, vec=(1, .55, 1), verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.02, segments=3, affect='EDGES'); bmesh.ops.transform(bm, matrix=T(f.p(0, 0, .55)) @ f.M, verts=bm.verts); malla('Atril', bm, esb)
f.box((0, .01, 1.07), (.90, .52, .06), can, .025, 3); f.box((0, .01, 1.102), (.82, .44, .008), bl, .004); f.box((-.12, .02, 1.110), (.16, .22, .010), pap, .002, rot=R(0, 0, 6)); f.box((.12, .04, 1.110), (.16, .22, .010), pap, .002, rot=R(0, 0, -5)); [f.box((.12, -.03+k*.035, 1.1165), (.11, .008, .002), azul if 0 else gri, 0, rot=R(0, 0, -5)) for k in range(5)]
f.tubo([(.33, .10, 1.10), (.33, .10, 1.26), (.30, .15, 1.36), (.26, .20, 1.40)], .008, hie); f.esf((.25, .21, 1.41), .028, ne, sub=2); f.cyl((-.34, .06, 1.15), .032, .09, cri); em('emis_neon', f.poli, (0, -.262, .68), estrella(.17), .012, cal); [em('emis_neon', f.tubo, [(s*.40, -.27, 1.03), (s*.27, -.19, .10)], .012, mag) for s in (-1, 1)]; em('emis_neon', f.tubo, [(-.44, -.255, 1.07), (.44, -.255, 1.07)], .010, cian)
# cámaras de televisión
def camara(x, y, a, k=1, h=1.42):
    d = Vector((a[0]-x, a[1]-y, 0)); f = F((x, y, 0), math.degrees(math.atan2(d.y, d.x))+90)       # mira a -y local
    [(f.tubo([(0, 0, .62), (.46*math.cos(q), .46*math.sin(q), .08)], .022, hie), f.tubo([(0, 0, .30), (.46*math.cos(q), .46*math.sin(q), .10)], .012, hie), f.cyl((.46*math.cos(q), .46*math.sin(q), .05), .05, .04, ne, rot=R(90, 0, math.degrees(q)))) for q in (.5236, 2.618, 4.712)]
    f.cyl((0, 0, .85), .055, .62, hie); f.cyl((0, 0, h-.16), .10, .08, ne); f.box((0, .02, h), (.24, .52, .30), gri, .03, 3); f.box((0, .06, h+.17), (.10, .34, .05), ne, .015); f.cyl((0, -.36, h), .095, .28, ne, rot=R(90)); f.cyl((0, -.53, h), .125, .10, ne, rot=R(90)); f.cyl((0, -.585, h), .10, .012, cri, rot=R(90)); f.box((-.17, -.02, h+.10), (.12, .20, .14), ne, .02); f.box((0, .34, h+.02), (.20, .14, .20), ne, .02); [f.tubo([(s*.09, .25, h-.10), (s*.16, .62, h-.16)], .014, hie) for s in (-1, 1)]; f.box((.0, -.66, h-.24), (.44, .04, .30), ne, .012, rot=R(28)); em('emis_neon', f.box, (0, -.12, h+.215), (.09, .05, .04), rojo, .008); f.box((.125, .0, h), (.006, .30, .12), esb, .002); f.texto('CAM '+str(k), (0, .413, h+.06), .05, bl, .001) if 0 else None
    tubo([f.p(0, .05, .30), f.p(.1, .5, .02), f.p(.4, 1.1, .012), f.p(1.0, 1.5, .012)], .014, ne)
camara(-3.75, -2.85, (-.9, .3), 1); camara(3.75, -2.75, (.9, .3), 2); camara(4.75, .75, (-1.1, .3), 3, 1.55)
# monitores de suelo, cartel de directo, cajas de material
for s in (-1, 1): f = F((s*1.45, -3.75, 0), 180+s*14); f.box((0, 0, .20), (.62, .36, .36), ne, .03, 3, rot=R(-24)); f.box((0, -.185, .27), (.54, .02, .26), fon2, .005, rot=R(-24)); 
f = F((-4.55, 3.2, 0), 0)
for x, y, rz, h in ((-6.55, .2, 12, .62), (6.6, .1, -8, .62), (6.75, .15, 6, 1.05)):
    if h > 1: box((x, y, .84), (.62, .50, .40), hio, .02, 3, rot=R(0, 0, rz)); continue
    M_ = R(0, 0, rz); box((x, y, h/2+.02), (.95, .60, h), hio, .02, 3, rot=M_); [box(Vector((x, y, z))+M_ @ Vector((0, 0, 0)), (.97, .62, .03), hie, .006, rot=M_) for z in (.05, h*.62, h+.02)]
for s in (-1, 1): box((s*4.9, -4.32, 5.02), (1.25, .12, .36), can, .05, 3); [tubo([(s*4.9+q*.45, -4.3, 5.2), (s*4.9+q*.45, -4.3, 5.5)], .010, hie) for q in (-1, 1)]; em('emis_neon', texto, 'EN DIRECTO', (s*4.9, -4.25, 5.02), .19, rojo, R(90, 0, 180), .006, bold=True); em('emis_neon', texto, 'EN DIRECTO', (s*4.9, -4.39, 5.02), .19, rojo, None, .006, bold=True)
grupo('caja'); box((0, -1, Z+.4), (24, 23, .1), ne, 0); [box((x, -1, 3.2), (.1, 23, 6.6), fon, 0) for x in (-11.8, 11.8)]; box((0, -12.4, 3.2), (24, .1, 6.6), fon, 0)
# luces del horneado
foco((-2.6, -4.2, 5.3), (-1.1, .2, 1.1), 620, (1, .93, .84), 26, .12); foco((2.6, -4.2, 5.3), (1.3, .6, 1.3), 620, (1, .93, .84), 26, .12); foco((0, -4.3, 5.4), (0, 0, .3), 420, (.62, .72, 1), 60, .15)
foco((-4.6, 1.3, 5.2), (-.4, 0, .3), 850, (.20, .42, 1), 40, .10); foco((4.6, 1.3, 5.2), (.4, 0, .3), 850, (1, .16, .62), 40, .10); foco((0, 1.25, 5.3), (0, .3, .3), 260, (.45, .30, 1), 60, .1)
[foco((x, 5.4, .25), (x*1.12, 7.4, 4.5), 800, c, 75, .1) for x, c in ((-4.4, (.12, .32, 1)), (4.4, (1, .12, .55)), (-1.6, (.42, .20, 1)), (1.6, (.42, .20, 1)))]; [foco((s*6.7, 1.6, .25), (s*7.4, 2.6, 4), 600, c, 80, .1) for s, c in ((-1, (1, .12, .55)), (1, (.12, .32, 1)))]
[area((s*4.8, -4.0, 5.6), (s*4.2, -7.5, .8), (3, 1.5), 210, c) for s, c in ((-1, (.24, .40, 1)), (1, (.85, .22, .85)))]; area((0, -4.4, 5.7), (0, -8, .8), (3, 1.5), 170, (.45, .34, 1)); area((0, 3.45, 2.35), (0, 0, 1.0), (6, 2.8), 26, (.22, .36, 1)); area((0, 0, 6.0), (0, 0, 0), (12, 9), 130, (.40, .42, 1))
cielo('#0b0f2c', '#05060f', .3)
hornear('plato', {'base': 1024, 'caja': 256, 'escenario': 4096, 'fondo': 2048, 'torres': 1024, 'gradas': 4096, 'mob': 4096}, [((0, -5.0, 1.9), (0, 1.5, 1.75), 52), ((-3.2, 2.4, 2.1), (2.2, -5.5, 1.1), 62), ((2.4, -2.3, 1.75), (-1.3, .5, 1.15), 45), ((-1.6, -9.6, 3.6), (.2, 1.5, 1.6), 50)], .7, vol=[(-5, -5, .4, 5, 3.3, 4), (-6, -9.6, 1.8, 6, -5, 4.2), (-6.5, -3, .4, 6.5, 3, 3)])

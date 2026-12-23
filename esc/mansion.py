import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico; TE = ML.tela
mar = [ML.piedra('Marmol%d' % i, c, specks=(), veins=v, rough=.10, coat=.6) for i, (c, v) in enumerate((('#ebe8f2', .55), ('#e3dfee', .75), ('#f2eff7', .40)))]; marn = ML.piedra('MarmolN', '#3a2f55', specks=(), veins=.5, rough=.12, coat=.6); jun = P('Junta', H('#b9b2c9')); par = P('Pared', H('#e9e4f3')); parv = P('ParedV', H('#6f58a8')); parv2 = P('ParedV2', H('#5b4691')); techo = P('Techo', H('#f0edf7')); bl = L('Blanco', H('#f7f5fb'), wear=0); ne = L('Negro', H('#1d1a2a'), wear=0); hie = L('Hierro', H('#2b2740'), wear=0); sof = TE('Sofa', H('#f6f3fa')); sof2 = TE('Sofa2', H('#e6e0f0')); coj = [TE('Coj%d' % i, H(c)) for i, c in enumerate(('#7a5cc4', '#b79ae6', '#4b3a86'))]; alf = TE('Alfombra', H('#b7a8dc')); alf2 = TE('Alfombra2', H('#8f7cc4')); oro = L('Oro', H('#dd9a14'), rough=.18, wear=0); oro2 = L('Oro2', H('#b87a12'), rough=.2, wear=0); cri = L('CristalB', H('#a9b9e6'), rough=.05, wear=0); car = P('Carton', H('#c99a68')); car2 = P('Carton2', H('#b98755')); cin = P('Cinta', H('#ead8b4')); pap = ML.papel('Papel', H('#f8f5fb')); h1 = ML.hoja('Hoja1', H('#4f8a6a'), H('#2b5a4a')); h2 = ML.hoja('Hoja2', H('#6fa07a'), H('#3d6b58')); lib = [PL('L%d' % i, H(c)) for i, c in enumerate(('#7a5cc4', '#d8d2ea', '#e08ac0'))]; cor = TE('Visillo', H('#cfc2ee'))
X, Y, Z = 12.0, 9.0, 4.2; N = F((0, Y, 0), 0); I = F((0, 0, 0), 90); D = F((X, 0, 0), -90); S = F((0, 0, 0), 180); rnd = random.Random(12)
def em(g, fn, *a, **k): q = CUR[0]; CUR[0] = g; fn(*a, **k); CUR[0] = q
led = emisor('Led', '#a678ff', 5); fri = emisor('LuzFria', '#e6e6ff', 6); fue = emisor('Fuego', '#ff8a4a', 6); fu2 = emisor('Fuego2', '#ffc27a', 9)
grupo('sala')
en('base', box, (X/2, Y/2+.6, -.09), (X+.6, Y+1.8, .1), jun, 0); ti = [[], [], []]
for i in range(10):
    for j in range(8): ti[(i*5+j*3+i*j) % 3].append((.6+i*1.2, .6+j*1.2, -.02))
[rejilla([c for c in q if c[1] < Y+.6], (1.194, 1.194, .04), m, .002) for q, m in zip(ti, mar)]
HU = (10.45, 12.0, 3.6, 7.2)       # hueco de la escalera en el techo
for a, b, c, d in ((-.3, HU[0], -.3, Y+.3), (HU[0], X+.3, -.3, HU[2]), (HU[0], X+.3, HU[3], Y+.3)): box(((a+b)/2, (c+d)/2, Z+.10), (b-a, d-c, .20), techo, 0)
for c, s in (((11.2, HU[3]+.05, 5.7), (1.7, .1, 2.8)), ((11.2, HU[2]-.05, 5.7), (1.7, .1, 2.8)), ((HU[0]-.05, 5.4, 5.7), (.1, 3.7, 2.8)), ((X+.05, 5.4, 5.7), (.1, 3.7, 2.8)), ((11.2, 5.4, 7.1), (1.7, 3.7, .1))): box(c, s, parv, 0)
box((11.2, HU[3]+.0, Z+.10), (1.6, .06, .22), bl, .01)
# foseado con led
FO = (2.6, 9.4, 1.6, 7.4); [box(((FO[0]+FO[1])/2, y, Z-.07), (FO[1]-FO[0]+.3, .30, .14), techo, .01) for y in FO[2:]]; [box((x, (FO[2]+FO[3])/2, Z-.07), (.30, FO[3]-FO[2], .14), techo, .01) for x in FO[:2]]
[em('emis_a', box, ((FO[0]+FO[1])/2, y+s*.165, Z-.04), (FO[1]-FO[0]-.3, .02, .03), led, 0) for y, s in ((FO[2], 1), (FO[3], -1))]; [em('emis_a', box, (x+s*.165, (FO[2]+FO[3])/2, Z-.04), (.02, FO[3]-FO[2]-.3, .03), led, 0) for x, s in ((FO[0], 1), (FO[1], -1))]
# paredes laterales
I.muro(-.3, Y+.3, Z, .2, par); D.muro(-Y-.3, .3, Z, .2, par)
for y0, y1 in ((.25, 2.45), (6.05, 8.75)):       # listones violeta a los lados de la chimenea
    I.box(((y0+y1)/2, -.01, Z/2), (y1-y0, .02, Z-.2), parv2, .004); rejilla([I.p(y0+.05+k*.10, -.04, Z/2) for k in range(int((y1-y0)/.10))], (.05, .055, Z-.2), parv, .006, rot=I.M)
for k in range(5): D.box((-.95-k*1.8, -.012, Z/2+.05), (1.66, .024, Z-.5), par, .01); [D.box((-.95-k*1.8, -.030, Z/2+.05+s*(Z-.62)/2), (1.54, .016, .05), bl, .006) for s in (-1, 1)]; [D.box((-.95-k*1.8+s*.745, -.030, Z/2+.05), (.05, .016, Z-.62), bl, .006) for s in (-1, 1)]
for f, a, b in ((I, 0, Y), (D, -Y, 0)): f.box(((a+b)/2, -.03, .07), (b-a, .06, .14), bl, .01); f.box(((a+b)/2, -.04, Z-.06), (b-a, .08, .12), bl, .02)
# ventanal de suelo a techo
[N.box((X/2, .06, z), (X+.2, .22, h), hie, .01) for z, h in ((.03, .06), (Z-.06, .16))]; [N.box((k*2.0, .06, Z/2), (.08, .18, Z), hie, .008) for k in range(7)]; N.box((X/2, .06, 3.05), (X, .10, .05), hie, .006); N.box((5.0, -.03, 1.1), (.03, .05, .5), oro, .008)
for a, b in ((.06, .75), (11.35, 11.94)): cortina(N, a, b, .02, Z-.08, cor, -.16, .055, 6)
grupo('salon')
# alfombra y sofá blanco larguísimo: centro (6, 5), mira a -y; asiento a 0,43
box((6, 3.75, .012), (6.2, 3.3, .024), alf, .010, 3); [box((6, 3.75+s*1.45, .0245), (6.0, .05, .006), alf2, .002) for s in (-1, 1)]; [box((6+s*2.93, 3.75, .0245), (.05, 2.95, .006), alf2, .002) for s in (-1, 1)]
SX = 5.6; box((6, 5.02, .19), (SX, 1.02, .20), sof2, .05, 4); [box((6+q, 5.02+s*.38, .055), (.07, .07, .10), oro, .01) for q in (-2.6, -.9, .9, 2.6) for s in (-1, 1)]
for k in range(4): x = 6-SX/2+.30+(k+.5)*(SX-.60)/4; w = (SX-.60)/4; box((x, 4.90, .345), (w-.012, .80, .17), sof, .055, 5); box((x, 5.36, .62), (w-.015, .24, .44), sof, .085, 6, rot=R(-9))
box((6, 5.50, .45), (SX, .16, .62), sof2, .06, 5); [box((6+s*(SX/2-.13), 5.02, .38), (.28, 1.02, .42), sof, .09, 6) for s in (-1, 1)]
for x, m, r, z in ((3.72, 0, 14, .64), (4.05, 1, -8, .60), (8.25, 2, -12, .63)): box((x, 5.10, z), (.46, .15, .44), coj[m], .07, 6, rot=R(-20, r, 0))
# manta caída en el brazo
cortina(F((8.66, 5.0, 0), 90), -.36, .30, .30, .612, coj[1], -.030, .010, 5); box((8.67, 4.97, .600), (.32, .66, .022), coj[1], .010, 3)
# mesa baja de mármol: centro (6, 3.55), alto 0,38
box((6, 3.55, .345), (2.1, .95, .07), mar[2], .015, 3); [box((6+s*.70, 3.55, .16), (.14, .78, .30), marn, .012) for s in (-1, 1)]; box((6, 3.55, .10), (1.3, .10, .04), oro, .008)
for k in range(3): box((5.35+.01*k, 3.68, .395+k*.035), (.34, .25, .033), lib[k], .005, rot=R(0, 0, 4-6*k))
copa((6.35, 3.42, .38), cri, 1.1); box((6.62, 3.70, .388), (.055, .17, .016), ne, .006, rot=R(0, 0, -20)); torno((6.0, 3.62, .38), [(.10, 0), (.16, .05), (.17, .09), (.155, .09), (.10, .02), (.0005, .015)], oro, 32)
# chimenea eléctrica en x=0 (y 2,6–5,9)
I.box((4.25, -.22, Z/2), (3.3, .44, Z), marn, .01); I.box((4.25, -.30, .20), (3.7, .60, .40), mar[2], .015); I.box((4.25, -.445, .86), (2.3, .02, .50), ne, .006); I.box((4.25, -.46, .60), (2.36, .05, .04), oro, .006); I.box((4.25, -.46, 1.12), (2.36, .05, .04), oro, .006); [I.box((4.25+s*1.17, -.46, .86), (.04, .05, .56), oro, .006) for s in (-1, 1)]; [I.esf((3.25+k*.105, -.475, .635), .035, cri, (1.3, .7, .8), sub=1) for k in range(20)]
for k in range(17): q = 3.29+k*.12; h_ = .20+.12*math.sin(k*2.3)**2+.04*(k % 3); em('emis_a', torno, I.p(q, -.475, .64), [(.0005, 0), (.036, h_*.2), (.030, h_*.45), (.011, h_*.78), (.0005, h_)], fu2 if k % 3 == 1 else fue, 10, tapa=False)
cuadro(F((.44, 0, 0), 90), (4.25, 0, 2.45), 1.9, 1.35, oro, bl, [('e', -.35, .10, .36, .36, coj[0]), ('e', .25, -.12, .46, .46, coj[1]), ('c', .1, -.42, 1.2, .05, oro), ('e', .52, .34, .13, .13, lib[2])], None, .06)
torno((.40, 2.95, .40), [(.07, 0), (.13, .10), (.14, .20), (.06, .36), (.05, .44), (.07, .46)], bl, 30); [tubo([(.40, 2.95, .80), (.40+.10*math.cos(k*1.9), 2.95+.12*math.sin(k*1.9), 1.15), (.40+.15*math.cos(k*1.9), 2.95+.22*math.sin(k*1.9), 1.45+.06*k)], .006, car2, 6) for k in range(5)]
# lámpara de arco apagada… y anillos de luz fría
cyl((9.45, 5.9, .03), .22, .06, mar[2], seg=36); tubo([(9.45, 5.9, .05)]+[(9.45-1.146*(1-math.cos(t)), 5.9-.509*(1-math.cos(t)), .05+2.30*math.sin(t)) for t in [k*.175 for k in range(1, 11)]]+[(8.10, 5.30, 2.27)], .018, oro); 
torno((8.0, 5.26, 2.02), [(.21, 0), (.20, .06), (.12, .16), (.03, .21), (.0005, .22)], oro, 32, tapa=False); tubo([(8.0, 5.26, 2.23), (8.10, 5.30, 2.29)], .012, oro); em('emis_a', esf, (8.0, 5.26, 2.06), .07, fri)
for r, z, dx in ((.85, 3.15, 0), (.60, 2.80, .18), (.36, 3.45, -.15)): aro((6+dx, 3.6, z+.022), r, .020, oro, R(5, 4), 72); em('emis_a', aro, (6+dx, 3.6, z-.004), r, .015, fri, R(5, 4), 72); [tubo([(6+dx+r*math.cos(a), 3.6+r*math.sin(a), z+.03+r*(math.sin(a)*.087-math.cos(a)*.07)), (6+dx*.3, 3.6, Z)], .003, ne, 5) for a in (0, 2.09, 4.19)]
cyl((6, 3.6, Z-.02), .16, .04, oro, seg=30)
grupo('objetos')
# busto dorado ridículo (1,7 / 7,5), mira a -y girado hacia el sofá
f = F((1.75, 7.45, 0), 28); f.box((0, 0, .06), (.86, .86, .12), mar[2], .015); f.box((0, 0, .52), (.62, .62, .84), marn, .012); f.box((0, 0, .97), (.76, .76, .08), mar[2], .015); f.box((0, -.322, .60), (.40, .02, .22), oro, .008); f.texto('YO', (0, -.336, .60), .17, ne, .003)
z0 = 1.01; torno(f.p(0, 0, z0), [(.20, 0), (.21, .03), (.10, .07), (.09, .13), (.16, .17)], oro2, 36); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1)
for v in bm.verts:
    if v.co.z < -.35: v.co.z = -.35-(v.co.z+.35)*.12
bmesh.ops.scale(bm, vec=(.46, .25, .30), verts=bm.verts); bmesh.ops.transform(bm, matrix=T(f.p(0, 0, z0+.27)) @ f.M, verts=bm.verts); malla('Hombros', bm, oro)
f.cyl((0, 0, z0+.60), .095, .22, oro); [f.box((s*.09, -.225, z0+.42), (.16, .05, .16), oro2, .02, 3, rot=R(24, s*38)) for s in (-1, 1)]; f.box((0, -.262, z0+.44), (.10, .03, .06), oro2, .012, rot=R(20)); f.box((0, -.262, z0+.32), (.07, .02, .16), oro2, .012, rot=R(8))
zc = z0+.95; f.esf((0, 0, zc), .30, oro, (.93, .90, 1.02), sub=5); [f.esf((s*.285, .01, zc-.02), .062, oro, (.55, .8, 1.15)) for s in (-1, 1)]; f.esf((0, -.285, zc-.06), .036, oro, (.9, 1, 1)); [f.esf((-.16+k*.075, -.02-.13*math.sin(k*.75+.4), zc+.255+.045*math.sin(k*.7)), .095, oro, (1, 1.1, .8)) for k in range(6)]; [f.esf((.2*math.cos(a), .10+.12*math.sin(a), zc+.20), .11, oro) for a in (.3, 1.2, 2.1, 2.9)]
for s in (-1, 1): aro(f.p(s*.120, -.292, zc+.02), .092, .016, ne, f.M @ R(90, 0, s*9), 40); f.cyl((s*.120, -.284, zc+.02), .086, .008, cri, rot=R(90, 0, s*9), seg=32); f.tubo([(s*.212, -.27, zc+.03), (s*.285, -.10, zc+.04), (s*.290, .03, zc+.03)], .011, ne)
f.tubo([(-.035, -.30, zc+.03), (0, -.31, zc+.045), (.035, -.30, zc+.03)], .013, ne)
# piano de cola blanco: centro (8,9 / 7,35); teclado hacia -x-y; banqueta delante
f = F((8.75, 7.30, 0), -52); OUT_ = [(-.75, -.55), (.75, -.55), (.75, .15), (.70, .50), (.48, .80), (.22, 1.05), (.10, 1.38), (-.12, 1.58), (-.42, 1.62), (-.66, 1.48), (-.75, 1.20)]
def prisma(pts, z, h, m, b=.012): q = poli(pts, h, m, T(f.p(0, 0, z)) @ f.M); return q
prisma(OUT_, .66, .30, bl); prisma([(x*1.012, y*1.008+.004) for x, y in OUT_], .955, .012, oro); prisma([(-.75, -.86), (.75, -.86), (.75, -.54), (-.75, -.54)], .66, .10, bl); [f.box((s*.715, -.70, .82), (.07, .32, .13), bl, .02, 3) for s in (-1, 1)]; f.box((0, -.71, .775), (1.35, .19, .03), pap, .004); [f.box((-.655+k*.0253*1.0, -.745, .7925), (.022, .15, .010), bl, .001, 1) for k in range(52)]; [f.box((-.642+k*.0253, -.70, .803), (.012, .095, .014), ne, .002, 1) for k in range(51) if k % 7 not in (2, 6)]; f.box((0, -.59, .86), (1.35, .03, .16), bl, .008); f.box((0, -.40, 1.10), (.62, .02, .24), bl, .008, rot=R(-18)); f.box((0, -.44, .985), (.66, .06, .02), bl, .006)
# tapa abierta: gira sobre el lado recto (x=-0,75)
M2 = T(f.p(-.75, 0, .985)) @ f.M @ R(0, -34) ; poli([(x+.75, y) for x, y in OUT_ if y > -.3]+[(0, -.2), (1.5, -.2)][::1][:0]+[] if 0 else [(0, -.20), (1.5, -.20), (1.5, .15), (1.45, .50), (1.23, .80), (.97, 1.05), (.85, 1.38), (.63, 1.58), (.33, 1.62), (.09, 1.48), (0, 1.20)], .022, bl, M2); f.tubo([(.52, .30, .97), (.27, .30, 1.665)], .012, oro); prisma([(x*.90+(-.0), y*.90+.06) for x, y in OUT_], .962, .008, oro2)
for x, y in ((-.62, -.40), (.62, -.40), (-.28, 1.25)): torno(f.p(x, y, .06), [(.030, 0), (.034, .05), (.045, .50), (.07, .60)], bl, 20); f.esf((x, y, .035), .035, oro, sub=2)
f.box((0, -.10, .36), (.10, .06, .60), bl, .01); f.box((0, -.16, .08), (.26, .12, .05), bl, .01); [f.box((-.07+k*.07, -.25, .07), (.03, .12, .015), oro, .005) for k in range(3)]
f.box((0, -1.32, .47), (.72, .34, .08), sof, .035, 4); f.box((0, -1.32, .41), (.74, .36, .05), bl, .01); [f.box((s*.31, -1.32+q*.13, .20), (.05, .05, .38), bl, .008) for s in (-1, 1) for q in (-1, 1)]
# cajas sin abrir
def caja(x, y, z, w, d, h, rz, m, t=None):
    f = F((x, y, z), rz); f.box((0, 0, h/2), (w, d, h), m, .010); f.box((0, 0, h+.0005), (w+.004, .07, .004), cin, 0); [f.box((0, s*(d/2+.001), h-.06), (.07, .004, .12), cin, 0) for s in (-1, 1)]; [f.box((s*(w/2+.001), 0, h-.06), (.004, .07, .12), cin, 0) for s in (-1, 1)]
    if t: f.texto(t, (0, -d/2-.003, h*.42), min(.13, w*1.25/len(t)), ne, .001); f.box((w*.28, -d/2-.002, h*.76), (.14, .003, .09), pap, 0)
caja(1.05, 1.15, 0, .95, .75, .62, 12, car, 'FRÁGIL'); caja(1.02, 1.12, .625, .70, .55, .45, -6, car2, 'NO ABRIR'); caja(1.0, 1.16, 1.08, .42, .36, .28, 18, car); caja(2.05, 1.05, 0, .62, .55, .48, -14, car2, 'LUJO'); caja(1.95, 1.95, 0, .50, .46, .34, 28, car, 'CUBIERTOS'); caja(3.55, 8.15, 0, .80, .60, .55, -8, car, 'FRÁGIL'); caja(3.50, 8.15, .555, .50, .42, .34, 10, car2, 'JARRÓN'); caja(9.45, 1.0, 0, .72, .60, .52, -20, car2, 'LÁMPARA')
f = F((9.2, 2.0, 0), 24); f.box((0, 0, .15), (.44, .44, .30), coj[0], .01); f.box((0, 0, .325), (.46, .46, .06), coj[2], .01); f.box((0, 0, .18), (.06, .448, .36), oro, .004); f.box((0, 0, .18), (.448, .06, .36), oro, .004); [f.esf((s*.07, 0, .39), .065, oro, (1.2, .5, .7), rot=R(0, s*-25)) for s in (-1, 1)]     # regalo sin abrir
planta((.62, 8.45, 0), .55, 2.0, h1, h2, 30, 3, bl)
grupo('escalera')
# escalera flotante en x=12: 16 peldaños desde y=1,3 (sube hacia +y)
NP = 16; HP = Z/NP; for_ = [(1.45+k*.335, (k+1)*HP) for k in range(NP)]
for k, (y, z) in enumerate(for_): box((11.32, y, z-.045), (1.36, .36, .09), mar[2], .012); box((11.32, y-.175, z-.045), (1.34, .012, .03), oro, .004); em('emis_a', box, (11.32, y+.02, z-.096), (1.1, .03, .010), led, 0) if k % 2 == 0 else None
bm = bmesh.new(); v = [bm.verts.new(q) for q in ((10.66, for_[0][0]-.15, for_[0][1]+.02), (10.66, for_[-1][0]+.15, for_[-1][1]+.02), (10.66, for_[-1][0]+.15, for_[-1][1]+.10), (10.66, for_[0][0]-.15, for_[0][1]+.10))]; bm.faces.new(v); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.02); malla('Zanca', bm, oro)
p0, p1 = Vector((10.66, for_[0][0], for_[0][1]+.95)), Vector((10.66, for_[-1][0], for_[-1][1]+.95)); tubo([p0, p1], .022, oro); [tubo([(10.66, y, z-.02), (10.66, y, z+.95)], .008, hie, 6) for y, z in for_]; cyl((10.66, for_[0][0], .60), .03, 1.2, oro); esf((10.66, for_[0][0], 1.24), .055, oro)
grupo('frente')
# pared y=0 (grupo propio: se puede ocultar) con puertón doble centrado en x=4
S.muro(-X, 0, Z, .2, par); S.box((-X/2, -.03, .07), (X, .06, .14), bl, .01); S.box((-X/2, -.04, Z-.06), (X, .08, .12), bl, .02)
c = -4.0; S.box((c, -.03, 1.52), (2.26, .08, 3.04), marn, .015)
for s in (-1, 1): S.box((c+s*.50, -.075, 1.46), (.97, .05, 2.90), bl, .012); [S.box((c+s*.50, -.105, z), (.70, .016, h), bl, .012) for z, h in ((2.10, 1.30), (.72, 1.0))]; [S.box((c+s*.50, -.115, z), (.58, .012, h), par, .01) for z, h in ((2.10, 1.18), (.72, .88))]; S.tubo([(c+s*.08, -.10, 1.05), (c+s*.08, -.16, 1.07), (c+s*.08, -.16, 1.85), (c+s*.08, -.10, 1.87)], .016, oro)
for x in (-7.2, -9.3): cuadro(S, (x, 0, 2.05), 1.35, 1.75, oro, par, [], None, .06)          # marcos vacíos
S.box((-8.25, -.20, .84), (2.4, .38, .05), mar[2], .01); [S.box((-8.25+s*.95, -.20, .41), (.08, .32, .82), oro, .012) for s in (-1, 1)]; torno((8.6, .20, .865), [(.05, 0), (.10, .08), (.11, .16), (.04, .30), (.05, .33)], coj[2] if 0 else marn, 28); torno((7.75, .20, .865), [(.09, 0), (.14, .05), (.15, .08), (.135, .08), (.0005, .02)], oro, 28)
grupo('terraza')
te = ML.piedra('Terraza', '#8d80b0'); box((X/2, 10.75, -.08), (18, 3.3, .1), te, 0); [box((-3+k*1.5, 12.3, .55), (.05, .05, 1.10), hie, .008) for k in range(13)]; box((X/2, 12.3, 1.10), (18, .07, .05), bl, .012); [box((X/2, 12.3, z), (18, .02, .02), hie, 0) for z in (.25, .53, .81)]; planta((2.2, 11.4, 0), .5, 1.3, h1, h2, 26, 5, bl); planta((10.3, 11.5, 0), .5, 1.3, h1, h2, 26, 7, bl); [(box((7.2+k*1.5, 11.3, .28), (.62, 1.5, .10), sof, .04, 3), box((7.2+k*1.5, 11.3, .12), (.5, 1.3, .22), bl, .02)) for k in range(2)]
grupo('fuera'); ciu = [P('Ciu%d' % i, H(c)) for i, c in enumerate(('#3a2c6e', '#4a3885', '#5d479c'))]; box((X/2, 130, -30.2), (420, 230, .4), P('SueloC', H('#2a2058')), 0); vs = {0: [], 1: [], 2: []}
for k in range(95):
    fila = k % 3; y = (48, 72, 100)[fila]+rnd.uniform(-7, 7); x = 6+(k//3-15.5)*(5.4, 7.6, 10)[fila]+rnd.uniform(-1, 1); w = rnd.uniform(4.5, 8); h = rnd.uniform(16, 30)+fila*6+(16 if rnd.random() > .84 else 0)-abs(x-6)*.05; zb = -30; box((x, y, zb+h/2), (w, w, h), ciu[fila], .05, 1)
    if h > 40: tubo([(x, y, zb+h), (x, y, zb+h+6)], .12, ciu[2], 6)
    nx = int(w/1.05); nz = int(h/1.5)
    for i in range(nx):
        for j in range(nz):
            if zb+1+j*1.5 > -16 and rnd.random() < .42: vs[rnd.choice((0, 0, 1, 2))].append((x-w/2+.7+i*1.05, y-w/2-.03, zb+1+j*1.5))
for q in vs: em('emis_c', rejilla, vs[q], (.55, .04, .75), emisor('Vent%d' % q, ('#ffd08a', '#ff9fd0', '#a9c8ff')[q], (1.5, 1.2, 1.3)[q]), 0)
em('emis_c', esf, (-34, 150, 47), 4.2, emisor('Luna', '#fff0f6', 1.8)); [em('emis_c', esf, (-150+k*8.2+(k*37 % 9), 160, 28+(k*53 % 60)), .28+.12*(k % 3), bpy.data.materials['Luna'], sub=1) for k in range(38)]
# luces
area((6, 8.8, 2.2), (6, 3, .6), (11.4, 3.9), 300, (.60, .36, 1)); area((6, 3.6, Z-.25), (6, 3.6, 0), (6.4, 5.4), 50, (.66, .56, 1)); punto((6, 3.6, 2.7), 42, (.88, .88, 1), .5); foco((2.6, 5.7, 4.0), (1.75, 7.45, 1.7), 260, (1, .93, .85), 34, .08); punto((.75, 4.25, .95), 26, (1, .48, .28), .15); foco((8.0, 5.6, 4.1), (8.9, 7.4, .9), 170, (.85, .82, 1), 48, .1); area((11.2, 5.4, 6.9), (11.2, 5.2, 3), (1.2, 3), 70, (.80, .72, 1)); foco((1.5, 2.2, 4.0), (1.4, 1.3, .5), 90, (.85, .8, 1), 60, .1); area((6, .6, 3.6), (6, 4.6, .4), (9, 1), 22, (.72, .66, 1))
punto((8.0, 5.26, 1.95), 24, (.95, .90, 1), .07)
cielo('#d978b8', '#35247a', .75)
hornear('mansion', {'base': 256, 'sala': 4096, 'salon': 4096, 'objetos': 4096, 'escalera': 2048, 'frente': 1024, 'terraza': 1024, 'fuera': 1024}, [((6.0, .5, 1.6), (6.0, 6, 1.35), 55), ((9.6, 1.4, 1.7), (2.2, 6.2, 1.2), 58), ((2.6, 3.2, 1.6), (10.5, 6.2, 1.5), 60), ((3.4, 5.9, 1.65), (1.6, 7.6, 1.6), 48)], .55, vol=[(.3, .3, .3, 11.7, 8.7, 3.4), (10.8, 1.5, 2, 11.8, 7, 5.6)])

import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico
osc = P('ParedOsc', H('#14474d')); jun = ML.junta('Junta', H('#d5e4dc')); az = [ML.azulejo('Az%d' % i, H(c)) for i, c in enumerate(('#79c2b1', '#6bb7a7', '#8accbb', '#5fae9f'))]; techo = P('Techo', H('#c9ddd8')); su1 = ML.baldosa('Su1', H('#e9ece2')); su2 = ML.baldosa('Su2', H('#1f5a5e')); por = ML.ceramica('Porcelana', H('#f6f6f0')); mad = W('Madera', H('#a9683a'), H('#6d3d20'), axis='X'); madz = W('MaderaZ', H('#a9683a'), H('#6d3d20'), axis='Z'); enc = ML.piedra('Encimera', '#f3ece0'); lat = L('Laton', H('#d9a441'), rough=.2); cro = L('Cromo', H('#cfd9dc'), rough=.1); bl = L('Blanco', H('#f4f1e6')); ne = L('Negro', H('#1f2a30')); pue = L('Puerta', H('#e6dcc4')); to1 = ML.tela('Toalla1', H('#f0a63c')); to2 = ML.tela('Toalla2', H('#f5ead2')); to3 = ML.tela('Toalla3', H('#d8654a')); cor = ML.tela('Cortina', H('#f2e3c2')); cor2 = ML.tela('Cortina2', H('#e59a3a')); alf = ML.tela('Alfombra', H('#e8b45a')); alf2 = ML.tela('Alfombra2', H('#f7ecd2')); h1 = ML.hoja('Hoja1', H('#4f9a5a'), H('#2a6440')); h2 = ML.hoja('Hoja2', H('#77b45a'), H('#3f7440')); pap = ML.papel('Papel', H('#faf3e2')); mim = W('Mimbre', H('#d6a567'), H('#9c6c38'), axis='X', ring=22)
CO = [PL('C%d' % i, H(c)) for i, c in enumerate(('#e0584a', '#3f86b8', '#f3b93a', '#57a86a', '#ee8a3a', '#8a6ac4', '#ee95a6'))]; rnd = random.Random(4); X, Y, Z = 2.6, 2.4, 2.6; E0, E1, EZ0, EZ1 = .65, 1.95, 1.08, 2.08
D = F((X, 0, 0), -90); I = F((0, 0, 0), 90); PU = F((0, 0, 0), 180); FR = F((0, Y, 0), 0)   # D: pared x=2,6 (local x = -y ... ver abajo) · I: pared x=0 (local x = y) · PU: puerta (local x = -x) · FR: pared del espejo
# en D el punto local (-y, ...) cae en la y del mundo
VE = (.98, 1.52, 1.50, 2.12)
grupo('sala')
en('base', box, (X/2, Y/2, -.08), (X+.3, Y, .08), ne, 0); s1, s2 = [], []
for i in range(13):
    for j in range(12): (s1 if (i+j) % 2 else s2).append((.1+i*.2, .1+j*.2, -.02))
rejilla(s1, (.196, .196, .04), su1, .003); rejilla(s2, (.196, .196, .04), su2, .003); en('base', box, (X/2, Y/2, -.028), (X, Y, .03), jun, 0)
box((X/2, Y/2, Z+.05), (X+.3, Y, .1), techo, 0)
I.muro(0, Y, Z, .12, osc); D.muro(-Y, 0, Z, .16, osc, [(-VE[1], -VE[0], VE[2], VE[3])])
def tile(f, a, b, hue=()): en('base', f.box, ((a+b)/2, -.001, .75), (b-a, .006, 1.5), jun, 0); azulejos(f, a, b, .0, 1.5, .15, az, hue); f.box(((a+b)/2, -.012, 1.517), (b-a, .026, .034), su2, .008)
tile(I, 0, Y); tile(D, -Y, 0); [f.box(((a+b)/2, -.02, Z-.03), (b-a, .04, .06), techo, .015) for f, a, b in ((I, 0, Y), (D, -Y, 0))]
# ventanita
c = -(VE[0]+VE[1])/2; w = VE[1]-VE[0]; zc = (VE[2]+VE[3])/2; h_ = VE[3]-VE[2]
for q in (-VE[0], -VE[1]): D.box((q, .02, zc), (.055, .14, h_+.05), bl, .01)
for z in (VE[2], VE[3]): D.box((c, .02, z), (w+.066, .156, .055), bl, .01)
D.box((c, .05, zc), (.03, .04, h_), bl, .006); D.box((c, -.05, VE[2]-.012), (w+.16, .12, .035), bl, .01); planta(D.p(c+.17, -.05, VE[2]+.005), .10, .20, h1, h2, 14, 3, CO[4]); cyl(D.p(c-.16, -.05, VE[2]+.045), .03, .08, CO[1]); cyl(D.p(c-.08, -.05, VE[2]+.03), .026, .05, CO[2])
grupo('puerta')
PA = (.90, 1.72, 0, 2.12); PU.muro(-X, 0, Z, .12, osc, [(-PA[1], -PA[0], 0, PA[3])]); hu = [(-PA[1]-.07, -PA[0]+.07, 0, 2.2)]; [azulejos(PU, a, b, 0, 1.5, .15, az) for a, b in ((-X, -PA[1]-.07), (-PA[0]+.07, 0))]
for a, b in ((-X, -PA[1]-.07), (-PA[0]+.07, 0)): en('base', PU.box, ((a+b)/2, -.001, .75), (b-a, .006, 1.5), jun, 0); PU.box(((a+b)/2, -.012, 1.517), (b-a, .026, .034), su2, .008)
PU.box((-X/2, -.02, Z-.03), (X, .04, .06), techo, .015)
for q in (-PA[0]+.035, -PA[1]-.035): PU.box((q, .0, 1.08), (.075, .17, 2.16), mad, .012)
c = -(PA[0]+PA[1])/2; PU.box((c, 0, 2.16), (PA[1]-PA[0]+.15, .17, .08), mad, .012); PU.box((c, .03, 1.06), (PA[1]-PA[0]-.01, .045, 2.10), pue, .008)
for z, h_ in ((1.53, .86), (.52, .72)): PU.box((c, .004, z), (.56, .014, h_), pue, .012); PU.box((c, -.004, z), (.46, .012, h_-.10), pue, .012)
PU.cyl((c+.33, -.01, 1.02), .026, .015, lat, rot=R(90)); PU.tubo([(c+.33, -.01, 1.02), (c+.33, -.055, 1.02), (c+.22, -.06, 1.02)], .011, lat)
for k, (dx, m, hh) in enumerate(((-.10, to3, .74), (.10, to2, .62))): PU.esf((c+dx, -.03, 1.86), .018, lat); cortina(PU, c+dx-.075, c+dx+.075, 1.86-hh, 1.855, m, -.052, .020, 3, .3)   # albornoz / toalla colgados
PU.box((-2.13, -.02, 1.95), (.44, .04, .20), ne, .02, 3)      # reloj digital
cuadro(PU, (-.45, 0, 1.92), .44, .36, mad, bl, [('e', .0, .06, .07, .07, CO[2])]); PU.texto('HOY SERÁ', (-.45, -.028, 1.865), .058, ne, .001); PU.texto('UN GRAN DÍA', (-.45, -.028, 1.795), .050, CO[0], .001)
box((1.31, -.16, -.02), (1.2, .4, .04), mad, .003); box((1.31, -.30, 1.1), (1.3, .05, 2.3), osc, 0)
grupo('muebles')
# bañera junto a x=0
box((.36, .93, .27), (.72, 1.66, .54), por, .06, 4); box((.36, .93, .555), (.74, 1.68, .05), por, .024, 4); 
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1); bmesh.ops.scale(bm, vec=(.29, .73, .02), verts=bm.verts); bmesh.ops.transform(bm, matrix=T((.36, .93, .573)), verts=bm.verts); malla('Agua', bm, L('Agua', H('#5fb6bd'), rough=.05))
for k in range(26): a = k*2.399; q = math.sqrt(k/26); esf((.36+.22*q*math.cos(a), .55+.33*q*math.sin(a), .60), .035+.02*(k % 3), bl, sub=2)
box((.727, .93, .28), (.016, 1.5, .42), az[0], .01)
torno((.36, 1.10, .605), [(.02, 0), (.055, .01), (.06, .035), (.045, .06), (.01, .065)], CO[2], 20); esf((.36, 1.145, .69), .033, CO[2], sub=2); cyl((.36, 1.18, .688), .012, .03, CO[4], r2=.006, rot=R(-90), seg=10, b=0); [esf((.36+s*.014, 1.170, .70), .005, ne, sub=1) for s in (-1, 1)]     # patito
I.tubo([(1.64, -.03, 1.0), (1.64, -.03, 2.12), (1.64, -.30, 2.18), (1.64, -.30, 2.12)], .012, cro); cyl((.30, 1.64, 2.09), .085, .03, cro, r2=.05); I.box((1.64, -.045, .98), (.20, .06, .05), cro, .02); [I.esf((1.64+s*.12, -.05, .98), .026, cro) for s in (-1, 1)]; I.tubo([(1.64, -.06, .97), (1.64, -.16, .96), (1.64, -.17, .90)], .016, cro)
I.box((.95, -.06, 1.18), (.50, .12, .02), cro, .005); [botella(I.p(.78+k*.10, -.06, 1.19), .20+.03*(k % 2), CO[(3, 6, 1, 4)[k]], bl, pap) for k in range(4)]
tubo([(.77, .02, 2.14), (.77, 2.38, 2.14)], .012, lat); CT = F((.77, 0, 0), 90); cortina(CT, .06, .62, .22, 2.12, cor, 0, .045, 6, .25); cortina(CT, .06, .62, .30, .42, cor2, 0, .052, 6, .25); [aro((.77, .09+k*.085, 2.14), .022, .003, lat, R(90), 14) for k in range(7)]
# mueble de lavabo x 0,65–1,95 · y 1,90–2,40 · encimera a 0,86
box((1.3, 2.155, .47), (1.26, .48, .66), mad, .012); box((1.3, 2.17, .07), (1.18, .42, .14), ne, .004); box((1.3, 2.145, .83), (1.32, .51, .06), enc, .012)
for k in range(3): x = 1.3+(k-1)*.415; box((x, 1.91, .64), (.395, .025, .25), madz, .010); box((x, 1.91, .32), (.395, .025, .34), madz, .010); tubo([(x-.06, 1.885, .69), (x+.06, 1.885, .69)], .008, lat); tubo([(x+(.13 if k < 1 else -.13), 1.885, .36), (x+(.13 if k < 1 else -.13), 1.885, .46)], .008, lat)
torno((1.3, 2.13, .86), [(.12, 0), (.18, .03), (.215, .09), (.215, .10), (.20, .10), (.165, .045), (.10, .022), (.0005, .020)], por, 40, tapa=False); cyl((1.3, 2.13, .885), .02, .006, cro); torno((1.3, 2.335, .86), [(.03, 0), (.03, .01), (.017, .02), (.015, .20)], lat, 16); tubo([(1.3, 2.335, 1.05), (1.3, 2.31, 1.07), (1.3, 2.22, 1.065), (1.3, 2.19, 1.03)], .013, lat); tubo([(1.3, 2.335, 1.06), (1.3, 2.36, 1.075)], .009, lat)
torno((.90, 2.27, .86), [(.036, 0), (.040, .10), (.036, .10), (.033, .02)], CO[4], 20); [(tubo([(.90+.012*s, 2.27, .88), (.90+.034*s, 2.27+.01*s, 1.05)], .005, m), box((.90+.036*s, 2.27+.01*s-.008, 1.06), (.012, .014, .030), bl, .003)) for s, m in ((-1, CO[1]), (1, CO[0]))]
box((1.02, 2.02, .872), (.15, .035, .024), bl, .010, rot=R(0, 0, 24)); box((1.085, 2.05, .872), (.03, .03, .020), CO[0], .006, rot=R(0, 0, 24)); torno((1.62, 2.28, .86), [(.035, 0), (.038, .02), (.038, .12), (.012, .14), (.012, .165)], CO[3], 20); tubo([(1.62, 2.28, 1.02), (1.62, 2.28, 1.045), (1.62, 2.235, 1.045)], .006, lat); box((1.62, 2.241, .93), (.045, .002, .05), pap, 0)
box((1.80, 2.20, .872), (.16, .11, .02), bl, .008); box((1.80, 2.20, .892), (.085, .055, .025), CO[6], .010); [box((.77, 2.18, .875+k*.032), (.17, .24, .030), (to2, to1, to2)[k], .013, 3) for k in range(3)]
# inodoro (x=2,6, y≈0,45) mirando a -x
box((2.50, .45, .60), (.18, .40, .40), por, .035, 4); box((2.50, .45, .815), (.20, .42, .04), por, .015, 3); cyl((2.50, .45, .84), .022, .015, cro); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=36, radius1=.13, radius2=.19, depth=.40); bmesh.ops.scale(bm, vec=(1.28, 1, 1), verts=bm.verts); bmesh.ops.transform(bm, matrix=T((2.22, .45, .20)), verts=bm.verts); malla('Taza', bm, por)
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=36, radius1=.20, radius2=.195, depth=.05); bmesh.ops.scale(bm, vec=(1.26, 1, 1), verts=bm.verts); bmesh.ops.transform(bm, matrix=T((2.22, .45, .425)), verts=bm.verts); malla('Tapa', bm, bl)
D.box((-.12, -.05, .72), (.03, .08, .03), lat); D.cyl((-.12, -.09, .72), .055, .10, pap, rot=R(0, 90)); D.box((-.12, -.036, .63), (.10, .003, .10), pap, 0)
# estante con botes, toallero, planta, cesto, alfombra, báscula
D.box((-.45, -.085, 1.30), (.62, .16, .03), mad, .008); [D.box((-.45+s*.24, -.05, 1.26), (.02, .10, .06), lat, .004) for s in (-1, 1)]; botella(D.p(-.68, -.085, 1.315), .22, CO[1], bl, pap); botella(D.p(-.58, -.085, 1.315), .18, CO[2], ne); torno(D.p(-.47, -.085, 1.315), [(.04, 0), (.045, .09), (.04, .10), (.04, .115), (.0005, .118)], bl, 20); planta(D.p(-.33, -.085, 1.315), .11, .22, h1, h2, 16, 6, CO[0]); botella(D.p(-.21, -.085, 1.315), .16, CO[5], lat)
D.tubo([(-1.62, -.07, 1.18), (-1.02, -.07, 1.18)], .010, lat); [D.tubo([(q, 0, 1.18), (q, -.07, 1.18)], .009, lat) for q in (-1.60, -1.04)]; D.box((-1.45, -.075, .93), (.24, .045, .52), to1, .018, 4); D.box((-1.45, -.1, .78), (.24, .012, .035), to2, .005); D.box((-1.17, -.075, 1.00), (.20, .040, .38), to2, .016, 4); D.box((-1.17, -.098, .87), (.20, .010, .03), to3, .004)
planta((2.36, 2.13, 0), .27, .95, h1, h2, 28, 7, CO[4]); torno((2.40, 1.62, 0), [(.12, 0), (.15, .10), (.155, .34), (.145, .36)], mim, 24); [aro((2.40, 1.62, z), .152, .008, mad, seg=30) for z in (.09, .20, .31)]; esf((2.40, 1.62, .36), .125, to3, (1, 1, .5))
box((1.32, 1.42, .012), (1.0, .62, .024), alf, .010, 3); box((1.32, 1.42, .020), (.84, .46, .020), alf2, .008, 3); box((1.32, 1.42, .026), (.76, .38, .014), alf, .006, 3)
[box((1.02+k*.19, .22+.03*k, .035), (.10, .24, .045), CO[1], .022, 4, rot=R(0, 0, 8-14*k)) for k in range(2)]; [box((1.02+k*.19, .26+.03*k, .065), (.105, .10, .035), to2, .016, 3, rot=R(0, 0, 8-14*k)) for k in range(2)]
grupo('emis_a'); tira = emisor('Tira', '#ffc271', 9); dig = emisor('Digitos', '#ff6a2a', 1.5); plaf = emisor('Plafon', '#ffd9a0', 1.6); vela = emisor('Llama', '#ffb347', 9)
for x in (E0-.085, E1+.085): FR.box((x, -.038, 1.58), (.042, .03, .98), tira, .012)
digital(PU, '22:47', (-2.13, -.044, 1.95), .115, dig); cyl((1.5, 1.0, Z-.03), .15, .05, plaf, seg=36); esf((2.52, 1.12, 1.60), .010, vela, (1, 1, 1.9), sub=2)
area((E0-.085, Y-.07, 1.58), (E0+.4, 0, 1.3), (.06, .95), 5.5, (1, .66, .33)); area((E1+.085, Y-.07, 1.58), (E1-.4, 0, 1.3), (.06, .95), 5.5, (1, .66, .33)); punto((1.5, 1.0, 2.45), 5, (1, .72, .45), .12); area((X+.05, 1.25, 1.85), (1.0, 1.1, .5), (.5, .55), 7, (.32, .52, 1))
espejar(Y)
grupo('muro')     # pared del espejo: fina y compartida por los dos lados
XM = (E0+E1)/2; box((XM, Y, Z/2+EZ1/2), (E1-E0, .02, Z-EZ1), osc, 0); box((XM, Y, EZ0/2), (E1-E0, .02, EZ0), osc, 0); [box((q, Y, Z/2), (w, .02, Z), osc, 0) for q, w in ((E0/2-.05, E0+.1), ((X+E1)/2+.05, X-E1+.1))]
Fm = F((0, Y-.010, 0), 0); azulejos(Fm, 0, X, 0, 1.5, .15, az, [(E0-.02, E1+.02, EZ0-.02, 3)]); en('base', Fm.box, (X/2, -.001, EZ0/2), (X, .004, EZ0-.04), jun, 0); [en('base', Fm.box, ((a+b)/2, -.001, .75), (b-a, .004, 1.5), jun, 0) for a, b in ((0, E0-.01), (E1+.01, X))]; [Fm.box(((a+b)/2, -.012, 1.517), (b-a, .026, .034), su2, .008) for a, b in ((0, E0-.115), (E1+.115, X))]; Fm.box((X/2, -.02, Z-.03), (X, .04, .06), techo, .015)
for z in (EZ0-.02, EZ1+.02): box(((E0+E1)/2, Y, z), (E1-E0+.08, .09, .04), lat, .008)
for x in (E0-.02, E1+.02): box((x, Y, (EZ0+EZ1)/2), (.04, .09, EZ1-EZ0+.08), lat, .008)
for x in (E0-.085, E1+.085): box((x, Y-.018, 1.58), (.075, .022, 1.04), ne, .008)
grupo('fuera')
no = P('Noche1', H('#1b2f55')); no2 = P('Noche2', H('#24406b')); te = P('TejadoN', H('#152342'))
for k in range(9): y = -7+k*2.4; h = 3+(k*37 % 4)*.9; box((11, y, h/2-3), (2.5, 2.2, h), no if k % 2 else no2, .02); box((11, y, h-3), (2.8, 2.4, .2), te, .02)
box((14, 2, -3.2), (16, 40, .2), te, 0)
grupo('emis_n'); vn = emisor('VentanaN', '#ffc870', 1.8); lu = emisor('Luna', '#eaf2ff', 2.5)
for k in range(9):
    y = -7+k*2.4; h = 3+(k*37 % 4)*.9
    for i in range(int(h/.9)):
        for j in range(2):
            if (k*3+i*5+j*2) % 3: box((9.72, y-.5+j, -2.4+i*.9), (.04, .42, .5), vn, 0)
esf((30, 10.5, 9.0), 1.1, lu); [esf((30, -14+k*3.1+(k*17 % 5), 4+(k*29 % 11)), .07, lu, sub=1) for k in range(14)]
cielo('#2b4a86', '#0b1a42', .55)
hornear('bano', {'base': 512, 'base_r': 512, 'sala': 2048, 'puerta': 2048, 'muebles': 4096, 'sala_r': 2048, 'puerta_r': 2048, 'muebles_r': 4096, 'muro': 2048, 'fuera': 512}, [((1.55, .22, 1.62), (1.25, 2.4, 1.38), 62), ((2.3, .35, 1.75), (.9, 1.9, .95), 65), ((1.0, 2.1, 1.7), (2.1, .2, 1.3), 65)], 1.5, vol=[(.8, .1, .3, 2.5, 2.3, 2.4), (.1, .1, .7, .7, 2.2, 2.3), (.8, .1, 1.2, 2.0, 2.0, 2.0)])

import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico
par = [W('Par%d' % i, H(a), H(b), axis='X', ring=5, rough=.25, varnish=.7, seed=i) for i, (a, b) in enumerate((('#e8a25a', '#c47a38'), ('#e2984e', '#ba7032'), ('#efae68', '#cb8443')))]; aro_ = P('AzulPista', H('#1f56a5'), rough=.3); bla = P('LineaB', H('#fbf6ea'), rough=.35); nar = P('Naranja', H('#ee7a2a')); azu = P('Azul', H('#2460ae')); azo = P('AzulOsc', H('#173f7c')); cre = P('Crema', H('#f6dfb8')); gra = W('Grada', H('#eba45c'), H('#c27736'), axis='X', ring=6, varnish=.4); grao = W('GradaO', H('#b8692f'), H('#83461d'), axis='X'); techo = W('Techo', H('#d9a56c'), H('#b07d47'), axis='Y'); vig = L('Viga', H('#2f6fc0'), wear=0); met = L('Metal', H('#c3ccd2')); ne = L('Negro', H('#22252e')); pan = P('PanelMarcador', H('#07090f'), rough=.9, mott=0); bl = L('Blanco', H('#f8f4ea')); mad = W('Mad', H('#d79c5e'), H('#a06a38'), axis='X'); madz = W('MadZ', H('#d79c5e'), H('#a06a38'), axis='Z'); col = L('Colchon', H('#2f73c4'), wear=0, rough=.5); col2 = L('Colchon2', H('#ee7f30'), wear=0, rough=.5); red = P('Red', H('#fbf8f0')); piel = W('Cuero', H('#a9683a'), H('#7a4524'), axis='X')
CO = [PL('C%d' % i, H(c)) for i, c in enumerate(('#e0483c', '#2f73c4', '#f5bf36', '#4fa35a', '#ee7f30', '#f8f4ea'))]; rnd = random.Random(9)
X, Y0, Y1, Z = 11.0, -7.0, 9.9, 8.2; N = F((0, Y1, 0), 0); I = F((-X, 0, 0), 90); D = F((X, 0, 0), -90); S = F((0, Y0, 0), 180)
def letrero(f, t, c, tam, m, m2): f.texto(t, (c[0]+tam*.05, c[1]+.006, c[2]-tam*.05), tam, m2, .006); f.texto(t, c, tam, m, .012)
grupo('pista')
en('base', box, (0, (Y0+Y1)/2, -.10), (2*X+.4, Y1-Y0+.4, .1), ne, 0); ti = [[], [], []]
for j in range(int((Y1-Y0)/.14)+1):
    for i in range(16): ti[(i*5+j*7+(j*j) % 5) % 3].append((-X+(j*53 % 14)*.1+i*1.5-.6, Y0+.07+j*.14, -.02))
[rejilla([c for c in q if abs(c[0]) < X+.7], (1.497, .1375, .04), m, .002) for q, m in zip(ti, par)]
pl = lambda x0, y0, x1, y1, m, z=.002, h=.004: box(((x0+x1)/2, (y0+y1)/2, z), (abs(x1-x0), abs(y1-y0), h), m, 0); g_ = .05
for s in (-1, 1): pl(-9.6, s*5.025, 9.6, s*5.36, aro_); pl(s*9.025, -5.025, s*9.6, 5.025, aro_); pl(s*9.025, -1.6, s*5.2, 1.6, aro_)
cyl((0, 0, .002), 1.2, .004, aro_, seg=72, b=0); cyl((0, 0, .0045), .86, .003, nar, seg=64, b=0); poli(estrella(.72), .003, bla, T((0, 0, .006)))
for s in (-1, 1):
    pl(-9.05, s*5-g_/2, 9.05, s*5+g_/2, bla, .005, .005); pl(s*9-g_/2, -5, s*9+g_/2, 5, bla, .005, .005); [pl(s*5.2, q*1.6-g_/2, s*9, q*1.6+g_/2, bla, .006, .005) for q in (-1, 1)]; pl(s*5.2-g_/2, -1.6, s*5.2+g_/2, 1.6, bla, .0061, .005); a = 180 if s > 0 else 0
    banda((s*5.2, 0, .003), 1.2-g_, 1.2, .005, bla, a-90, a+90); [banda((s*5.2, 0, .0055), 1.2-g_, 1.2, .003, bla, a+90+k*20+4, a+90+k*20+14, 90) for k in range(9)]; banda((s*8.22, 0, .0045), 4.25-g_, 4.25, .004, bla, a-90, a+90, 120); [pl(s*8.22, q*4.225-g_/2, s*9, q*4.225+g_/2, bla, .0051, .005) for q in (-1, 1)]; banda((s*8.22, 0, .0055), .95-g_, .95, .003, bla, a-90, a+90)
    for q in (-1, 1): [pl(s*(6.2+k*.75), q*1.6, s*(6.25+k*.75), q*1.74, bla, .006, .005) for k in range(4)]
pl(-g_/2, -5, g_/2, 5, bla, .0052, .005); banda((0, 0, .0045), 1.2-g_, 1.2, .005, bla, seg=96)
grupo('sala')
VL = [(-5.6, -2.6), (-1.5, 1.5), (2.6, 5.6)]; VN = [(-9.6, -6.4), (-5.6, -2.4), (2.4, 5.6), (6.4, 9.6)]; VS = [(-10.0, -7.0), (-6.2, -3.2), (-1.5, 1.5), (3.2, 6.2), (7.0, 10.0)]; v0, v1, n0, n1 = 4.4, 7.0, 5.0, 7.1
I.muro(Y0, Y1, Z, .25, cre, [(a, b, v0, v1) for a, b in VL]); D.muro(-Y1, -Y0, Z, .25, cre, [(-b, -a, v0, v1) for a, b in VL]); N.muro(-X, X, Z, .25, cre, [(a, b, n0, n1) for a, b in VN]); box((0, (Y0+Y1)/2, Z+.08), (2*X+.5, Y1-Y0+.5, .1), azo, 0); rejilla([(-X+.2+k*.4, (Y0+Y1)/2, Z+.01) for k in range(55)], (.37, Y1-Y0, .05), techo, .008)
def ventanal(f, a, b, z0, z1):
    w = b-a; c = (a+b)/2; [f.box((q, .06, (z0+z1)/2), (.10, .30, z1-z0+.1), bl, .012) for q in (a, b)]; [f.box((c, .06, z), (w+.1, .30, .10), bl, .012) for z in (z0, z1)]; [f.box((a+k*w/4, .10, (z0+z1)/2), (.05, .06, z1-z0), vig, .006) for k in (1, 2, 3)]; [f.box((c, .10, z0+k*(z1-z0)/3), (w, .06, .05), vig, .006) for k in (1, 2)]
def bajo(f, a, b):
    c = (a+b)/2; w = b-a; f.box((c, -.012, 1.25), (w, .024, 2.5), azu, .004); f.box((c, -.018, 2.56), (w, .036, .10), bl, .01); f.box((c, -.014, 2.70), (w, .028, .16), nar, .006); f.box((c, -.02, .08), (w, .04, .16), azo, .01)
bajo(N, -X, X); bajo(I, Y0, Y1); bajo(D, -Y1, -Y0)
[ventanal(I, a, b, v0, v1) for a, b in VL]; [ventanal(D, -b, -a, v0, v1) for a, b in VL]; [ventanal(N, a, b, n0, n1) for a, b in VN]
letrero(N, 'INSTITUTO', (-2, -.03, 3.45), .60, azu, nar); letrero(N, 'LAS ENCINAS', (2, -.03, 3.45), .56, azu, nar); letrero(I, '¡VAMOS', (-3.4, -.03, 3.45), .95, nar, azo); letrero(I, 'LINCES!', (3.2, -.03, 3.45), .95, nar, azo); letrero(D, 'JUEGA', (-3.2, -.03, 3.45), .95, azu, nar); letrero(D, 'LIMPIO', (3.3, -.03, 3.45), .95, azu, nar)
for f, ss in ((I, 1), (D, -1)):     # protecciones acolchadas detrás de las canastas
    for k in range(7): f.box((-2.7+k*.9, -.07, 1.05), (.86, .10, 1.9), col if k % 2 else col2, .035, 3)
# puertas a vestuarios a los lados de la grada
for s, t in ((-1, 'VESTUARIOS'), (1, 'ALMACÉN')):
    x = s*9.75; [N.box((x+q*.86, -.04, 1.10), (.10, .10, 2.20), bl, .012) for q in (-1, 1)]; N.box((x, -.04, 2.22), (1.82, .10, .10), bl, .012); N.box((x, -.03, 1.08), (1.62, .02, 2.14), ne, .004)
    for q in (-1, 1): N.box((x+q*.405, -.055, 1.08), (.79, .04, 2.12), nar, .012); N.cyl((x+q*.405, -.08, 1.58), .15, .015, bl, rot=R(90), seg=36); N.cyl((x+q*.405, -.09, 1.58), .12, .012, azo, rot=R(90), seg=36); N.box((x+q*.405, -.08, .18), (.70, .012, .24), met, .004); N.tubo([(x+q*.08, -.08, .95), (x+q*.08, -.13, .97), (x+q*.08, -.13, 1.27), (x+q*.08, -.08, 1.29)], .012, met)
    N.box((x, -.05, 2.98), (1.3, .05, .26), azo, .02); N.texto(t, (x, -.08, 2.98), .15, bl, .003)
grupo('vigas')
for x in (-8, -4, 0, 4, 8):
    for z in (7.98, 7.38): box((x, (Y0+Y1)/2, z), (.14, Y1-Y0, .12), vig, .015)
    n = 18; pts = [(x, Y0+(Y1-Y0)*k/n, 7.44 if k % 2 else 7.92) for k in range(n+1)]; tubo(pts, .032, vig, 8)
    for y, s in ((Y0+.10, 1), (Y1-.10, -1)): box((x, y, 3.7), (.24, .20, 7.4), vig, .02); tubo([(x, y+s*.08, 6.5), (x, y+s*.9, 7.36)], .04, vig)
for y in (-4.4, .2, 4.8): tubo([(-X, y, 7.98), (X, y, 7.98)], .045, vig, 8)
LA = [(x, y, 6.75) for x in (-6, -2, 2, 6) for y in (-2.4, 2.4)]
for x, y, z in LA: torno((x, y, z), [(.34, 0), (.34, .02), (.20, .20), (.08, .26), (.07, .36), (.0005, .37)], azo, 32, tapa=False); torno((x, y, z+.001), [(.33, 0), (.19, .19), (.0005, .22)], bl, 32, tapa=False); tubo([(x, y, z+.36), (x, y, 7.98)], .012, ne)
# banderines colgando
def guirnalda(p, q, fl, n=24):
    pts = [(p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t, p[2]+(q[2]-p[2])*t-fl*4*t*(1-t)) for t in [k/n for k in range(n+1)]]; tubo(pts, .008, bl, 6); an = math.degrees(math.atan2(q[1]-p[1], q[0]-p[0]))
    for k, (a, b) in enumerate(zip(pts, pts[1:])): w = math.dist(p, q)/n*.46; poli([(-w, 0), (w, 0), (0, -.42)], .006, (CO[4], CO[1], CO[5], CO[2])[k % 4], T(((a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2)) @ R(90, 0, an))
guirnalda((-10.9, -6.6, 6.2), (0, 9.7, 7.3), .8, 34); guirnalda((10.9, -6.6, 6.2), (0, 9.7, 7.3), .8, 34); guirnalda((-10.8, 9.6, 4.75), (-1.6, 9.7, 6.4), .5, 20); guirnalda((10.8, 9.6, 4.75), (1.6, 9.7, 6.4), .5, 20)
grupo('gradas')
SE = [(-8.4, -3.2), (-2.3, 2.3), (3.2, 8.4)]; PA = [(-3.2, -2.3), (2.3, 3.2)]
for i in range(6):
    y = 5.4+i*.75; h = .4*(i+1)
    box((0, y+.40, h/2-.03), (16.8, .80 if i < 5 else .70, h-.06), grao, 0)
    for a, b in SE:
        c = (a+b)/2; w = b-a-.02; [box((c, y+.09+k*.185, h-.03), (w, .175, .06), gra, .008) for k in range(4)]; box((c, y-.012, h-.20), (w, .024, .26), azu if i % 2 else azo, .004); box((c, y-.018, h-.035), (w, .03, .05), nar, .008)
        [box((a+.45+k*.72, y+.17, h+.012), (.30, .05, .004), bl, .001) for k in range(0)]
    for a, b in PA: c = (a+b)/2; box((c, y+.37, h-.02), (b-a-.02, .74, .04), mad, .006); box((c, y+.02, h+.002), (b-a-.04, .05, .010), CO[2], .002); box((c, y-.19, h-.30), (b-a-.02, .375, .20), mad, .008); box((c, y-.355, h-.198), (b-a-.04, .04, .008), CO[2], .002)
for s in (-1, 1):
    x = s*8.44; tubo([(x, 5.42, 0), (x, 5.42, 1.35), (x, 9.75, 3.72)], .03, vig); tubo([(x, 5.42, .85), (x, 9.75, 3.22)], .02, vig); [tubo([(x, 5.42+k*.75, 0), (x, 5.42+k*.75, 1.35+k*.75*.547)], .022, vig) for k in range(1, 6)]
for a, b in PA: c = (a+b)/2; [tubo([(c, 5.9+k*1.5, .4+k*.8), (c, 5.9+k*1.5, 1.30+k*.8), (c, 6.5+k*1.5, 1.62+k*.8), (c, 6.5+k*1.5, .4+k*.8)], .022, vig) for k in range(0)]
grupo('mob')
# marcador apagado: panel liso 2,4 x 1,2 con la cara en y=9,0, centro z=5,2
box((0, 9.02+.16, 5.2), (2.4, .36, 1.2), pan, 0)
for s in (-1, 1): box((s*1.29, 9.16, 5.33), (.18, .44, 1.86), azo, .03); box((s*.9, 9.62, 5.2), (.12, .60, .12), vig, .01); box((s*.9, 9.62, 5.9), (.12, .60, .12), vig, .01)
box((0, 9.16, 4.51), (2.76, .44, .18), azo, .03); box((0, 9.16, 6.03), (2.76, .44, .46), azo, .03); box((0, 8.93, 6.03), (2.5, .02, .34), nar, .01); texto('LINCES', (-.68, 8.915, 6.03), .20, bl, None, .004, bold=True); texto('VISITANTE', (.62, 8.915, 6.03), .20, bl, None, .004, bold=True)
# canastas: tablero en x=±8,6; aro a 3,05 con centro en x=±8,22
for s in (-1, 1):
    box((s*8.63, 0, 3.42), (.05, 1.80, 1.05), bl, .012); [box((s*8.60, 0, z), (.012, 1.80, .06), nar, .002) for z in (2.925, 3.915)]; [box((s*8.60, q*.87, 3.42), (.012, .06, 1.05), nar, .002) for q in (-1, 1)]; [box((s*8.60, 0, z), (.012, .60, .05), ne, .002) for z in (3.10, 3.55)]; [box((s*8.60, q*.275, 3.325), (.012, .05, .50), ne, .002) for q in (-1, 1)]; box((s*8.63, 0, 2.90), (.09, 1.84, .10), col, .03, 3)
    aro((s*8.22, 0, 3.05), .225, .012, nar); box((s*8.53, 0, 3.03), (.16, .16, .05), nar, .01); RA = lambda t: .222-.095*math.sin(t*math.pi/2)+.015*t
    for k in range(12):
        for q in (-1, 1): tubo([(s*8.22+RA(t)*math.cos(k*math.pi/6+q*t*1.25), RA(t)*math.sin(k*math.pi/6+q*t*1.25), 3.04-.44*t) for t in [j/6 for j in range(7)]], .0045, red, 6)
    [tubo([(s*8.66, q*.25, 3.1), (s*9.9, q*.12, 2.7)], .035, vig) for q in (-1, 1)]; [tubo([(s*8.66, q*.25, 3.7), (s*9.9, q*.12, 3.3)], .035, vig) for q in (-1, 1)]; box((s*10.05, 0, 1.75), (.22, .26, 3.4), vig, .03); box((s*10.0, 0, 1.05), (.42, .46, 1.9), col2, .06, 4); box((s*10.15, 0, .14), (1.0, 1.1, .28), azo, .03)
# banquillos en y=-5,8 y mesa de anotación
def banquillo(x0, x1, m):
    c = (x0+x1)/2; [box((c, -5.98+k*.13, .43), (x1-x0, .12, .04), gra, .012) for k in range(4)]; [box((c, -6.05, .66+k*.14), (x1-x0, .035, .12), gra, .012) for k in range(2)]; n = 4
    for k in range(n): x = x0+.25+k*(x1-x0-.5)/(n-1); tubo([(x, -5.60, 0), (x, -5.60, .40), (x, -6.0, .40), (x, -6.08, .88)], .022, vig); tubo([(x, -6.0, .40), (x, -6.03, 0)], .022, vig)
    for k in range(3): x = x0+.6+k*1.1; cyl((x, -5.45, .11), .035, .22, (CO[1], CO[4], CO[1])[k], seg=16); cyl((x, -5.45, .235), .018, .04, bl, seg=12)
    box((x1-.6, -5.80, .458), (.42, .30, .02), m, .008, rot=R(0, 0, 9)); box((x1-1.3, -5.78, .62), (.46, .24, .28), m, .08, 4); tubo([(x1-1.42, -5.78, .74), (x1-1.30, -5.78, .84), (x1-1.18, -5.78, .74)], .012, bl)
banquillo(-5.6, -1.7, CO[1]); banquillo(1.7, 5.6, CO[4])
box((0, -5.85, .74), (1.9, .60, .04), mad, .01); box((0, -5.56, .40), (1.86, .02, .62), azu, .006); texto('MESA', (0, -5.545, .42), .22, bl, R(90, 0, 180), .003, bold=True); [box((q, -5.85, .36), (.05, .52, .72), azo, .008) for q in (-.88, .88)]; box((.45, -5.80, .775), (.30, .22, .02), ne, .004); box((-.35, -5.82, .764), (.30, .21, .006), bl, .001, rot=R(0, 0, 7)); torno((-.75, -5.85, .76), [(.05, 0), (.05, .015), (.03, .03), (.03, .06), (.02, .075), (.0005, .08)], CO[0], 20)
def balon(x, y, z, r=.12, k=0): esf((x, y, z), r, CO[4]); [aro((x, y, z), r*1.004, r*.028, ne, R(0, 0, k*40) @ q, 30) for q in (R(0), R(90), R(90, 0, 90))]
cx, cy = -9.5, -5.2       # carro de balones
for z in (.30, .72): [tubo([(cx-.6, cy+s*.17, z), (cx+.6, cy+s*.17, z)], .013, met) for s in (-1, 1)]; [balon(cx-.45+k*.30, cy, z+.115, .12, k) for k in range(4)]
[tubo([(cx+s*.6, cy+q*.17, .08), (cx+s*.6, cy+q*.17, .90)], .015, met) for s in (-1, 1) for q in (-1, 1)]; [esf((cx+s*.6, cy+q*.17, .05), .05, ne, sub=2) for s in (-1, 1) for q in (-1, 1)]; [tubo([(cx+s*.6, cy-.17, z), (cx+s*.6, cy+.17, z)], .012, met) for s in (-1, 1) for z in (.30, .72, .90)]
balon(-7.2, -5.55, .12, .12, 2); balon(7.7, 4.7, .12, .12, 5)
[box((9.75, -5.7, .10+k*.17), (1.9, 1.1, .15), col if k % 2 else col2, .04, 3, rot=R(0, 0, (2, -3, 1, 4)[k])) for k in range(4)]; box((9.3, 4.2, 1.02), (1.3, .38, .34), piel, .10, 5); [tubo([(9.3+s*.45, 4.2+q*.12, .9), (9.3+s*.58, 4.2+q*.28, 0)], .028, met) for s in (-1, 1) for q in (-1, 1)]
[torno((-9.9+.0, 4.0-k*0, .0+k*.07), [(.14, 0), (.13, .02), (.03, .24), (.0005, .25)], CO[(4, 2, 4, 2)[k]], 24) for k in range(4)]
grupo('frente')
# pared y=-7 (grupo propio: se puede ocultar); por aquí entra el sol
S.muro(-X, X, Z, .25, cre, [(-b, -a, v0, v1) for a, b in VS]); bajo(S, -X, X); [ventanal(S, -b, -a, v0, v1) for a, b in VS]
for x in (-6.9, -5.9, 5.9, 6.9):     # espalderas
    [S.box((x+s*.46, -.10, 1.35), (.05, .14, 2.6), madz, .008) for s in (-1, 1)]; [S.tubo([(x-.46, -.13, .20+k*.17), (x+.46, -.13, .20+k*.17)], .017, mad) for k in range(14)]
for k, (x, t, n) in enumerate(((-2.98, 'CAMPEONES', '2019'), (-1.05, 'LIGA', '2021'), (1.05, 'COPA', '2022'), (2.98, 'CAMPEONES', '2025'))):
    m = CO[1] if k % 2 else CO[4]; S.box((x, -.05, 3.42), (1.5, .012, 1.05), m, .003); S.tubo([(x-.80, -.05, 3.95), (x+.80, -.05, 3.95)], .018, bl); S.poli((x, -.056, 3.66), estrella(.17), .004, CO[2]); S.texto(t, (x, -.058, 3.34), .19, bl, .003); S.texto(n, (x, -.058, 3.08), .22, CO[2], .003)
PX = -2; S.box((PX, -.05, 1.08), (1.9, .06, 2.16), bl, .012); [S.box((PX+s*.44, -.085, 1.06), (.86, .03, 2.08), nar, .012) for s in (-1, 1)]; [S.tubo([(PX+s*.44-.3, -.13, 1.02), (PX+s*.44+.3, -.13, 1.02)], .020, met) for s in (-1, 1)]; [S.box((PX+s*.44, -.102, 1.60), (.30, .010, .46), azo, .006) for s in (-1, 1)]
grupo('fuera')
co = P('Copa', H('#6aa84a')); tr = P('Tronco', H('#7a4f30')); [arbol((x, y, 0), 7.5, 2.4, tr, co, k+1) for k, (x, y) in enumerate(((-8, -13), (-1, -15), (6, -13.5), (-16, 0), (16.5, 2), (-6, 15), (6, 15.5)))]
grupo('emis_a'); lam = emisor('Foco', '#fff0d2', 7); sa = emisor('Salida', '#4fe08a', 2.0)
for x, y, z in LA: cyl((x, y, z+.03), .27, .02, lam, seg=32, b=0)
S.box((PX, -.08, 2.36), (.62, .05, .20), sa, .01)
for x, y, z in LA: foco((x, y, z), (x, y, 0), 190, (1, .88, .68), 125, .25, .7)
sol((.42, -.74, .60), 6.5, (1, .82, .56), 1.0); cielo('#e4eef4', '#77b6ea', 1.0)
for a, b in VS: area(((a+b)/2, Y0+.1, 5.7), ((a+b)/2, 0, 1), (b-a, 2.4), 55, (1, .92, .80))
for s in (-1, 1): [area((s*(X-.1), (a+b)/2, 5.7), (0, (a+b)/2, 1), (b-a, 2.4), 45, (.78, .90, 1)) for a, b in VL]
hornear('gimnasio', {'base': 256, 'pista': 4096, 'sala': 4096, 'vigas': 2048, 'gradas': 4096, 'mob': 4096, 'frente': 2048, 'fuera': 512}, [((-6.5, -5.2, 1.7), (3.5, 6, 2.3), 58), ((1.5, 8.6, 3.9), (-1.5, -5, .8), 60), ((3.6, -2.6, 1.5), (9.4, .8, 2.3), 52), ((0, -6.6, 2.6), (0, 9, 3.0), 62)], .75, vol=[(-10.5, -6.6, .3, 10.5, 5.2, 4.5), (-8.2, 5.6, 2.6, 8.2, 9.5, 4.5)])

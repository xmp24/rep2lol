import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from piezas import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico
cre = P('Crema', H('#f4e6c4')); tur = P('Turquesa', H('#3fa9a3')); turo = P('TurquesaO', H('#1f7378')); techo = P('Techo', H('#f3efe2')); jun = P('Junta', H('#cfc6b2')); taq = [L('Taq%d' % i, H(c), wear=.15) for i, c in enumerate(('#2b9a9c', '#279093', '#33a3a2'))]; taqo = L('TaqO', H('#17595f')); met = L('Metal', H('#b7c2c6')); mad = W('Madera', H('#d79c5e'), H('#a06a38'), axis='X'); madz = W('MaderaZ', H('#d79c5e'), H('#a06a38'), axis='Z'); osc = W('Osc', H('#7f4f2e'), H('#52301a'), axis='X'); bl = L('Blanco', H('#f7f3e8')); ne = L('Negro', H('#2b2f38')); cor = P('Corcho', H('#c08c56')); pap = ML.papel('Papel', H('#fbf6e8')); oro = L('Oro', H('#e8b02e'), rough=.2); pla = L('Plata', H('#c9d2d8'), rough=.2); bro = L('Bronce', H('#c07a3e'), rough=.2); fon = P('FondoVit', H('#8c2f35')); lin = [ML.baldosa('Lino%d' % i, H(c), wear=.08, rough=.12) for i, c in enumerate(('#efe2c3', '#ead9b4', '#f3e8cd'))]; lint = ML.baldosa('LinoT', H('#2f9a98'), wear=.05, rough=.12); h1 = ML.hoja('Hoja1', H('#4f9a4a'), H('#2f6b35')); h2 = ML.hoja('Hoja2', H('#7ab84f'), H('#467a34')); piz = P('PizarraV', H('#7fb7bd'))
CO = [PL('C%d' % i, H(c)) for i, c in enumerate(('#e0483c', '#3b78c4', '#f3be34', '#4fa35a', '#ee8434', '#8a62c9', '#ee8fa2'))]; rnd = random.Random(7); X, Y, Z = 14, 3.2, 3.0; X0 = -2.4
B = F((0, Y, 0), 0); A_ = F((0, 0, 0), 180)          # B: pared de taquillas (mira a -y); A_: ventanas (x local = -x)
grupo('sala')
# suelo de linóleo con franjas turquesa
en('base', box, ((X+X0)/2, Y/2, -.10), (X-X0+.6, Y+.5, .12), osc, 0)
xs = [X0+.41+i*.82 for i in range(20)]; ti = {0: [], 1: [], 2: []}
for i, x in enumerate(xs):
    for j in range(2): ti[(i*5+j*3+i*i) % 3].append((x, .95+j*.82-.11+.41-.15, -.02))
[rejilla(ti[k], (.814, .814, .04), lin[k], .002) for k in ti]
for y, w in ((.22, .44), (2.98, .44)): rejilla([(x, y, -.02) for x in xs], (.814, w-.006, .04), lin[2], .002)
for y in (.5175, 2.6825): rejilla([(x, y, -.02) for x in xs], (.814, .145, .04), lint, .002)
rejilla([(x, .70-.055, -.02) for x in xs], (.814, .10, .04), lin[0], .002); rejilla([(x, 2.4710, -.02) for x in xs], (.814, .272, .04), lin[0], .002)
# paredes
PA = (10.5, 11.5, 0, 2.12); B.muro(X0, X, Z, .2, cre, [PA]); VE = [(-1.7, .1), (.8, 2.8), (3.4, 5.4), (6.0, 8.0), (8.6, 10.6), (11.2, 13.2)]; z0, z1 = .95, 2.62
A_.muro(-X, -X0, Z, .24, cre, [(-b, -a, z0, z1) for a, b in VE])
F((X0, 0, 0), 90).muro(0, Y, Z, .2, cre); FD = F((X, Y, 0), -90); FD.muro(0, Y, Z, .2, cre, [(.55, 2.65, 0, 2.2)])
# zócalo turquesa, moldura y rodapié
def bajo(f, a, b):
    f.box(((a+b)/2, -.008, .45), (b-a, .016, .90), tur, .002); f.box(((a+b)/2, -.022, .915), (b-a, .044, .05), bl, .012); f.box(((a+b)/2, -.018, .07), (b-a, .036, .14), turo, .010); f.box(((a+b)/2, -.006, 2.80), (b-a, .012, .06), tur, .002)
bajo(A_, -X, -X0); bajo(B, X0, .2); bajo(B, 6.7, 10.42); bajo(B, 11.58, 11.8); bajo(F((X0, 0, 0), 90), 0, Y); bajo(FD, 0, .47); bajo(FD, 2.73, Y)
# techo de placas con guías
box(((X+X0)/2, Y/2, Z+.08), (X-X0+.4, Y+.4, .1), techo, 0); rejilla([(X0+.4+i*.8, .4+j*.8, Z+.01) for i in range(21) for j in range(4) if not (i % 4 == 2 and j in (1, 2))], (.78, .78, .05), techo, .006); [box((X0+i*.8, Y/2, Z), (.03, Y, .03), bl, .002) for i in range(21)]; [box(((X+X0)/2, j*.8, Z), (X-X0, .03, .03), bl, .002) for j in range(5)]
grupo('ventanas')
for a, b in VE:
    c = -(a+b)/2; w = b-a; A_.box((c, .06, z0), (w+.20, .36, .06), bl, .012); A_.box((c, .10, z1), (w+.1, .18, .07), bl, .01)
    for q in (-a, -b): A_.box((q, .10, (z0+z1)/2), (.07, .18, z1-z0+.07), bl, .01)
    A_.box((c, .12, (z0+z1)/2), (.06, .06, z1-z0), bl, .008); A_.box((c, .12, 2.12), (w, .06, .05), bl, .008); [A_.box((c+s*w/4, .12, (2.12+z1)/2), (.04, .05, z1-2.12), bl, .006) for s in (-1, 1)]
    for s in (-1, 1): A_.box((c+s*.10, .08, 1.45), (.03, .04, .14), met, .006)
for a, b in VE[1:]:      # radiadores bajo las ventanas
    c = -(a+b)/2
    if a in (3.4, 11.2): continue
    for k in range(13): A_.box((c-.72+k*.12, -.075, .45), (.085, .09, .56), bl, .03, 3)
    A_.tubo([(c-.80, -.075, .22), (c+.80, -.075, .22)], .016, bl); A_.tubo([(c+.80, -.075, .22), (c+.88, -.075, .22), (c+.88, -.075, .02)], .013, bl); A_.cyl((c+.82, -.075, .22), .028, .06, CO[0], rot=R(0, 90))
# banco de madera, macetas del alféizar
for j in range(3): box((4.4, .12+j*.13, .45), (1.7, .11, .04), mad, .01)
for q in (3.75, 5.05): tubo([(q, .08, 0), (q, .08, .42), (q, .40, .42), (q, .40, 0)], .018, turo)
box((4.98, .24, .60), (.24, .15, .26), CO[4], .05, 3); tubo([(4.93, .24, .72), (4.98, .24, .78), (5.03, .24, .72)], .010, ne)      # mochilita olvidada
for k, (x, m) in enumerate(((.95, 4), (2.6, 2), (6.15, 6), (7.85, 0), (8.75, 2), (10.45, 1), (13.0, 4))): planta((x, -.03, z0+.03), .16, .34, h1, h2, 16, k+3, CO[m])
planta((13.62, .36, 0), .42, 1.25, h1, h2, 32, 5, CO[4]); planta((-2.02, 2.8, 0), .40, 1.15, h1, h2, 30, 8, CO[2])
# carteles entre ventanas
def cartel(f, x, z, w, h, fo, dibujo, t, m_t=None, g=0):
    ro = R(0, g); f.box((x, -.008, z), (w, .010, h), fo, .002, rot=ro); f.box((x, -.014, z-h*.34), (w*.86, .004, h*.20), bl, .001, rot=ro); dibujo(x, z+h*.10, min(w, h)*.30)
    for i, l_ in enumerate(t): f.texto(l_, (x, -.017, z-h*.34+(len(t)-1-2*i)*h*.045), min(h*.080, w*1.35/len(l_)), m_t or ne, .001)
A_.box((0, 0, 0), (.01, .01, .01), bl)
cartel(A_, -3.1, 1.80, .46, .66, CO[5], lambda x, z, r: A_.poli((x, -.013, z), estrella(r), .003, CO[2]), ('CLUB DE TEATRO', 'JUEVES 17:00')); cartel(A_, -5.7, 1.80, .46, .66, CO[2], lambda x, z, r: A_.poli((x, -.013, z), corazon(r), .003, CO[0]), ('RECICLA', 'CUIDA EL PLANETA')); cartel(A_, -8.3, 1.80, .46, .66, CO[1], lambda x, z, r: (A_.cyl((x, -.014, z), r*.9, .004, CO[4], rot=R(90), b=0), A_.box((x, -.017, z), (r*1.8, .003, .012), ne, 0), A_.box((x, -.017, z), (.012, .003, r*1.8), ne, 0)), ('GRAN PARTIDO', 'VIERNES')); cartel(A_, -10.9, 1.80, .46, .66, CO[3], lambda x, z, r: [A_.box((x-r*.7+k*r*.35, -.014, z-r*.5+r*.12*k), (r*.24, .004, r*(.7+.25*k)), CO[(k+4) % 7], .001) for k in range(5)], ('FERIA DE', 'CIENCIAS'))
grupo('taquillas')
def taquilla(x, i, n):
    m = taq[(i*7) % 3]; w = .35; f = B
    f.box((x, -.21, .98), (w-.004, .42, 1.76), taqo, .004); f.box((x, -.425, .98), (w-.020, .022, 1.72), m, .008); f.box((x, -.438, .98), (w-.085, .010, 1.60), m, .005)
    rejilla([f.p(x, -.446, zz+k*.038) for zz in (1.50, .36) for k in range(4)], (.17, .010, .014), taqo, .003, rot=R(20))
    f.box((x, -.447, 1.40), (.105, .008, .050), bl, .004); f.texto(str(n), (x, -.453, 1.40), .036, ne, .001); f.box((x+.115, -.452, 1.05), (.034, .022, .13), met, .008); f.box((x+.115, -.470, 1.075), (.022, .024, .045), met, .008); [f.cyl((x-w/2+.018, -.440, z), .009, .07, met, seg=10) for z in (.42, 1.62)]
def bloque(xa, n, n0):
    c = xa+n*.175; B.box((c, -.21, .05), (n*.35, .40, .10), ne, .004); B.box((c, -.215, 1.865), (n*.35+.03, .455, .035), turo, .010); [B.box((q, -.21, .95), (.018, .43, 1.84), taqo, .004) for q in (xa-.007, xa+n*.35+.007)]
    for k in range(n): taquilla(xa+(k+.5)*.35, k+n0, n0+k)
bloque(.30, 18, 101); bloque(11.87, 6, 119)
ya = -.450
def peg(x, z, pts, m, g=0): B.poli((x, ya, z), pts, .004, m, g)
q1 = .30+5.5*.35; q2 = .30+13.5*.35
peg(q1-.03, 1.22, estrella(.065), CO[2], 12); peg(q1+.05, .92, corazon(.060), CO[0], -10); peg(q1-.06, .72, estrella(.05, 8, .7), CO[6], 0); B.cyl((q1-.05, ya, 1.02), .040, .004, CO[4], rot=R(90), b=0); B.cyl((q1-.063, ya-.004, 1.03), .006, .003, ne, rot=R(90), b=0, seg=10); B.cyl((q1-.037, ya-.004, 1.03), .006, .003, ne, rot=R(90), b=0, seg=10); B.box((q1, ya, 1.62), (.20, .004, .055), CO[5], .002, rot=R(0, 5)); B.texto('¡HOLA!', (q1, ya-.004, 1.62), .042, bl, .001, giro=5); peg(q1+.04, .56, [(-.05, -.03), (.05, -.03), (.0, .055)], CO[1], 14)
peg(q2-.05, 1.20, [(-.02, -.07), (.03, .0), (.005, .0), (.025, .07), (-.03, -.005), (-.003, -.005)], CO[2], -5); peg(q2+.03, .95, estrella(.075, 6, .55), CO[4], 10); B.box((q2-.03, ya, .72), (.13, .004, .10), pap, .001, rot=R(0, -7)); B.esf((q2-.03, ya-.003, .725), 1, CO[1], (.035, .003, .035), sub=2); peg(q2+.06, 1.24, corazon(.045), CO[6], 12); B.box((q2, ya, 1.62), (.22, .004, .055), CO[0], .002, rot=R(0, -4)); B.texto('ROCK', (q2, ya-.004, 1.62), .045, bl, .001, giro=-4); B.box((q2+.02, ya, .53), (.12, .004, .12), CO[3], .012, rot=R(0, 10))
# cosas encima de las taquillas
esf((1.35, 2.98, 2.005), .12, CO[4]); [aro((1.35, 2.98, 2.005), .1205, .004, ne, r) for r in (R(0), R(90), R(90, 0, 90))]
for k, (x, w, h, m) in enumerate(((2.5, .42, .24, cor), (3.05, .34, .30, cor), (5.6, .46, .22, cor))): box((x, 2.98, 1.885+h/2), (w, .32, h), m, .008, rot=R(0, 0, (-6, 4, 7)[k])); box((x, 2.98, 1.886+h), (w+.004, .06, .006), pap, .001, rot=R(0, 0, (-6, 4, 7)[k]))
cyl((4.3, 3.0, 1.985), .10, .20, CO[1], r2=.12); [tubo([(4.3+.03*math.cos(k), 3.0+.03*math.sin(k), 1.95), (4.3+.09*math.cos(k), 3.0+.06*math.sin(k), 2.32+.03*(k % 3))], .011, CO[(k+2) % 7]) for k in range(5)]
planta((12.4, 2.98, 1.885), .26, .42, h1, h2, 20, 4, CO[2]); box((13.3, 2.98, 2.00), (.40, .30, .23), cor, .008, rot=R(0, 0, 5)); torno((6.25, 2.98, 1.885), [(.09, 0), (.09, .03), (.02, .05), (.02, .10), (.09, .17), (.11, .30), (.10, .30), (.06, .16)], oro)
grupo('deco')
# vitrina de trofeos x 6,95–8,55
vx = 7.75; vw = 1.60; B.box((vx, -.20, .30), (vw, .40, .60), mad, .012); [B.box((vx+s*vw/4, -.405, .30), (vw/2-.06, .018, .46), madz, .012) for s in (-1, 1)]; [B.esf((vx+s*.05, -.425, .34), .016, oro) for s in (-1, 1)]; B.box((vx, -.012, 1.36), (vw, .02, 1.52), fon, .002); [B.box((vx+s*(vw/2-.03), -.20, 1.36), (.06, .40, 1.52), madz, .010) for s in (-1, 1)]; B.box((vx, -.20, 2.14), (vw+.08, .44, .08), mad, .014)
for z in (1.10, 1.60): B.box((vx, -.19, z), (vw-.12, .34, .022), mad, .004)
B.box((vx, -.395, 1.36), (.035, .02, 1.50), madz, .004); B.box((vx, -.21, 2.245), (1.05, .05, .15), CO[1], .02); B.texto('NUESTROS CAMPEONES', (vx, -.238, 2.245), .070, bl, .002)
def trofeo(x, z, h, m):
    B.box((x, -.19, z+h*.10), (h*.36, h*.34, h*.20), osc, .006); B.box((x, -.19-h*.172, z+h*.10), (h*.22, .003, h*.09), m, .001); torno(B.p(x, -.19, z+h*.20), [(h*.13, 0), (h*.13, h*.03), (h*.035, h*.07), (h*.03, h*.22), (h*.12, h*.34), (h*.21, h*.58), (h*.22, h*.72), (h*.19, h*.72), (h*.10, h*.36)], m, 24); [B.tubo([(x+s*h*.18, -.19, z+h*.86), (x+s*h*.30, -.19, z+h*.84), (x+s*h*.30, -.19, z+h*.68), (x+s*h*.15, -.19, z+h*.58)], h*.018, m) for s in (-1, 1)]
def medalla(x, z, m, c): B.box((x-.018, -.030, z+.10), (.022, .006, .20), c, .001, rot=R(0, 8)); B.box((x+.018, -.030, z+.10), (.022, .006, .20), c, .001, rot=R(0, -8)); B.cyl((x, -.035, z), .042, .012, m, rot=R(90))
for x, z, h, m in ((-.52, .60, .36, pla), (-.18, .60, .44, oro), (.22, .60, .34, bro), (.54, .60, .42, oro), (-.55, 1.111, .34, oro), (.05, 1.111, .42, oro), (.56, 1.111, .32, pla), (-.25, 1.611, .38, pla), (.50, 1.611, .40, oro)): trofeo(vx+x, z, h, m)
medalla(vx-.24, 1.30, oro, CO[0]); medalla(vx+.31, 1.30, pla, CO[1]); medalla(vx-.60, 1.78, bro, CO[3]); B.box((vx+.12, -.10, 1.72), (.26, .015, .20), oro, .006, rot=R(-10)); B.box((vx+.12, -.110, 1.72), (.22, .008, .16), pap, .002, rot=R(-10)); [B.esf((vx+.05+k*.035, -.118, 1.705+.02*(k % 2)), .017, CO[k], sub=2) for k in range(5)]
# tablón de corcho x 8,85–10,25
tx = 9.55; tw = 1.36; B.box((tx, -.020, 1.62), (tw+.10, .04, 1.16), mad, .012); B.box((tx, -.040, 1.62), (tw, .02, 1.06), cor, .003); B.box((tx, -.03, 2.32), (.92, .05, .16), turo, .02); B.texto('TABLÓN DE ANUNCIOS', (tx, -.058, 2.32), .060, bl, .002)
def hoja_(x, z, w, h, m, g, ch): B.box((tx+x, -.0535, z), (w, .004, h), m, .001, rot=R(0, g)); B.esf((tx+x, -.062, z+h*.42), .012, CO[ch], sub=2)
for x, z, w, h, m, g, ch in ((-.50, 1.92, .26, .30, pap, -4, 0), (-.18, 1.95, .22, .24, CO[2], 5, 1), (.50, 1.93, .28, .26, pap, 3, 3), (-.52, 1.52, .24, .32, CO[6], 4, 2), (.52, 1.55, .24, .30, pap, -5, 0), (-.50, 1.21, .30, .20, pap, 2, 4), (-.16, 1.20, .20, .20, CO[3], -6, 0), (.48, 1.22, .26, .22, CO[2], 6, 5)): hoja_(x, z, w, h, m, g, ch)
for x, z, w, n, g in ((-.50, 1.92, .20, 6, -4), (.50, 1.93, .21, 5, 3), (.52, 1.55, .18, 6, -5), (-.50, 1.21, .23, 3, 2)): [B.box((tx+x, -.057, z+.07-k*.036), (w*(1 if k % 3 else .7), .002, .010), ne if k == 0 else CO[1], 0, rot=R(0, g)) for k in range(n)]
hoja_(.14, 1.57, .44, .60, CO[4], 0, 0); B.poli((tx+.14, -.057, 1.68), estrella(.13, 9, .75), .003, CO[2]); [B.box((tx+.14+s*.045, -.061, 1.71), (.018, .003, .035), ne, .002) for s in (-1, 1)]; B.tubo([(tx+.14+.055*math.cos(a), -.061, 1.675+.045*math.sin(a)) for a in [math.pi*(1.1+.8*k/8) for k in range(9)]], .005, ne); B.texto('GRAN FIESTA', (tx+.14, -.058, 1.43), .052, bl, .001); B.texto('SÁBADO 20:00', (tx+.14, -.058, 1.36), .040, bl, .001); B.texto('GIMNASIO', (tx+.14, -.058, 1.31), .034, ne, .001)
# puerta del aula (centro x=11) con ventanilla
for q in (10.46, 11.54): B.box((q, -.01, 1.07), (.09, .27, 2.14), mad, .012)
B.box((11, -.01, 2.17), (1.18, .27, .09), mad, .012); B.box((11, .04, .28), (.99, .05, .54), CO[4], .01); B.box((11, .04, 1.90), (.99, .05, .42), CO[4], .01); [B.box((11+s*.36, .04, 1.12), (.27, .05, 1.16), CO[4], .01) for s in (-1, 1)]; B.box((11, .04, .80), (.47, .05, .54), CO[4], .008)
for c, t in (((11, .005, 1.71), (.53, .03, .035)), ((11, .005, 1.05), (.53, .03, .035)), ((10.75, .005, 1.38), (.035, .03, .68)), ((11.25, .005, 1.38), (.035, .03, .68))): B.box(c, t, bl, .006)
B.box((11, .005, .13), (.90, .012, .20), met, .004); B.box((11.40, .0, 1.02), (.05, .02, .18), met, .006); B.tubo([(11.40, -.01, 1.04), (11.40, -.05, 1.04), (11.30, -.055, 1.04)], .011, met)
B.box((11, -.155, 2.40), (.52, .03, .17), turo, .02); B.texto('AULA 12', (11, -.173, 2.40), .095, bl, .002); [B.box((11+s*.2, -.07, 2.40), (.03, .15, .03), met, .004) for s in (-1, 1)]; B.box((11, .004, 1.88), (.30, .006, .16), pap, .001, rot=R(0, 3)); B.texto('¡SILENCIO!', (11, -.001, 1.88), .042, CO[0], .001, giro=3)
# reloj, extintor, megafonía, fuente, papeleras
B.box((8.75, -.05, 2.62), (.06, .10, .06), ne); B.cyl((8.75, -.10, 2.55), .17, .05, turo, rot=R(90), seg=40); B.cyl((8.75, -.128, 2.55), .145, .012, bl, rot=R(90), seg=40); B.tubo([(8.75, -.138, 2.55), (8.75, -.138, 2.65)], .006, ne); B.tubo([(8.75, -.138, 2.55), (8.82, -.138, 2.52)], .008, ne); [B.box((8.75+.12*math.sin(k*math.pi/6), -.135, 2.55+.12*math.cos(k*math.pi/6)), (.010, .004, .024), ne, .001, rot=R(0, 30*k)) for k in range(12)]
B.cyl((10.33, -.09, .62), .065, .38, CO[0]); B.cyl((10.33, -.09, .84), .03, .06, ne); B.tubo([(10.33, -.12, .85), (10.27, -.15, .78), (10.265, -.15, .55)], .010, ne); B.box((10.33, -.012, 1.12), (.15, .012, .15), CO[0], .003); B.poli((10.33, -.019, 1.11), [(-.03, -.05), (.03, -.05), (.04, .0), (.0, .055), (-.04, .0)], .002, bl)
for y, m, t in ((.95, 1, 'PAPEL'), (1.0, 2, 'ENVASES')): pass
f = F((X, Y, 0), -90)
A_.box((-12.2, -.17, .74), (.46, .32, .20), met, .05, 4); A_.box((-12.2, -.15, .33), (.30, .24, .66), turo, .02); A_.cyl((-12.2, -.18, .845), .13, .012, ne); A_.tubo([(-12.34, -.12, .84), (-12.34, -.12, .93), (-12.31, -.15, .955), (-12.28, -.17, .94)], .012, met); A_.box((-12.2, -.010, 1.14), (.56, .015, .34), met, .008)
for k, (x, m, t) in enumerate(((-.55, 1, 'PAPEL'), (-.12, 2, 'ENVASES'), (.31, 3, 'VIDRIO'))): xx = x-1.35; B.box((xx, -.22, .40), (.38, .36, .80), CO[m], .04, 3); B.box((xx, -.22, .83), (.40, .38, .08), ne, .03, 3); B.box((xx, -.413, .73), (.24, .012, .05), ne, .006); B.box((xx, -.408, .47), (.28, .008, .10), bl, .004); B.texto(t, (xx, -.414, .47), .052, ne, .001)
B.box((-1.45, -.012, 1.75), (.90, .016, .62), CO[3], .003); B.texto('RECICLAR', (-1.45, -.022, 1.87), .13, bl, .002); B.texto('MOLA MUCHO', (-1.45, -.022, 1.69), .085, CO[2], .002); [B.esf((-1.75+k*.15, -.022, 1.53), 1, h2, (.045, .004, .028), sub=2) for k in range(5)]
# doble puerta del fondo x=14 (huecos y=0,55–2,65)
f = FD
for q in (.51, 2.69): f.box((q, .0, 1.11), (.09, .28, 2.22), bl, .012)
f.box((1.6, 0, 2.25), (2.27, .28, .10), bl, .012)
for s, c in ((-1, 1.6-.525), (1, 1.6+.525)):
    f.box((c, .05, .55), (1.03, .06, 1.08), tur, .012); f.box((c, .05, 2.03), (1.03, .06, .32), tur, .012); [f.box((c+u*.41, .05, 1.48), (.21, .06, .80), tur, .010) for u in (-1, 1)]; f.box((c, .012, .15), (.92, .012, .24), met, .004)
    [f.box((c, .012, z), (.66, .03, .04), bl, .006) for z in (1.08, 1.88)]; [f.box((c+u*.32, .012, 1.48), (.04, .03, .80), bl, .006) for u in (-1, 1)]; rejilla([f.p(c-.24+k*.12, .06, 1.48) for k in range(5)], (.006, .006, .80), met, 0); rejilla([f.p(c, .06, 1.14+k*.12) for k in range(7)], (.006, .60, .006), met, 0)
    f.tubo([(c-.38, -.06, 1.0), (c+.38, -.06, 1.0)], .020, met); [f.box((c+u*.36, .0, 1.0), (.06, .10, .07), CO[0], .012) for u in (-1, 1)]
f.box((.27, -.012, 1.62), (.36, .014, .50), pap, .003); f.texto('PLANO', (.27, -.021, 1.80), .055, turo, .001); [f.box((.27+a, -.021, 1.58+b), (w, .004, h), CO[m], .002) for a, b, w, h, m in ((-.08, .06, .12, .10, 1), (.07, .06, .12, .10, 2), (-.08, -.09, .12, .14, 3), (.07, -.09, .12, .14, 4))]
g = F((X0, 0, 0), 90); g.box((1.6, -.02, 1.70), (1.9, .03, 1.0), turo, .01); g.texto('INSTITUTO', (1.6, -.038, 1.93), .20, bl, .003); g.texto('LAS ENCINAS', (1.6, -.038, 1.66), .20, CO[2], .003); g.texto('aprender · crear · compartir', (1.6, -.038, 1.42), .095, bl, .002, bold=False)
# banderines cruzando el pasillo
for x in (4.0, 9.0):
    pts = [(x+.25*math.sin(t*2.2), t*Y, 2.90-.75*t*(1-t)*1.1) for t in [k/14 for k in range(15)]]; tubo(pts, .005, ne, 6)
    for k, (a, b) in enumerate(zip(pts, pts[1:])): c = ((a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2); poli([(-.085, 0), (.085, 0), (0, -.20)], .003, CO[k % 7] if k % 2 else bl, T(c) @ R(90, 0, 90+math.degrees(math.atan2(b[1]-a[1], b[0]-a[0]))-90))
grupo('fuera')
cs = P('Cesped', H('#86bf57')); tr = P('Tronco', H('#7a4f30')); co = P('Copa', H('#5fa548')); co2 = P('Copa2', H('#8dbb4e')); ed = P('Edificio', H('#e9b184')); te = P('Tejado', H('#b5553f')); box((6, -16, -.6), (60, 30, .2), cs, 0); box((6, -5.4, -.48), (60, 1.6, .06), ML.piedra('Camino', '#dcc9a6'), 0)
for k, (x, y) in enumerate(((-3, -5.5), (1.6, -8), (5.2, -9.5), (9.4, -7.5), (13.2, -9), (17, -6.6), (-8, -10))): arbol((x, y, -.5), 4.6+.3*(k % 3), 1.6, tr, co if k % 2 else co2, k+1)
for k in range(6): x = -14+k*8; h = 6+(k*37 % 4); box((x, -27, h/2-1), (7, 5, h), ed, .02); box((x, -27, h-.8), (7.5, 5.5, .35), te, .02); rejilla([(x-2.2+j*2.2, -24.45, 1+i*1.8) for i in range(int(h/2)) for j in range(3)], (1.0, .06, 1.1), turo, 0)
# aula detrás de la ventanilla
box((11, Y+1.9, 1.5), (3.4, .1, 3), P('AulaP', H('#f0d28c')), 0); box((11, Y+1.05, -.03), (3.4, 1.7, .06), mad, 0); box((11, Y+1.82, 1.65), (1.8, .04, .9), P('AulaPz', H('#24594a')), .01); [box((11+s*1.7, Y+1.05, 1.5), (.1, 1.8, 3), cre, 0) for s in (-1, 1)]; box((11, Y+1.05, 3.05), (3.5, 1.8, .1), techo, 0)
box((X+1.6, Y/2, -.10), (3.2, 6, .1), ML.piedra('Patio', '#d8c4a4'), 0)
grupo('emis_a'); lam = emisor('Lampara', '#fff3d9', 3.6); sa = emisor('Salida', '#4fe08a', 2.2); sb = emisor('SalidaT', '#f4fff6', 5)
for i in range(21):
    if i % 4 == 2: box((X0+.4+i*.8, Y/2, Z+.012), (.74, 1.52, .03), lam, .004)
FD.box((1.6, -.05, 2.62), (.62, .06, .22), sa, .012); FD.texto('SALIDA', (1.6, -.083, 2.62), .13, sb, .002)
sol((-.34, -.80, .60), 6.8, (1, .87, .66), 1.0); cielo('#e2eef2', '#7fc0e6', .85)
for a, b in VE: area(((a+b)/2, .04, 1.8), ((a+b)/2, 3, 1.1), (b-a, 1.6), 10, (.90, .96, 1))
punto((11, Y+1.0, 2.6), 60, (1, .9, .7), .2)
hornear('pasillo', {'base': 256, 'sala': 4096, 'ventanas': 2048, 'taquillas': 4096, 'deco': 4096, 'fuera': 1024}, [((-1.6, 1.3, 1.6), (9, 1.75, 1.25), 55), ((5.4, .35, 1.55), (8.6, 3.2, 1.25), 60), ((12.6, 2.1, 1.6), (2, 1.4, 1.2), 55), ((1.9, .45, 1.45), (2.6, 3.2, 1.2), 60)], .55, vol=[(-2.2, .2, .3, 13.8, 2.6, 2.8)])

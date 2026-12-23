import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
P = ML.pintura; L = ML.lacado; PL = ML.plastico; am = PL('Asiento', H('#2f7f96')); am2 = PL('Asiento2', H('#e3a035')); gris = P('Panel', H('#e9dfcb')); bajo = L('PanelBajo', H('#c8553f')); sue = ML.piedra('SueloBus', '#6e7680'); techo = P('TechoBus', H('#f7f1e2')); bar = L('Barra', H('#f2b632')); marco = L('Marco', H('#4a5560')); goma = P('Goma', H('#2f3036')); bl = P('Blanco', H('#fff7e6')); rojo = PL('Rojo', H('#d8453a')); ver = PL('Verde', H('#4a9d62')); tela_ = ML.tela('TelaAs', H('#3b93ab')); tela2 = ML.tela('TelaAs2', H('#e8ab45'))
# interior: x 0–9,2 (frente en +x), y -1,2–1,2, z 0–2,3. Puerta central (x 3,3–4,5) y delantera (x 7,6–8,7) en y=-1,2
X, W, Z = 9.2, 1.25, 2.32; grupo('casco'); PU = [(3.2, 4.4), (7.6, 8.7)]
for i in range(16): box((.3+i*.58, 0, -.03), (.57, 2*W, .06), sue, .004)
box((X/2, 0, -.10), (X+.2, 2*W+.3, .08), goma, 0)
for i in range(16): box((.3+i*.58, 0, .003), (.05, .7, .006), marco, .002)
box((X/2, 0, Z+.05), (X, 2*W, .1), techo, .02)
for s in (-1, 1): box((X/2, s*(W-.12), Z-.10), (X, .30, .16), techo, .06, 4, rot=R(-s*38))
def pared(s, a, b):
    n = max(1, round((b-a)/1.35)); w = (b-a)/n; box(((a+b)/2, s*(W+.03), .42), (b-a, .08, .84), bajo, .01); box(((a+b)/2, s*(W+.0), .87), (b-a, .16, .06), marco, .02); box(((a+b)/2, s*(W+.03), 2.13), (b-a, .08, .42), gris, .01)
    for k in range(n+1): box((a+k*w, s*(W+.02), 1.40), (.11, .10, 1.10), marco, .02)
    for k in range(n): box((a+(k+.5)*w, s*(W+.02), 1.66), (w, .05, .035), marco, .006)
pared(1, 0, X)
q = 0
for a, b in PU+[(X, X)]:
    if a > q: pared(-1, q, a)
    if a < X: box(((a+b)/2, -(W+.03), 2.20), (b-a, .10, .28), marco, .02); [box((x, -(W+.02), 1.05), (.10, .14, 2.1), marco, .02) for x in (a, b)]; box(((a+b)/2, -(W+.10), -.10), (b-a, .30, .06), bar, .01)
    q = b
box((-.04, 0, .45), (.08, 2*W, .9), bajo, .01); box((-.04, 0, 2.1), (.08, 2*W, .5), gris, .01); [box((-.04, s*W, 1.4), (.08, .2, 1.1), marco, .02) for s in (-1, 1)]
box((X+.04, 0, .45), (.08, 2*W, .9), bajo, .01); box((X+.04, 0, 2.18), (.08, 2*W, .32), gris, .01); [box((X+.04, s*W, 1.4), (.08, .2, 1.1), marco, .02) for s in (-1, 1)]
grupo('muebles')
def asiento(x, y, m, m2):   # mira a +x
    box((x, y, .40), (.44, .46, .09), m2, .035, 3); box((x-.23, y, .72), (.09, .46, .60), m2, .04, 3, rot=R(0, -8)); box((x-.285, y, .72), (.03, .48, .64), m, .015, rot=R(0, -8)); tubo([(x-.33, y-.18, 1.0), (x-.33, y-.18, 1.09), (x-.33, y+.18, 1.09), (x-.33, y+.18, 1.0)], .015, bar); box((x-.03, y, .18), (.10, .30, .36), marco, .02)
FILAS = [.75, 1.75, 2.75, 3.75, 4.75, 5.75, 6.75]
for k, x in enumerate(FILAS):
    for y in (.48, .96): asiento(x, y, am, tela_ if k % 3 else tela2)
for x in (.75, 1.75, 2.75, 5.35, 6.35):
    for y in (-.96, -.48): asiento(x, y, am, tela_ if x != 1.75 else tela2)
for s in (-1, 1): tubo([(.3, s*.26, 1.98), (X-1.4, s*.26, 1.98)], .017, bar); [tubo([(x, s*.26, 1.98), (x, s*.26, 2.3)], .013, bar) for x in (1, 3, 5, 7)]
for x, y in ((2.35, -.26), (4.6, -.26), (4.25, .26), (7.2, -.26), (6.3, .26)): tubo([(x, y, 0), (x, y, 2.3)], .018, bar)
for k in range(9): x = .8+k*.75; s = 1 if k % 2 else -1; tubo([(x, s*.26, 1.97), (x, s*.26, 1.80)], .009, goma); tubo([(x+.055*math.cos(a*.7), s*.26, 1.73+.055*math.sin(a*.7)) for a in range(10)], .010, rojo)
for x, y in ((2.35, -.26), (4.6, -.26), (6.3, .26)): box((x, y-.02, 1.22), (.07, .07, .11), rojo, .015); esf((x, y-.06, 1.23), .02, bl, sub=2)
# conductor
box((8.55, .55, .42), (.46, .52, .12), goma, .04, 3); box((8.32, .55, .80), (.10, .50, .72), goma, .05, 3); box((9.0, .55, .72), (.34, 1.2, .22), marco, .05, 3); tubo([(8.86+.02*math.cos(a*.33), .55+.20*math.cos(a*.33), .98+.17*math.sin(a*.33)) for a in range(21)], .014, goma); box((8.05, .75, .75), (.05, 1.0, 1.5), gris, .02); cyl((8.98, .30, .88), .05, .10, bl)
box((7.45, -.98, .95), (.20, .16, .30), ver, .03); box((7.45, -.98, .45), (.05, .05, .9), marco, .01)
# carteles y maletero
for k, x in enumerate((1.4, 2.9, 5.2, 6.7)): m = (rojo, ver, am2, am)[k]; box((x, W-.05, 2.0), (1.0, .02, .22), m, .006); texto(('PARQUE', 'CEDA EL ASIENTO', 'SONRÍE', 'NO GRITAR')[k], (x, W-.065, 2.0), (.15, .095, .15, .14)[k], bl, R(90), .002, bold=True)
for k, x in enumerate((1.4, 5.8)): box((x, -W+.05, 2.0), (1.0, .02, .22), (am, rojo)[k], .006); texto(('LÍNEA 12', 'HOLA')[k], (x, -W+.065, 2.0), .14, bl, R(90, 0, 180), .002, bold=True)
grupo('puerta')
a, b = PU[0]
for j in (0, 1): x0 = a+.05+j*.55; box((x0+.275, -(W+.02), 1.05), (.55, .05, 2.02), marco, .02); 
grupo('emis_l'); lz = emisor('LuzBus', '#fff1d6', 5)
for s in (-1, 1): box((X/2, s*.62, Z-.015), (X-1.2, .10, .03), lz, .01)
sol((-.25, -.90, .52), 4.0, (1, .86, .66), 1.5); cielo('#dfeaf0', '#8fc0e8', 1.3)
hornear('bus', {'casco': 2048, 'muebles': 4096, 'puerta': 512}, [((8.0, -.1, 1.55), (1.5, .1, 1.0), 62), ((.5, 0, 1.5), (8, 0, 1.0), 58), ((4.0, -.9, 1.35), (4.4, 1.2, .9), 58)], .35)

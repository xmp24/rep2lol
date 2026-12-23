import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico
par = P('Pared', H('#f2ddb0')); zoc = P('Zocalo', H('#5fa39a')); techo = P('Techo', H('#f6f1e4')); suelo = W('Parquet', H('#c98d55'), H('#8f5a30'), axis='Y', ring=5, varnish=.3); mad = W('Pupitre', H('#e0a866'), H('#b57b40'), axis='X', ring=9); osc = W('MaderaOsc', H('#8a5630'), H('#5b3519'), axis='X'); piz = P('Pizarra', H('#24594a'), rough=.7); tiz = P('Tiza', H('#eef3ea')); tam_ = P('TizaA', H('#ffd76a')); tir = P('TizaR', H('#ff9d9d')); met = L('Metal', H('#5b7f9e')); gris = L('Gris', H('#b9c0c6')); bl = L('Blanco', H('#f4f2ec')); rojo = PL('Rojo', H('#e0483c')); azul = PL('Azul', H('#3b78c4')); ama = PL('Amarillo', H('#f3be34')); ver = PL('Verde', H('#4fa35a')); nar = PL('Naranja', H('#ee8434')); mor = PL('Morado', H('#8a62c9')); pap = ML.papel('Papel', H('#faf6ea')); cor = P('Corcho', H('#c4925a')); t1 = ML.tela('Mochila1', H('#d9534a')); t2 = ML.tela('Mochila2', H('#3f7fb5')); t3 = ML.tela('Cortina', H('#f0b757')); h1 = ML.hoja('Hoja1', H('#4f9a4a'), H('#2f6b35')); h2 = ML.hoja('Hoja2', H('#7ab84f'), H('#467a34')); goma = P('Goma', H('#33313a'))
CO = [rojo, azul, ama, ver, nar, mor]; X, Y, Z = 9.4, 7.4, 3.2; rnd = random.Random(5)
grupo('sala')
n = int(X/.16)+2
box((X/2+1, Y/2, -.10), (X+3, Y+.6, .1), osc, 0)
for i in range(n): box((.08+i*.16, Y/2, -.02), (.156, Y, .04), suelo, .003, 1)
box((X/2, Y+.1, Z/2), (X+.4, .2, Z), par, 0); box((X/2, -.1, Z/2), (X+.4, .2, Z), par, 0); box((X/2, Y/2, Z+.05), (X+.4, Y+.4, .1), techo, 0)
# pared derecha con puerta (y 5,7–6,7)
box((X+.1, 2.85, Z/2), (.2, 5.7, Z), par, 0); box((X+.1, 7.05, Z/2), (.2, .7, Z), par, 0); box((X+.1, 6.2, 2.75), (.2, 1.0, .9), par, 0)
# pared izquierda con 3 ventanas (z 1.0–2.7)
box((-.1, Y/2, .5), (.2, Y, 1.0), par, 0); box((-.1, Y/2, 2.95), (.2, Y, .5), par, 0); VE = [(.7, 2.3), (2.9, 4.5), (5.1, 6.7)]; ys = [0, .7, 2.3, 2.9, 4.5, 5.1, 6.7, Y]
for a, b in ((0, .7), (2.3, 2.9), (4.5, 5.1), (6.7, Y)): box((-.1, (a+b)/2, 1.85), (.2, b-a, 1.7), par, 0)
for w, c, s in ((0, (X/2, Y-.012, .5), (X, .03, 1.0)), (1, (X/2, .012, .5), (X, .03, 1.0)), (2, (X-.012, 2.85, .5), (.03, 5.7, 1.0)), (3, (.012, Y/2, .45), (.03, Y, .9))): box(c, s, zoc, .004)
for c, s in (((X/2, Y-.03, 1.02), (X, .05, .05)), ((X/2, .03, 1.02), (X, .05, .05)), ((X-.03, 2.85, 1.02), (.05, 5.7, .05)), ((X/2, Y-.02, .06), (X, .06, .12)), ((X/2, .02, .06), (X, .06, .12)), ((X-.02, 2.85, .06), (.06, 5.7, .12))): box(c, s, osc, .01)
for a, b in VE:
    for c, s in (((-.05, (a+b)/2, 1.0), (.34, b-a+.16, .06)), ((-.05, (a+b)/2, 2.7), (.2, b-a+.1, .07)), ((-.05, a, 1.85), (.2, .07, 1.7)), ((-.05, b, 1.85), (.2, .07, 1.7)), ((-.08, (a+b)/2, 1.85), (.05, .05, 1.7)), ((-.08, (a+b)/2, 2.15), (.05, b-a, .045))): box(c, s, bl, .008)
    for k in range(9): cyl((.14, a+.1+k*(b-a-.2)/8, .52), .045, .62, bl, seg=14)
    for s, y0 in ((1, a-.18), (-1, b+.18)):
        for k in range(7): cyl((.10, y0+s*k*.045, 1.85), .03+.006*math.sin(k*2), 1.95, t3, seg=10, b=0)
    tubo([(.10, a-.35, 2.86), (.10, b+.35, 2.86)], .016, osc)
# puerta abierta y pasillo
box((X+.05, 5.68, 1.15), (.26, .08, 2.3), osc); box((X+.05, 6.72, 1.15), (.26, .08, 2.3), osc); box((X+.05, 6.2, 2.32), (.26, 1.12, .08), osc); box((X+.62, 5.70, 1.13), (.95, .05, 2.24), azul, .01); box((X+.95, 5.66, 1.1), (.05, .05, .16), ama)
box((X+1.9, 6.2, 1.6), (.1, 4, 3.4), zoc, 0); box((X+1, 6.2, -.02), (2, 4, .04), suelo, 0); box((X+1, 8.1, 1.6), (2, .1, 3.4), par, 0); box((X+1, 4.2, 1.6), (2, .1, 3.4), par, 0); box((X+1, 6.2, 3.3), (2, 4, .1), techo, 0)
for k in range(4): box((X+1.72, 4.9+k*.62, .95), (.26, .56, 1.9), CO[k], .015); 
grupo('frente')
# pizarra
box((4.2, Y-.05, 1.78), (4.5, .06, 1.42), osc, .015); box((4.2, Y-.085, 1.78), (4.3, .02, 1.24), piz, .004); box((4.2, Y-.13, 1.06), (4.3, .12, .035), osc, .01)
for k, m in enumerate((tiz, tam_, tir)): cyl((3.4+k*.12, Y-.13, 1.09), .010, .08, m, rot=R(0, 90))
box((5.2, Y-.13, 1.10), (.16, .06, .045), goma, .008)
F = R(90)
yy = Y-.098
texto('EXAMEN SORPRESA', (4.1, yy, 2.20), .20, tiz, F, .001, bold=True); tubo([(3.0, yy, 2.05), (5.2, yy, 2.07)], .006, tam_)
texto('2 + 2 = 5', (2.75, yy, 1.80), .13, tir, F, .001); texto('E = mc2', (2.8, yy, 1.52), .13, tiz, F, .001); texto('a2 + b2 = c2', (4.3, yy, 1.78), .12, tiz, F, .001)
tubo([(3.9, yy, 1.32), (4.6, yy, 1.32), (3.9, yy, 1.62), (3.9, yy, 1.32)], .006, tam_)
c0 = (5.45, 1.62); 
for r_, m in ((.19, tam_), (.13, tiz)): tubo([(c0[0]+math.cos(a*.2)*r_, yy, c0[1]+math.sin(a*.2)*r_) for a in range(33)], .006, m)
for a in range(8): q = a*math.pi/4; tubo([(c0[0]+math.cos(q)*.22, yy, c0[1]+math.sin(q)*.22), (c0[0]+math.cos(q)*.29, yy, c0[1]+math.sin(q)*.29)], .006, tam_)
# mesa del profesor
box((6.9, 5.95, .75), (1.7, .72, .05), mad, .012); box((6.9, 6.2, .42), (1.6, .05, .6), osc, .008)
for x in (6.15, 7.65): box((x, 5.95, .37), (.06, .62, .74), osc, .01)
esf((6.35, 5.85, .83), .055, rojo, (1, 1, .9)); tubo([(6.35, 5.85, .87), (6.36, 5.85, .92)], .005, osc); z = .79
for k in range(4): box((7.35+.01*k, 5.95, z+k*.04), (.27, .20, .036), CO[k], .006)
cyl((7.0, 6.08, .80), .05, .10, azul, seg=20)
for k in range(5): cyl((7.0+.018*math.cos(k*1.3), 6.08+.018*math.sin(k*1.3), .89), .006, .16, CO[k], seg=8, rot=R(6*math.cos(k), 7*math.sin(k)))
box((6.75, 5.80, .778), (.21, .29, .004), pap, .001, rot=R(0, 0, 12)); cyl((7.95, 6.75, .42), .20, .84, osc, seg=24)
esf((7.95, 6.75, 1.15), .20, azul); 
for k in range(9): a = k*2.4; b_ = math.sin(k*1.7)*.9; esf((7.95+.185*math.cos(a)*math.cos(b_), 6.75+.185*math.sin(a)*math.cos(b_), 1.15+.185*math.sin(b_)), .06+.02*(k % 3), ver, (1, 1, .8), sub=2)
tubo([(7.95+.235*math.cos(a*.3+.4), 6.75, 1.15+.235*math.sin(a*.3+.4)) for a in range(-5, 7)], .010, ama); cyl((7.95, 6.75, .88), .11, .04, osc)
# mapa, reloj, bandera de letras
box((1.05, Y-.03, 1.85), (1.35, .02, .95), pap, .003); box((1.05, Y-.045, 1.85), (1.27, .01, .87), azul, .002)
for x, z_, a, b_, m in ((.65, 2.05, .20, .13, ver), (.72, 1.70, .10, .17, nar), (1.10, 2.02, .10, .08, mor), (1.12, 1.78, .12, .17, ama), (1.38, 2.05, .24, .13, rojo), (1.50, 1.62, .10, .06, ver)): esf((x, Y-.052, z_), 1, m, (a, .008, b_), sub=3)
cyl((7.6, Y-.05, 2.62), .22, .05, rojo, rot=F, seg=40); cyl((7.6, Y-.08, 2.62), .19, .02, bl, rot=F, seg=40); tubo([(7.6, Y-.095, 2.62), (7.6, Y-.095, 2.75)], .007, goma); tubo([(7.6, Y-.095, 2.62), (7.70, Y-.095, 2.56)], .008, goma)
for k, l_ in enumerate('ABCDEFGHIJKLMN'): box((1.95+k*.33, Y-.03, 2.78), (.26, .015, .26), CO[k % 6], .01); texto(l_, (1.95+k*.33, Y-.042, 2.78), .18, bl, F, .002, bold=True)
grupo('mesas')
for r_, y in enumerate((4.65, 3.15, 1.65)):
    for c, x in enumerate((2.0, 3.9, 5.8, 7.7)):
        box((x, y+.42, .735), (.98, .52, .035), mad, .010); box((x, y+.42, .62), (.90, .44, .012), met, .004)
        for sx in (-1, 1): tubo([(x+sx*.42, y+.22, .02), (x+sx*.42, y+.22, .71)], .017, met); tubo([(x+sx*.42, y+.62, .02), (x+sx*.42, y+.62, .71)], .017, met); tubo([(x+sx*.42, y+.22, .15), (x+sx*.42, y+.62, .15)], .013, met)
        box((x, y-.12, .455), (.44, .42, .03), mad, .012); box((x, y-.36, .86), (.44, .03, .22), mad, .012, rot=R(-8))
        for sx in (-1, 1): tubo([(x+sx*.18, y+.06, .02), (x+sx*.18, y+.06, .45)], .014, met); tubo([(x+sx*.18, y-.32, .02), (x+sx*.18, y-.32, .5), (x+sx*.18, y-.37, .94)], .014, met)
        s = r_*4+c; rr = random.Random(s*7+1)
        if s not in (5,):
            z = .757
            for k in range(rr.randint(1, 3)): box((x-.28+rr.uniform(-.02, .02), y+.50, z+k*.032+.014), (.24, .18, .028), CO[(s+k) % 6], .005, rot=R(0, 0, rr.uniform(-12, 12)))
        box((x+.10, y+.36, .757), (.20, .28, .006), pap, .001, rot=R(0, 0, rr.uniform(-10, 10))); cyl((x+.32, y+.40, .762), .007, .17, CO[(s+3) % 6], seg=8, rot=R(90, 0, 25)); box((x+.33, y+.55, .775), (.20, .07, .045), CO[(s+1) % 6], .018)
        if s % 3 != 1: mx = x+.62; tt = (t1, t2)[s % 2]; box((mx, y+.05, .20), (.17, .32, .40), tt, .06, 3); box((mx+.09, y+.05, .15), (.07, .24, .20), tt, .03, 3); tubo([(mx, y-.05, .40), (mx, y+.05, .47), (mx, y+.15, .40)], .012, goma)
grupo('deco')
# fondo: estantería con libros y corcho con dibujos
for x0 in (1.0, 3.0): 
    box((x0+.9, .22, .05), (1.8, .40, .08), osc)
    for z_ in (.48, .92, 1.36): box((x0+.9, .22, z_), (1.8, .38, .03), mad)
    for q in (0, .9, 1.8): box((x0+q, .22, .70), (.035, .40, 1.36), mad)
    for z_ in (.10, .50, .94):
        for q in (0, .9):
            u = x0+q+.05
            while u < x0+q+.80:
                w = rnd.uniform(.022, .05); hh = rnd.uniform(.22, .33)
                if rnd.random() > .12: box((u+w/2, .20, z_+hh/2+.005), (w*.92, .22, hh), rnd.choice(CO+[bl, met]), .004, 1, rot=R(0, rnd.uniform(-2, 5) if rnd.random() > .8 else 0))
                u += w
planta((1.3, .22, 1.38), .28, .5, h1, h2, 22, 1, nar); planta((4.4, .22, 1.38), .24, .42, h1, h2, 20, 4, azul); planta((.45, 7.0, 0), .5, 1.25, h1, h2, 34, 3, ver); esf((3.3, .22, 1.50), .12, nar); esf((2.4, .22, 1.47), .09, rojo)
box((6.8, .03, 1.85), (2.5, .04, 1.25), osc, .01); box((6.8, .055, 1.85), (2.38, .02, 1.13), cor, .003)
for k in range(12):
    x = 5.85+(k % 4)*.63+rnd.uniform(-.04, .04); z_ = 1.52+(k//4)*.34; q = R(0, rnd.uniform(-7, 7)); box((x, .072, z_), (.38, .006, .28), pap, .001, rot=q); a = CO[k % 6]; b_ = CO[(k+2) % 6]; esf((x-.06, .078, z_+.02), 1, a, (.07, .004, .07), sub=2); box((x+.08, .078, z_-.03), (.10, .005, .10), b_, .002); esf((x, .085, z_+.125), .011, rojo, sub=1)
for k in range(7): esf((X-.05, .6+k*.72, 1.55), .02, osc); tubo([(X-.03, .6+k*.72, 1.55), (X-.12, .6+k*.72, 1.52), (X-.14, .6+k*.72, 1.57)], .010, osc)
for k in (1, 3, 4): box((X-.14, .6+k*.72, 1.25), (.10, .30, .55), CO[k], .05, 3)
for y, a, b_ in ((2.0, rojo, ama), (4.6, mor, ver)): box((X-.02, y, 2.15), (.012, .75, .95), a, .002); esf((X-.03, y, 2.28), 1, b_, (.006, .24, .24)); box((X-.03, y, 1.85), (.006, .55, .10), bl, .002)
cyl((8.9, 7.0, .17), .16, .34, gris, r2=.20)
for k in range(4): esf((8.9+.06*math.cos(k*2), 7.0+.06*math.sin(k*2), .35), .06, pap, sub=1)
grupo('fuera')
cs = P('Cesped', H('#7fb851')); tr = P('Tronco', H('#7a4f30')); co = P('CopaArbol', H('#5fa548')); ed = P('Edificio', H('#e8a87a')); te = P('Tejado', H('#b5553f')); box((-14, 3.7, -1.1), (28, 40, .2), cs, 0)
for k, (x, y) in enumerate(((-3.6, .2), (-4.4, 4.6), (-3.8, 8.0), (-8, 2), (-9, 7))): arbol((x, y, -1), 4.2, 1.5, tr, co, k+1)
for k in range(5): x, y = -17, -8+k*6; h = 5+(k*37 % 3); box((x, y, h/2-1), (5, 5.4, h), ed, .02); box((x, y, h-.9), (5.4, 5.8, .3), te, .02); [box((x+2.52, y-1.6+j*1.6, 1+i*1.7), (.06, .8, 1.0), azul, .01) for i in range(int(h/1.9)) for j in range(3)]
grupo('emis_a'); lam = emisor('Lampara', '#fff0d0', 9)
for x in (2.4, 5.0, 7.4): 
    for y in (2.2, 5.0): box((x, y, 3.06), (1.2, .22, .04), lam, .01)
sol((-1, -.42, .78), 5.2); cielo('#dcebf5', '#7db4e8', 1.15)
for a, b in VE: area((-.02, (a+b)/2, 1.85), (3, (a+b)/2, 1.4), (1.7, b-a), 40, (.86, .93, 1))
hornear('clase', {'sala': 2048, 'frente': 2048, 'mesas': 4096, 'deco': 2048, 'fuera': 1024}, [((4.6, 6.6, 1.7), (4.2, 1.5, .9), 52), ((3.2, .8, 1.75), (4.6, 7, 1.5), 52), ((8.6, 1.2, 2.0), (2, 5, .9), 55)], .4)

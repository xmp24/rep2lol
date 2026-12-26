import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _ob
P = ML.pintura; W = ML.madera; L = ML.lacado; rnd = random.Random(7)
par = P('Pared', H('#d9c3dc')); zoc = W('Zoc', H('#7a4a34'), H('#4e2c1e'), axis='Z'); suelo = ML.piedra('Losa', '#cdb9a8'); suelo2 = ML.piedra('Losa2', '#a98f94'); techo = P('Techo', H('#f0e6ee')); mad = W('BancoM', H('#9c6040'), H('#663823'), axis='X'); osc = W('Osc', H('#6d3f2c'), H('#41231a'), axis='Z'); alf = ML.tela('Alfombra', H('#7d2f5c')); oro = L('Oro', H('#e2b04a')); bl = P('Blanco', H('#fbf4ea')); cera = P('Cera', H('#fff3d8')); cor = ML.tela('Cortina', H('#6a3a86')); lila = P('Lila', H('#b79ad8')); ros = P('Rosa', H('#ef8fb0')); ama = P('Amar', H('#f6c84e')); roj = P('Rojo', H('#d8485a')); h1 = ML.hoja('Hoja1', H('#4f9a4a'), H('#2f6b35')); h2 = ML.hoja('Hoja2', H('#7ab84f'), H('#467a34')); plo = L('Plomo', H('#3c3448')); FL = [bl, lila, ros, ama, roj]
X, Y, Z = 5.0, 13.0, 5.4   # x -5..5 · y 0..13
grupo('suelo')
box((0, Y/2, -.10), (2*X+.4, Y+.4, .1), suelo2, 0)
for i in range(10):
    for j in range(13): box((-4.5+i, .5+j, -.03), (.985, .985, .06), suelo if (i+j) % 2 else suelo2, .008, 1)
box((0, 4.9, .008), (1.36, 9.8, .016), alf, .004); [box((s*.62, 4.9, .012), (.05, 9.8, .018), oro, .004) for s in (-1, 1)]
box((0, 11.5, .09), (8.4, 3.0, .18), osc, .02); box((0, 9.88, .045), (5.0, .34, .09), osc, .02); box((0, 11.4, .19), (3.6, 2.4, .02), alf, .005)
grupo('sala')
for s in (-1, 1):
    x = s*(X+.1); ys = [0]
    VE = [(1.6, 2.7), (4.0, 5.1), (6.4, 7.5), (8.8, 9.9)]
    box((x, Y/2, .85), (.2, Y, 1.7), par, 0); box((x, Y/2, 4.85), (.2, Y, 1.1), par, 0); q = 0
    for a, b in VE+[(Y, Y)]: box((x, (q+a)/2, 3.0), (.2, a-q, 2.6), par, 0); q = b
    box((s*(X-.02), Y/2, .55), (.04, Y, 1.1), zoc, .004); box((s*(X-.04), Y/2, 1.12), (.09, Y, .07), osc, .015); box((s*(X-.03), Y/2, .07), (.06, Y, .14), osc, .01)
    for k in range(26): box((s*(X-.05), .25+k*.5, .58), (.03, .035, .92), osc, .006)
    for a, b in VE:
        c = (a+b)/2; w = b-a
        for zz in (1.68, 4.3): box((s*(X-.02), c, zz), (.26, w+.2, .08), bl, .02)
        for yy in (a, b): box((s*(X-.01), yy, 3.0), (.22, .08, 2.6), bl, .015)
        for zz in (2.35, 3.0, 3.65): box((s*(X+.05), c, zz), (.05, w, .035), plo, .005)
        box((s*(X+.05), c, 3.0), (.05, .035, 2.6), plo, .005)
    for yy in (.6, 3.35, 5.75, 8.15, 10.6):   # pilares y nervios del techo
        cyl((s*(X-.16), yy, 2.0), .13, 4.0, bl, seg=24); cyl((s*(X-.16), yy, .12), .20, .24, bl, seg=24); cyl((s*(X-.16), yy, 4.02), .20, .14, oro, r2=.24, seg=24)
        tubo([(s*(X-.16)*math.cos(t*math.pi/2/9), yy, 4.05+1.15*math.sin(t*math.pi/2/9)) for t in range(10)], .085, bl, 10)
box((0, Y+.1, Z/2), (2*X+.4, .2, Z), par, 0); box((0, Y/2, Z+.05), (2*X+.4, Y+.4, .1), techo, 0); box((0, Y-.02, .55), (2*X, .04, 1.1), zoc, .004); box((0, Y-.04, 1.12), (2*X, .09, .07), osc, .015)
# rosetón del fondo y cortinas
RZ = 3.45
for r_, m in ((1.16, bl), (1.02, oro)): tubo([(math.cos(a*.1309)*r_, Y-.06, RZ+math.sin(a*.1309)*r_) for a in range(49)], .06 if r_ > 1.1 else .03, m)
tubo([(math.cos(a*.2618)*.34, Y-.07, RZ+math.sin(a*.2618)*.34) for a in range(25)], .025, plo)
for k in range(8): a = k*math.pi/4; tubo([(math.cos(a)*.34, Y-.07, RZ+math.sin(a)*.34), (math.cos(a)*1.0, Y-.07, RZ+math.sin(a)*1.0)], .022, plo)
for s in (-1, 1):
    for k in range(13): cyl((s*(1.75+k*.13), Y-.16+.04*math.sin(k*2.1), 2.45), .075, 4.5, cor, seg=12, b=0)
    tubo([(s*1.6, Y-.16, 4.72), (s*3.5, Y-.16, 4.72)], .035, oro)
grupo('frente')
box((-3.05, -.1, Z/2), (3.9, .2, Z), par, 0); box((3.05, -.1, Z/2), (3.9, .2, Z), par, 0); box((0, -.1, 4.1), (2.2, .2, 2.6), par, 0)
for s in (-1, 1): box((s*.55, -.06, 1.38), (1.06, .09, 2.74), mad, .02); [box((s*.55, -.005, zz), (.72, .04, hh), osc, .02) for zz, hh in ((.75, .9), (1.95, 1.1))]; esf((s*.12, .05, 1.15), .05, oro); box((s*1.14, -.04, 1.4), (.14, .26, 2.8), bl, .02)
box((0, -.04, 2.86), (2.5, .30, .16), bl, .02)
# perchero junto a la puerta
cyl((-2.0, .55, .95), .03, 1.9, osc); cyl((-2.0, .55, .03), .26, .06, osc)
for k in range(5): a = k*1.2566; tubo([(-2.0, .55, 1.72), (-2.0+.18*math.cos(a), .55+.18*math.sin(a), 1.80), (-2.0+.22*math.cos(a), .55+.22*math.sin(a), 1.90)], .016, osc)
for k, m in enumerate((plo, cor, alf)): a = k*1.2566+.2; esf((-2.0+.21*math.cos(a), .55+.21*math.sin(a), 1.32), .5, m, (.24, .20, .92), sub=3)
grupo('bancos')
for i in range(6):
    y = 3.0+i*1.1
    for s in (-1, 1):
        cx = s*2.62; box((cx, y, .445), (3.5, .42, .05), mad, .018); box((cx, y-.25, .78), (3.5, .05, .50), mad, .02, rot=R(-6)); box((cx, y-.285, 1.05), (3.56, .09, .06), osc, .02)
        for q in (-1.72, 0, 1.72): box((cx+q, y-.02, .22), (.06, .46, .44), osc, .015); 
        for q in (-1.76, 1.76): box((cx+q, y-.05, .50), (.07, .56, 1.0), osc, .03)
        [box((cx-1.1+k*1.05+rnd.uniform(-.1, .1), y-.30, .90), (.20, .035, .16), (lila, bl, roj)[(i+k) % 3], .008) for k in range(3) if rnd.random() > .3]
    if i % 2 == 0:
        for s in (-1, 1):
            for k in range(7): a = k*.9; esf((s*.80+.09*math.cos(a), y-.05+.09*math.sin(a), 1.10+.04*(k % 3)), .065, FL[k % 3], (1, 1, .8), sub=2)
            planta((s*.80, y-.05, .92), .16, .26, h1, h2, 12, i+3)
grupo('altar')
# peana del ataúd (centro 0, 11.2 · tapa a z .80): el ataúd va aparte
box((0, 11.2, .72), (2.3, .72, .10), osc, .03); [box((s*.95, 11.2, .43), (.10, .60, .50), osc, .03) for s in (-1, 1)]
for k in range(24): cyl((-1.1+k*.0957, 10.82, .46), .05, .50, cor, seg=10, b=0)
# atril (2.3, 10.7) tablero a 1.12
box((2.3, 10.75, .64), (.42, .32, .90), osc, .03); box((2.3, 10.70, 1.13), (.66, .46, .05), mad, .015, rot=R(-16)); box((2.3, 10.57, .70), (.26, .02, .34), oro, .01); tubo([(2.48, 10.95, 1.12), (2.50, 10.96, 1.32), (2.46, 10.90, 1.42)], .010, plo); esf((2.46, 10.89, 1.43), .03, plo)
# caballete del retrato (-2.2, 11.3): el cuadro (0,84 x 1,04, centro z 1,45) va aparte
for sx in (-1, 1): tubo([(-2.2+sx*.36, 11.25, .18), (-2.2+sx*.10, 11.36, 2.10)], .025, mad)
tubo([(-2.2, 11.85, .18), (-2.2, 11.40, 1.95)], .025, mad); box((-2.2, 11.22, .90), (.80, .08, .05), mad, .012)
# coronas y ramos
for cx, cy, r_, c0 in ((-3.5, 11.6, .50, 0), (3.6, 11.7, .52, 2), (1.35, 12.3, .42, 1), (-1.15, 12.4, .40, 3)):
    zc = r_+.55; tubo([(cx-.2, cy+.1, .18), (cx, cy+.12, zc+r_)], .02, osc); tubo([(cx+.2, cy+.1, .18), (cx, cy+.12, zc+r_)], .02, osc)
    for k in range(22): a = k*.2856; esf((cx+r_*math.cos(a), cy+.02*math.sin(k*3), zc+r_*math.sin(a)), .13, h1 if k % 2 else h2, (1, .7, 1), sub=2)
    for k in range(26): a = k*.2417; q = r_+.05*math.sin(k*2.4); esf((cx+q*math.cos(a), cy-.10, zc+q*math.sin(a)), .068, FL[(k+c0) % 5], (1, .7, 1), sub=2)
    box((cx, cy-.12, zc-r_*.55), (r_*1.5, .02, .13), FL[c0], .01, rot=R(0, 8))
for s in (-1, 1): planta((s*1.55, 10.6, .18), .30, .62, h1, h2, 22, 5+s, bl); [esf((s*1.55+.24*math.cos(k*1.1), 10.6+.24*math.sin(k*1.1), .80+.09*(k % 3)), .075, FL[k % 5], (1, 1, .8), sub=2) for k in range(9)]
grupo('emis_l'); lla = emisor('Llama', '#ffc56a', 30)
VEL = [(s*(2.9+k*.26), 12.5, 1.0+.22*k) for s in (-1, 1) for k in range(4)]
for x, y, z in VEL: esf((x, y, z+.10), .032, lla, (1, 1, 1.9), sub=2)
grupo('altar')
for x, y, z in VEL: cyl((x, y, z-.12), .045, .34, cera, seg=16); cyl((x, y, (z-.29+.18)/2), .022, z-.47, oro, seg=12); cyl((x, y, z-.29), .075, .03, oro, seg=18); cyl((x, y, .20), .10, .04, oro, seg=18)
for s in (-1, 1): punto((s*3.3, 12.2, 1.6), 38, (1, .70, .38), .15)
# lámparas
grupo('sala')
LA = [(0, 3.4), (0, 7.2)]
for x, y in LA:
    tubo([(x, y, Z), (x, y, 3.95)], .014, plo); tubo([(x+.55*math.cos(a*.2618), y+.55*math.sin(a*.2618), 3.80) for a in range(25)], .028, oro); [tubo([(x, y, 4.0), (x+.55*math.cos(k*1.0472), y+.55*math.sin(k*1.0472), 3.82)], .014, oro) for k in range(6)]; [cyl((x+.55*math.cos(k*1.0472), y+.55*math.sin(k*1.0472), 3.90), .028, .14, cera, seg=12) for k in range(6)]; punto((x, y, 3.6), 60, (1, .80, .55), .3)
grupo('emis_l')
for x, y in LA: [esf((x+.55*math.cos(k*1.0472), y+.55*math.sin(k*1.0472), 4.02), .032, lla, (1, 1, 1.8), sub=2) for k in range(6)]
# vidrieras: paños de color luminosos
grupo('emis_v'); VC = [emisor('Vid%d' % k, c, f) for k, (c, f) in enumerate((('#ff9ec0', 2.6), ('#ffd27a', 3.0), ('#8fc8ff', 2.4), ('#b79bff', 2.4), ('#9fe0b4', 2.2)))]
for s in (-1, 1):
    for i, a in enumerate((1.6, 4.0, 6.4, 8.8)):
        for r_ in range(4):
            for c in range(2): box((s*(X+.10), a+.275+c*.55, 2.025+r_*.65), (.02, .53, .63), VC[(i*2+r_*3+c+(s > 0)) % 5], 0)
for k in range(8):
    a0 = k*math.pi/4; bm = bmesh.new(); vs = [bm.verts.new((math.cos(a0+t*math.pi/16)*q, Y-.03, RZ+math.sin(a0+t*math.pi/16)*q)) for q, ts in ((.34, range(5)), (1.02, range(4, -1, -1))) for t in ts]; bm.faces.new(vs); _ob('Pet', bm, VC[k % 5])
cyl((0, Y-.03, RZ), .33, .01, VC[1], rot=R(90), b=0)
for s in (-1, 1):
    for i, y in enumerate((2.15, 4.55, 6.95, 9.35)): area((s*(X-.15), y, 3.0), (0, y+.6, .6), (1.0, 2.4), 62, ((1, .80, .86), (1, .88, .70), (.86, .84, 1), (1, .82, .80))[i])
area((0, Y-.4, RZ), (0, 6, .5), (1.8, 1.8), 55, (1, .82, .74)); sol((-.86, -.12, .56), .001, (1, .84, .66), 2); cielo('#ffe2d0', '#b9a8e0', .35)
hornear('capilla', {'suelo': 2048, 'sala': 4096, 'frente': 1024, 'bancos': 4096, 'altar': 4096}, [((.6, 1.0, 1.75), (0, 11, 1.4), 52), ((-1.6, 8.2, 1.5), (.6, 11.6, 1.2), 50), ((2.6, 11.9, 1.7), (-.8, 4.5, .9), 55), ((0, 9.2, 1.6), (0, .2, 1.4), 55)], 1.0)

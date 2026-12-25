import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
V = next((a[2:] for a in A if a in ('--nico', '--noche', '--dani')), 'nico'); DA = V == 'dani'; NO = V == 'noche'; mx = -1 if DA else 1
P = ML.pintura; W = ML.madera; L = ML.lacado; PL = ML.plastico; pal = dict(par='#93c0cf', zoc='#f4ead6', cama='#f0b43a', cama2='#fff3d8', alf='#c8553f', cor='#e88b4a') if not DA else dict(par='#d99a6c', zoc='#f3e6cf', cama='#4d9a7a', cama2='#eef6e4', alf='#3f5f9a', cor='#4a7fb0')
par = P('Pared', H(pal['par'])); zoc = P('Zoc', H(pal['zoc'])); techo = P('Techo', H('#f5efe2')); sue = W('Suelo', H('#c79060'), H('#8a5832'), axis='Y', ring=5, varnish=.3); mad = W('Madera', H('#d9a066'), H('#a86f3c'), axis='X'); osc = W('Osc', H('#87532f'), H('#57331b'), axis='X'); madz = W('MaderaZ', H('#d9a066'), H('#a86f3c'), axis='Z'); bl = L('Blanco', H('#f6f1e6')); ne = L('Negro', H('#2d2f38')); cama = ML.tela('Colcha', H(pal['cama'])); cama2 = ML.tela('Sabana', H(pal['cama2'])); alf = ML.tela('Alfombra', H(pal['alf'])); alf2 = ML.tela('Alfombra2', H('#f0d9a8')); cor = ML.tela('Cortina', H(pal['cor'])); esp = L('Espejo', H('#cfe3ea'), rough=.05); pap = ML.papel('Papel', H('#faf5e8')); h1 = ML.hoja('Hoja1', H('#4f9a4a'), H('#2f6b35')); h2 = ML.hoja('Hoja2', H('#7ab84f'), H('#467a34'))
CO = [PL('C%d' % i, H(c)) for i, c in enumerate(('#e0483c', '#3b78c4', '#f3be34', '#4fa35a', '#ee8434', '#8a62c9', '#e88a98'))]; rnd = random.Random(8 if DA else 5); X, Y, Z = 4.6, 4.2, 2.75
# puerta en la pared x=X (y 1,0–1,95); ventana en y=Y (x 1,5–3,1); armario con espejo en y=0; cama en x=0
grupo('sala')
for i in range(30): box((-.02+.08+i*.158, Y/2, -.02), (.155, Y, .04), sue, .003, 1)
box((X/2+.6, Y/2, -.10), (X+3, Y+.6, .1), osc, 0); box((X/2, Y/2, Z+.05), (X+.4, Y+.4, .1), techo, 0); box((-.1, Y/2, Z/2), (.2, Y+.4, Z), par, 0); box((X/2, -.1, Z/2), (X+.4, .2, Z), par, 0)
wa, wb, w0, w1 = 1.45, 3.15, .95, 2.25
for c, s in ((((wa)/2, Y+.1, Z/2), (wa, .2, Z)), (((X+wb)/2, Y+.1, Z/2), (X-wb, .2, Z)), (((wa+wb)/2, Y+.1, w0/2), (wb-wa, .2, w0)), (((wa+wb)/2, Y+.1, (Z+w1)/2), (wb-wa, .2, Z-w1))): box(c, s, par, 0)
for c, s in (((X+.1, .5, Z/2), (.2, 1.0, Z)), ((X+.1, (1.95+Y)/2, Z/2), (.2, Y-1.95, Z)), ((X+.1, 1.475, (2.12+Z)/2), (.2, .95, Z-2.12))): box(c, s, par, 0)
for c, s in (((X/2, Y-.015, .06), (X, .03, .12)), ((X/2, .015, .06), (X, .03, .12)), ((.015, Y/2, .06), (.03, Y, .12)), ((X-.015, .5, .06), (.03, 1.0, .12)), ((X-.015, (1.95+Y)/2, .06), (.03, Y-1.95, .12))): box(c, s, zoc, .008)
for y in (1.0, 1.95): box((X+.03, y, 1.06), (.28, .08, 2.12), zoc, .012)
box((X+.03, 1.475, 2.14), (.28, 1.03, .09), zoc, .012)
for c, s in ((((wa+wb)/2, Y+.02, w0), (wb-wa+.2, .34, .05)), (((wa+wb)/2, Y+.06, w1), (wb-wa+.1, .16, .06)), ((wa, Y+.06, 1.6), (.06, .16, 1.3)), ((wb, Y+.06, 1.6), (.06, .16, 1.3)), (((wa+wb)/2, Y+.08, 1.6), (.05, .06, 1.3)), (((wa+wb)/2, Y+.08, 1.75), (wb-wa, .06, .04))): box(c, s, bl, .008)
tubo([(wa-.35, Y-.10, 2.42), (wb+.35, Y-.10, 2.42)], .014, osc)
for s, x0 in ((1, wa-.30), (-1, wb+.30)): [cyl((x0+s*k*.055, Y-.09, 1.52), .034+.006*math.sin(k*2), 1.78, cor, seg=10, b=0) for k in range(8)]
# pasillo
box((X+1.75, 1.5, Z/2), (.1, 5, Z), P('Pasillo', H('#e8c58a')), 0); box((X+.95, 1.5, -.02), (1.7, 5, .04), sue, 0); box((X+.95, 1.5, Z+.05), (1.7, 5, .1), techo, 0); [box((X+.95, y, Z/2), (1.7, .1, Z), par, 0) for y in (-1, 4)]
for k, y in enumerate((.6, 1.5, 2.4)): box((X+1.69, y, 1.6), (.03, .42, .52), osc, .01); box((X+1.67, y, 1.6), (.02, .34, .44), CO[k+1], .004)
grupo('muebles')
# cama (cabecero en y=Y-.., pies hacia y menor), en x 0,1–1,25
cx = .72; box((cx, 2.95, .20), (1.16, 2.1, .16), osc, .02); box((cx, 4.06, .60), (1.20, .07, 1.0), osc, .03); box((cx, 2.95, .40), (1.10, 2.05, .24), cama2, .08, 4); box((cx, 2.62, .47), (1.20, 1.42, .20), cama, .09, 5); box((cx, 3.32, .575), (1.18, .20, .05), cama2, .02, 3)
for k in range(5): tubo([(cx-.5, 2.05+k*.28, .572), (cx, 2.05+k*.28+.03, .580), (cx+.5, 2.05+k*.28, .572)], .010, cama)
box((cx, 3.74, .60), (.74, .40, .16), cama2, .08, 5, rot=R(8)); [box((x, y, .07), (.08, .08, .14), osc, .01) for x in (.18, 1.26) for y in (1.96, 3.94)]
# mesilla + lámpara
box((1.62, 3.88, .26), (.42, .40, .52), mad, .015); box((1.62, 3.675, .34), (.36, .02, .18), madz, .01); esf((1.62, 3.655, .34), .022, ne, sub=2); cyl((1.62, 3.90, .55), .075, .04, CO[4]); cyl((1.62, 3.90, .66), .016, .22, CO[4]); box((1.74, 3.80, .535), (.12, .17, .028), CO[1], .006); 
# escritorio en x = 2,5–4,2, y=Y-…
box((3.72, 3.80, .72), (1.55, .62, .045), mad, .012); [box((x, 3.80, .36), (.05, .56, .70), madz, .01) for x in (3.0, 4.44)]; box((4.17, 3.80, .50), (.46, .52, .36), madz, .012); [box((4.17, 3.53, .42+j*.17), (.40, .02, .14), mad, .01) for j in range(2)]
box((3.62, 3.98, 1.08), (.72, .035, .42), ne, .015); cyl((3.62, 3.98, .82), .03, .14, ne); box((3.62, 3.96, .752), (.26, .16, .014), ne, .005); box((3.60, 3.68, .755), (.46, .15, .02), ne, .006); [box((3.40+k*.033, 3.65+j*.032, .768), (.026, .025, .008), bl if (k+j) % 7 else CO[0], .003, 1) for k in range(13) for j in range(3)]; box((3.95, 3.68, .757), (.06, .09, .022), ne, .01, 3)
cyl((4.30, 3.95, .80), .045, .11, CO[0]); [cyl((4.30+.018*math.cos(k*1.4), 3.95+.018*math.sin(k*1.4), .88), .006, .15, CO[k], seg=8, rot=R(7*math.cos(k), 7*math.sin(k))) for k in range(5)]
box((3.55, 3.12, .46), (.44, .44, .07), CO[1], .03, 3); box((3.55, 2.90, .82), (.42, .06, .50), CO[1], .03, 3, rot=R(8)); cyl((3.55, 3.12, .27), .03, .32, ne); [tubo([(3.55, 3.12, .12), (3.55+.26*math.cos(a), 3.12+.26*math.sin(a), .05)], .018, ne) for a in [k*1.2566 for k in range(5)]]; [esf((3.55+.26*math.cos(k*1.2566), 3.12+.26*math.sin(k*1.2566), .035), .034, ne, sub=2) for k in range(5)]
# armario con espejo (y=0)
box((1.05, .30, 1.10), (1.5, .56, 2.2), mad, .015); box((.68, .575, 1.12), (.70, .025, 2.05), madz, .01); box((1.43, .575, 1.12), (.70, .025, 2.05), madz, .01); box((1.43, .592, 1.18), (.54, .012, 1.72), esp, .01); [box((x, .60, 1.1), (.025, .04, .20), ne, .008) for x in (1.00, 1.11)]
box((.7, .30, 2.31), (.60, .42, .20), CO[3], .03); box((1.45, .30, 2.29), (.50, .40, .16), CO[4], .03)
# estantería baja y = 0, x 2.2–4.2
box((3.15, .19, .42), (1.75, .34, .04), mad, .008); box((3.15, .19, .82), (1.75, .36, .04), mad, .008); box((3.15, .19, .04), (1.75, .34, .05), mad, .008); [box((q, .19, .42), (.035, .34, .80), madz, .008) for q in (2.29, 3.15, 4.01)]
for z_ in (.07, .445):
    for q in (2.33, 3.19):
        u = q
        while u < q+.74:
            w = rnd.uniform(.024, .05); hh = rnd.uniform(.20, .31)
            if rnd.random() > .15: box((u+w/2, .17, z_+hh/2), (w*.92, .20, hh), rnd.choice(CO+[bl, ne]), .004, 1)
            u += w
planta((2.5, .19, .84), .20, .42, h1, h2, 20, 3, CO[4]); esf((2.95, .19, .95), .105, CO[1]); box((3.35, .19, .93), (.26, .20, .18), CO[0], .02); cyl((3.75, .19, .93), .06, .18, CO[2]); esf((3.75, .19, 1.06), .07, CO[2])
# alfombra
cyl((2.55, 2.05, .008), .92, .016, alf, seg=64); cyl((2.55, 2.05, .013), .70, .016, alf2, seg=64); cyl((2.55, 2.05, .018), .52, .016, alf, seg=64)
# guitarra / monopatín / puf / ropa
if not DA:
    gx, gy = 4.32, 2.62; box((gx, gy, .36), (.09, .34, .34), CO[4], .045, 5, rot=R(0, -12)); box((gx+.0, gy, .60), (.085, .26, .22), CO[4], .042, 5, rot=R(0, -12)); cyl((gx-.055, gy, .47), .055, .02, ne, rot=R(0, 78)); box((gx+.09, gy, .95), (.025, .05, .62), osc, .008, rot=R(0, -12)); box((gx+.165, gy, 1.30), (.025, .08, .14), osc, .01, rot=R(0, -12))
    box((4.35, .55, .34), (.05, .20, .74), CO[5], .02, 3, rot=R(0, 8)); [cyl((4.28, .55+s*.09, z), .03, .04, bl, rot=R(90)) for s in (-1, 1) for z in (.14, .56)]
else:
    for k in range(4): box((2.35+.02*k, 2.95, .03+k*.035), (.34, .34, .03), pap if k % 2 else CO[4], .004, rot=R(0, 0, k*11))
    for k in range(7): cyl((3.9+rnd.uniform(-.4, .4), 1.3+rnd.uniform(-.8, .9), .06), .033, .12, CO[k % 7], rot=R(90, 0, k*50), seg=16)
    esf((4.1, 2.75, .30), .42, CO[1], (1, 1, .72)); box((3.05, 3.70, .80), (.16, .11, .12), CO[2], .02)
for k in range(5 if not DA else 9): a = rnd.uniform(0, 6.28); q = rnd.uniform(.9, 1.4); xx, yy = 2.5+q*math.cos(a), 1.9+q*math.sin(a)*.8; (box((max(1.6, min(4.0, xx)), max(.8, min(3.0, yy)), .03), (.30, .24, .05), (alf, cama, cor, cama2)[k % 4], .024, 4, rot=R(0, 0, k*47)) if k % 2 or DA else None)
esf((2.05, 3.30, .12), .12, CO[4]); [tubo([(2.05+.121*math.cos(a*.35), 3.30, .12+.121*math.sin(a*.35)) for a in range(19)], .004, ne)]
grupo('pared')
F = R(90); G180 = R(90, 0, 180)
def cartel(x, z, w, h_, c, t, c2, eje='x-', y0=None):
    if eje == 'x-': box((.012, y0, z), (.014, w, h_), CO[c], .003); esf((.022, y0, z+.08), 1, CO[c2], (.006, w*.28, w*.28)); box((.022, y0, z-h_*.33), (.006, w*.8, h_*.12), bl, .002); texto(t, (.027, y0, z-h_*.33), h_*.10, ne, R(90, 0, 90), .001, bold=True)
    else: box((x, y0, z), (w, .014, h_), CO[c], .003); s = 1 if eje == 'y+' else -1; esf((x, y0+s*.01, z+.08), 1, CO[c2], (w*.28, .006, w*.28)); box((x, y0+s*.01, z-h_*.33), (w*.8, .006, h_*.12), bl, .002); texto(t, (x, y0+s*.015, z-h_*.33), h_*.10, ne, G180 if s > 0 else F, .001, bold=True)
cartel(0, 1.72, .62, .86, 5 if not DA else 0, 'COSMOS' if not DA else 'ÑAM ÑAM', 2, 'x-', 2.55); cartel(0, 1.62, .50, .66, 0 if not DA else 3, 'RUIDO' if not DA else 'GOL', 6, 'x-', 1.72); cartel(2.75, 1.72, .60, .84, 3 if not DA else 1, 'SALVAJE' if not DA else 'TURBO', 2, 'y+', .012); cartel(3.55, 1.62, .50, .62, 4, 'JAZZ' if not DA else 'WOF', 1, 'y+', .012)
box((3.75, Y-.09, 1.62), (1.2, .18, .035), mad, .008)
for k in range(9): hh = .16+.05*(k*5 % 4); box((3.28+k*.055, Y-.09, 1.64+hh/2), (.045, .14, hh), CO[k % 7], .004)
planta((4.12, Y-.09, 1.64), .17, .32, h1, h2, 16, 9, CO[2]); 
for k in range(6): esf((X-.03, 2.2+k*.15, 1.55), .016, osc, sub=2)
box((X-.012, 3.0, 1.75), (.012, .8, .6), CO[1 if not DA else 6], .003); [esf((X-.02, 2.75+(k % 4)*.17, 1.6+(k//4)*.18), 1, CO[(k+2) % 7], (.006, .05, .05), sub=2) for k in range(8)]
if DA:
    for k in range(9): box((.02, 3.2+(k % 3)*.2, 1.35+(k//3)*.17), (.006, .14, .12), pap if k % 2 else CO[k % 7], .002, rot=R(rnd.uniform(-8, 8)))
grupo('puerta'); box((X+.02, 1.03+.46-.015, 1.05), (.05, .89, 2.08), bl, .012); [box((X-.01, 1.03+.445, z), (.02, .64, h_), zoc, .01) for z, h_ in ((1.52, .82), (.55, .74))]; esf((X-.05, 1.82, 1.02), .035, CO[2]); esf((X+.09, 1.82, 1.02), .035, CO[2])
grupo('emis_a'); lam = emisor('Tulipa', '#ffd9a0', 9 if NO else 1.6); cyl((1.62, 3.90, .84), .13, .17, lam, r2=.085)
pan = emisor('Pantalla', '#8fc6ff', 1.1); box((3.62, 3.958, 1.08), (.67, .008, .37), pan, .004)
if NO or DA:
    gu = [emisor('G%d' % k, c, 5) for k, c in enumerate(('#ffd27a', '#ff9d8a', '#9ad1ff'))]
    for k in range(15): t = k/14; esf((.05+.02*math.sin(k), 1.3+2.6*t, 2.35-.16*math.sin(t*math.pi*3) ** 2), .021, gu[k % 3], sub=2)
if NO:
    punto((1.62, 3.90, .90), 16, (1, .70, .40), .08); area(((wa+wb)/2, Y+.4, 1.9), (2.0, 1.5, 0), (1.6, 1.3), 26, (.45, .60, 1.0)); punto((X+.95, 1.5, 2.4), 22, (1, .78, .5), .15); cielo('#22305c', '#0c1433', .6); exp = 1.55
else:
    sol((.30, .86, .42) if not DA else (-.42, .80, .44), 4.4, (1, .80, .56) if not DA else (1, .72, .46), 1.2); cielo('#ffe9cf', '#8fbfe8', 1.0); area(((wa+wb)/2, Y+.02, 1.6), (2.4, 1.2, .4), (1.6, 1.25), 34, (1, .93, .84)); punto((X+.95, 1.5, 2.4), 22, (1, .85, .65), .15); area((3.0, 1.4, 2.7), (2.4, 2.2, 0), (2, 2), 30, (1, .92, .82)); exp = .75
hornear({'nico': 'cuarto', 'noche': 'cuarto_noche', 'dani': 'cuarto_dani'}[V], {'sala': 2048, 'muebles': 4096, 'pared': 1024, 'puerta': 512}, [((4.2, .9, 1.55), (1.2, 3.2, .9), 58), ((.9, 1.2, 1.5), (4.4, 2.6, .9), 60), ((2.6, 3.4, 1.4), (1.6, 0, 1.1), 58)], exp)

import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
P = ML.pintura; L = ML.lacado; M = mats_calle(); C = lambda n, h_: P(n, H(h_))
rojo, crem, azul, verd, ama, ros = C('Rojo', '#c9473c'), C('Crema', '#fbefd8'), C('Azul', '#2f6f8f'), C('Verde', '#3f7d58'), C('Amarillo', '#eeb23c'), C('Rosa', '#e88a98'); acera = ML.piedra('Acera', '#cdbfae'); ace2 = ML.piedra('Acera2', '#b9a898'); bord = ML.piedra('Bordillo', '#aaa39a'); asf = ML.piedra('Asfalto', '#5f6066'); lin = C('Linea', '#efe9da'); goma = C('Goma', '#2b2b30'); mad = ML.madera('Banco', H('#b9763f'), H('#7e4c28'), axis='X')
grupo('suelo'); rnd = random.Random(3); LX = 40
for i in range(int((LX+8)/.6)):
    for j in range(7): box((-4+i*.6+.3, -.35-j*.6, -.04+rnd.uniform(-.002, .002)), (.588, .588, .08), acera if (i*7+j*3) % 5 else ace2, .008, 1)
for i in range(48): box((-4+i+.5, -4.38, -.05), (.985, .26, .14), bord, .02)
box((LX/2, -7.9, -.17), (LX+8, 6.9, .10), asf, 0)
for i in range(16): box((-3+i*3, -7.9, -.117), (1.5, .14, .008), lin, 0)
for i in range(8): box((24.6, -4.95-i*.80, -.116), (2.6, .46, .008), lin, 0)
box((LX/2, -13.6, -.05), (LX+8, 4.4, .14), acera, .01)
grupo('fach_a')
CASAS = [(0, 6.2, 2, '#e9b872', ('PANADERÍA', rojo, crem, [ama, C('Pan', '#c98544')])), (6.2, 5.4, 3, '#d98a72', ('FLORES', verd, crem, [ros, ama, rojo])), (11.6, 6.6, 2, '#a9c3b4', ('LIBROS', azul, crem, [rojo, ama, verd])), (18.2, 5.2, 3, '#f0d28c', ('RELOJES', C('Vino', '#7d3147'), ama, [crem, ama]))]
for k, (x, w, p, c, t) in enumerate(CASAS): fachada(x, w, p, c, t, M, k+1)
grupo('fach_b')
for k, (x, w, p, c, t) in enumerate([(23.4, 6.0, 2, '#c9a3b6', ('MÚSICA', azul, ama, [rojo, ama])), (29.4, 5.4, 3, '#e6a06a', ('CAFÉ', verd, crem, [crem, C('Cafe', '#7a4a2e')])), (34.8, 6, 2, '#9fb8cf', ('JUGUETES', rojo, ama, [azul, ama, ros])), (-5, 5.0, 3, '#dfc6a0', ('FRUTAS', verd, ama, [rojo, ama, verd]))]): fachada(x, w, p, c, t, M, k+5)
grupo('enfrente')
for k, (x, w, p, c, t) in enumerate([(-2, 7, 2, '#dba27a', ('BAR', rojo, crem, [ama])), (5, 6, 3, '#b8c9a4', ('MODA', ros, crem, [azul])), (11, 7, 2, '#edd49a', ('CINE', azul, ama, [rojo])), (18, 6, 3, '#d59a94', ('PIZZA', verd, crem, [rojo])), (24, 7, 2, '#a7bccb', ('FAROS', rojo, crem, [ama])), (31, 7, 3, '#e5bf86', ('TÉ', verd, ama, [crem]))]): fachada(x, w, p, c, t, M, k+11, y=-15.7, s=-1)
for x, c in ((-13, '#c98f7a'), (52, '#9fb0c4')):
    box((x, -8, 5), (8, 34, 10), M['pared'](c), .05); [box((x+(4.03 if x < 0 else -4.03), -20+i*2.6, 1.8+j*2.3), (.06, 1.1, 1.4), M['cristal'], .01) for i in range(10) for j in range(4)]
box((-6, -8, -.14), (8, 34, .1), asf, 0); box((46, -8, -.14), (6, 34, .1), asf, 0)
grupo('mob'); tr = ML.madera('Tronco', H('#8a5c3c'), H('#5d3a24'), axis='Z'); cop = C('Copa', '#6fae4a'); hie = M['hierro']; bom = emisor('Bombilla', '#ffe9c0', 1.6)
for k, x in enumerate((-1.2, 13.9, 19.6, 36.4)): box((x, -3.75, .02), (1.0, 1.0, .06), C('Tierra', '#7b5538'), .02); arbol((x, -3.75, 0), 4.6, 1.35, tr, cop, k+2)
for x in (1.6, 16.6, 22.0, 35.2): farola(x, -4.0, 3.5, hie, bom)
banco(0.6, -1.0, 0, mad, hie); banco(32.4, -1.0, 0, mad, hie)
# jardinera de la pareja (la maceta grande va aparte: atrezzo del motor)
for q, sd in ((8.0, 3), (11.0, 8)): box((q, -.55, .24), (1.1, .42, .46), M['tiesto'][0], .03); [planta((q-.36+j*.24, -.55, .34), .22, .42, M['h1'], M['h2'], 14, sd+j) for j in range(4)]; [esf((q-.42+j*.17, -.55-.08*(j % 2), .72+.06*(j % 3)), .055, (ros, ama, rojo)[j % 3], (1, 1, .7), sub=2) for j in range(6)]
cyl((17.6, -3.9, .45), .26, .9, verd, r2=.28); cyl((17.6, -3.9, .93), .29, .07, hie); 
# parada: marquesina
az = L('AzulParada', H('#2d7fb8')); cr = L('CristalP', H('#9cc3cf'), rough=.1); X0 = 25.8
for q in (X0, X0+3.4): box((q, -3.0, 1.2), (.09, .09, 2.4), az, .02); box((q, -1.95, 1.2), (.09, .09, 2.4), az, .02)
box((X0+1.7, -2.5, 2.46), (3.8, 1.5, .12), az, .04); box((X0+1.7, -1.93, 1.35), (3.3, .03, 1.7), cr, .005); [box((X0+1.7, -1.93, z), (3.3, .05, .05), az, .01) for z in (.48, 1.35, 2.22)]; box((X0+1.5, -2.25, .47), (2.2, .40, .06), mad, .015); [box((X0+.7+j*1.6, -2.25, .23), (.06, .30, .46), az, .01) for j in range(2)]
box((X0+3.4, -2.47, 1.3), (.07, .95, 1.6), az, .02); box((X0+3.355, -2.47, 1.3), (.03, .80, 1.4), ama, .01); texto('CINE', (X0+3.33, -2.47, 1.72), .24, rojo, R(90, 0, -90), .003, bold=True); esf((X0+3.33, -2.47, 1.15), 1, ros, (.01, .24, .24))
cyl((X0-.9, -3.9, 1.35), .035, 2.7, hie); box((X0-.9, -3.9, 2.55), (.62, .06, .62), az, .08, 3); texto('BUS', (X0-.9, -3.945, 2.60), .22, M['blanco'], None, .004, bold=True); texto('BUS', (X0-.9, -3.855, 2.60), .22, M['blanco'], R(90, 0, 180), .004, bold=True); box((X0-.9, -3.9, 1.75), (.36, .05, .55), M['blanco'], .01)
grupo('bus')
def bus(x, y):
    am = L('BusRojo', H('#d8503c')); bl = L('BusBlanco', H('#fbf3e0')); cri = L('BusCristal', H('#40586a'), rough=.06); LG = 9.4; yb = y; h0 = .33
    box((x+LG/2, yb-1.25, h0+.62), (LG, 2.5, 1.10), am, .12, 4); box((x+LG/2, yb-1.25, h0+1.80), (LG-.06, 2.44, 1.30), bl, .10, 4); box((x+LG/2, yb-1.25, h0+2.55), (LG-.2, 2.3, .28), am, .12, 4); box((x+LG/2, yb-1.25, h0+1.17), (LG+.02, 2.52, .07), ama, .02)
    for s, yy in ((1, yb+.0), (-1, yb-2.5)):
        for k in range(6):
            cx = x+1.05+k*1.42
            if s == 1 and k in (2, 5): continue
            box((cx, yy, h0+1.80), (1.26, .06, .92), cri, .05, 3); box((cx, yy+s*.02, h0+2.10), (1.2, .04, .04), bl, .01)
    box((x+LG, yb-1.25, h0+1.72), (.08, 2.15, 1.15), cri, .06, 3); box((x, yb-1.25, h0+1.85), (.08, 2.0, .85), cri, .05, 3); box((x+LG+.02, yb-1.25, h0+2.52), (.10, 1.7, .30), goma, .03); texto('12  PARQUE', (x+LG+.08, yb-1.25, h0+2.52), .22, ama, R(90, 0, 90), .004, bold=True)
    for q in (x+1.75, x+7.15):
        for yy in (yb-.12, yb-2.38): cyl((q, yy, .20), .46, .26, goma, rot=R(90), seg=36, b=.04); cyl((q, yy+(.12 if yy > yb-1 else -.12), .20), .24, .06, bl, rot=R(90), seg=28)
        box((q, yb+.005, h0+.30), (1.15, .03, .62), goma, .2, 4)
    for s in (-1, 1): cyl((x+LG+.03, yb-1.25+s*.86, h0+.55), .15, .06, bl, rot=R(0, 90), seg=24)
    box((x+LG+.05, yb-1.25, h0+.12), (.12, 2.3, .22), goma, .04)
    for q in (x+3.89, x+8.15): box((q, yb+.005, h0+1.05), (1.16, .05, 2.05), goma, .03); [box((q+j*.28, yb+.03, h0+1.05), (.50, .03, 1.92), cri, .03) for j in (-1, 1)]
    for s in (0, -2.5): tubo([(x+LG-.1, yb+s, h0+2.2), (x+LG+.22, yb+s+(.22 if s == 0 else -.22), h0+2.1)], .02, goma); box((x+LG+.2, yb+s+(.26 if s == 0 else -.26), h0+1.85), (.06, .18, .38), goma, .04, 3)
bus(22.2, -4.62)

sol((-.55, -.72, .74), 4.6, (1, .87, .68), 1.0); cielo('#e6eef2', '#6fb0e6', 1.0)
hornear('calle2', {'suelo': 4096, 'fach_a': 4096, 'fach_b': 4096, 'enfrente': 2048, 'mob': 2048, 'bus': 2048}, [((9.6, -5.2, 1.5), (9.6, 0, 1.3), 50), ((14.5, -3.0, 1.6), (4, -1.2, 1.5), 50), ((32.0, -1.4, 1.7), (25, -4.0, 1.2), 55), ((3, -2.4, 1.5), (30, -3, 1.6), 45)], .1)

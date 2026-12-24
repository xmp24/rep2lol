import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _ob
P = ML.pintura; L = ML.lacado; M = mats_calle(); C = lambda n, h_: P(n, H(h_)); ces = C('Cesped', '#6d9a45'); ces2 = C('Cesped2', '#83ad50'); cam = ML.piedra('Camino', '#d9bd94'); cam2 = ML.piedra('Camino2', '#c7a67c'); bor = ML.piedra('Borde', '#b8a590'); mad = ML.madera('Banco', H('#b9763f'), H('#7e4c28'), axis='X'); hie = M['hierro']; tr = ML.madera('Tronco', H('#80553a'), H('#523420'), axis='Z'); cop = [C('Copa1', '#5f9a48'), C('Copa2', '#86ab48'), C('Copa3', '#d99a45')]; rojo, crem, ros, ama, azul, ver = C('Rojo', '#d9503f'), C('Crema', '#fff1d8'), C('Rosa', '#ee8fa2'), C('Amar', '#f3bd42'), C('Azul', '#3d86a8'), C('Verde', '#4a9a6b'); mz = ML.madera('MaderaZ', H('#c98a52'), H('#94602f'), axis='Z'); rnd = random.Random(4)
# plaza circular de baile en el origen (radio 3,4); puesto de helados en (-3,6, 2,6) mirando a -y; banco en (3,4, 1,6)
grupo('suelo')
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=90, y_segments=90, size=22)
for v in bm.verts: r = v.co.length; v.co.z = -.05+max(0, r-8)*.05+.05*math.sin(v.co.x*.7)*math.sin(v.co.y*.6)*min(1, max(0, r-6)/4)
_ob('Cesped', bm, ces)
cyl((0, 0, -.045), 3.7, .05, cam2, seg=64)
for r_ in range(9):
    n = max(1, int(2*math.pi*r_*.42/.46)); 
    for k in range(n): a = 6.2832*(k+.5*(r_ % 2))/n; rr = r_*.42; box((rr*math.cos(a), rr*math.sin(a), -.03+rnd.uniform(-.003, .003)), (.40, .44 if r_ else .4, .08), cam if (k*3+r_) % 4 else cam2, .018, 2, rot=R(0, 0, math.degrees(a)))
for k in range(44): a = 6.2832*k/44; box((3.78*math.cos(a), 3.78*math.sin(a), .0), (.20, .50, .14), bor, .03, rot=R(0, 0, math.degrees(a)))
for s, dx in ((1, 0), (-1, .3)):
    for k in range(26):
        for j in range(4): y = -(4.1+k*.46); box((-.72+j*.48+dx*0+.25*math.sin(k*.25), y, -.03), (.45, .43, .07), cam if (k+j*2) % 5 else cam2, .018, 2)
    break
grupo('verde')
for k in range(13): a = .35+k*.42; r = 7.4+1.6*(k % 3); 
for k, (x, y, h_) in enumerate(((-6.8, 6.2, 5.2), (-2.6, 8.6, 5.8), (2.4, 8.0, 5.0), (6.6, 5.6, 5.6), (8.6, 1.0, 5.0), (-8.6, 1.2, 5.5), (-7.4, -4.6, 5.0), (7.6, -4.2, 5.4), (4.6, 11, 6), (-5.2, 11.5, 6.2), (11.5, 6, 6), (-11.5, 6, 6))): arbol((x, y, 0), h_, 1.75, tr, cop[k*2 % 3], k+1)
for k in range(30):
    a = 6.2832*k/30; r = 4.65+.25*math.sin(k*3)
    if -2.05 < a-3*math.pi/2+0 < -9 or abs((a-4.712+math.pi) % 6.2832-math.pi) < .42: continue
    x, y = r*math.cos(a), r*math.sin(a)
    if math.hypot(x+3.5, y-2.7) < 1.7 or math.hypot(x-3.4, y-1.9) < 1.2: continue
    esf((x, y, .24), .42, cop[k % 2], (1, 1, .72), sub=3)
    for j in range(5): b = j*1.3+k; esf((x+.30*math.cos(b), y+.30*math.sin(b), .42+.05*(j % 2)), .055, (ros, ama, crem, rojo)[(k+j) % 4], (1, 1, .7), sub=2)
for k in range(260):
    a = rnd.uniform(0, 6.28); r = rnd.uniform(5.2, 11); x, y = r*math.cos(a), r*math.sin(a)
    if abs(x) < 1.3 and y < 0: continue
    bm = bmesh.new()
    for j in range(5): b = j*1.25+k; p = Vector((x, y, -.03)); q = Vector((math.cos(b)*.05, math.sin(b)*.05, 0)); vs = [bm.verts.new(p+q.cross(Vector((0, 0, 1)))*.25), bm.verts.new(p-q.cross(Vector((0, 0, 1)))*.25), bm.verts.new(p+q*1.6+Vector((0, 0, .17+.05*(j % 2))))]; bm.faces.new(vs)
    _ob('Mata', bm, ces2)
grupo('mob')
banco(3.35, 1.75, -152, mad, hie); banco(-3.5, -1.5, 66, mad, hie); banco(3.5, -1.7, -66, mad, hie)
bom = emisor('Farola', '#ffdca0', 14); FA = [(-2.9, -3.3), (2.9, -3.3), (4.4, 2.9), (-5.2, .6)]
for x, y in FA: farola(x, y, 3.1, hie, bom); punto((x, y, 3.1), 85, (1, .72, .42), .15)
# puesto de helados: carro con toldo
hx, hy = -3.1, 2.75; 
box((hx, hy, .55), (1.9, .85, .80), crem, .06, 4); box((hx, hy-.43, .55), (1.7, .02, .60), ros, .02); texto('HELADOS', (hx, hy-.45, .60), .27, crem, None, .01, bold=True); box((hx, hy, .99), (2.05, 1.0, .07), mz, .02)
for sx in (-1, 1): cyl((hx+sx*.62, hy-.46, .24), .24, .06, rojo, rot=R(90), seg=36); cyl((hx+sx*.62, hy-.50, .24), .06, .05, ama, rot=R(90)); [box((hx+sx*.62+.11*math.cos(a), hy-.475, .24+.11*math.sin(a)), (.20, .02, .025), crem, .005, rot=R(0, -math.degrees(a))) for a in [k*1.0472 for k in range(6)]]
for sx in (-1, 1): [cyl((hx+sx*.92, hy+sy*.40, 1.62), .028, 1.26, rojo) for sy in (-1, 1)]
for k in range(10): x = hx-1.08+.12+k*.24-.0; m = ros if k % 2 else crem; box((x, hy-.32, 2.34), (.24, .78, .03), m, .004, rot=R(20)); box((x, hy+.32, 2.34), (.24, .78, .03), m, .004, rot=R(-20)); box((x, hy-.69, 2.12), (.24, .025, .17), m, .01)
texto('ÑAM', (hx, hy-.10, 2.72), .32, rojo, None, .03, bold=True)
for k in range(5): x = hx-.62+k*.27; cyl((x, hy-.12, 1.045), .10, .05, hie, seg=24); esf((x, hy-.12, 1.07), .085, (ros, crem, ver, ama, C('Choco', '#6b3f28'))[k], (1, 1, .75))
cyl((hx+.80, hy-.22, 1.17), .07, .30, crem); [cyl((hx+.80, hy-.22, 1.30+k*.05), .035, .12, mz, r2=.055, seg=18) for k in range(4)]
# postes con guirnaldas
PO = [(-3.9, -3.0), (3.9, -3.0), (4.3, 3.8), (-4.6, 4.2)]
for x, y in PO: cyl((x, y, 1.75), .05, 3.5, mz)
lin = C('Cable', '#3a3340'); luces = []
for a, b in ((0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)):
    p, q = PO[a], PO[b]; n = 15; pts = [(p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t, 3.42-.55*4*t*(1-t)) for t in [k/n for k in range(n+1)]]; tubo(pts, .008, lin, 6); luces += pts[1:-1]
grupo('emis_g'); gu = [emisor('Guir%d' % k, c, f) for k, (c, f) in enumerate((('#ffcf7a', 22), ('#ffb080', 18), ('#ffe2b0', 22)))]
for k, (x, y, z) in enumerate(luces): esf((x, y, z-.07), .042, gu[k % 3], (1, 1, 1.25), sub=2)
for k in range(0, len(luces), 5): x, y, z = luces[k]; punto((x, y, z-.2), 11, (1, .74, .42), .06)
punto((hx, hy-.35, 1.95), 26, (1, .82, .6), .1)
grupo('lejos')
for k in range(15):
    a = .1+k*.22; r = 25+3*(k % 3); x, y = r*math.cos(a), r*math.sin(a); h_ = 6+(k*37 % 6); box((x, y, h_/2-.5), (4.6, 4.6, h_), M['pared'](('#8d6f86', '#a47a78', '#77708f')[k % 3]), .05, rot=R(0, 0, math.degrees(a)))
grupo('emis_v'); vv = emisor('Ventana', '#ffc56e', 3.2)
for k in range(15):
    a = .1+k*.22; r = 25+3*(k % 3)-2.33; h_ = 6+(k*37 % 6); Mx = R(0, 0, math.degrees(a))
    for i in range(int(h_/1.3)-1):
        for j in range(3):
            if (k*5+i*3+j*7) % 3: box((r*math.cos(a)-math.sin(a)*(j-1)*1.3, r*math.sin(a)+math.cos(a)*(j-1)*1.3, .9+i*1.3), (.05, .55, .75), vv, .01, rot=Mx)
sol((-.80, .52, .20), 1.5, (1, .50, .34), 3); cielo('#ff9d6b', '#4a4f9a', .75)
hornear('parque', {'suelo': 4096, 'verde': 4096, 'mob': 4096, 'lejos': 512}, [((0, -4.2, 1.5), (-.6, 3, 1.2), 55), ((-1.0, -.4, 1.4), (-3.1, 2.7, 1.3), 48), ((-2.2, -2.2, 1.5), (3.4, 1.8, .9), 50), ((2.5, 5.5, 2.0), (0, -2, .8), 55)], 1.0)

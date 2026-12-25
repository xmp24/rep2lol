import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _ob
P = ML.pintura; L = ML.lacado; M = mats_calle(); C = lambda n, h_: P(n, H(h_)); ces = C('Cesped', '#93b46a'); ces2 = C('Cesped2', '#aac77c'); cam = ML.piedra('Camino', '#e0cbb0'); cam2 = ML.piedra('Camino2', '#cbb096'); hie = M['hierro']; tr = ML.madera('Tronco', H('#80553a'), H('#523420'), axis='Z'); cop = [C('Copa1', '#6fae58'), C('Copa2', '#f2a7bd'), C('Copa3', '#93bf5a')]; pie = [ML.piedra('Lap%d' % k, c) for k, c in enumerate(('#c9c4d2', '#b4b0c6', '#ddd3cc', '#a7b3bd'))]; bl = C('Blanco', '#fdf8f0'); mad = ML.madera('Mad', H('#a86a44'), H('#6e4026'), axis='X'); osc = C('Tierra', '#7a5238'); FL = [bl, C('Lila', '#b79ad8'), C('Rosa', '#ef8fb0'), C('Amar', '#f6c84e'), C('Rojo', '#d8485a')]; rnd = random.Random(11)
def arco(c, r, g, m, rot=None):
    bm = bmesh.new(); N = 28; F_ = [bm.verts.new((r*math.cos(math.pi*k/N), -g/2, r*math.sin(math.pi*k/N))) for k in range(N+1)]; D_ = [bm.verts.new((v.co.x, g/2, v.co.z)) for v in F_]; bm.faces.new(F_); bm.faces.new(D_[::-1])
    for k in range(N): bm.faces.new((F_[k+1], F_[k], D_[k], D_[k+1]))
    bm.faces.new((F_[0], F_[-1], D_[-1], D_[0])); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.transform(bm, matrix=T(c) @ (rot or Matrix()), verts=bm.verts); return _ob('Arco', bm, m, False)
# tumba en el origen (peana del ataúd: tapa a z .62) · sillas en y -2,4 -3,3 -4,2 -5,1 mirando a +y, asiento .46 · camino central x 0, y<-1,6 · lápida nueva en (0, 1,5)
grupo('suelo')
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=100, y_segments=100, size=26)
for v in bm.verts: r = v.co.length; v.co.z = -.04+max(0, r-9)*.09+.07*math.sin(v.co.x*.6)*math.sin(v.co.y*.5)*min(1, max(0, r-7)/4)
_ob('Cesped', bm, ces)
for k in range(30):
    for j in range(3): y = -1.9-k*.46; box((-.46+j*.46+.02*math.sin(k*3+j), y, -.02), (.43, .42, .06), cam if (k+j*2) % 4 else cam2, .02, 2, rot=R(0, 0, rnd.uniform(-3, 3)))
box((0, 0, -.01), (2.7, 1.25, .05), osc, .02)
for k in range(300):
    a = rnd.uniform(0, 6.28); r = rnd.uniform(2.2, 13); x, y = r*math.cos(a), r*math.sin(a)
    if abs(x) < 3.4 and -6 < y < 1.4: continue
    z = max(0, r-9)*.09-.03; bm = bmesh.new()
    for j in range(5): b = j*1.25+k; p = Vector((x, y, z)); q = Vector((math.cos(b)*.05, math.sin(b)*.05, 0)); bm.faces.new([bm.verts.new(p+q.cross(Vector((0, 0, 1)))*.25), bm.verts.new(p-q.cross(Vector((0, 0, 1)))*.25), bm.verts.new(p+q*1.6+Vector((0, 0, .15+.05*(j % 2))))])
    _ob('Mata', bm, ces2)
grupo('tumbas')
def lapida(x, y, k, rz=0, w=.72, h=.95):
    m = pie[k % 4]; z = max(0, math.hypot(x, y)-9)*.09; Q = T((x, y, z)) @ R(0, 0, rz); p = lambda a, b, c: tuple(Q @ Vector((a, b, c))); rr = R(0, 0, rz); box(p(0, 0, .06), (w+.2, .36, .14), m, .03, rot=rr); t = k % 3
    if t == 0: box(p(0, 0, h*.42), (w, .16, h*.72), m, .03, rot=rr); arco(p(0, 0, h*.775), w/2, .16, m, rr)
    elif t == 1: box(p(0, 0, h*.5), (w*.92, .16, h), m, .07, 3, rot=rr); box(p(0, 0, h*1.02), (w*1.04, .22, .09), m, .03, rot=rr)
    else: box(p(0, 0, h*.55), (.18, .15, h*1.05), m, .03, rot=rr); box(p(0, 0, h*.76), (w*.8, .15, .18), m, .03, rot=rr)
    if t < 2: [box(p(0, -.088, h*(.66-.13*j)), (w*(.5-.1*j), .012, .035), pie[(k+1) % 4], .004, rot=rr) for j in range(3)]
    for j in range(5):
        if k % 2: a = j*1.25; esf(p(.16*math.cos(a), -.32+.10*math.sin(a), .10+.03*(j % 2)), .07, FL[(j+k) % 5], (1, 1, .8), sub=2)
k = 0
for y in (3.4, 5.4, 7.6, 10.0):
    for x in (-7.4, -5.4, -3.4, -1.3, 1.3, 3.4, 5.4, 7.4): lapida(x+rnd.uniform(-.25, .25), y+rnd.uniform(-.2, .2), k, rnd.uniform(-7, 7), rnd.uniform(.62, .82), rnd.uniform(.8, 1.15)); k += 1
for s in (-1, 1):
    for y in (1.2, -1.2, -3.4, -5.6, -7.8): lapida(s*(5.6+rnd.uniform(-.2, .3)), y, k, -s*70+rnd.uniform(-8, 8)); k += 1; lapida(s*(8.0+rnd.uniform(-.2, .3)), y+.8, k, -s*70); k += 1
grupo('mob')
# lápida nueva, sin letras (el texto va aparte: cara en y 1,40, centro z .80)
box((0, 1.5, .08), (1.35, .44, .18), pie[2], .03); box((0, 1.5, .62), (1.05, .18, .95), pie[2], .04); arco((0, 1.5, 1.09), .525, .18, pie[2])
box((0, 0, .55), (2.2, .70, .10), mad, .03); [box((s*.95, 0, .26), (.10, .56, .52), mad, .03) for s in (-1, 1)]
for i, y in enumerate((-2.4, -3.3, -4.2, -5.1)):
    for x in (-3.35, -2.6, -1.85, -1.1, 1.1, 1.85, 2.6, 3.35):
        box((x, y, .455), (.46, .42, .035), bl, .012); box((x, y-.21, .80), (.44, .03, .16), bl, .012, rot=R(-7)); box((x, y-.20, .62), (.44, .025, .06), bl, .01, rot=R(-7))
        for sx in (-1, 1): tubo([(x+sx*.20, y+.18, 0), (x+sx*.20, y+.16, .45)], .016, bl); tubo([(x+sx*.20, y-.22, 0), (x+sx*.20, y-.18, .45), (x+sx*.20, y-.24, .92)], .016, bl)
box((2.35, -.35, .55), (.40, .30, 1.0), mad, .03); box((2.35, -.40, 1.08), (.62, .44, .05), mad, .015, rot=R(-14))   # atril
for cx, cy, r_, c0 in ((-1.6, 1.2, .42, 0), (1.6, 1.25, .44, 2), (-2.5, 1.0, .36, 3)):
    zc = r_+.35; [tubo([(cx+s*.2, cy+.1, 0), (cx, cy+.12, zc+r_)], .02, mad) for s in (-1, 1)]
    for j in range(20): a = j*.314; esf((cx+r_*math.cos(a), cy, zc+r_*math.sin(a)), .115, M['h1'] if j % 2 else M['h2'], (1, .7, 1), sub=2)
    for j in range(24): a = j*.2618; esf((cx+r_*math.cos(a), cy-.09, zc+r_*math.sin(a)), .06, FL[(j+c0) % 5], (1, .7, 1), sub=2)
grupo('verde')
for k, (x, y, h_) in enumerate(((-9.5, 5.5, 5.4), (-4.4, 12.6, 6), (.5, 13.4, 5.6), (5.4, 12.4, 6), (9.8, 6.0, 5.4), (11, -.5, 5.2), (-11, -.8, 5.4), (-9.8, -6.5, 5.2), (9.8, -7, 5.4), (4.5, 3.2, 3.4))): arbol((x, y, max(0, math.hypot(x, y)-9)*.09), h_, 1.8 if h_ > 4 else 1.05, tr, cop[k % 3], k+1)
for k in range(46):   # verja
    a = -1.25+k*(2*math.pi-.65)/46+0; a = -math.pi/2+.32+k*(2*math.pi-.64)/45; x, y = 14.5*math.cos(a), 14.5*math.sin(a); z = .5; cyl((x, y, z+.75), .045, 1.5, hie); esf((x, y, z+1.55), .07, hie)
    for j in range(1, 5): q = a+j*.0277; cyl((14.5*math.cos(q), 14.5*math.sin(q), z+.65), .018, 1.2, hie, seg=8)
for zz in (.72, 1.6): tubo([(14.5*math.cos(-math.pi/2+.32+t*(2*math.pi-.64)/90), 14.5*math.sin(-math.pi/2+.32+t*(2*math.pi-.64)/90), zz) for t in range(91)], .025, hie)
for s in (-1, 1): box((s*2.0, -14.1, 1.6), (.7, .7, 2.4), pie[2], .05); box((s*2.0, -14.1, 2.9), (.9, .9, .18), pie[0], .04); esf((s*2.0, -14.1, 3.2), .26, pie[0])
grupo('lejos')
for k in range(9): a = .25+k*.33; r = 40; esf((r*math.cos(a), r*math.sin(a), -3), 9+2*(k % 3), (C('Mon1', '#a9cbb0'), C('Mon2', '#b7c9dc'))[k % 2], (1.5, 1, .75), sub=4)
sol((-.55, -.50, .66), 3.6, (1, .90, .74), 1.5); cielo('#ffe9d6', '#7fb6ee', 1.05)
hornear('cementerio', {'suelo': 4096, 'tumbas': 4096, 'mob': 2048, 'verde': 4096, 'lejos': 512}, [((0, -8.5, 1.9), (0, 1, .9), 50), ((-3.2, -1.0, 1.5), (.8, 1.4, .8), 50), ((1.6, 2.6, 1.8), (-.4, -4, .8), 55), ((5, -6, 3.2), (0, 0, .6), 50)], .35)

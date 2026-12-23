# Piezas comunes de los decorados pasillo, bano, restaurante, gimnasio, plato y mansion (encima de lib.py)
from lib import *
from lib import _ob, _conv
import numpy as np
import lib as _lib
malla = _ob
_SC2 = bpy.data.scenes.new('taller')
def _conv(cu, m, M=None):
    """como lib._conv pero evaluando la curva en una escena vacía: no se frena cuando hay miles de objetos"""
    o = bpy.data.objects.new('Conv', cu); _SC2.collection.objects.link(o)
    with bpy.context.temp_override(scene=_SC2, view_layer=_SC2.view_layers[0]): dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(m)
    if M: me.transform(M)
    q = bpy.data.objects.new('Malla', me); COL.objects.link(q); G.setdefault(CUR[0], []).append(q); return q
_lib._conv = _conv
class F:
    """marco local: x a lo largo de la pared, -y hacia la sala, z arriba. rz: 0 = pared que mira a -y, 180 = mira a +y, 90 = mira a +x, -90 = mira a -x"""
    def __init__(s, o=(0, 0, 0), rz=0): s.o = Vector(o); s.rz = rz; s.M = R(0, 0, rz)
    def p(s, x, y, z): return tuple(s.o+(s.M @ Vector((x, y, z))))
    def box(s, c, t, m, b=.008, seg=2, rot=None): return box(s.p(*c), t, m, b, seg, rot=s.M @ (rot or Matrix()))
    def cyl(s, c, r, h, m, r2=None, seg=28, rot=None, b=.004): return cyl(s.p(*c), r, h, m, r2, seg, s.M @ (rot or Matrix()), b)
    def esf(s, c, r, m, e=(1, 1, 1), sub=3, rot=None): return esf(s.p(*c), r, m, e, s.M @ (rot or Matrix()), sub)
    def tubo(s, pts, r, m, seg=10): return tubo([s.p(*q) for q in pts], r, m, seg)
    def texto(s, t, c, tam, m, gr=.003, bold=True, al='CENTER', giro=0): return texto(t, s.p(*c), tam, m, s.M @ R(0, giro) @ R(90), gr, al, bold)
    def poli(s, c, pts, g, m, giro=0): return poli(pts, g, m, T(s.p(*c)) @ s.M @ R(0, giro) @ R(90))
    def muro(s, x0, x1, z1, gr, m, hue=(), z0=0):
        """pared con huecos (a, b, za, zb); cara vista en y=0"""
        q = x0
        def pz(a, b, za, zb):
            if b-a > 1e-4 and zb-za > 1e-4: s.box(((a+b)/2, gr/2, (za+zb)/2), (b-a, gr, zb-za), m, 0)
        for a, b, za, zb in sorted(hue): pz(q, a, z0, z1); pz(a, b, z0, za); pz(a, b, zb, z1); q = b
        pz(q, x1, z0, z1)
def poli(pts, g, m, M):
    """polígono plano (x, y) extruido g y colocado con M"""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in pts]); r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, g), verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bmesh.ops.transform(bm, matrix=M, verts=bm.verts); return _ob('Poli', bm, m, False)
def estrella(r, n=5, k=.45): return [((r if i % 2 == 0 else r*k)*math.sin(i*math.pi/n), (r if i % 2 == 0 else r*k)*math.cos(i*math.pi/n)) for i in range(2*n)]
def corazon(r): return [(r*.062*16*math.sin(t)**3, r*.062*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [k*2*math.pi/28 for k in range(28)]]
def rejilla(cs, s, m, b=.003, seg=1, rot=None, smooth=False):
    """muchas cajas iguales en una sola malla. cs: centros, o (centro, rz en grados)"""
    if not cs: return
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=s, verts=bm.verts)
    if b: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(b, min(s)*.45), segments=seg, profile=.5, affect='EDGES')
    if rot: bmesh.ops.transform(bm, matrix=rot, verts=bm.verts)
    return _repite(bm, cs, m, smooth)
def _repite(bm, cs, m, smooth):
    bm.verts.index_update(); V0 = np.array([v.co[:] for v in bm.verts]); Fs = [[v.index for v in f.verts] for f in bm.faces]; bm.free(); V = []; Q = []
    for i, c in enumerate(cs):
        if hasattr(c[0], '__len__'): c, a = c; a = math.radians(a); W = V0 @ np.array([[math.cos(a), math.sin(a), 0], [-math.sin(a), math.cos(a), 0], [0, 0, 1]])
        else: W = V0
        V.append(W+np.array(c)); n = i*len(V0); Q += [[n+k for k in f] for f in Fs]
    me = bpy.data.meshes.new('Rej'); me.from_pydata(np.concatenate(V).tolist(), [], Q); me.materials.append(m); o = bpy.data.objects.new('Rej', me); COL.objects.link(o)
    for p in me.polygons: p.use_smooth = smooth
    G.setdefault(CUR[0], []).append(o); return o
def torno(c, perf, m, seg=32, rot=None, tapa=True):
    """pieza de revolución: perf = [(radio, z), ...] de abajo arriba"""
    bm = bmesh.new(); an = [[bm.verts.new((r*math.cos(2*math.pi*k/seg), r*math.sin(2*math.pi*k/seg), z)) for k in range(seg)] for r, z in perf]
    for u, v in zip(an, an[1:]):
        for k in range(seg): j = (k+1) % seg; bm.faces.new((u[k], u[j], v[j], v[k]))
    if tapa: bm.faces.new(an[0][::-1]); bm.faces.new(an[-1])
    bmesh.ops.transform(bm, matrix=T(c) @ (rot or Matrix()), verts=bm.verts); o = _ob('Torno', bm, m)
    try: o.data.set_sharp_from_angle(angle=math.radians(50))
    except Exception: pass
    return o
def aro(c, r, g, m, rot=None, seg=48, a0=0, a1=360):
    n = max(3, int(seg*(a1-a0)/360)); X = T(c) @ (rot or Matrix()); return tubo([tuple(X @ Vector((r*math.cos(math.radians(a0+(a1-a0)*k/n)), r*math.sin(math.radians(a0+(a1-a0)*k/n)), 0))) for k in range(n+1)], g, m)
def banda(c, r0, r1, h, m, a0=0, a1=360, seg=64, b=0):
    """sector de corona circular macizo, base en c.z, alto h"""
    n = max(2, int(seg*(a1-a0)/360)); bm = bmesh.new(); cer = a1-a0 >= 360; k_ = n if cer else n+1; L = []
    for k in range(k_):
        a = math.radians(a0+(a1-a0)*k/n); q = lambda r, z: bm.verts.new((c[0]+r*math.cos(a), c[1]+r*math.sin(a), c[2]+z)); L.append((q(r0, 0), q(r1, 0), q(r1, h), q(r0, h)))
    for k in range(n):
        u, v = L[k], L[(k+1) % k_]
        for i in range(4): j = (i+1) % 4; bm.faces.new((u[i], v[i], v[j], u[j]))
    if not cer: bm.faces.new(L[0]); bm.faces.new(L[-1][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = _ob('Banda', bm, m); o.data.set_sharp_from_angle(angle=math.radians(40)); return o
def botella(c, h, m, tapon, et=None):
    r = h*.145; torno(c, [(r*.9, 0), (r, h*.03), (r, h*.55), (r*.75, h*.66), (r*.34, h*.74), (r*.32, h*.95), (r*.40, h*.96), (r*.40, h)], m, 16)
    cyl((c[0], c[1], c[2]+h*.985), r*.36, h*.05, tapon, seg=12, b=0)
    if et: cyl((c[0], c[1], c[2]+h*.30), r*1.03, h*.26, et, seg=16, b=0)
def copa(c, m, k=1): torno(c, [(.034*k, 0), (.034*k, .004), (.005*k, .010), (.004*k, .085*k), (.020*k, .10*k), (.036*k, .135*k), (.034*k, .185*k), (.031*k, .185*k), (.032*k, .137*k), (.003*k, .105*k)], m, 18)
def plato(c, r, m, m2=None):
    torno(c, [(r*.55, 0), (r*.62, .003), (r, .018), (r*.99, .022), (r*.62, .009), (r*.05, .008)], m, 30)
    if m2: aro((c[0], c[1], c[2]+.0195), r*.90, .0025, m2)
def cuadro(f, c, w, h, marco, fondo, formas=(), paspartu=None, g=.05):
    """f: marco F; formas: ('e', x, z, rx, rz, m) elipse · ('c', x, z, w, h, m) caja · en coordenadas del cuadro"""
    x, y, z = c
    for s in (-1, 1): f.box((x+s*(w/2+g/2-.004), y-.02, z), (g, .04, h+2*g-.008), marco, .008); f.box((x, y-.019, z+s*(h/2+g/2-.004)), (w, .038, g), marco, .008)
    f.box((x, y-.010, z), (w, .012, h), paspartu or fondo, .001)
    if paspartu: f.box((x, y-.017, z), (w*.80, .004, h*.80), fondo, .001)
    for k, q in enumerate(formas):
        t, a, b, u, v, m = q; yy = y-.021-k*.0016
        if t == 'e': f.cyl((x+a, yy, z+b), 1, .003, m, rot=R(90) @ Matrix.Diagonal((u, v, 1, 1)), seg=32, b=0)
        else: f.box((x+a, yy, z+b), (u, .003, v), m, 0)
SEG7 = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abfgcd', '-': 'g', ' ': ''}
def digital(f, t, c, h, m, off=None):
    """texto de reloj de 7 segmentos centrado en c"""
    w = h*.5; g = h*.11; an = [w*.62 if q == ':' else w+h*.22 for q in t]; x = c[0]-sum(an)/2; P7 = {'a': (0, h/2, 1), 'g': (0, 0, 1), 'd': (0, -h/2, 1), 'f': (-w/2, h/4, 0), 'b': (w/2, h/4, 0), 'e': (-w/2, -h/4, 0), 'c': (w/2, -h/4, 0)}
    for q, a in zip(t, an):
        cx = x+a/2; x += a
        if q == ':': [f.box((cx, c[1], c[2]+s*h*.22), (g*1.1, .006, g*1.1), m, .002) for s in (-1, 1)]; continue
        for k in SEG7[q]: u, v, ho = P7[k]; f.box((cx+u, c[1], c[2]+v), (w-g*.6, .006, g) if ho else (g, .006, h/2-g*.6), m, .003)
def cortina(f, x0, x1, z0, z1, m, y=-.1, amp=.03, n=None, vuelo=0):
    """tela con pliegues entre x0 y x1"""
    n = n or max(2, round((x1-x0)/.11)); N = n*8; bm = bmesh.new(); rows = []
    for j in range(7):
        t = j/6; row = []
        for i in range(N+1): u = i/N; a = amp*(.55+.45*(1-t)+vuelo*(1-t)); row.append(bm.verts.new(f.p(x0+(x1-x0)*u, y+a*math.sin(u*n*2*math.pi)+.3*amp*math.sin(u*n*3.1+j*.4), z0+(z1-z0)*t)))
        rows.append(row)
    for u, v in zip(rows, rows[1:]):
        for i in range(N): bm.faces.new((u[i], u[i+1], v[i+1], v[i]))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.006); return _ob('Cortina', bm, m)
def libros(f, x0, x1, y, z, ms, rnd, hh=(.20, .31), pr=.2, hueco=.1):
    u = x0
    while u < x1-.03:
        w = rnd.uniform(.024, .05); h = rnd.uniform(*hh)
        if rnd.random() > hueco: f.box((u+w/2, y, z+h/2), (w*.92, pr, h), rnd.choice(ms), .004, 1)
        u += w
def espejar(y0, sufijo='_r', no=()):
    """duplica todos los grupos y las luces reflejados en el plano y=y0 (para espejos que son un hueco)"""
    X = Matrix.Translation((0, 2*y0, 0)) @ Matrix.Diagonal((1, -1, 1, 1))
    for g, L in list(G.items()):
        if g in no: continue
        for o in L:
            me = o.data.copy(); me.transform(X); me.flip_normals(); q = bpy.data.objects.new('Refl', me); COL.objects.link(q); G.setdefault(g+sufijo, []).append(q)
    for o in [q for q in bpy.data.objects if q.type == 'LIGHT' and q.data.type != 'SUN']:
        q = o.copy(); COL.objects.link(q); d = o.rotation_euler.to_matrix() @ Vector((0, 0, -1)); q.location = (o.location.x, 2*y0-o.location.y, o.location.z); q.rotation_euler = Vector((d.x, -d.y, d.z)).to_track_quat('-Z', 'Y').to_euler()
def foco(c, a, e, col=(1, 1, 1), ang=40, r=.08, blend=.5):
    L = bpy.data.lights.new('Foco', 'SPOT'); L.energy = e; L.color = col; L.spot_size = math.radians(ang); L.spot_blend = blend; L.shadow_soft_size = r; o = bpy.data.objects.new('Foco', L); COL.objects.link(o); o.location = c; o.rotation_euler = (Vector(a)-Vector(c)).to_track_quat('-Z', 'Y').to_euler()
def azulejos(f, x0, x1, z0, z1, t, ms, hue=(), g=.012, jun=.004, tz=None):
    """azulejos t x tz sobre la pared f, recortados alrededor de los huecos; ms = materiales que se alternan"""
    tz = tz or t; L = [[] for _ in ms]; nx = int(math.ceil((x1-x0)/t-1e-6)); nz = int(math.ceil((z1-z0)/tz-1e-6))
    for i in range(nx):
        for j in range(nz):
            rs = [(x0+i*t, min(x0+(i+1)*t, x1), z0+j*tz, min(z0+(j+1)*tz, z1))]
            for a, b, za, zb in hue:
                q = []
                for u, v, w, y in rs:
                    if v <= a or u >= b or y <= za or w >= zb: q.append((u, v, w, y)); continue
                    if u < a: q.append((u, a, w, y)); 
                    if v > b: q.append((b, v, w, y))
                    u2, v2 = max(u, a), min(v, b)
                    if w < za: q.append((u2, v2, w, za))
                    if y > zb: q.append((u2, v2, zb, y))
                rs = q
            k = (i*7+j*5+(i*j) % 3+i*i) % len(ms)
            for u, v, w, y in rs:
                if v-u < .012 or y-w < .012: continue
                c = ((u+v)/2, -g/2, (w+y)/2)
                if abs(v-u-t) < 1e-5 and abs(y-w-tz) < 1e-5: L[k].append(f.p(*c))
                else: f.box(c, (v-u-jun, g, y-w-jun), ms[k], .002, 1)
    for l, m in zip(L, ms): rejilla(l, (t-jun, g, tz-jun), m, .003, 1, rot=f.M)
def en(g, fn, *a, **k):
    """llama a fn(...) metiendo lo que cree en el grupo g"""
    q = CUR[0]; CUR[0] = g; r = fn(*a, **k); CUR[0] = q; return r
def poda(vol, n=110, amin=.006, semilla=1):
    """quita caras que no se ven desde ningún punto de las cajas vol (caras de fuera, reversos, suelos bajo suelos): esa textura la ganan las visibles"""
    from mathutils.bvhtree import BVHTree
    V, Q = [], []
    for g, L in G.items():
        for o in L: k = len(V); V += [v.co for v in o.data.vertices]; Q += [[k+i for i in p.vertices] for p in o.data.polygons]
    bv = BVHTree.FromPolygons(V, Q); r = random.Random(semilla); PV = []
    for i in range(n): x0, y0, z0, x1, y1, z1 = vol[i % len(vol)]; PV.append(Vector((r.uniform(x0, x1), r.uniform(y0, y1), r.uniform(z0, z1))))
    u = (.004, .03, .2, .4, .6, .8, .97, .996); T0 = time.time()
    for g, L in G.items():
        if g.startswith(('emis', 'base')): continue
        a0 = a1 = 0
        for o in L:
            me = o.data; fuera = []
            for p in me.polygons:
                a0 += p.area
                if p.area < amin: a1 += p.area; continue
                c = [me.vertices[i].co for i in p.vertices]; nn = p.normal
                if len(c) == 4: S_ = [(c[0]*(1-s)+c[1]*s)*(1-t)+(c[3]*(1-s)+c[2]*s)*t for s in u for t in u]
                else: m = p.center; S_ = [m]+[m+(q-m)*t for q in c for t in (.3, .65, .96)]
                r.shuffle(S_); vis = False
                for w in PV:
                    if (w-p.center).dot(nn) <= 0 and len(c) == 4: continue
                    for s in S_:
                        s = s+nn*.0012; d = w-s
                        if d.dot(nn) <= 0: continue
                        if bv.ray_cast(s, d, d.length)[0] is None: vis = True; break
                    if vis: break
                if vis: a1 += p.area
                else: fuera.append(p.index)
            if fuera:
                if len(fuera) == len(me.polygons): continue
                bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.faces[i] for i in fuera], context='FACES'); bm.to_mesh(me); bm.free()
        print('PODA %s: %.0f -> %.0f m2' % (g, a0, a1), flush=True)
    print('PODA', round(time.time()-T0), 's', flush=True)
def hornear(nombre, tam, vistas=(), exp=0.0, extra=None, vol=None):
    bpy.data.scenes.remove(_SC2)
    if vol and ('--solo-vistas' not in A or os.environ.get('PODA')): poda(vol)
    return _lib.hornear(nombre, tam, vistas, exp, extra)

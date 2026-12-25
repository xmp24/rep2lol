# Escenarios del capítulo: geometría por código + horneado completo de luz en Cycles (GPU). Uso en el PC: blender -b -P esc/<set>.py -- <salida> [--quick]
import bpy, bmesh, math, random, sys, os, json, time
from mathutils import Vector, Matrix, Euler
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matlib as ML
from matlib import H
A = sys.argv[sys.argv.index('--')+1:]; OUT = A[0]; QUICK = '--quick' in A; os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene; COL = SC.collection
G = {}; CUR = ['a']; EMI = []; LUCES = {}
def grupo(n): CUR[0] = n
def _ob(name, bm, mat, smooth=True):
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); COL.objects.link(o); me.materials.append(mat)
    for p in me.polygons: p.use_smooth = smooth
    G.setdefault(CUR[0], []).append(o); return o
def R(rx=0, ry=0, rz=0): return Euler((math.radians(rx), math.radians(ry), math.radians(rz))).to_matrix().to_4x4()
def T(c): return Matrix.Translation(Vector(c))
def box(c, s, m, b=.008, seg=2, rot=None, piv=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=s, verts=bm.verts); b = min(b, min(s)*.45)
    if b > 0: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=seg, profile=.5, affect='EDGES')
    M = T(c) @ (rot or Matrix()); bmesh.ops.transform(bm, matrix=M, verts=bm.verts); return _ob('Caja', bm, m)
def cyl(c, r, h, m, r2=None, seg=28, rot=None, b=.004):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    if b: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .9], offset=min(b, h*.4), segments=2, affect='EDGES')
    bmesh.ops.transform(bm, matrix=T(c) @ (rot or Matrix()), verts=bm.verts); return _ob('Cil', bm, m)
def esf(c, r, m, s=(1, 1, 1), rot=None, sub=3):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r); bmesh.ops.scale(bm, vec=s, verts=bm.verts); bmesh.ops.transform(bm, matrix=T(c) @ (rot or Matrix()), verts=bm.verts); return _ob('Esf', bm, m)
def tubo(pts, r, m, seg=10):
    cu = bpy.data.curves.new('Tubo', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 3; sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    cu.use_fill_caps = True; return _conv(cu, m)
def _conv(cu, m, M=None):
    o = bpy.data.objects.new('Conv', cu); COL.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(m)
    if M: me.transform(M)
    q = bpy.data.objects.new('Malla', me); COL.objects.link(q); G.setdefault(CUR[0], []).append(q); return q
EN_T = {'12  PARQUE': '12  PARK', 'ALMACÉN': 'STORAGE', 'AULA 12': 'ROOM 12', 'CAFÉ': 'COFFEE', 'CAMPEONES': 'CHAMPIONS', 'CEDA EL ASIENTO': 'GIVE UP YOUR SEAT', 'CIENCIAS': 'FAIR', 'CINE': 'MOVIE', 'CLUB DE TEATRO': 'DRAMA CLUB', 'COCINA': 'KITCHEN', 'COPA': 'CUP', 'CUBIERTOS': 'CUTLERY', 'CUIDA EL PLANETA': 'SAVE THE PLANET', 'EL FOGÓN ROJO': 'THE RED STOVE', 'EN DIRECTO': 'LIVE', 'ENVASES': 'PLASTIC', 'EXAMEN SORPRESA': 'SURPRISE EXAM', 'FAROS': 'LAMPS', 'FERIA DE': 'SCIENCE', 'FLORES': 'FLOWERS', 'FRUTAS': 'FRUIT', 'FRÁGIL': 'FRAGILE', 'GIMNASIO': 'GYM', 'GOL': 'GOAL', 'GRAN FIESTA': 'BIG PARTY', 'GRAN PARTIDO': 'BIG GAME', 'HELADOS': 'ICE CREAM', 'HOLA': 'HELLO', 'HOY SERÁ': 'TODAY IS', 'INSTITUTO': 'OAKWOOD', 'LAS ENCINAS': 'HIGH SCHOOL', 'JARRÓN': 'VASE', 'JUEGA': 'PLAY', 'LIMPIO': 'FAIR', 'JUEVES 17:00': 'THURSDAY 5 PM', 'JUGUETES': 'TOYS', 'LIBROS': 'BOOKS', 'LIGA': 'LEAGUE', 'LINCES': 'LYNXES', 'LINCES!': 'LYNXES!', 'LUJO': 'LUXURY', 'Lubina al horno': 'Baked sea bass', 'LÁMPARA': 'LAMP', 'LÍNEA 12': 'LINE 12', 'MENÚ': 'MENU', 'MESA': 'SCORERS', 'MODA': 'FASHION', 'MOLA MUCHO': 'IS COOL', 'MÚSICA': 'MUSIC', 'NO ABRIR': 'DO NOT OPEN', 'NO GRITAR': 'NO YELLING', 'NOCHE ELÉCTRICA': 'ELECTRIC NIGHT', 'NUESTROS CAMPEONES': 'OUR CHAMPIONS', 'PANADERÍA': 'BAKERY', 'PAPEL': 'PAPER', 'PARQUE': 'PARK', 'PLANO': 'MAP', 'RECICLA': 'RECYCLE', 'RECICLAR': 'RECYCLING', 'RELOJES': 'WATCHES', 'RUIDO': 'NOISE', 'SALIDA': 'EXIT', 'SALVAJE': 'WILD', 'SONRÍE': 'SMILE', 'Solomillo al vino': 'Steak in red wine', 'Sopa de calabaza': 'Pumpkin soup', 'SÁBADO 20:00': 'SATURDAY 8 PM', 'TABLÓN DE ANUNCIOS': 'NOTICE BOARD', 'Tarta de queso': 'Cheesecake', 'UN GRAN DÍA': 'A GREAT DAY', 'VESTUARIOS': 'LOCKERS', 'VIDRIO': 'GLASS', 'VIERNES': 'FRIDAY', 'VISITANTE': 'GUEST', 'aprender · crear · compartir': 'learn · create · share', '¡Buen provecho!': 'Enjoy your meal!', '¡HOLA!': 'HELLO!', '¡SILENCIO!': 'QUIET!', '¡VAMOS': 'GO,', 'ÑAM': 'YUM', 'ÑAM ÑAM': 'YUM YUM', 'YO': 'ME'}
def texto(t, c, tam, m, rot=None, gr=.004, al='CENTER', bold=False):
    t0 = t; t = EN_T.get(t, t); tam *= min(1, (len(t0)+1)/(len(t)+.0)) if len(t) > len(t0) else 1
    cu = bpy.data.curves.new('Txt', 'FONT'); cu.body = t; cu.size = tam; cu.align_x = al; cu.align_y = 'CENTER'; cu.extrude = gr; cu.offset = tam*.018 if bold else 0; return _conv(cu, m, T(c) @ (rot or R(90)))
def planta(c, r, h, m1, m2, n=26, seed=1, maceta=None, caida=.5):
    rnd = random.Random(seed); x, y, z = c
    if maceta: cyl((x, y, z+h*.16), r*.42, h*.32, maceta, r2=r*.55); 
    bm = bmesh.new()
    for i in range(n):
        a = i*2.399 + rnd.random()*.4; L = r*(.7+.6*rnd.random()); up = h*(.45+.55*rnd.random()); w = r*.20; ps = []
        for k in range(6): t = k/5; ps.append((Vector((x+math.cos(a)*L*t, y+math.sin(a)*L*t, z+h*.3+up*math.sin(t*math.pi*.62)*(1-caida*.35*t))), w*math.sin(math.pi*(t*.86+.10))))
        sd = Vector((-math.sin(a), math.cos(a), 0)); vs = [(bm.verts.new(p-sd*q), bm.verts.new(p+Vector((0, 0, -q*.35))), bm.verts.new(p+sd*q)) for p, q in ps]
        for u, v in zip(vs, vs[1:]): bm.faces.new((u[0], v[0], v[1], u[1])); bm.faces.new((u[1], v[1], v[2], u[2]))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.004); return _ob('Hojas', bm, m1 if seed % 2 else m2)
def arbol(c, h, r, mt, mh, seed=1):
    rnd = random.Random(seed); x, y, z = c; tubo([(x, y, z), (x+.05*h*rnd.uniform(-.5, .5), y, z+h*.3), (x+.04*h*rnd.uniform(-1, 1), y+.03, z+h*.62)], r*.13, mt)
    for i in range(3): a = i*2.1+seed; tubo([(x, y, z+h*.42), (x+math.cos(a)*r*.5, y+math.sin(a)*r*.5, z+h*.68)], r*.06, mt)
    bm = bmesh.new()
    for i in range(17):
        a = i*2.399; q = math.sqrt((i+.5)/17); p = Vector((x+math.cos(a)*q*r*.75, y+math.sin(a)*q*r*.75, z+h*(.70+.22*(1-q*q))+rnd.uniform(-.06, .06)*h)); b2 = bmesh.new(); bmesh.ops.create_icosphere(b2, subdivisions=3, radius=r*rnd.uniform(.34, .48))
        for v in b2.verts: v.co *= 1 + .10*math.sin(v.co.x*21/r+i)*math.sin(v.co.y*19/r)*math.cos(v.co.z*23/r); v.co += p
        me = bpy.data.meshes.new('t'); b2.to_mesh(me); b2.free(); bm.from_mesh(me)
    return _ob('Copa', bm, mh)
def emisor(name, col, f):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = H(col); e.inputs[1].default_value = f; o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); m['emisor'] = f; m['col'] = list(H(col))[:3]; return m
def sol(dire, fuerza, col=(1, .88, .70), ang=1.2):
    L = bpy.data.lights.new('Sol', 'SUN'); L.energy = fuerza; L.color = col; L.angle = math.radians(ang); o = bpy.data.objects.new('Sol', L); COL.objects.link(o); d = Vector(dire).normalized(); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); LUCES['sol'] = [d.x, d.z, -d.y]
def area(c, a, s, e, col=(1, 1, 1)):
    L = bpy.data.lights.new('Area', 'AREA'); L.energy = e; L.color = col; L.shape = 'RECTANGLE'; L.size, L.size_y = s; o = bpy.data.objects.new('Area', L); COL.objects.link(o); o.location = c; o.rotation_euler = (Vector(a)-Vector(c)).to_track_quat('-Z', 'Y').to_euler()
def punto(c, e, col=(1, .75, .45), r=.05):
    L = bpy.data.lights.new('Punto', 'POINT'); L.energy = e; L.color = col; L.shadow_soft_size = r; o = bpy.data.objects.new('Punto', L); COL.objects.link(o); o.location = c
def cielo(c1, c2, f=1.0):
    w = bpy.data.worlds.new('W'); SC.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground'); tc = nt.nodes.new('ShaderNodeTexCoord'); se = nt.nodes.new('ShaderNodeSeparateXYZ'); ra = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], se.inputs[0]); nt.links.new(se.outputs['Z'], ra.inputs[0]); ra.color_ramp.elements[0].color = H(c1); ra.color_ramp.elements[1].color = H(c2); ra.color_ramp.elements[1].position = .55; nt.links.new(ra.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = f; w['cielo'] = list(H(c1))[:3]+list(H(c2))[:3]
def gpu():
    try:
        p = bpy.context.preferences.addons['cycles'].preferences
        for t in ('OPTIX', 'CUDA'):
            try: p.compute_device_type = t; p.get_devices(); ok = [d for d in p.devices if d.type == t]
            except Exception: continue
            if ok:
                for d in p.devices: d.use = d.type == t
                SC.cycles.device = 'GPU'; return t
    except Exception as e: print('gpu', e)
    return 'CPU'
def vista(pos, at, fov, f, w=960):
    c = bpy.data.cameras.new('C'); o = bpy.data.objects.new('C', c); COL.objects.link(o); o.location = pos; o.rotation_euler = (Vector(at)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); c.sensor_fit = 'VERTICAL'; c.angle = math.radians(fov); c.clip_start = .02; SC.camera = o; SC.render.resolution_x = w; SC.render.resolution_y = w*9//16; SC.render.filepath = os.path.join(OUT, f); SC.render.image_settings.file_format = 'JPEG'; SC.cycles.samples = (int(os.environ.get("SPP", 48))) if QUICK else 128; SC.cycles.use_denoising = True; bpy.ops.render.render(write_still=True)
def hornear(nombre, tam, vistas=(), exp=0.0, extra=None):
    """tam = {grupo: px}. Escribe <nombre>.glb, lm_<grupo>.png y <nombre>.json"""
    if os.environ.get('ESC_RAPIDO'): import rapido; return rapido.hornear(nombre, tam, vistas, exp, extra)
    import numpy as np
    SC.render.engine = 'CYCLES'; dev = gpu(); print('DISPOSITIVO', dev, flush=True); SC.view_settings.view_transform = 'AgX'; SC.view_settings.exposure = exp; SC.cycles.max_bounces = 8; SC.cycles.diffuse_bounces = 6; SC.cycles.caustics_reflective = SC.cycles.caustics_refractive = False; SC.cycles.sample_clamp_indirect = 6
    for i, v in enumerate(vistas): vista(*v, f'vista_{i}.jpg')
    if '--solo-vistas' in A: return
    info = {'sol': LUCES.get('sol'), 'grupos': {}, 'emis': {}, 'extra': extra or {}}; objs = {}
    for g, L in G.items():
        for o in bpy.data.objects: o.select_set(False)
        for o in L: o.select_set(True)
        bpy.context.view_layer.objects.active = L[0]; bpy.ops.object.join() if len(L) > 1 else None; o = bpy.context.view_layer.objects.active; o.name = 'G_'+g; objs[g] = o
        if g.startswith('emis'): continue
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        o.data.uv_layers.new(name='UV'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0, area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin_method='FRACTION', margin=1.6/(tam.get(g, 2048)/(4 if QUICK else 1)), shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    luces = [o for o in bpy.data.objects if o.type == 'LIGHT']; soles = [o for o in luces if o.data.type == 'SUN']; emn = [n.inputs[1] for m in bpy.data.materials if 'emisor' in m for n in m.node_tree.nodes if n.type == 'EMISSION']; K = 2**exp/5.6569; info['K'] = K
    if soles: info['sol_int'] = [soles[0].data.energy*K*c for c in soles[0].data.color]
    BG = next((n for n in SC.world.node_tree.nodes if n.type == 'BACKGROUND'), None)
    def pasa(o, im, tipo, filt, spp):
        for m in o.data.materials:
            n = m.node_tree.nodes.get('BAKE') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = im; m.node_tree.nodes.active = n
            for q in m.node_tree.nodes: q.select = q == n
        SC.cycles.use_denoising = False; SC.cycles.samples = spp; bpy.ops.object.bake(type=tipo, pass_filter=filt, margin=6, use_clear=True)
    def lee(im, px): a = np.empty(px*px*4, np.float32); im.pixels.foreach_get(a); return a.reshape(px, px, 4)[..., :3].copy()
    for g, o in objs.items():
        if g.startswith('emis'): continue
        px = tam.get(g, 2048)//(4 if QUICK else 1); t0 = time.time()
        if any(m is None for m in o.data.materials): print('OJO material vacio en', g); bien = next(m for m in o.data.materials if m); [o.data.materials.__setitem__(i, bien) for i, m in enumerate(o.data.materials) if m is None]
        for x in bpy.data.objects: x.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active = o
        alb = bpy.data.images.new('alb_'+g, px, px); fl = bpy.data.images.new('lm_'+g, px, px, float_buffer=True); fl.colorspace_settings.name = 'Non-Color'
        pasa(o, alb, 'DIFFUSE', {'COLOR'}, 8); alb.filepath_raw = os.path.join(OUT, f'alb_{g}.png'); alb.file_format = 'PNG'; alb.save()
        prev = next((os.path.join(os.path.dirname(OUT), a[5:]) for a in A if a.startswith('--de=')), None); hecho = prev and os.path.exists(os.path.join(prev, f'lm_{g}.png'))
        N = 16 if hecho else 32 if QUICK else (190 if px >= 4096 else 300); pasa(o, fl, 'DIFFUSE', {'DIRECT', 'INDIRECT'}, N); a = lee(fl, px)
        if soles:   # el directo del sol se quita: lo pone el motor con sombras vivas
            for x in luces: x.hide_render = x not in soles
            v = [e.default_value for e in emn]; w0 = BG.inputs[1].default_value; BG.inputs[1].default_value = 0
            for e in emn: e.default_value = 0
            pasa(o, fl, "DIFFUSE", {"DIRECT"}, 16 if hecho else 24 if QUICK else 40); a = np.maximum(a-lee(fl, px), 0); BG.inputs[1].default_value = w0
            for e, q in zip(emn, v): e.default_value = q
            for x in luces: x.hide_render = False
        if hecho:   # ya horneado: solo se recupera la escala comparando medias
            import shutil
            im = bpy.data.images.load(os.path.join(prev, f'lm_{g}.png')); im.colorspace_settings.name = 'Non-Color'; q = lee(im, px); q = np.where(q <= .04045, q/12.92, ((q+.055)/1.055)**2.4); z = q.mean(2) > .02; esc = float((a[z]*K).mean()/q[z].mean()); info['grupos'][g] = {'escala': esc, 'px': px}; shutil.copy(os.path.join(prev, f'lm_{g}.png'), OUT); print('RECUPERADO', g, esc, round(time.time()-t0, 1), flush=True); continue
        for _ in range(4):   # suavizado que respeta bordes
            s = np.zeros_like(a); w = np.zeros(a.shape[:2]+(1,), np.float32); la = a.mean(2, keepdims=True)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1): b = np.roll(a, (dy, dx), (0, 1)); lb = b.mean(2, keepdims=True); k = np.exp(-((lb-la)/(.22*la+.004))**2)*(lb > 0); s += b*k; w += k
            a = np.where(w > 0, s/np.maximum(w, 1e-6), a)
        a = a*K; esc = float(np.percentile(a, 99.8)); info['grupos'][g] = {'escala': esc, 'px': px}; b = np.clip(a/esc, 0, 1); b = np.where(b <= .0031308, b*12.92, 1.055*np.power(np.maximum(b, 1e-8), 1/2.4)-.055); im = bpy.data.images.new('out'+g, px, px); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.concatenate([b, np.ones(b.shape[:2]+(1,))], 2).astype(np.float32).ravel()); im.filepath_raw = os.path.join(OUT, f'lm_{g}.png'); im.file_format = 'PNG'; im.save()
        print('HORNEADO', g, px, round(time.time()-t0, 1), 's', flush=True)
    for g, o in objs.items():
        if g.startswith('emis'): continue
        nm = bpy.data.materials.new('S_'+g); nm.use_nodes = True; o.data.materials.clear(); o.data.materials.append(nm)
    if BG and SC.world.get('cielo'): info['cielo'] = {'c1': list(SC.world['cielo'])[:3], 'c2': list(SC.world['cielo'])[3:6], 'k': BG.inputs[1].default_value*K}
    for x in bpy.data.objects: x.select_set(x.name.startswith('G_'))
    for m in bpy.data.materials:
        if 'emisor' in m: info['emis'][m.name] = [c*m['emisor']*K for c in m['col']]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, nombre+'.glb'), use_selection=True, export_format='GLB', export_yup=True, export_image_format='NONE'); json.dump(info, open(os.path.join(OUT, nombre+'.json'), 'w'), indent=1); instala(nombre); print('FIN', nombre, flush=True)

def fachada(x, w, plantas, col, tipo, M, seed, y=0.0, s=1):
    """edificio con comercio en la planta baja; y = plano de fachada, s=+1 mira a -Y, -1 mira a +Y"""
    r = random.Random(seed); par = M['pared'](col); mol = M['moldura']; ven = M['cristal']; mad = M['madera']; hier = M['hierro']; d = lambda q: y-s*q; H0 = 3.3; Hp = 2.75; Ht = H0+plantas*Hp
    box((x+w/2, y+s*2.0, Ht/2), (w-.02, 4.0, Ht), par, .02); box((x+w/2, d(.10), H0), (w, .30, .16), mol, .03); box((x+w/2, d(.14), Ht+.05), (w+.1, .46, .22), mol, .05); box((x+w/2, d(.05), .25), (w, .12, .5), M['zocalo'], .02)
    for k in range(int(w/.42)): box((x+.21+k*.42, d(.18), Ht-.10), (.14, .24, .14), mol, .02)
    n = max(2, round(w/2.1)); 
    for p in range(plantas):
        z = H0+p*Hp
        for k in range(n):
            cx = x+w*(k+.5)/n; b = (p+k+seed) % 3 != 0; h_ = 1.95 if b else 1.35; z0 = z+(.25 if b else .75)
            box((cx, d(-.02), z0+h_/2), (.98, .10, h_), ven, .005); box((cx, d(.05), z0+h_+.07), (1.24, .14, .15), mol, .02)
            for sx in (-1, 1): box((cx+sx*.52, d(.04), z0+h_/2), (.09, .12, h_), mol, .01)
            box((cx, d(.045), z0+h_/2), (.05, .05, h_), mad, .006); box((cx, d(.045), z0+h_*.62), (.98, .05, .05), mad, .006)
            for sx in (-1, 1):
                box((cx+sx*.83, d(.07), z0+h_/2), (.50, .05, h_), M['contra'][seed % len(M['contra'])], .01)
                for j in range(int(h_/.12)): box((cx+sx*.83, d(.10), z0+.07+j*.12), (.42, .03, .05), M['contra'][seed % len(M['contra'])], .004, 1, rot=R(25*s))
            if b:
                box((cx, d(.38), z0-.04), (1.75, .66, .10), mol, .02); tubo([(cx-.85, d(.08), z0+.92), (cx-.85, d(.68), z0+.92), (cx+.85, d(.68), z0+.92), (cx+.85, d(.08), z0+.92)], .024, hier)
                for j in range(15): tubo([(cx-.85+j*1.7/14, d(.68), z0), (cx-.85+j*1.7/14, d(.68), z0+.92)], .011, hier, 6)
                if r.random() > .35: planta((cx-.5+r.random()*.9, d(.42), z0), .26, .55, M['h1'], M['h2'], 18, r.randint(1, 99), M['tiesto'][r.randint(0, 2)])
            else: box((cx, d(.10), z0-.05), (1.2, .24, .08), mol, .02); [planta((cx-.32+j*.32, d(.16), z0-.02), .17, .34, M['h1'], M['h2'], 13, seed*7+j+k, M['tiesto'][j]) for j in range(3) if r.random() > .3]
    nombre, ct, c2, mer = tipo; cx = x+w/2; box((cx, d(.02), 1.35), (w-1.0, .14, 2.5), ven, .01); box((cx, d(.10), 2.82), (w-.5, .14, .48), ct, .03); texto(nombre, (cx, d(.18), 2.82), .33, M['blanco'], R(90, 0, 0 if s > 0 else 180), .015, bold=True)
    for q in (x+.42, x+w-.42, cx-.5, cx+.5): box((q, d(.08), 1.33), (.10, .16, 2.56), ct, .015)
    box((cx, d(.09), .32), (w-.9, .16, .60), ct, .02); box((cx, d(.10), 1.28), (.90, .06, 2.40), ct, .015); box((cx, d(.135), 1.55), (.66, .03, 1.5), ven, .005); esf((cx+.34, d(.17), 1.12), .035, M['laton'])
    nt = int((w-.4)/.30)                                   # toldo a rayas
    for k in range(nt):
        a0 = x+.2+k*.30+.15; box((a0, d(.62), 2.42), (.30, 1.10, .03), ct if k % 2 else c2, .004, 1, rot=R(24*s)); box((a0, d(1.13), 2.12), (.30, .025, .20), ct if k % 2 else c2, .01)
    for k in range(9):                                      # género del escaparate
        q = x+.75+k*(w-1.5)/8
        if abs(q-cx) < .62: continue
        m = mer[k % len(mer)]; box((q, d(.115), .72), (.30, .06, .05), mad, .005); (esf((q, d(.15), .90), .13, m, (1, .5, 1)) if k % 2 else box((q, d(.14), .92), (.22, .08, .32), m, .03))
def farola(x, y, h, m, bom, brazo=0):
    cyl((x, y, .12), .16, .24, m, r2=.10); cyl((x, y, h/2), .05, h, m, r2=.035); cyl((x, y, h*.35), .075, .08, m); cyl((x, y, h+.02), .13, .05, m); g = CUR[0]; CUR[0] = 'emis_f'; esf((x, y, h+.22), .15, bom, (1, 1, 1.15)); CUR[0] = g; cyl((x, y, h+.40), .17, .07, m, r2=.04)
def banco(x, y, rz, mad, hie):
    M = R(0, 0, rz); o = Vector((x, y, 0)); p = lambda a, b, c: tuple(o+(M @ Vector((a, b, c))))
    for j in range(4): box(p(0, -.20+j*.13, .46), (1.7, .11, .04), mad, .01, rot=M)
    for j in range(3): box(p(0, .30+j*.03, .62+j*.14), (1.7, .035, .11), mad, .01, rot=M @ R(-10))
    for sx in (-1, 1): tubo([p(sx*.72, -.22, 0), p(sx*.72, -.20, .42), p(sx*.72, .24, .42), p(sx*.72, .38, .98)], .024, hie); tubo([p(sx*.72, .24, .42), p(sx*.72, .30, 0)], .024, hie)
def mats_calle():
    P = ML.pintura; L = ML.lacado; cache = {}
    def pared(c):
        if c not in cache: cache[c] = P('Pared'+c, H(c), gotele=.0)
        return cache[c]
    return dict(pared=pared, moldura=P('Moldura', H('#f3e8d2')), zocalo=ML.piedra('Zocalo', '#a89a8c'), cristal=L('Cristal', H('#5d8296'), rough=.12), madera=ML.madera('MaderaV', H('#9a6238'), H('#6b3f22'), axis='Z'), hierro=L('Hierro', H('#33383d')), contra=[P('Contra1', H('#4f8a80')), P('Contra2', H('#8a5a3c')), P('Contra3', H('#5c7fae'))], h1=ML.hoja('Hoja1', H('#4f9a4a'), H('#2f6b35')), h2=ML.hoja('Hoja2', H('#7ab84f'), H('#467a34')), tiesto=[P('Tiesto1', H('#c96f45')), P('Tiesto2', H('#e0a13c')), P('Tiesto3', H('#6fa3a0'))], blanco=P('Rotulo', H('#fff8e8')), laton=L('Laton', H('#d9a93e')))
def instala(nombre, origen=None):
    """deja el set listo en public/barrio/cap/<nombre> del proyecto"""
    import shutil, glob
    o = origen or OUT; d = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'barrio', 'cap', nombre); os.makedirs(d, exist_ok=True)
    shutil.copy(os.path.join(o, nombre+'.glb'), os.path.join(d, 'set.glb')); shutil.copy(os.path.join(o, nombre+'.json'), os.path.join(d, 'info.json'))
    for f in glob.glob(os.path.join(o, 'lm_*.png')): shutil.copy(f, d)
    sc = bpy.context.scene; sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 94; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = 0; sc.view_settings.look = 'None'
    for f in glob.glob(os.path.join(o, 'alb_*.png')): im = bpy.data.images.load(f, check_existing=False); im.save_render(os.path.join(d, os.path.basename(f)[:-4]+'.jpg'), scene=sc)
    print('INSTALADO', nombre, os.listdir(d), flush=True)

# Horneado rápido en CPU (ESC_RAPIDO=1): menos muestras + OpenImageDenoise guiado por normal y posición. Lo llama lib.hornear().
# Entorno: ESC_SPP (64 a 4096 px, 128 al resto) indirecta, ESC_SPPD (la mitad) directa sin sol, ESC_TROZO=i/n hornea solo parte de los grupos, ESC_VISTAS=1 renders de control.
import bpy, os, sys, math, json, time, hashlib
import numpy as np
import lib as B
E = os.environ.get
def lee(im, px): a = np.empty(px*px*4, np.float32); im.pixels.foreach_get(a); return a.reshape(px, px, 4)
def imagen(n, a, cs='Non-Color', fl=True):
    px = a.shape[0]; im = bpy.data.images.new(n, px, px, float_buffer=fl, alpha=False); im.colorspace_settings.name = cs
    im.pixels.foreach_set(np.concatenate([a, np.ones(a.shape[:2]+(1,), np.float32)], 2).astype(np.float32).ravel()); im.update(); return im
def rellena(a, ok, n):
    """extiende el borde de cada isla n píxeles (sin negros al filtrar)"""
    a = a*ok[..., None]; ok = ok.copy()
    for _ in range(n):
        if ok.all(): break
        s = np.zeros_like(a); w = np.zeros(ok.shape, np.float32)
        for d, x in ((1, 0), (-1, 0), (1, 1), (-1, 1)): s += np.roll(a, d, x); w += np.roll(ok, d, x)
        f = ~ok & (w > 0); a[f] = s[f]/w[f][:, None]; ok |= f
    if not ok.all(): a[~ok] = a[ok].mean(0)
    return a
def oidn(a, no, po):
    """quita el ruido con el nodo Denoise del compositor, en una escena aparte"""
    px = a.shape[0]; sc = bpy.data.scenes.new('DN'); sc.render.resolution_x = sc.render.resolution_y = px; sc.render.resolution_percentage = 100; sc.render.engine = 'CYCLES'
    sc.view_settings.view_transform = 'Raw'; ims = [imagen('dn%d' % k, q) for k, q in enumerate((a, no, po))]
    nt = bpy.data.node_groups.new('DN', 'CompositorNodeTree'); sc.compositing_node_group = nt; nt.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    d = nt.nodes.new('CompositorNodeDenoise'); o = nt.nodes.new('NodeGroupOutput')
    for n, v in (('HDR', True), ('Prefilter', 'None'), ('Quality', 'High')):
        try: d.inputs[n].default_value = v
        except Exception as e: print('OJO denoise', n, e)
    for im, s in zip(ims, ('Image', 'Normal', 'Albedo')): i = nt.nodes.new('CompositorNodeImage'); i.image = im; nt.links.new(i.outputs[0], d.inputs[s])
    nt.links.new(d.outputs[0], o.inputs[0]); f = os.path.join(B.OUT, '_dn.exr'); sc.render.filepath = f; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'; sc.render.use_compositing = True
    bpy.ops.render.render(write_still=True, scene=sc.name); r = bpy.data.images.load(f); r.colorspace_settings.name = 'Non-Color'; q = lee(r, px)[..., :3].copy()
    for im in ims+[r]: bpy.data.images.remove(im)
    bpy.data.scenes.remove(sc); bpy.data.node_groups.remove(nt); os.remove(f); return q
def hornear(nombre, tam, vistas=(), exp=0.0, extra=None):
    SC = B.SC; G = B.G; OUT = B.OUT; Q = 4 if B.QUICK else 1; T0 = time.time(); C = SC.cycles
    SC.render.engine = 'CYCLES'; dev = B.gpu(); SC.view_settings.view_transform = 'AgX'; SC.view_settings.exposure = exp; C.max_bounces = 8; C.diffuse_bounces = 6; C.caustics_reflective = C.caustics_refractive = False; C.sample_clamp_indirect = 6; C.use_adaptive_sampling = False; C.use_denoising = False
    i_, n_ = map(int, E('ESC_TROZO', '0/1').split('/')); print('RAPIDO', dev, 'trozo', i_, n_, flush=True)
    if E('ESC_VISTAS') and i_ == 0:
        q0 = B.QUICK; B.QUICK = True; os.environ.setdefault('SPP', '32')
        for i, v in enumerate(vistas): B.vista(*v, f'vista_{i}.jpg')
        B.QUICK = q0; print('VISTAS', round(time.time()-T0), 's', flush=True)
    info = {'sol': B.LUCES.get('sol'), 'grupos': {}, 'emis': {}, 'extra': extra or {}}; objs = {}; uvh = {}; px_ = lambda g: tam.get(g, 2048)//Q
    for g, L in G.items():
        for o in bpy.data.objects: o.select_set(False)
        for o in L: o.select_set(True)
        bpy.context.view_layer.objects.active = L[0]; bpy.ops.object.join() if len(L) > 1 else None; o = bpy.context.view_layer.objects.active; o.name = 'G_'+g; objs[g] = o
        if g.startswith('emis'): continue
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        o.data.uv_layers.new(name='UV'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0, area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin_method='FRACTION', margin=2.2/px_(g), shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
        u = np.empty(len(o.data.loops)*2, np.float32); o.data.uv_layers[0].uv.foreach_get('vector', u); uvh[g] = hashlib.md5(np.round(u*16384).astype(np.int32).tobytes()).hexdigest()
        for i, m in enumerate(o.data.materials):
            if m is None: o.data.materials[i] = next(m for m in o.data.materials if m)
    print('UV', round(time.time()-T0), 's', flush=True)
    luces = [o for o in bpy.data.objects if o.type == 'LIGHT']; soles = [o for o in luces if o.data.type == 'SUN']; K = 2**exp/5.6569; info['K'] = K
    if soles: info['sol_int'] = [soles[0].data.energy*K*c for c in soles[0].data.color]
    BG = next((n for n in SC.world.node_tree.nodes if n.type == 'BACKGROUND'), None)
    def pasa(o, im, tipo, filt, spp):
        for m in o.data.materials:
            n = m.node_tree.nodes.get('BAKE') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = im; m.node_tree.nodes.active = n
            for q in m.node_tree.nodes: q.select = q == n
        C.samples = spp; kw = {'pass_filter': filt} if filt else {}
        if tipo == 'NORMAL': kw['normal_space'] = 'OBJECT'
        bpy.ops.object.bake(type=tipo, margin=0, use_clear=True, **kw)
    # reparto: el grupo más grande, al trozo más libre
    carga = [0]*n_; mios = []
    for g in sorted((g for g in objs if not g.startswith('emis')), key=lambda g: -px_(g)):
        k = carga.index(min(carga)); carga[k] += px_(g)**2
        if k == i_: mios.append(g)
    for g in mios:
        o = objs[g]; px = px_(g); t0 = time.time(); SPP = int(E('ESC_SPP') or (32 if B.QUICK else 64 if px >= 4096 else 128)); SPD = int(E('ESC_SPPD') or max(16, SPP//2))   # a 4096 hay 4 veces más téxeles por metro: menos muestras, misma limpieza
        for x in bpy.data.objects: x.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active = o
        fl = bpy.data.images.new('lm_'+g, px, px, float_buffer=True); fl.colorspace_settings.name = 'Non-Color'
        pasa(o, fl, 'NORMAL', None, 1); no = lee(fl, px)[..., :3]*2-1; ln = np.linalg.norm(no, axis=2); ok = (ln > .5) & (ln < 1.3)
        pasa(o, fl, 'POSITION', None, 1); po = lee(fl, px)[..., :3]; lo = po[ok].min(0); po = (po-lo)/max(1e-6, float((po[ok].max(0)-lo).max())); ME = 8
        no = rellena(no, ok, ME); po = np.clip(rellena(po, ok, ME), 0, 1)
        alb = bpy.data.images.new('alb_'+g, px, px); pasa(o, alb, 'DIFFUSE', {'COLOR'}, 8); al = rellena(lee(alb, px)[..., :3].copy(), ok, 16)
        alb.pixels.foreach_set(np.concatenate([al, np.ones((px, px, 1), np.float32)], 2).ravel()); alb.filepath_raw = os.path.join(OUT, f'alb_{g}.png'); alb.file_format = 'PNG'; alb.save(); t1 = time.time()
        if soles:   # el directo del sol lo pone el motor: indirecta de todo + directa del resto (sin restar, sin ruido extra)
            pasa(o, fl, 'DIFFUSE', {'INDIRECT'}, SPP); a = lee(fl, px)[..., :3].copy()
            for x in soles: x.hide_render = True
            mb = C.max_bounces, C.diffuse_bounces; C.max_bounces = C.diffuse_bounces = int(E('ESC_BD', 0)); pasa(o, fl, 'DIFFUSE', {'DIRECT'}, SPD); a += lee(fl, px)[..., :3]; C.max_bounces, C.diffuse_bounces = mb
            for x in soles: x.hide_render = False
        else: pasa(o, fl, 'DIFFUSE', {'DIRECT', 'INDIRECT'}, SPP); a = lee(fl, px)[..., :3].copy()
        bpy.data.images.remove(fl); t2 = time.time(); a = rellena(np.nan_to_num(a), ok, ME)
        if E('ESC_CRUDO'): np.save(os.path.join(OUT, f'crudo_{g}.npy'), a)
        a = np.maximum(oidn(a, no, po), 0); a = rellena(a, ok, 16)*K; esc = float(np.percentile(a[ok], 99.8)); info['grupos'][g] = {'escala': esc, 'px': px}
        b = np.clip(a/esc, 0, 1); b = np.where(b <= .0031308, b*12.92, 1.055*np.power(np.maximum(b, 1e-8), 1/2.4)-.055); im = imagen('out'+g, b, fl=False); im.filepath_raw = os.path.join(OUT, f'lm_{g}.png'); im.file_format = 'PNG'; im.save()
        print('HORNEADO', g, px, 'cobertura %.2f' % ok.mean(), 'previos', round(t1-t0), 'luz', round(t2-t1), 'limpieza', round(time.time()-t2), 's', flush=True)
    for g, o in objs.items():
        if g.startswith('emis'): continue
        nm = bpy.data.materials.new('S_'+g); nm.use_nodes = True; o.data.materials.clear(); o.data.materials.append(nm)
    if BG and SC.world.get('cielo'): info['cielo'] = {'c1': list(SC.world['cielo'])[:3], 'c2': list(SC.world['cielo'])[3:6], 'k': BG.inputs[1].default_value*K}
    for x in bpy.data.objects: x.select_set(x.name.startswith('G_'))
    for m in bpy.data.materials:
        if 'emisor' in m: info['emis'][m.name] = [c*m['emisor']*K for c in m['col']]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, nombre+'.glb'), use_selection=True, export_format='GLB', export_yup=True, export_image_format='NONE'); json.dump(info, open(os.path.join(OUT, nombre+'.json'), 'w'), indent=1)
    B.instala(nombre); json.dump({'nombre': nombre, 'trozo': [i_, n_], 'uv': uvh, 'px': {g: px_(g) for g in uvh}, 'seg': round(time.time()-T0)}, open(os.path.join(OUT, 'trozo.json'), 'w')); print('FIN', nombre, round(time.time()-T0), 's', flush=True)

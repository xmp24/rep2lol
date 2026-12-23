# -*- coding: utf-8 -*-
"""Librería de materiales procedurales (capa 4 COLOR, El Barrio).
Todo con nodos de Cycles que se pueden hornear (bake) a texturas: ruido, voronoi, wave, rampas,
atributos por pieza, bevel/AO (solo hornear) y Light Path (solo en vidrios: ver NOTAS).
Coordenadas: 'Object' (los objetos tienen el origen en 0,0,0 => coordenadas de mundo en metros)."""
import bpy, math, random, colorsys
import bmesh
from mathutils import Vector

# ------------------------------------------------------------------ color
def srgb2lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def H(hexs, k=1.0):
    """'#rrggbb' (sRGB) -> RGBA lineal (multiplicado por k)."""
    h = hexs.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return (srgb2lin(r) * k, srgb2lin(g) * k, srgb2lin(b) * k, 1.0)

def scale_col(c, k):
    return (c[0] * k, c[1] * k, c[2] * k, 1.0)

# ------------------------------------------------------------------ piezas (islas) -> atributos
def islands(me):
    bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bm.verts.ensure_lookup_table()
    seen = set(); res = []
    for f in bm.faces:
        if f.index in seen: continue
        st = [f]; seen.add(f.index); grp = []
        while st:
            x = st.pop(); grp.append(x.index)
            for e in x.edges:
                for g in e.link_faces:
                    if g.index not in seen: seen.add(g.index); st.append(g)
        vs = {v.index for i in grp for v in bm.faces[i].verts}
        cos = [bm.verts[i].co.copy() for i in vs]
        mn = Vector([min(c[k] for c in cos) for k in range(3)]); mx = Vector([max(c[k] for c in cos) for k in range(3)])
        res.append({'faces': grp, 'c': (mn + mx) / 2, 'd': mx - mn, 'n': len(grp)})
    bm.free()
    return res

def tag_pieces(obj, colfn=None, seed=0):
    """Atributos por pieza suelta: 'pieza' (color: 3 aleatorios), 'pieza_c' (centro), 'pieza_r' (radio XY),
    y si colfn: 'color_pieza' = colfn(indice, isla) (RGBA lineal). Exportables como atributos/colores de vértice."""
    me = obj.data
    isl = islands(me)
    rnd = random.Random(hash(obj.name) % 100000 + seed)
    for nm in ('pieza', 'pieza_c', 'pieza_r', 'color_pieza'):
        if nm in me.attributes: me.attributes.remove(me.attributes[nm])
    a_p = me.attributes.new('pieza', 'FLOAT_COLOR', 'CORNER')
    a_c = me.attributes.new('pieza_c', 'FLOAT_VECTOR', 'FACE')
    a_r = me.attributes.new('pieza_r', 'FLOAT', 'FACE')
    a_k = me.attributes.new('color_pieza', 'FLOAT_COLOR', 'CORNER') if colfn else None
    for i, s in enumerate(isl):
        r3 = (rnd.random(), rnd.random(), rnd.random(), 1.0)
        rad = max(s['d'].x, s['d'].y) / 2
        kc = colfn(i, s) if colfn else None
        for fi in s['faces']:
            a_c.data[fi].vector = s['c']; a_r.data[fi].value = rad
            p = me.polygons[fi]
            for li in p.loop_indices:
                a_p.data[li].color = r3
                if a_k: a_k.data[li].color = kc
    return isl

# ------------------------------------------------------------------ constructor de nodos
ALIAS = {'Fac': 'Factor', 'Factor': 'Fac'}

class MB:
    def __init__(self, name, thin=False, bake='color,rough,normal'):
        m = bpy.data.materials.get(name)
        if m: bpy.data.materials.remove(m)
        m = bpy.data.materials.new(name)
        try: m.use_nodes = True
        except Exception: pass
        self.m = m; self.nt = m.node_tree; self.N = self.nt.nodes; self.L = self.nt.links
        for n in list(self.N): self.N.remove(n)
        self.out = self.N.new('ShaderNodeOutputMaterial')
        self._tc = None
        m['doble_cara'] = bool(thin); m['hornear'] = bake
        m.use_backface_culling = not thin     # GLB: doubleSided = not use_backface_culling
        try: m.displacement_method = 'BUMP'
        except Exception: pass

    # sockets
    @staticmethod
    def I(node, name):
        c = [s for s in node.inputs if s.name == name] or [s for s in node.inputs if s.name == ALIAS.get(name)]
        for s in c:
            if s.enabled: return s
        return c[0] if c else None
    @staticmethod
    def O(node, name):
        c = [s for s in node.outputs if s.name == name] or [s for s in node.outputs if s.name == ALIAS.get(name)]
        for s in c:
            if s.enabled: return s
        return c[0] if c else None

    def set(self, node, name, v):
        s = self.I(node, name) if isinstance(name, str) else node.inputs[name]
        if s is None:
            print('  [aviso] sin entrada', name, 'en', node.bl_idname); return
        if isinstance(v, bpy.types.NodeSocket):
            self.L.new(v, s)
        else:
            if isinstance(v, (tuple, list)) and len(v) == 3 and s.type == 'RGBA': v = (*v, 1.0)
            try: s.default_value = v
            except Exception:
                try: s.default_value = (v, v, v, 1.0) if s.type == 'RGBA' else v
                except Exception as e: print('  [aviso]', name, e)

    def node(self, typ, ins=None, **props):
        n = self.N.new(typ)
        for k, v in props.items(): setattr(n, k, v)
        for k, v in (ins or {}).items(): self.set(n, k, v)
        return n

    # básicos
    def co(self):
        if not self._tc: self._tc = self.N.new('ShaderNodeTexCoord')
        return self.O(self._tc, 'Object')
    def mapv(self, v=None, scale=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0)):
        n = self.node('ShaderNodeMapping', {'Vector': v or self.co(), 'Scale': scale, 'Location': loc, 'Rotation': rot})
        return n.outputs[0]
    def noise(self, v=None, scale=5, detail=4, rough=0.5, dist=0.0, out='Fac', dim='3D', lac=2.0):
        n = self.node('ShaderNodeTexNoise', {'Vector': v or self.co(), 'Scale': scale, 'Detail': detail,
                                             'Roughness': rough, 'Distortion': dist, 'Lacunarity': lac}, noise_dimensions=dim)
        return self.O(n, out)
    def voronoi(self, v=None, scale=5, feature='F1', rnd=1.0, out='Distance', dist='EUCLIDEAN'):
        n = self.node('ShaderNodeTexVoronoi', {'Vector': v or self.co(), 'Scale': scale, 'Randomness': rnd},
                      feature=feature, distance=dist)
        return self.O(n, out)
    def wave(self, v=None, kind='BANDS', direction='X', scale=5, dist=0, detail=2, dscale=1, droughness=0.5, phase=0, profile='SIN'):
        n = self.node('ShaderNodeTexWave', {'Vector': v or self.co(), 'Scale': scale, 'Distortion': dist, 'Detail': detail,
                                            'Detail Scale': dscale, 'Detail Roughness': droughness, 'Phase Offset': phase},
                      wave_type=kind, wave_profile=profile)
        if kind == 'BANDS': n.bands_direction = direction
        else: n.rings_direction = direction
        return self.O(n, 'Fac')
    def math(self, op, a, b=0.0, c=0.0, clamp=False):
        n = self.node('ShaderNodeMath', operation=op, use_clamp=clamp)
        self.set(n, 0, a); self.set(n, 1, b)
        if len(n.inputs) > 2: self.set(n, 2, c)
        return n.outputs[0]
    def vmath(self, op, a, b=(0, 0, 0), out=0):
        n = self.node('ShaderNodeVectorMath', operation=op)
        self.set(n, 0, a); self.set(n, 1, b)
        return n.outputs[out]
    def mr(self, x, a=0.0, b=1.0, c=0.0, d=1.0, clamp=True, interp='LINEAR'):
        n = self.node('ShaderNodeMapRange', {'Value': x, 'From Min': a, 'From Max': b, 'To Min': c, 'To Max': d},
                      clamp=clamp, interpolation_type=interp)
        return self.O(n, 'Result')
    def ramp(self, x, stops, interp='LINEAR'):
        n = self.node('ShaderNodeValToRGB', {'Fac': x})
        cr = n.color_ramp; cr.interpolation = interp
        while len(cr.elements) < len(stops): cr.elements.new(0.5)
        for e, (p, c) in zip(cr.elements, stops):
            e.position = p; e.color = c if len(c) == 4 else (*c, 1)
        return self.O(n, 'Color')
    def mixc(self, f, a, b, blend='MIX', clamp=True):
        n = self.node('ShaderNodeMix', data_type='RGBA', blend_type=blend, clamp_result=clamp)
        self.set(n, 'Factor', f); self.set(n, 'A', a); self.set(n, 'B', b)
        return self.O(n, 'Result')
    def mixf(self, f, a, b):
        n = self.node('ShaderNodeMix', data_type='FLOAT')
        self.set(n, 'Factor', f); self.set(n, 'A', a); self.set(n, 'B', b)
        return self.O(n, 'Result')
    def sep(self, v):
        n = self.node('ShaderNodeSeparateXYZ', {'Vector': v}); return n.outputs
    def sepc(self, c):
        n = self.node('ShaderNodeSeparateColor', {'Color': c}); return n.outputs
    def hsv(self, c, h=0.5, s=1.0, v=1.0, fac=1.0):
        n = self.node('ShaderNodeHueSaturation', {'Color': c, 'Hue': h, 'Saturation': s, 'Value': v, 'Fac': fac})
        return self.O(n, 'Color')
    def attr(self, name, out='Color'):
        n = self.node('ShaderNodeAttribute', attribute_name=name, attribute_type='GEOMETRY')
        return self.O(n, out)
    def geo(self, out):
        if not hasattr(self, '_geo'): self._geo = self.N.new('ShaderNodeNewGeometry')
        return self.O(self._geo, out)
    def bump(self, h, strength=0.2, distance=0.002, normal=None, invert=False):
        n = self.node('ShaderNodeBump', {'Height': h, 'Strength': strength, 'Distance': distance}, invert=invert)
        if normal is not None: self.set(n, 'Normal', normal)
        return self.O(n, 'Normal')
    def edge_mask(self, radius=0.004, lo=0.02, hi=0.25):
        """1 en aristas biseladas (Bevel vs normal real). Solo Cycles -> hornear."""
        bv = self.node('ShaderNodeBevel', {'Radius': radius}, samples=6)
        d = self.vmath('DOT_PRODUCT', self.O(bv, 'Normal'), self.geo('Normal'), out='Value')
        return self.mr(self.math('SUBTRACT', 1.0, d), lo, hi, 0, 1)
    def ao(self, distance=0.02, inside=False, out='AO'):
        n = self.node('ShaderNodeAmbientOcclusion', {'Distance': distance}, only_local=True, inside=inside, samples=8)
        return self.O(n, out)
    def mul(self, a, b): return self.math('MULTIPLY', a, b)
    def add(self, a, b): return self.math('ADD', a, b)

    # shaders
    def principled(self, **kw):
        n = self.N.new('ShaderNodeBsdfPrincipled')
        names = {'base': 'Base Color', 'rough': 'Roughness', 'metal': 'Metallic', 'ior': 'IOR', 'alpha': 'Alpha',
                 'normal': 'Normal', 'sss': 'Subsurface Weight', 'sss_r': 'Subsurface Radius', 'sss_s': 'Subsurface Scale',
                 'spec': 'Specular IOR Level', 'aniso': 'Anisotropic', 'aniso_rot': 'Anisotropic Rotation',
                 'trans': 'Transmission Weight', 'coat': 'Coat Weight', 'coat_r': 'Coat Roughness', 'coat_n': 'Coat Normal',
                 'coat_tint': 'Coat Tint', 'sheen': 'Sheen Weight', 'sheen_r': 'Sheen Roughness', 'sheen_t': 'Sheen Tint',
                 'emit': 'Emission Color', 'emit_s': 'Emission Strength', 'diff_r': 'Diffuse Roughness', 'thin': 'Thin Wall'}
        for k, v in kw.items(): self.set(n, names.get(k, k), v)
        return n
    def translucent(self, color):
        return self.node('ShaderNodeBsdfTranslucent', {'Color': color})
    def mixsh(self, f, a, b):
        n = self.node('ShaderNodeMixShader')
        self.set(n, 0, f); self.L.new(a.outputs[0], n.inputs[1]); self.L.new(b.outputs[0], n.inputs[2])
        return n
    def finish(self, sh):
        self.L.new(sh.outputs[0], self.out.inputs['Surface'])
        return self.m


# ------------------------------------------------------------------ recetas
def pintura(name, col, rough=0.82, mott=0.05, gotele=0.0, grime_z=None, k_grime=0.0):
    """Pintura plástica: microvariación de rodillo, manchas suaves, gotelé opcional."""
    b = MB(name, bake='color,rough,normal')
    lo = scale_col(col, 1 - mott); hi = scale_col(col, 1 + mott * 0.5)
    n1 = b.noise(scale=0.9, detail=6, rough=0.55)
    n2 = b.noise(scale=7, detail=3)
    t = b.mr(b.add(b.mul(n1, 0.7), b.mul(n2, 0.3)), 0.3, 0.7)
    c = b.mixc(t, lo, hi)
    if grime_z is not None:   # suciedad baja (fachadas, zócalos)
        z = b.sep(b.co())[2]
        g = b.mr(z, grime_z[0], grime_z[1], k_grime, 0)
        c = b.mixc(b.mul(g, b.noise(scale=3, detail=5)), c, scale_col(col, 0.55), blend='MULTIPLY')
    r = b.mr(n2, 0, 1, rough - 0.05, rough + 0.05)
    h = b.noise(scale=420, detail=2)
    nrm = b.bump(h, 0.05, 0.002)
    if gotele:
        g = b.voronoi(scale=90, feature='SMOOTH_F1', out='Distance')
        nrm = b.bump(b.math('POWER', b.math('SUBTRACT', 1, g, clamp=True), 3), gotele, 0.003, normal=nrm)
    return b.finish(b.principled(base=c, rough=r, normal=nrm, spec=0.4))

def madera(name, light, dark, axis='X', ring=6.0, rough=0.5, varnish=0.25, wear=0.0, plank_attr=False, seed=0.0, tint_var=0.06):
    """Madera: anillos (wave RINGS alrededor del eje de veta) + fibras estiradas + variación por tabla.
    wear>0: bordes gastados más claros y mates (Bevel, hornear)."""
    b = MB(name)
    ax = 'XYZ'.index(axis)
    s = [3.2, 3.2, 3.2]; s[ax] = 0.25
    loc = (seed * 3.1 + 11.3, seed * 1.7 - 7.9, seed * 2.3 + 5.1)
    v = b.mapv(scale=s, loc=loc)
    if plank_attr:
        rnd = b.sepc(b.attr('pieza'))
        v = b.vmath('ADD', v, b.node('ShaderNodeCombineXYZ', {'X': b.mul(rnd[0], 40), 'Y': b.mul(rnd[1], 40), 'Z': b.mul(rnd[2], 40)}).outputs[0])
    dist = b.noise(v, scale=0.8, detail=3, out='Color')
    vd = b.node('ShaderNodeVectorMath', operation='SCALE'); b.set(vd, 0, dist); vd.inputs['Scale'].default_value = 0.35
    vv = b.vmath('ADD', v, vd.outputs[0])
    rings = b.wave(vv, 'RINGS', axis, scale=ring, dist=7.0, detail=4, dscale=1.2, droughness=0.6)
    sf = [1.0, 1.0, 1.0]; sf[ax] = 0.02
    fib = b.noise(b.mapv(v, scale=(sf[0] * 30, sf[1] * 30, sf[2] * 30)), scale=6, detail=2)
    fib2 = b.noise(b.mapv(v, scale=(sf[0] * 120, sf[1] * 120, sf[2] * 120)), scale=8, detail=1)
    t = b.mr(b.add(b.mul(b.math('POWER', rings, 2.5), 0.38), b.add(b.mul(fib, 0.4), b.mul(fib2, 0.22))), 0.1, 0.95)
    c = b.ramp(t, [(0.0, light), (0.45, b_mix(light, dark, 0.25)), (0.8, b_mix(light, dark, 0.6)), (1.0, dark)])
    big = b.noise(scale=0.7, detail=2)
    c = b.mixc(b.mr(big, 0.3, 0.7, 0, tint_var * 4), c, scale_col(dark, 0.85), blend='MULTIPLY')
    if plank_attr:
        rnd = b.sepc(b.attr('pieza'))
        c = b.hsv(c, b.mr(rnd[0], 0, 1, 0.488, 0.512), 1.0, b.mr(rnd[1], 0, 1, 0.85, 1.12))
    r = b.mr(t, 0, 1, rough - 0.08, rough + 0.1)
    nrm = b.bump(b.add(b.mul(fib2, 0.4), b.mul(t, 0.6)), 0.12, 0.0015)
    if wear > 0:
        e = b.mul(b.edge_mask(0.006, 0.03, 0.3), b.mr(b.noise(scale=25, detail=4), 0.35, 0.65))
        e = b.mul(e, wear)
        c = b.mixc(e, c, scale_col(light, 1.25))
        r = b.mixf(e, r, 0.75)
    return b.finish(b.principled(base=c, rough=r, normal=nrm, coat=varnish, coat_r=0.25, spec=0.5))

def b_mix(a, c, t):
    return tuple(a[i] * (1 - t) + c[i] * t for i in range(3)) + (1.0,)

def lacado(name, col, rough=0.32, coat=0.45, wear=0.35, under=None, var=0.04):
    """Laca/esmalte de mueble: variación suave, piel de naranja, bordes gastados con la imprimación."""
    b = MB(name)
    n = b.noise(scale=1.5, detail=5)
    c = b.mixc(b.mr(n, 0.3, 0.7), scale_col(col, 1 - var), scale_col(col, 1 + var * 0.6))
    r = b.mr(b.noise(scale=6, detail=3), 0, 1, rough - 0.06, rough + 0.08)
    peel = b.noise(scale=500, detail=1)
    nrm = b.bump(peel, 0.025, 0.001)
    if wear > 0:
        e = b.mul(b.edge_mask(0.005, 0.03, 0.3), b.mr(b.noise(scale=30, detail=5), 0.45, 0.62))
        e = b.mul(e, wear)
        c = b.mixc(e, c, under or H('#e9dcc3'))
        r = b.mixf(e, r, 0.6)
    # suciedad de uso (huellas) muy leve
    sm = b.mr(b.noise(scale=14, detail=6), 0.55, 0.75, 0, 0.06)
    r = b.add(r, sm)
    return b.finish(b.principled(base=c, rough=r, normal=nrm, coat=coat, coat_r=0.1, spec=0.5))

def ceramica(name, col=None, rough=0.1, colattr=False, rim=None, speck=0.0, sss=0.04):
    """Cerámica vidriada: base (o color por pieza), vidriado brillante, motas y filete opcional (rim=(r0,r1,color))."""
    b = MB(name)
    c = b.attr('color_pieza') if colattr else col
    if speck:
        v = b.voronoi(scale=220, feature='F1', out='Distance')
        c = b.mixc(b.mul(b.mr(v, 0.0, 0.08, 1, 0), speck), c, scale_col(H('#5a4a3a'), 1.0))
    if rim:
        pc = b.attr('pieza_c', 'Vector'); pr = b.attr('pieza_r', 'Fac')
        pos = b.geo('Position')
        dx = b.vmath('SUBTRACT', pos, pc)
        dxy = b.vmath('MULTIPLY', dx, (1, 1, 0))
        rr = b.math('DIVIDE', b.vmath('LENGTH', dxy, out='Value'), pr)
        band = b.mul(b.math('GREATER_THAN', rr, rim[0]), b.math('LESS_THAN', rr, rim[1]))
        c = b.mixc(band, c, rim[2])
    var = b.mr(b.noise(scale=3, detail=4), 0.3, 0.7, 0.96, 1.03)
    c = b.hsv(c, 0.5, 1.0, var)
    wob = b.noise(scale=18, detail=2)
    nrm = b.bump(wob, 0.04, 0.002)
    return b.finish(b.principled(base=c, rough=rough, coat=0.6, coat_r=0.03, sss=sss, sss_r=(0.6, 0.5, 0.4),
                                 sss_s=0.003, normal=nrm, spec=0.5))

def metal(name, col, rough=0.25, brushed=None, smudge=0.08, aniso=0.0):
    """Metal: brushed='X'/'Y'/'Z' = cepillado (rugosidad estirada + anisotropía)."""
    b = MB(name, bake='color,rough,metal,normal')
    if brushed:
        ax = 'XYZ'.index(brushed); s = [400.0] * 3; s[ax] = 2.0
        st = b.noise(b.mapv(scale=s), scale=1.0, detail=4)
        r = b.mr(st, 0.2, 0.8, rough - 0.07, rough + 0.07)
        aniso = aniso or 0.6
        nrm = b.bump(st, 0.03, 0.0005)
    else:
        r = rough; nrm = None
    sm = b.mr(b.noise(scale=9, detail=6), 0.5, 0.8, 0, smudge)
    r = b.add(r, sm)
    cv = b.mr(b.noise(scale=4, detail=3), 0.3, 0.7, 0.92, 1.04)
    c = b.hsv(col, 0.5, 1.0, cv)
    kw = dict(base=c, metal=1.0, rough=r, aniso=aniso)
    if nrm is not None: kw['normal'] = nrm
    return b.finish(b.principled(**kw))

def vidrio(name, tint=(0.96, 0.98, 0.97), rough=0.0, ior=1.5, shadow_tint=None, dirt=0.0, thin=False, camera_only=False):
    """Vidrio real (transmisión). Rayos de sombra: transparente tintado (el sol pasa sin cáusticas)."""
    b = MB(name, thin=thin, bake='-(transmission, sin hornear)')
    r = rough
    if dirt:
        r = b.mr(b.noise(scale=6, detail=6), 0.55, 0.85, rough, rough + dirt)
    g = b.principled(base=tint, trans=1.0, ior=ior, rough=r, spec=0.5)
    if thin:
        b.set(g, 'Thin Wall', True)
    tr = b.node('ShaderNodeBsdfTransparent', {'Color': shadow_tint or tint})
    lp = b.node('ShaderNodeLightPath')
    if camera_only:
        k = b.math('SUBTRACT', 1.0, b.O(lp, 'Is Camera Ray'))
        k = b.math('MAXIMUM', k, b.O(lp, 'Is Shadow Ray'))
        sh = b.mixsh(k, g, tr)
    else:
        sh = b.mixsh(b.O(lp, 'Is Shadow Ray'), g, tr)
    return b.finish(sh)

def tela(name, col, weave=900, rough=0.85, sheen=0.5, transl=0.15, colsock=None, bumpk=0.25, fuzz=True):
    """Tela: trama (bandas X/Y/Z), pelusa, sheen y translucidez (superficie fina = doble cara)."""
    b = MB(name, thin=True)
    c = colsock(b) if colsock else col
    w1 = b.wave(kind='BANDS', direction='X', scale=weave, profile='SIN')
    w2 = b.wave(kind='BANDS', direction='Y', scale=weave, profile='SIN')
    w3 = b.wave(kind='BANDS', direction='Z', scale=weave, profile='SIN')
    tr = b.mul(b.add(w1, b.add(w2, w3)), 0.333)
    fz = b.noise(scale=150, detail=6)
    h = b.add(b.mul(tr, 0.7), b.mul(fz, 0.3))
    nrm = b.bump(h, bumpk, 0.0008)
    cv = b.mr(b.add(b.mul(tr, 0.5), b.mul(b.noise(scale=2, detail=4), 0.5)), 0.2, 0.8, 0.9, 1.05)
    c = b.hsv(c, 0.5, 1.0, cv)
    p = b.principled(base=c, rough=rough, sheen=sheen, sheen_r=0.4, sheen_t=(1, 1, 1, 1), normal=nrm, spec=0.3)
    if transl > 0:
        t = b.translucent(c)
        return b.finish(b.mixsh(transl, p, t))
    return b.finish(p)

def vichy(b, c1, c2, period=0.03, axes=(1, 2)):
    """Cuadros vichy: color = mezcla de bandas en dos ejes (c1 claro, c2 color)."""
    v = b.co(); s = b.sep(v)
    def band(i):
        return b.math('LESS_THAN', b.math('FRACT', b.math('DIVIDE', s[i], period)), 0.5)
    a = band(axes[0]); bb = band(axes[1])
    k = b.mul(b.add(a, bb), 0.5)      # 0, 0.5, 1
    return b.ramp(k, [(0.0, c1), (0.49, c1), (0.5, b_mix(c1, c2, 0.55)), (0.99, b_mix(c1, c2, 0.55)), (1.0, c2)])

def papel(name, col=None, colattr=False, rough=0.7, transl=0.2, doodle=False):
    b = MB(name, thin=True)
    c = b.attr('color_pieza') if colattr else col
    fib = b.noise(scale=200, detail=4)
    c = b.hsv(c, 0.5, 1.0, b.mr(fib, 0, 1, 0.95, 1.02))
    if doodle:   # garabatos de cera
        rnd = b.sepc(b.attr('pieza'))
        w = b.wave(kind='BANDS', direction='Z', scale=22, dist=14, detail=3, dscale=1.2)
        m1 = b.mr(w, 0.86, 0.9, 0, 1)
        w2 = b.wave(b.mapv(scale=(1, 1, 1), loc=(3, 1, 0)), kind='RINGS', direction='SPHERICAL', scale=14, dist=8, detail=2)
        m2 = b.mr(w2, 0.9, 0.94, 0, 1)
        cray = b.ramp(rnd[0], [(0.0, H('#d63a2f')), (0.33, H('#2f6fd6')), (0.66, H('#2a9a44')), (1.0, H('#e3a21a'))], interp='CONSTANT')
        cray2 = b.ramp(rnd[1], [(0.0, H('#e3a21a')), (0.5, H('#8a3fc2')), (1.0, H('#d63a2f'))], interp='CONSTANT')
        c = b.mixc(b.mul(m1, b.mr(b.noise(scale=60, detail=2), 0.3, 0.6, 0.5, 1)), c, cray)
        c = b.mixc(m2, c, cray2)
    nrm = b.bump(fib, 0.08, 0.0005)
    p = b.principled(base=c, rough=rough, normal=nrm, spec=0.35)
    if transl > 0:
        return b.finish(b.mixsh(transl, p, b.translucent(c)))
    return b.finish(p)

def hoja(name, c1, c2, transl=0.35, rough=0.45, coat=0.2, veins=0.0, piece_var=True, edge_yellow=0.0):
    """Hojas: verde con variación por hoja, translucidez cálida a contraluz, brillo ceroso."""
    b = MB(name, thin=True)
    t = b.noise(scale=12, detail=4)
    if piece_var:
        rnd = b.sepc(b.attr('pieza'))
        t = b.add(b.mul(t, 0.5), b.mul(rnd[0], 0.5))
    c = b.mixc(b.mr(t, 0.2, 0.8), c1, c2)
    if veins:
        w = b.wave(kind='BANDS', direction='Z', scale=60, dist=2, detail=1)
        c = b.mixc(b.mul(b.mr(w, 0.92, 1.0, 0, 1), veins), c, b_mix(c2, (0.9, 0.95, 0.5), 0.3))
    if piece_var:
        c = b.hsv(c, b.mr(rnd[1], 0, 1, 0.49, 0.515), 1.0, b.mr(rnd[2], 0, 1, 0.85, 1.1))
    nrm = b.bump(b.noise(scale=80, detail=3), 0.08, 0.001)
    p = b.principled(base=c, rough=rough, coat=coat, coat_r=0.25, normal=nrm, spec=0.5, sheen=0.15)
    tc = b.hsv(c, 0.52, 1.25, 1.6)   # luz que atraviesa: más amarilla y clara
    return b.finish(b.mixsh(transl, p, b.translucent(tc)))

def plastico(name, col=None, colattr=False, rough=0.35, sss=0.0, coat=0.0):
    b = MB(name)
    c = b.attr('color_pieza') if colattr else col
    r = b.mr(b.noise(scale=10, detail=4), 0, 1, rough - 0.05, rough + 0.06)
    nrm = b.bump(b.noise(scale=300, detail=1), 0.02, 0.0005)
    return b.finish(b.principled(base=c, rough=r, sss=sss, sss_r=(1, 0.8, 0.6), sss_s=0.01, coat=coat, coat_r=0.05, normal=nrm))

def baldosa(name, col, var=0.07, rough=0.32, wear=0.15):
    """Baldosa de gres: variación por pieza (atributo), moteado, desgaste de paso, micro-rayado."""
    b = MB(name)
    rnd = b.sepc(b.attr('pieza'))
    n = b.noise(scale=14, detail=6, rough=0.6)
    sp = b.voronoi(scale=160, out='Distance')
    c = b.mixc(b.mr(n, 0.3, 0.7), scale_col(col, 0.95), scale_col(col, 1.04))
    c = b.mixc(b.mul(b.mr(sp, 0, 0.12, 1, 0), 0.35), c, scale_col(col, 0.8))
    c = b.hsv(c, b.mr(rnd[0], 0, 1, 0.492, 0.508), b.mr(rnd[2], 0, 1, 0.94, 1.06), b.mr(rnd[1], 0, 1, 1 - var, 1 + var * 0.5))
    # desgaste/suciedad a gran escala (más paso cerca de la encimera y de la mesa)
    g = b.mr(b.noise(scale=0.8, detail=5), 0.45, 0.7, 0, wear)
    c = b.mixc(g, c, scale_col(col, 0.78))
    scratch = b.noise(b.mapv(scale=(1, 60, 1), rot=(0, 0, 0.6)), scale=8, detail=2)
    r = b.add(b.mr(n, 0, 1, rough - 0.05, rough + 0.05), b.add(b.mul(g, 0.6), b.mr(scratch, 0.6, 0.75, 0, 0.12)))
    nrm = b.bump(b.add(b.mul(b.noise(scale=4, detail=2), 0.5), b.mul(b.noise(scale=400, detail=1), 0.1)), 0.05, 0.002)
    return b.finish(b.principled(base=c, rough=r, normal=nrm, spec=0.5))

def azulejo(name, col, var=0.04, rough=0.06):
    b = MB(name)
    rnd = b.sepc(b.attr('pieza'))
    n = b.noise(scale=25, detail=4)
    c = b.mixc(b.mr(n, 0.3, 0.7), scale_col(col, 0.97), scale_col(col, 1.02))
    c = b.hsv(c, b.mr(rnd[0], 0, 1, 0.494, 0.506), b.mr(rnd[2], 0, 1, 0.9, 1.1), b.mr(rnd[1], 0, 1, 1 - var, 1 + var * 0.4))
    # vidriado ondulado diferente en cada pieza (reflejos que "bailan")
    vv = b.vmath('ADD', b.co(), b.vmath('MULTIPLY', b.attr('pieza', 'Vector'), (7, 7, 7)))
    wob = b.noise(vv, scale=9, detail=2)
    nrm = b.bump(wob, 0.12, 0.002)
    r = b.mr(b.noise(scale=30, detail=3), 0, 1, rough, rough + 0.06)
    return b.finish(b.principled(base=c, rough=r, coat=0.7, coat_r=0.02, normal=nrm, spec=0.5))

def junta(name, col, rough=0.92):
    b = MB(name)
    n = b.noise(scale=40, detail=6)
    c = b.mixc(b.mr(n, 0.3, 0.75), scale_col(col, 1.08), scale_col(col, 0.72))
    nrm = b.bump(b.noise(scale=500, detail=2), 0.3, 0.001)
    return b.finish(b.principled(base=c, rough=rough, normal=nrm, spec=0.3))

def piedra(name, col, specks=(('#6b645c', 0.25), ('#fbf8f2', 0.2)), rough=0.28, coat=0.3, veins=0.0, scale=140):
    """Piedra / encimera de cuarzo: motas voronoi de dos colores, vetas suaves opcionales."""
    b = MB(name)
    n = b.noise(scale=3, detail=6)
    c = b.mixc(b.mr(n, 0.3, 0.7), scale_col(H(col), 0.96), scale_col(H(col), 1.03))
    for i, (sc, amt) in enumerate(specks):
        v = b.voronoi(b.mapv(loc=(i * 3.3, i * 1.1, 0)), scale=scale * (1 + i * 0.6), out='Distance')
        c = b.mixc(b.mul(b.mr(v, 0.0, 0.13, 1, 0), amt), c, H(sc))
    if veins:
        w = b.wave(kind='BANDS', direction='X', scale=2.5, dist=12, detail=8, dscale=2)
        c = b.mixc(b.mul(b.mr(w, 0.0, 0.08, 1, 0), veins), c, H('#9a958c'))
    r = b.mr(b.noise(scale=8, detail=4), 0, 1, rough - 0.06, rough + 0.08)
    nrm = b.bump(b.noise(scale=300, detail=2), 0.03, 0.001)
    return b.finish(b.principled(base=c, rough=r, coat=coat, coat_r=0.08, normal=nrm, spec=0.5))

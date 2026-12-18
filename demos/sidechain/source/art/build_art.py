# Sidechain art: every model is built and rendered here, headless.
#   blender -b -P art/build_art.py -- <out_dir> [only_name ...]
# Cycles, transparent film, shadow catcher, so each sprite carries its own soft shadow.

import bpy, math, sys, os, random
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = os.path.abspath(argv[0] if argv else "out")
ONLY = set(argv[1:])
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "..", "assets")
os.makedirs(OUT, exist_ok=True)

TAU = math.tau


# ------------------------------------------------------------------ scene helpers

def reset(samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = False
    sc.cycles.max_bounces = 8
    sc.cycles.transparent_max_bounces = 8
    sc.cycles.filter_width = 1.2
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.compression = 90
    try:
        sc.view_settings.view_transform = "AgX"
        sc.view_settings.look = "AgX - Punchy"
        sc.view_settings.exposure = -0.35
    except Exception:
        sc.view_settings.view_transform = "Filmic"
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    # dim warm studio: gives glossy things something to reflect
    tex = w.node_tree.nodes.new("ShaderNodeTexGradient")
    tex.gradient_type = "SPHERICAL"
    mapn = w.node_tree.nodes.new("ShaderNodeMapping")
    coord = w.node_tree.nodes.new("ShaderNodeTexCoord")
    ramp = w.node_tree.nodes.new("ShaderNodeValToRGB")
    w.node_tree.links.new(coord.outputs["Generated"], mapn.inputs["Vector"])
    sep = w.node_tree.nodes.new("ShaderNodeSeparateXYZ")
    w.node_tree.links.new(coord.outputs["Normal"], sep.inputs[0])
    w.node_tree.links.new(sep.outputs["Z"], ramp.inputs["Fac"])
    ramp.color_ramp.elements[0].position = 0.45
    ramp.color_ramp.elements[0].color = (0.004, 0.0035, 0.003, 1)
    ramp.color_ramp.elements[1].position = 1.0
    ramp.color_ramp.elements[1].color = (0.09, 0.075, 0.06, 1)
    w.node_tree.links.new(ramp.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 4.0
    return sc


def mat(name, color, metal=0.0, rough=0.4, emit=None, emit_str=0.0, trans=0.0, ior=1.45,
        coat=0.0, aniso=0.0, sss=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rough
    p.inputs["IOR"].default_value = ior
    p.inputs["Transmission Weight"].default_value = trans
    p.inputs["Coat Weight"].default_value = coat
    p.inputs["Anisotropic"].default_value = aniso
    p.inputs["Subsurface Weight"].default_value = sss
    p.inputs["Alpha"].default_value = alpha
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = emit_str
    return m


def assign(obj, m):
    obj.data.materials.clear()
    obj.data.materials.append(m)
    return obj


def smooth(obj, bevel=0.0, segs=3, subsurf=0):
    for p in obj.data.polygons:
        p.use_smooth = True
    if bevel > 0:
        b = obj.modifiers.new("bev", "BEVEL")
        b.width = bevel
        b.segments = segs
        b.limit_method = "ANGLE"
    if subsurf:
        s = obj.modifiers.new("sub", "SUBSURF")
        s.levels = subsurf
        s.render_levels = subsurf
    try:
        obj.data.shade_smooth()
    except Exception:
        pass
    return obj


def cube(size, loc=(0, 0, 0), rot=(0, 0, 0), name="c"):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.name = name
    return o


def cyl(r, depth, loc=(0, 0, 0), rot=(0, 0, 0), verts=64, name="cy"):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object
    o.name = name
    return o


def sphere(r, loc=(0, 0, 0), seg=48, name="s"):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg, ring_count=seg // 2)
    o = bpy.context.object
    o.name = name
    smooth(o)
    return o


def torus(R, r, loc=(0, 0, 0), rot=(0, 0, 0), name="t"):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot,
                                     major_segments=96, minor_segments=24)
    o = bpy.context.object
    o.name = name
    smooth(o)
    return o


def shadow_catcher(size=20):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    p = bpy.context.object
    p.is_shadow_catcher = True
    return p


def sun(rot=(math.radians(38), math.radians(-28), math.radians(20)), strength=2.6, angle=10,
        color=(1.0, 0.92, 0.82)):
    bpy.ops.object.light_add(type="SUN", rotation=rot)
    l = bpy.context.object
    l.data.energy = strength
    l.data.angle = math.radians(angle)
    l.data.color = color
    return l


def area(loc, target=(0, 0, 0), size=2.0, energy=60.0, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=loc)
    l = bpy.context.object
    l.data.size = size
    l.data.energy = energy
    l.data.color = color
    d = Vector(target) - Vector(loc)
    l.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return l


def studio_lights(scale=1.0):
    """Key from upper-left (screen), cool fill from the right, warm rim from behind."""
    sun()
    area((4 * scale, -1.5 * scale, 2.5 * scale), size=4 * scale, energy=90 * scale * scale, color=(0.75, 0.85, 1.0))
    area((-1 * scale, 4 * scale, 1.2 * scale), size=3 * scale, energy=120 * scale * scale, color=(1.0, 0.75, 0.45))


def cam_ortho(scale, tilt_deg=0.0, res=256, res_y=None, z=10.0):
    """Ortho camera. tilt 0 is straight down (screen up = +Y). Tilt leans back for a 3/4 view."""
    sc = bpy.context.scene
    t = math.radians(tilt_deg)
    loc = (0, -z * math.sin(t), z * math.cos(t))
    bpy.ops.object.camera_add(location=loc, rotation=(t, 0, 0))
    c = bpy.context.object
    c.data.type = "ORTHO"
    c.data.ortho_scale = scale
    c.data.clip_end = 100
    sc.camera = c
    sc.render.resolution_x = res
    sc.render.resolution_y = res_y or res
    sc.render.resolution_percentage = 100
    return c


def render(name):
    if ONLY and not any(name.startswith(o) for o in ONLY) and not any(o in ("gem","shard","icon") for o in ONLY):
        return
    sc = bpy.context.scene
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("rendered", name, flush=True)


def wanted(*names):
    return not ONLY or any(n in ONLY for n in names)


def text_obj(body, font_file, size, loc, rot_z=0.0, extrude=0.0, align="CENTER", m=None):
    bpy.ops.object.text_add(location=loc, rotation=(0, 0, rot_z))
    t = bpy.context.object
    t.data.body = body
    t.data.font = bpy.data.fonts.load(os.path.join(FONTS, font_file))
    t.data.size = size
    t.data.align_x = align
    t.data.align_y = "CENTER"
    t.data.extrude = extrude
    if m:
        t.data.materials.append(m)
    return t


# ------------------------------------------------------------------ the record (arena floor)

def record_material():
    m = bpy.data.materials.new("vinyl")
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (0.004, 0.0038, 0.0036, 1)
    p.inputs["Anisotropic"].default_value = 0.95
    p.inputs["Coat Weight"].default_value = 0.0
    tan = nt.nodes.new("ShaderNodeTangent")
    tan.direction_type = "RADIAL"
    tan.axis = "Z"
    nt.links.new(tan.outputs["Tangent"], p.inputs["Tangent"])
    # grooves: fine rings, with smooth gaps between "tracks"
    coord = nt.nodes.new("ShaderNodeTexCoord")
    grooves = nt.nodes.new("ShaderNodeTexWave")
    grooves.wave_type = "RINGS"
    grooves.rings_direction = "SPHERICAL"
    grooves.inputs["Scale"].default_value = 420.0
    grooves.inputs["Distortion"].default_value = 0.0
    grooves.inputs["Detail"].default_value = 0.0
    nt.links.new(coord.outputs["Object"], grooves.inputs["Vector"])
    # distance from centre, for the track gaps and the dead wax
    vl = nt.nodes.new("ShaderNodeVectorMath")
    vl.operation = "LENGTH"
    nt.links.new(coord.outputs["Object"], vl.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "LINEAR"
    els = ramp.color_ramp.elements
    els[0].position = 0.0
    els[0].color = (0, 0, 0, 1)
    els[1].position = 1.0
    els[1].color = (0, 0, 0, 1)
    def stop(pos, v):
        e = els.new(pos)
        e.color = (v, v, v, 1)
    stop(0.395, 0.0)
    stop(0.41, 1.0)
    for g in (0.53, 0.665, 0.80):
        stop(g - 0.012, 1.0)
        stop(g - 0.004, 0.0)
        stop(g + 0.004, 0.0)
        stop(g + 0.012, 1.0)
    stop(0.955, 1.0)
    stop(0.965, 0.0)
    nt.links.new(vl.outputs["Value"], ramp.inputs["Fac"])
    mul = nt.nodes.new("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    nt.links.new(grooves.outputs["Fac"], mul.inputs[0])
    nt.links.new(ramp.outputs["Color"], mul.inputs[1])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.08
    bump.inputs["Distance"].default_value = 0.002
    nt.links.new(mul.outputs["Value"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    # groove areas slightly rougher than the dead wax and gaps
    rmix = nt.nodes.new("ShaderNodeMapRange")
    rmix.inputs["To Min"].default_value = 0.16
    rmix.inputs["To Max"].default_value = 0.3
    nt.links.new(ramp.outputs["Color"], rmix.inputs["Value"])
    nt.links.new(rmix.outputs["Result"], p.inputs["Roughness"])
    return m


def build_record(label=True):
    rec = cyl(1.0, 0.02, loc=(0, 0, 0.01), verts=256, name="record")
    smooth(rec, bevel=0.006, segs=3)
    assign(rec, record_material())
    # raised rim and label step, like a pressed record
    rim = torus(0.995, 0.008, loc=(0, 0, 0.018))
    assign(rim, rec.data.materials[0])
    if label:
        build_label(z=0.0205)
    return rec


def build_label(z=0.0205, r=0.33):
    lab = cyl(r, 0.002, loc=(0, 0, z), verts=192, name="label")
    m = bpy.data.materials.new("paper")
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Roughness"].default_value = 0.78
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 220
    noise.inputs["Detail"].default_value = 8
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.62, 0.36, 0.10, 1)
    ramp.color_ramp.elements[1].color = (0.80, 0.50, 0.17, 1)
    ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[1].position = 0.65
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], p.inputs["Base Color"])
    b = nt.nodes.new("ShaderNodeBump")
    b.inputs["Strength"].default_value = 0.08
    nt.links.new(noise.outputs["Fac"], b.inputs["Height"])
    nt.links.new(b.outputs["Normal"], p.inputs["Normal"])
    assign(lab, m)
    ink = mat("ink", (0.05, 0.028, 0.012), rough=0.55)
    k = r / 0.33
    tz = z + 0.0012
    text_obj("Sidechain", "InstrumentSerif-Italic.ttf", 0.115 * k, (0, 0.105 * k, tz), m=ink)
    text_obj("Side A", "SpaceMono-Regular.ttf", 0.026 * k, (0, 0.225 * k, tz), m=ink)
    text_obj("Build the beat. The beat builds you.", "InstrumentSerif-Regular.ttf", 0.024 * k, (0, -0.075 * k, tz), m=ink)
    text_obj("33 1/3 rpm   Stereo", "SpaceMono-Regular.ttf", 0.019 * k, (0, -0.15 * k, tz), m=ink)
    text_obj("Mixed in Rust", "SpaceMono-Regular.ttf", 0.017 * k, (0, -0.2 * k, tz), m=ink)
    ring = torus(0.29 * k, 0.0016 * k, loc=(0, 0, tz))
    assign(ring, ink)
    ring2 = torus(0.045 * k, 0.0011 * k, loc=(0, 0, tz))
    assign(ring2, ink)
    hole = cyl(0.018 * k, 0.02, loc=(0, 0, z), name="hole")
    assign(hole, mat("hole", (0.0, 0.0, 0.0), rough=0.9))
    return lab


def art_record():
    if not wanted("record"):
        return
    reset(samples=32)
    bpy.context.scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.15
    build_record(label=False)
    hole = cyl(0.018, 0.05, loc=(0, 0, 0.01))
    assign(hole, mat("hole", (0, 0, 0), rough=0.9))
    # big soft key from the upper left and a cool kicker on the right: two bright wedges on the grooves
    area((-2.6, 1.9, 0.9), size=1.2, energy=1400, color=(1.0, 0.84, 0.64))
    area((2.6, -1.9, 0.9), size=1.0, energy=500, color=(0.7, 0.8, 1.0))
    cam_ortho(2.2, res=3072)
    render("record")


def art_label():
    if not wanted("label"):
        return
    reset(samples=96)
    build_label(z=0.0, r=0.33)
    sun(rot=(0, 0, 0), strength=2.6, angle=30)
    area((-1, 1, 2), size=2, energy=40)
    cam_ortho(0.67, res=1024)
    render("label")


# ------------------------------------------------------------------ title hero: a turntable

def art_title():
    if not wanted("title"):
        return
    reset(samples=128)
    sc = bpy.context.scene
    sc.render.film_transparent = False
    # table surface: dark walnut
    bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -0.32))
    table = bpy.context.object
    tm = bpy.data.materials.new("walnut")
    tm.use_nodes = True
    nt = tm.node_tree
    p = nt.nodes["Principled BSDF"]
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.inputs["Scale"].default_value = 1.2
    wave.inputs["Distortion"].default_value = 6
    wave.inputs["Detail"].default_value = 6
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.018, 0.009, 0.005, 1)
    ramp.color_ramp.elements[1].color = (0.06, 0.03, 0.015, 1)
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], p.inputs["Base Color"])
    p.inputs["Roughness"].default_value = 0.45
    assign(table, tm)
    # plinth
    plinth = cube((3.1, 2.4, 0.3), loc=(0.15, 0.0, -0.17), name="plinth")
    smooth(plinth, bevel=0.06, segs=6)
    assign(plinth, mat("plinth", (0.025, 0.022, 0.02), rough=0.28, coat=0.6))
    # top plate, brushed metal edge
    trim = cube((3.12, 2.42, 0.02), loc=(0.15, 0.0, -0.025), name="trim")
    smooth(trim, bevel=0.01)
    assign(trim, mat("alu", (0.55, 0.52, 0.48), metal=1.0, rough=0.32, aniso=0.6))
    # platter with strobe dots
    platter = cyl(1.07, 0.09, loc=(-0.3, 0, 0.02), verts=192, name="platter")
    smooth(platter, bevel=0.012)
    assign(platter, mat("platter", (0.7, 0.68, 0.64), metal=1.0, rough=0.22))
    dotm = mat("dots", (0.9, 0.88, 0.85), metal=1.0, rough=0.15)
    for i in range(120):
        a = i / 120 * TAU
        d = cube((0.012, 0.018, 0.012), loc=(-0.3 + 1.071 * math.cos(a), 1.071 * math.sin(a), 0.03), rot=(0, 0, a))
        assign(d, dotm)
    mat_ = cyl(1.0, 0.012, loc=(-0.3, 0, 0.07), verts=192, name="mat")
    assign(mat_, mat("slipmat", (0.015, 0.014, 0.013), rough=0.9))
    # the record
    rec = build_record(label=True)
    for o in [o for o in bpy.data.objects if o.name.startswith(("record", "label", "Text", "t", "hole", "ring"))
              and o.type in ("MESH", "FONT") and o not in (table, plinth, trim, platter, mat_)]:
        if o.name.startswith("trim"):
            continue
        o.location.x += -0.3
        o.location.z += 0.076
    spindle = cyl(0.012, 0.06, loc=(-0.3, 0, 0.12))
    assign(spindle, mat("chrome", (0.9, 0.9, 0.9), metal=1, rough=0.05))
    # tonearm: pivot base, tube, counterweight, headshell with an amber light
    chrome = mat("chrome2", (0.85, 0.83, 0.8), metal=1, rough=0.12)
    base = cyl(0.16, 0.12, loc=(1.3, 0.75, 0.04))
    smooth(base, bevel=0.02)
    assign(base, chrome)
    post = cyl(0.05, 0.2, loc=(1.3, 0.75, 0.16))
    assign(post, chrome)
    cw = cyl(0.09, 0.16, loc=(1.3, 1.05, 0.24), rot=(math.radians(90), 0, 0))
    smooth(cw, bevel=0.02)
    assign(cw, mat("cw", (0.04, 0.04, 0.04), metal=0.4, rough=0.3))
    # tube from pivot to above the record's outer grooves
    p0 = Vector((1.3, 0.75, 0.25))
    p1 = Vector((0.12, -0.55, 0.15))
    mid = (p0 + p1) / 2
    d = p1 - p0
    tube = cyl(0.018, d.length, loc=mid, verts=32)
    tube.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    assign(tube, chrome)
    hs = cube((0.11, 0.22, 0.035), loc=(0.08, -0.62, 0.13), rot=(0, 0, math.radians(-40)), name="headshell")
    smooth(hs, bevel=0.012)
    assign(hs, chrome)
    cart = cube((0.08, 0.13, 0.05), loc=(0.07, -0.63, 0.095), rot=(0, 0, math.radians(-40)), name="cart")
    smooth(cart, bevel=0.008)
    assign(cart, mat("cart", (0.02, 0.02, 0.02), rough=0.3, coat=0.5))
    led = sphere(0.012, loc=(0.03, -0.58, 0.125))
    assign(led, mat("led", (1, 0.6, 0.2), emit=(1.0, 0.55, 0.15), emit_str=40))
    # knob and power light on the plinth
    knob = cyl(0.1, 0.06, loc=(1.35, -0.85, 0.02))
    smooth(knob, bevel=0.01)
    assign(knob, chrome)
    pl = sphere(0.02, loc=(1.05, -0.95, 0.0))
    assign(pl, mat("pl", (1, 0.4, 0.2), emit=(1.0, 0.45, 0.15), emit_str=30))
    # lighting: warm key from the left, hard rim from behind, a cool kicker
    area((-3.0, 1.0, 3.2), size=2.5, energy=900, color=(1.0, 0.82, 0.6))
    area((1.0, 4.0, 1.4), size=4.0, energy=700, color=(1.0, 0.7, 0.4))
    area((4.0, -2.0, 1.2), size=2.0, energy=160, color=(0.6, 0.75, 1.0))
    # camera: low and to the front, record framed on the right of the image
    bpy.ops.object.camera_add(location=(-1.15, -4.3, 2.35))
    cam = bpy.context.object
    target = Vector((-1.25, -0.25, -0.05))
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = 44
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = (Vector((-0.1, -0.4, 0.1)) - cam.location).length
    cam.data.dof.aperture_fstop = 2.8
    sc.camera = cam
    sc.render.resolution_x = 1920
    sc.render.resolution_y = 1080
    render("title")


# ------------------------------------------------------------------ player: stylus cartridge, 16 directions

def art_player():
    if not wanted("player"):
        return
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.5)
    g = []
    chrome = mat("chrome", (0.9, 0.88, 0.84), metal=1, rough=0.14)
    body = cube((0.62, 0.36, 0.14), loc=(0.02, 0, 0.12), name="shell")
    smooth(body, bevel=0.06, segs=5)
    assign(body, chrome)
    g.append(body)
    cart = cube((0.42, 0.3, 0.12), loc=(0.08, 0, 0.26), name="cart")
    smooth(cart, bevel=0.04, segs=4)
    assign(cart, mat("cart", (0.025, 0.022, 0.02), rough=0.25, coat=0.8))
    g.append(cart)
    stripe = cube((0.06, 0.31, 0.125), loc=(0.2, 0, 0.262), name="stripe")
    assign(stripe, mat("amber", (0.95, 0.55, 0.12), rough=0.3, emit=(1.0, 0.55, 0.12), emit_str=4))
    g.append(stripe)
    nose = cube((0.12, 0.1, 0.06), loc=(0.36, 0, 0.12), name="nose")
    smooth(nose, bevel=0.02)
    assign(nose, chrome)
    g.append(nose)
    tip = sphere(0.035, loc=(0.43, 0, 0.1))
    assign(tip, mat("diamond", (1, 1, 1), rough=0.0, trans=1.0, ior=2.4, emit=(1, 0.8, 0.5), emit_str=6))
    g.append(tip)
    finger = cube((0.24, 0.05, 0.03), loc=(-0.38, 0.0, 0.16), name="finger")
    smooth(finger, bevel=0.012)
    assign(finger, chrome)
    g.append(finger)
    for sx in (-0.13, 0.13):
        sc_ = cyl(0.03, 0.02, loc=(-0.06, sx, 0.33))
        assign(sc_, chrome)
        g.append(sc_)
    bpy.ops.object.empty_add(location=(0, 0, 0))
    root = bpy.context.object
    for o in g:
        o.parent = root
    cam_ortho(1.25, res=160)
    for i in range(16):
        root.rotation_euler = (0, 0, i * TAU / 16)
        render(f"player_{i:02d}")


# ------------------------------------------------------------------ enemies

def art_hiss():
    """Dust: the noise on every record. Fuzzy grey balls of fibre."""
    if not wanted("hiss"):
        return
    for v in range(4):
        reset(samples=64)
        shadow_catcher()
        studio_lights(0.5)
        core = sphere(0.2, loc=(0, 0, 0.26))
        core.scale = (1.0, 0.92, 0.8)
        fluff = mat("fluff", (0.3, 0.29, 0.28), rough=0.95)
        assign(core, fluff)
        random.seed(10 + v)
        ps = core.modifiers.new("hair", "PARTICLE_SYSTEM").particle_system
        st = ps.settings
        st.type = "HAIR"
        st.count = 900
        st.hair_length = 0.22
        st.use_advanced_hair = True
        st.render_type = "PATH"
        st.child_type = "INTERPOLATED"
        st.rendered_child_count = 6
        st.child_length = 0.9
        st.roughness_2 = 0.25
        st.roughness_endpoint = 0.12
        st.kink = "CURL"
        st.kink_amplitude = 0.05
        st.radius_scale = 1.0
        st.root_radius = 0.007
        st.tip_radius = 0.0015
        ps.seed = 3 + v * 7
        st.material = 1
        core.data.materials.append(mat("hair", (0.55, 0.53, 0.5), rough=0.7, sss=0.2))
        cam_ortho(1.0, tilt_deg=25, res=112)
        render(f"hiss_{v}")


def art_hum():
    """A mains transformer: laminated core, green enamel windings. 60 cycles of hum."""
    if not wanted("hum"):
        return
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.6)
    steel = mat("steel", (0.32, 0.33, 0.33), metal=1, rough=0.38)
    for i in range(14):
        lam = cube((0.82, 0.62, 0.022), loc=(0, 0, 0.06 + i * 0.026), name="lam")
        assign(lam, steel)
    coil = cyl(0.24, 0.5, loc=(0, 0, 0.24), rot=(0, math.radians(90), 0), verts=48)
    coil.scale = (1, 1.05, 1)
    smooth(coil, bevel=0.03)
    green = mat("enamel", (0.14, 0.42, 0.2), rough=0.25, coat=0.9)
    assign(coil, green)
    copper = mat("copper", (0.95, 0.5, 0.3), metal=1, rough=0.25)
    for i in range(18):
        w = torus(0.245, 0.012, loc=(-0.22 + i * 0.026, 0, 0.24), rot=(0, math.radians(90), 0))
        assign(w, copper if i % 6 == 0 else green)
    for sx in (-1, 1):
        lug = cyl(0.03, 0.12, loc=(sx * 0.33, 0.24, 0.42))
        assign(lug, copper)
    bracket = cube((0.9, 0.08, 0.06), loc=(0, -0.33, 0.06))
    smooth(bracket, bevel=0.01)
    assign(bracket, steel)
    cam_ortho(1.35, tilt_deg=32, res=160)
    render("hum")


def art_clipper():
    """A shard of red glass: a waveform with its peaks cut off. 16 directions."""
    if not wanted("clipper"):
        return
    reset(samples=128)
    shadow_catcher()
    studio_lights(0.5)
    bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=0.22, depth=0.95, location=(0.05, 0, 0.22),
                                    rotation=(0, math.radians(90), 0))
    o = bpy.context.object
    o.scale = (1, 1, 1)
    bpy.ops.object.modifier_add(type="BEVEL")
    o.modifiers["Bevel"].width = 0.01
    glass = mat("redglass", (0.85, 0.05, 0.03), rough=0.12, trans=0.35, ior=1.6, coat=1.0,
                emit=(1.0, 0.08, 0.03), emit_str=0.6)
    assign(o, glass)
    back = cube((0.16, 0.3, 0.3), loc=(-0.42, 0, 0.22), rot=(math.radians(45), 0, 0))
    smooth(back, bevel=0.01)
    assign(back, glass)
    for s in (-1, 1):
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.08, depth=0.4,
                                        location=(-0.25, s * 0.22, 0.2),
                                        rotation=(0, math.radians(90), s * math.radians(-30)))
        assign(bpy.context.object, glass)
    bpy.ops.object.empty_add()
    root = bpy.context.object
    for ob in bpy.data.objects:
        if ob.type == "MESH" and not ob.is_shadow_catcher and ob != root:
            ob.parent = root
    cam_ortho(1.35, res=128)
    for i in range(16):
        root.rotation_euler = (0, 0, i * TAU / 16)
        render(f"clipper_{i:02d}")


def speaker(surround_col, name, res, frames=4):
    """A loudspeaker driver seen from above; frames pump the cone."""
    for f in range(frames):
        reset(samples=96)
        shadow_catcher()
        studio_lights(0.6)
        exc = math.sin(f / frames * TAU) * 0.03
        basket = cyl(0.5, 0.1, loc=(0, 0, 0.05), verts=96)
        smooth(basket, bevel=0.015)
        assign(basket, mat("basket", (0.05, 0.05, 0.055), metal=0.6, rough=0.35))
        for i in range(6):
            a = i / 6 * TAU + 0.3
            bolt = cyl(0.025, 0.03, loc=(0.46 * math.cos(a), 0.46 * math.sin(a), 0.11))
            assign(bolt, mat("bolt", (0.8, 0.8, 0.8), metal=1, rough=0.2))
        sur = torus(0.38, 0.06, loc=(0, 0, 0.1 + exc * 0.4))
        sur.scale = (1, 1, 0.8)
        assign(sur, mat("surround", surround_col, rough=0.55, coat=0.3))
        bpy.ops.mesh.primitive_cone_add(vertices=96, radius1=0.34, radius2=0.12, depth=0.12,
                                        location=(0, 0, 0.06 + exc), rotation=(math.radians(180), 0, 0))
        cone = bpy.context.object
        smooth(cone)
        assign(cone, mat("cone", (0.03, 0.03, 0.03), rough=0.7))
        cap = sphere(0.13, loc=(0, 0, 0.05 + exc))
        cap.scale = (1, 1, 0.55)
        assign(cap, mat("cap", (0.85, 0.85, 0.85), metal=1, rough=0.12))
        cam_ortho(1.12, tilt_deg=14, res=res)
        render(f"{name}_{f}")


def art_feedback():
    if wanted("feedback"):
        speaker((0.75, 0.16, 0.8), "feedback", 128)


def art_orb():
    if wanted("orb"):
        speaker((0.22, 0.45, 1.0), "orb", 96, frames=1)


def art_brickwall():
    if not wanted("brickwall"):
        return
    reset(samples=96)
    shadow_catcher()
    studio_lights(1.2)
    brick = mat("brick", (0.5, 0.17, 0.1), rough=0.8)
    brick_n = brick.node_tree
    p = brick_n.nodes["Principled BSDF"]
    n = brick_n.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = 30
    b = brick_n.nodes.new("ShaderNodeBump")
    b.inputs["Strength"].default_value = 0.3
    brick_n.links.new(n.outputs["Fac"], b.inputs["Height"])
    brick_n.links.new(b.outputs["Normal"], p.inputs["Normal"])
    hot = mat("hotbrick", (1.0, 0.25, 0.08), rough=0.6, emit=(1.0, 0.2, 0.05), emit_str=3)
    mortar = cube((2.0, 0.9, 1.25), loc=(0, 0, 0.62))
    assign(mortar, mat("mortar", (0.25, 0.22, 0.2), rough=0.95))
    rows = 7
    bw, bh = 0.5, 0.17
    random.seed(4)
    for r in range(rows):
        off = 0 if r % 2 == 0 else bw / 2
        x = -1.0 - off
        while x < 1.0:
            x0 = max(x, -1.0)
            x1 = min(x + bw, 1.0)
            if x1 - x0 > 0.05:
                for face_y in (-0.46,):
                    br = cube((x1 - x0 - 0.025, 0.08, bh - 0.025), loc=((x0 + x1) / 2, face_y, 0.1 + r * bh))
                    smooth(br, bevel=0.012)
                    assign(br, hot if random.random() < 0.08 else brick)
            x += bw
        # top course
    for i in range(4):
        cap = cube((0.49, 0.88, 0.1), loc=(-0.75 + i * 0.5, 0, 1.28))
        smooth(cap, bevel=0.015)
        assign(cap, brick)
    # the limiter's meter, pinned red, mounted on top
    meter = cube((1.1, 0.2, 0.16), loc=(0, -0.1, 1.42))
    smooth(meter, bevel=0.02)
    assign(meter, mat("meterbox", (0.05, 0.05, 0.05), rough=0.3))
    for i in range(12):
        led = cube((0.06, 0.05, 0.04), loc=(-0.45 + i * 0.082, -0.21, 1.45))
        col = (0.2, 0.9, 0.3) if i < 7 else ((1.0, 0.75, 0.1) if i < 10 else (1.0, 0.15, 0.08))
        assign(led, mat(f"led{i}", col, emit=col, emit_str=12))
    cam_ortho(2.8, tilt_deg=55, res=320)
    render("brickwall")


def art_deadair():
    if not wanted("deadair"):
        return
    reset(samples=128)
    shadow_catcher()
    studio_lights(1.0)
    core = sphere(0.62, loc=(0, 0, 0.7), seg=96)
    assign(core, mat("void", (0.0, 0.0, 0.0), rough=0.06, coat=1.0))
    ring = torus(0.95, 0.035, loc=(0, 0, 0.7), rot=(math.radians(68), 0, math.radians(20)))
    assign(ring, mat("ringc", (0.95, 0.9, 0.82), metal=1, rough=0.1))
    ring2 = torus(1.1, 0.012, loc=(0, 0, 0.7), rot=(math.radians(-60), math.radians(15), 0))
    assign(ring2, mat("ringc2", (0.95, 0.9, 0.82), metal=1, rough=0.2))
    eye = sphere(0.06, loc=(0, -0.58, 0.82))
    assign(eye, mat("eye", (1, 0.95, 0.85), emit=(1, 0.92, 0.8), emit_str=25))
    cam_ortho(2.7, tilt_deg=22, res=320)
    render("deadair")


# ------------------------------------------------------------------ pickups and shots

def art_gems():
    if not wanted("gem"):
        return
    cols = {"cream": (0.95, 0.9, 0.8), "amber": (1.0, 0.6, 0.15), "coral": (1.0, 0.3, 0.2)}
    for name, c in cols.items():
        reset(samples=128)
        shadow_catcher()
        studio_lights(0.4)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.24, location=(0, 0, 0.3))
        o = bpy.context.object
        o.scale = (0.8, 0.8, 1.25)
        o.rotation_euler = (0.3, 0.4, 0.2)
        assign(o, mat("gem", c, rough=0.02, trans=0.85, ior=2.0, emit=c, emit_str=1.4))
        cam_ortho(0.8, tilt_deg=25, res=56)
        render(f"gem_{name}")


def art_heal():
    """A paper coffee cup with a mint sleeve: the Coffee break."""
    if not wanted("heal"):
        return
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.4)
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=0.17, radius2=0.23, depth=0.5, location=(0, 0, 0.25))
    cup = bpy.context.object
    smooth(cup)
    assign(cup, mat("paper", (0.93, 0.9, 0.84), rough=0.7))
    sleeve = cyl(0.215, 0.16, loc=(0, 0, 0.25))
    assign(sleeve, mat("sleeve", (0.35, 0.8, 0.68), rough=0.6))
    lid = cyl(0.245, 0.06, loc=(0, 0, 0.52))
    smooth(lid, bevel=0.02)
    assign(lid, mat("lid", (0.95, 0.95, 0.95), rough=0.35))
    cam_ortho(0.9, tilt_deg=35, res=72)
    render("heal")


def art_magnet():
    if not wanted("magnet"):
        return
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.4)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.22, minor_radius=0.07, location=(0, 0.05, 0.1),
                                     major_segments=64, minor_segments=24)
    t = bpy.context.object
    smooth(t)
    # cut half: delete vertices with y < 0.05
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    for v in t.data.vertices:
        v.select = v.co.y < -0.001
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.delete(type="VERT")
    bpy.ops.object.mode_set(mode="OBJECT")
    assign(t, mat("violet", (0.55, 0.4, 1.0), rough=0.25, coat=0.8))
    sil = mat("silver", (0.9, 0.9, 0.9), metal=1, rough=0.15)
    for sx in (-0.22, 0.22):
        leg = cyl(0.07, 0.2, loc=(sx, -0.03, 0.1), rot=(math.radians(90), 0, 0))
        assign(leg, mat("violet2", (0.55, 0.4, 1.0), rough=0.25, coat=0.8))
        tipc = cyl(0.072, 0.08, loc=(sx, -0.17, 0.1), rot=(math.radians(90), 0, 0))
        assign(tipc, sil)
    cam_ortho(0.85, tilt_deg=30, res=72)
    render("magnet")


def art_note():
    """An eighth note in violet glass, for the keys' homing shots."""
    if not wanted("note"):
        return
    reset(samples=128)
    shadow_catcher()
    studio_lights(0.4)
    glass = mat("vglass", (0.7, 0.55, 1.0), rough=0.05, trans=0.6, ior=1.5, emit=(0.6, 0.45, 1.0), emit_str=1.5)
    head = sphere(0.12, loc=(0, 0, 0.12))
    head.scale = (1.3, 0.9, 0.8)
    head.rotation_euler = (0, 0, math.radians(25))
    assign(head, glass)
    stem = cyl(0.022, 0.5, loc=(0.135, 0.22, 0.12), rot=(math.radians(-90), 0, 0))
    assign(stem, glass)
    flag = cube((0.16, 0.05, 0.05), loc=(0.2, 0.42, 0.12), rot=(0, 0, math.radians(-35)))
    smooth(flag, bevel=0.015)
    assign(flag, glass)
    cam_ortho(0.85, res=64)
    render("note")


def art_shard():
    if not wanted("shard"):
        return
    for name, c in {"shard": (1.0, 0.4, 0.25), "needle": (0.5, 0.95, 0.85)}.items():
        reset(samples=96)
        studio_lights(0.3)
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.08 if name == "shard" else 0.035, depth=0.6,
                                        location=(0, 0, 0.2), rotation=(0, math.radians(90), 0))
        o = bpy.context.object
        o.scale = (1, 1, 1)
        assign(o, mat(name, c, rough=0.05, trans=0.5, ior=1.5, emit=c, emit_str=5))
        cam_ortho(0.7, res=48)
        render(name)


# ------------------------------------------------------------------ instrument icons for the cards

def icon_scene():
    global chrome
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.7)
    chrome = mat("chrome", (0.88, 0.86, 0.82), metal=1, rough=0.15)


def icon_cam():
    cam_ortho(1.6, tilt_deg=40, res=144)


def art_icons():
    if not wanted("icon"):
        return
    def drum(r, depth, shell_col, z0=0.0, head_col=(0.92, 0.9, 0.86)):
        chrome = mat("chrome", (0.88, 0.86, 0.82), metal=1, rough=0.15)
        sh = cyl(r, depth, loc=(0, 0, z0 + depth / 2), verts=96)
        smooth(sh, bevel=0.01)
        assign(sh, mat("shell", shell_col, rough=0.2, coat=1.0, metal=0.2))
        hd = cyl(r * 0.97, 0.01, loc=(0, 0, z0 + depth + 0.002), verts=96)
        assign(hd, mat("head", head_col, rough=0.6))
        for zz in (z0 + 0.02, z0 + depth - 0.01):
            rim = torus(r, 0.02, loc=(0, 0, zz))
            assign(rim, chrome)
        for i in range(8):
            a = i / 8 * TAU
            lug = cube((0.04, 0.04, depth * 0.45), loc=(r * 1.02 * math.cos(a), r * 1.02 * math.sin(a), z0 + depth / 2))
            smooth(lug, bevel=0.01)
            assign(lug, chrome)
    # kick: a bass drum on its side
    icon_scene()
    drum(0.48, 0.42, (0.85, 0.5, 0.12))
    root = [o for o in bpy.data.objects if o.type == "MESH" and not o.is_shadow_catcher]
    bpy.ops.object.empty_add(location=(0, 0, 0))
    e = bpy.context.object
    for o in root:
        o.parent = e
    e.rotation_euler = (math.radians(90), 0, math.radians(20))
    e.location = (0, 0, 0.49)
    icon_cam()
    render("icon_kick")
    icon_scene()
    drum(0.45, 0.22, (0.85, 0.25, 0.15))
    icon_cam()
    render("icon_snare")
    # hi-hat: two brass cymbals on a stand
    icon_scene()
    brass = mat("brass", (0.95, 0.72, 0.3), metal=1, rough=0.3)
    for z, flip in ((0.55, 0), (0.62, 1)):
        bpy.ops.mesh.primitive_cone_add(vertices=96, radius1=0.5, radius2=0.06, depth=0.07, location=(0, 0, z),
                                        rotation=(math.pi * flip, 0, 0))
        c = bpy.context.object
        smooth(c)
        assign(c, brass)
    st = cyl(0.02, 0.9, loc=(0, 0, 0.45))
    assign(st, chrome)
    icon_cam()
    render("icon_hat")
    # clap: two hands as rounded slabs, meeting
    icon_scene()
    # a clapperboard, sticks open
    slate = cube((1.0, 0.7, 0.06), loc=(0, -0.08, 0.03))
    smooth(slate, bevel=0.015)
    assign(slate, mat("slate", (0.03, 0.03, 0.03), rough=0.35))
    for i in range(3):
        ln = cube((0.8, 0.012, 0.005), loc=(0, -0.2 - i * 0.12, 0.062))
        assign(ln, mat("chalk", (0.9, 0.88, 0.82), rough=0.8))
    for k, (z, ang) in enumerate(((0.09, 0.0), (0.2, 22.0))):
        bpy.ops.object.empty_add(location=(-0.5, 0.33, z))
        hinge = bpy.context.object
        for j in range(6):
            stripe = cube((0.165, 0.16, 0.05), loc=(-0.5 + 0.0825 + j * 0.1667, 0.35, z))
            stripe.rotation_euler = (0, math.radians(15), 0)
            assign(stripe, mat(f"st{k}{j}", (1.0, 0.42, 0.29) if j % 2 == 0 else (0.95, 0.93, 0.88), rough=0.4))
            stripe.parent = hinge
            stripe.matrix_parent_inverse = hinge.matrix_world.inverted()
        hinge.rotation_euler = (0, math.radians(-ang), 0)
    icon_cam()
    render("icon_clap")
    # 808: a cabinet with a big blue woofer
    icon_scene()
    cab = cube((0.9, 0.5, 0.9), loc=(0, 0, 0.45))
    smooth(cab, bevel=0.04)
    assign(cab, mat("cab", (0.04, 0.04, 0.045), rough=0.6))
    w = torus(0.32, 0.05, loc=(0, -0.26, 0.45), rot=(math.radians(90), 0, 0))
    assign(w, mat("bluesur", (0.25, 0.5, 1.0), rough=0.5))
    cone = cyl(0.3, 0.02, loc=(0, -0.25, 0.45), rot=(math.radians(90), 0, 0))
    assign(cone, mat("cone", (0.03, 0.03, 0.03), rough=0.7))
    cap = sphere(0.1, loc=(0, -0.26, 0.45))
    assign(cap, chrome)
    icon_cam()
    render("icon_bass")
    # keys: an octave of piano keys
    icon_scene()
    ivory = mat("ivory", (0.95, 0.93, 0.88), rough=0.25, coat=0.6)
    ebony = mat("ebony", (0.03, 0.03, 0.03), rough=0.2, coat=0.8)
    violet = mat("kv", (0.6, 0.48, 1.0), rough=0.3)
    base = cube((1.3, 0.7, 0.12), loc=(0, 0.05, 0.06))
    smooth(base, bevel=0.02)
    assign(base, violet)
    for i in range(8):
        k = cube((0.155, 0.6, 0.08), loc=(-0.56 + i * 0.16, -0.02, 0.17))
        smooth(k, bevel=0.012)
        assign(k, ivory)
    for i in (0, 1, 3, 4, 5):
        k = cube((0.09, 0.36, 0.09), loc=(-0.48 + i * 0.16, 0.1, 0.25))
        smooth(k, bevel=0.01)
        assign(k, ebony)
    icon_cam()
    render("icon_stab")
    # scratch: a small record with a crossfader
    icon_scene()
    rec = cyl(0.5, 0.02, loc=(0, 0.05, 0.04), verts=128)
    assign(rec, record_material())
    lab = cyl(0.17, 0.004, loc=(0, 0.05, 0.052), verts=96)
    assign(lab, mat("pink", (1.0, 0.45, 0.65), rough=0.7))
    fader = cube((0.8, 0.14, 0.06), loc=(0, -0.55, 0.03))
    smooth(fader, bevel=0.015)
    assign(fader, mat("fb", (0.05, 0.05, 0.05), rough=0.4))
    knob = cube((0.1, 0.12, 0.08), loc=(0.15, -0.55, 0.09))
    smooth(knob, bevel=0.02)
    assign(knob, mat("fk", (1.0, 0.45, 0.65), rough=0.3))
    icon_cam()
    render("icon_scratch")
    # mixer: a big knob, used for every mixer upgrade
    icon_scene()
    k = cyl(0.36, 0.3, loc=(0, 0, 0.15), verts=48)
    smooth(k, bevel=0.03)
    assign(k, mat("knob", (0.08, 0.08, 0.085), rough=0.3, metal=0.3))
    capk = cyl(0.3, 0.02, loc=(0, 0, 0.31), verts=64)
    assign(capk, chrome)
    ind = cube((0.05, 0.22, 0.03), loc=(0, 0.13, 0.33))
    assign(ind, mat("ind", (1.0, 0.65, 0.2), emit=(1.0, 0.6, 0.15), emit_str=6))
    for i in range(11):
        a = math.radians(225 - i * 27)
        tick = cube((0.03, 0.08, 0.01), loc=(0.5 * math.cos(a), 0.5 * math.sin(a), 0.005), rot=(0, 0, a - math.pi / 2))
        assign(tick, mat("tick", (0.9, 0.86, 0.8), rough=0.5))
    icon_cam()
    render("icon_mix")
    # coffee: reuse the cup
    art_heal_icon()


def art_heal_icon():
    reset(samples=96)
    shadow_catcher()
    studio_lights(0.7)
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=0.26, radius2=0.36, depth=0.8, location=(0, 0, 0.4))
    cup = bpy.context.object
    smooth(cup)
    assign(cup, mat("paper", (0.93, 0.9, 0.84), rough=0.7))
    sleeve = cyl(0.335, 0.26, loc=(0, 0, 0.4))
    assign(sleeve, mat("sleeve", (0.35, 0.8, 0.68), rough=0.6))
    lid = cyl(0.385, 0.08, loc=(0, 0, 0.83))
    smooth(lid, bevel=0.025)
    assign(lid, mat("lid", (0.95, 0.95, 0.95), rough=0.35))
    icon_cam()
    render("icon_coffee")


STEPS = [art_record, art_label, art_title, art_player, art_hiss, art_hum, art_clipper, art_feedback,
         art_orb, art_brickwall, art_deadair, art_gems, art_heal, art_magnet, art_note, art_shard, art_icons]
for f in STEPS:
    f()
print("ART DONE", flush=True)

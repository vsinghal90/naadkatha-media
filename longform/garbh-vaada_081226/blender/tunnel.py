# Birth-tunnel hero shot for "garbh ka vaada" (storybook palette). Run: python tunnel.py <out_dir> [start end] [samples] [res%]
import bpy, math, random, sys, os
argv = sys.argv[1:]
OUT = argv[0] if argv else '/tmp/wv/blender/out'
FS, FE = (int(argv[1]), int(argv[2])) if len(argv) > 2 else (1, 144)
SAMPLES = int(argv[3]) if len(argv) > 3 else 48
RES = int(argv[4]) if len(argv) > 4 else 100
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 2; sc.cycles.use_adaptive_sampling = True
sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1920, 1080, RES
sc.render.fps = 24
sc.frame_start, sc.frame_end = FS, FE
sc.render.image_settings.file_format = 'JPEG'
sc.render.image_settings.quality = 92
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Punchy' if 'AgX - Punchy' in [i.identifier for i in sc.view_settings.bl_rna.properties['look'].enum_items] else 'None'

def hexc(h, a=1.0):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (f(r), f(g), f(b), a)

def mat(name, col, emit=0.0, ecol=None, rough=0.55, sss=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(col)
    b.inputs['Roughness'].default_value = rough
    if 'Subsurface Weight' in b.inputs: b.inputs['Subsurface Weight'].default_value = sss
    b.inputs['Emission Color'].default_value = hexc(ecol or col)
    b.inputs['Emission Strength'].default_value = emit
    return m

# world: deep plum with faint glow
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = hexc('#2a1424')
w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.4

TERRA, SAFF, ROSE, GOLD = '#b5533c', '#e89a3c', '#c8665a', '#f2c35b'
mats = [mat('m0', TERRA, 0.25, SAFF, sss=0), mat('m1', ROSE, 0.2, GOLD, sss=0), mat('m2', '#8e3a3a', 0.15, TERRA, sss=0)]
N, GAP = 46, 1.1
for i in range(N):
    z = -i * GAP
    R = 3.2 + 0.5 * math.sin(i * 0.7) + random.uniform(-.2, .2)
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=0.55 + random.uniform(0, .25), major_segments=64, minor_segments=20, location=(0.25 * math.sin(i * .45), 0.25 * math.cos(i * .38), z))
    o = bpy.context.active_object
    o.rotation_euler = (random.uniform(-.12, .12), random.uniform(-.12, .12), random.uniform(0, 6.28))
    o.scale = (1, 1 + random.uniform(-.08, .08), 1.35)
    bpy.ops.object.shade_smooth()
    d = o.modifiers.new('d', 'DISPLACE'); tex = bpy.data.textures.new(f't{i}', 'CLOUDS'); tex.noise_scale = 0.9; d.texture = tex; d.strength = 0.35
    o.data.materials.append(mats[i % 3])
# outer skin so no gaps show
bpy.ops.mesh.primitive_cylinder_add(radius=4.6, depth=N * GAP + 10, vertices=64, location=(0, 0, -N * GAP / 2))
cyl = bpy.context.active_object; cyl.data.materials.append(mat('skin', '#5a2330', 0.12, '#8e3a3a'))
# light at the end
bpy.ops.mesh.primitive_uv_sphere_add(radius=2.2, location=(0, 0, -N * GAP - 2))
s = bpy.context.active_object; s.data.materials.append(mat('end', '#fff6d8', 60.0, '#fff1cc'))
bpy.ops.object.light_add(type='POINT', location=(0, 0, -N * GAP + 1)); L = bpy.context.active_object; L.data.energy = 60000; L.data.color = hexc('#ffe2b0')[:3]; L.data.shadow_soft_size = 2
# warm lights travelling with camera
bpy.ops.object.light_add(type='POINT', location=(0, 0, 0)); cl = bpy.context.active_object; cl.data.energy = 900; cl.data.color = hexc(SAFF)[:3]; cl.data.shadow_soft_size = 1.5
# gold motes
gm = mat('mote', GOLD, 25.0, GOLD)
for i in range(140):
    a = random.uniform(0, 6.28); r = random.uniform(.4, 2.4); z = random.uniform(-N * GAP, 2)
    bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(.025, .06), subdivisions=1, location=(r * math.cos(a), r * math.sin(a), z))
    bpy.context.active_object.data.materials.append(gm)
# camera: slow start, accelerating, slight roll, ends inside the light
bpy.ops.object.camera_add(location=(0, 0, 2)); cam = bpy.context.active_object; sc.camera = cam
cam.data.lens = 22; cam.data.dof.use_dof = False; cam.data.dof.focus_distance = 6; cam.data.dof.aperture_fstop = 2.8
cl.parent = cam
TOT = 144
for f in range(1, TOT + 1, 4):
    k = (f - 1) / (TOT - 1); e = k ** 2.1
    sc.frame_set(f)
    cam.location = (0.35 * math.sin(k * 5), 0.3 * math.cos(k * 4), 2 - e * (N * GAP - 1))
    cam.rotation_euler = (0, 0, k * 1.4)
    cam.keyframe_insert('location'); cam.keyframe_insert('rotation_euler')
os.makedirs(OUT, exist_ok=True)
sc.render.filepath = os.path.join(OUT, 'b')
bpy.ops.render.render(animation=True)

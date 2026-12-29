# Builds the body-part and tree-canopy meshes in Blender (bpy), then writes them to city/src/meshes/generated.js.
# Run from the repo:  python3 city/tools/make_meshes.py
# Coordinates are the game's: metres, y up, the figure faces +z, and each mesh is in its joint's local frame.
import bpy, bmesh, math, base64, struct, os
from mathutils import Vector, noise

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(HERE, '..', 'src', 'meshes', 'generated.js')
PREVIEW = os.path.join(HERE, 'preview.png')

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------- limbs: a tube of ellipses along a path, Catmull-Rom smoothed ----------
def catmull(p0, p1, p2, p3, t):
    t2, t3 = t * t, t * t * t
    return tuple(0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2
                        + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3) for k in range(len(p1)))


def sample_path(pts, radii, per=4):
    # pts: [(x, y, z)], radii: [(rx, ry)] (rx across the limb, ry the other way); returns smoothed (point, radii) samples
    P = [pts[0]] + list(pts) + [pts[-1]]
    R = [radii[0]] + list(radii) + [radii[-1]]
    out = []
    for i in range(1, len(P) - 2):
        for s in range(per):
            t = s / per
            out.append((catmull(P[i - 1], P[i], P[i + 1], P[i + 2], t), catmull(R[i - 1], R[i], R[i + 1], R[i + 2], t)))
    out.append((pts[-1], radii[-1]))
    return out


def tube(samples, sides=18):
    n = len(samples)
    frames = []
    for i in range(n):
        a = Vector(samples[max(i - 1, 0)][0]); b = Vector(samples[min(i + 1, n - 1)][0])
        T = (b - a).normalized()
        ref = Vector((0, 1, 0)) if abs(T.y) < 0.9 else Vector((0, 0, 1))
        S = T.cross(ref).normalized()
        U = S.cross(T).normalized()
        frames.append((Vector(samples[i][0]), S, U, samples[i][1]))
    verts, faces, rings = [], [], []
    for p, S, U, (rx, ry) in frames:
        ring = []
        for k in range(sides):
            th = 2 * math.pi * k / sides
            ring.append(len(verts))
            verts.append(p + S * (math.cos(th) * rx) + U * (math.sin(th) * ry))
        rings.append(ring)
    for i in range(n - 1):
        for k in range(sides):
            faces.append((rings[i][k], rings[i + 1][k], rings[i + 1][(k + 1) % sides], rings[i][(k + 1) % sides]))
    for ring, p in ((rings[0], frames[0][0]), (rings[-1], frames[-1][0])):   # closed ends
        c = len(verts); verts.append(p)
        for k in range(sides):
            faces.append((c, ring[(k + 1) % sides], ring[k]))
    return verts, faces


def make_obj(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)   # every face points outward, so the shading is consistent
    bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


def limb(name, pts, radii, sides=18):
    verts, faces = tube(sample_path(pts, radii), sides)
    return make_obj(name, verts, faces)


# ---------- the leg: hip at the origin, down to the ankle (the joint is the hip pivot) ----------
LEG = [(0, 0.02, 0), (0, -0.14, 0), (0, -0.30, 0), (0, -0.42, 0), (0, -0.54, -0.012), (0, -0.64, -0.012), (0, -0.74, -0.004), (0, -0.80, 0)]
LEG_R = [(0.105, 0.11), (0.10, 0.10), (0.085, 0.085), (0.068, 0.07), (0.068, 0.072), (0.063, 0.066), (0.042, 0.045), (0.038, 0.04)]
SHOE = [(0, -0.80, -0.03), (0, -0.87, -0.03), (0, -0.885, 0.06), (0, -0.89, 0.14)]
SHOE_R = [(0.045, 0.05), (0.05, 0.05), (0.047, 0.035), (0.034, 0.028)]
# ---------- the arm: shoulder at the origin, down to the wrist; the sleeve and the hand ----------
SLEEVE = [(0, 0.0, 0), (0, -0.14, 0), (0, -0.27, 0), (0, -0.36, 0), (0, -0.43, 0)]
SLEEVE_R = [(0.062, 0.06), (0.056, 0.055), (0.047, 0.048), (0.047, 0.048), (0.05, 0.05)]
HAND = [(0, -0.42, 0), (0, -0.50, 0), (0, -0.56, 0.005), (0, -0.62, 0.01)]
HAND_R = [(0.03, 0.025), (0.042, 0.024), (0.044, 0.024), (0.028, 0.016)]


# ---------- tree canopy: an icosphere with lumpy noise, decimated to about 120 triangles, flattened underneath ----------
def canopy(name, seed):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)     # 320 faces, decimated below to about 120
    off = Vector((seed * 7.3, seed * 3.1, seed * 5.7))
    for v in bm.verts:
        d = 0.24 * noise.noise(v.co * 1.1 + off) + 0.08 * noise.noise(v.co * 2.6 + off * 2)   # big clumps, with smaller bumps on them
        v.co = v.co.normalized() * (1 + d)
        if v.co.y < 0:
            v.co.y *= 0.88
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    dec = ob.modifiers.new('decimate', 'DECIMATE')
    dec.ratio = 0.4
    return ob


# ---------- ground detail: a rock, a bush and a hedge segment, each an icosphere with noise, standing on y = 0 ----------
def blob(name, seed, sx, sy, sz, amp, ratio, flat_top=None):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)
    off = Vector((seed * 5.1, seed * 2.3, seed * 7.9))
    for v in bm.verts:
        n = v.co.normalized()
        d = amp * noise.noise(n * 1.6 + off) + 0.4 * amp * noise.noise(n * 3.7 + off * 2)
        p = n * (1 + d)
        p = Vector((p.x * sx, p.y * sy, p.z * sz))
        if flat_top is not None and p.y > flat_top * sy:       # a clipped top, so a hedge reads as cut
            p.y = flat_top * sy + (p.y - flat_top * sy) * 0.25
        v.co = p
    low = min(v.co.y for v in bm.verts)
    for v in bm.verts:
        v.co.y -= low                                           # the bottom sits on y = 0
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    dec = ob.modifiers.new('decimate', 'DECIMATE')
    dec.ratio = ratio
    return ob


# ---------- build, then read each mesh back as it will be drawn (modifiers applied) ----------
def evaluated(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    pos = [c for v in me.vertices for c in (v.co.x, v.co.y, v.co.z)]
    nor = [c for v in me.vertices for c in (v.normal.x, v.normal.y, v.normal.z)]
    idx = [i for t in me.loop_triangles for i in t.vertices]
    ev.to_mesh_clear()
    return pos, nor, idx


objs = {
    'leg': limb('leg', LEG, LEG_R),
    'shoe': limb('shoe', SHOE, SHOE_R, sides=16),
    'sleeve': limb('sleeve', SLEEVE, SLEEVE_R),
    'hand': limb('hand', HAND, HAND_R, sides=14),
    'canopyA': canopy('canopyA', 1.0),
    'canopyB': canopy('canopyB', 4.0),
    'rock': blob('rock', 2.0, 1.0, 0.7, 0.85, 0.22, 0.5),        # about 1 m across, a little buried by the instance
    'bush': blob('bush', 3.0, 1.0, 0.85, 1.0, 0.2, 0.4),          # about 2 m across, 1.7 m high
    # three hedge shapes, so the segments along an edge do not repeat: about 2 m long, 1 m high, 1 m deep, clipped on top
    'hedgeA': blob('hedgeA', 5.0, 1.0, 0.45, 0.5, 0.2, 0.4, flat_top=0.5),
    'hedgeB': blob('hedgeB', 6.0, 1.0, 0.45, 0.5, 0.2, 0.4, flat_top=0.5),
    'hedgeC': blob('hedgeC', 7.0, 1.0, 0.45, 0.5, 0.2, 0.4, flat_top=0.5),
}


def b64(vals, code):
    return base64.b64encode(struct.pack('<%d%s' % (len(vals), code), *vals)).decode()


lines = ['// generated by city/tools/make_meshes.py in Blender; do not edit by hand.',
         '// p: positions (float32, xyz), n: vertex normals (float32, xyz), i: triangle indices (uint16).', 'export const MESHES = {']
report = []
for name, ob in objs.items():
    pos, nor, idx = evaluated(ob)
    report.append('%s: %d verts, %d triangles' % (name, len(pos) // 3, len(idx) // 3))
    lines.append("  %s: { p: '%s', n: '%s', i: '%s' }," % (name, b64(pos, 'f'), b64(nor, 'f'), b64(idx, 'H')))
lines.append('};')
os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
open(OUT_JS, 'w').write('\n'.join(lines) + '\n')
print('\n'.join(report))
print('wrote', os.path.normpath(OUT_JS))

# ---------- a preview render (Workbench, so it is quick) ----------
for ob in objs.values():
    ob.hide_render = False
    ob.rotation_euler = (math.radians(90), 0, 0)      # the game's y (up) becomes Blender's Z (up); the figure's front faces -Y
# spaced along X: the leg, shoe, sleeve and hand, then the two canopies
for name, x in [('leg', -1.5), ('shoe', -0.85), ('sleeve', -0.25), ('hand', 0.35), ('canopyA', 1.3), ('canopyB', 2.9),
                ('rock', 4.4), ('bush', 6.4), ('hedgeA', 9.0), ('hedgeB', 11.0), ('hedgeC', 13.0)]:
    objs[name].location = (x, 0, 0)
bpy.ops.object.light_add(type='SUN', location=(2, -3, 5))
bpy.ops.object.camera_add(location=(4.2, -16, 0.2), rotation=(math.radians(90), 0, 0))
cam = bpy.context.object
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 15.0
scene.camera = cam
scene.render.engine = 'BLENDER_WORKBENCH'
scene.display.shading.light = 'STUDIO'
scene.display.shading.color_type = 'MATERIAL'
scene.render.resolution_x, scene.render.resolution_y = 1100, 420
scene.render.filepath = PREVIEW
bpy.ops.render.render(write_still=True)
print('preview', PREVIEW)

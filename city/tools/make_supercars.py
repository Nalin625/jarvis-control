# Builds the five supercars in Blender (bpy). Writes their geometry to city/src/meshes/supercars.js (a full-detail
# and a decimated level of detail for each car), saves city/tools/supercars.blend to open and look at, and renders
# city/tools/supercars_preview.png and supercars_closeup.png.
# Run from the repo:  python3 city/tools/make_supercars.py
#
# Shape: each body is a loft of sections along the car. A section is a superellipse: the sides stay fairly flat, the
# shoulders are tight (low exponent on top), and the underside is rounder. Width comes from a plan outline (haunches
# over the rear wheels, a narrow nose), height from a side profile (low nose, windscreen, roof, deck). Wheel arches are
# cut by a boolean and finished with a painted flare. Headlamps and tail lamps have a housing, a lens and a light bar.
# Side intakes are a cut with a dark inner box and louvres. Tyres are revolved profiles with sidewalls; rims have ten
# tapered spokes, a dish, a lip, a disc and a caliper.
#
# Frames: inside Blender the car is Z up with its nose at +Y. On export it is turned into the game's frame (y up,
# nose at +z) by (x, y, z) -> (-x, z, y), a turn that keeps the face winding.
import bpy, bmesh, math, os, base64, struct, json
from itertools import product
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(HERE, '..', 'src', 'meshes', 'supercars.js')
OUT_BLEND = os.path.join(HERE, 'supercars.blend')
PREVIEW = os.path.join(HERE, 'supercars_preview.png')
CLOSEUP = os.path.join(HERE, 'supercars_closeup.png')
SIDE = os.path.join(HERE, 'supercars_side.png')
FRONT = os.path.join(HERE, 'supercars_front.png')
REAR = os.path.join(HERE, 'supercars_rear.png')

# the material groups, in the order vehicles.js gives them materials
PAINT, GLASS, TYRE, RIM, TRIM, LAMP, TAIL = range(7)
POS_SCALE = 8192          # positions are int16 in units of 1/8192 m
SHARP = math.radians(35)  # edges where the surface turns by more than this are sharp
M_BODY = 48               # sides of the body section
N_BODY = 50               # sections along the body
LOD_RATIO = {PAINT: 0.3, GLASS: 0.35, TYRE: 0.4, RIM: 0.3, TRIM: 0.4, LAMP: 0.6, TAIL: 0.6}   # the far level of detail

# The Vortice Sagitta's profile, measured from the side photo: heights along the car in metres (t runs nose-ward, +y).
# The wheelbase (2779 mm) sets the scale and the tyre bottom is the ground. The cabin is a little lower in the body, so the
# glass shows above the shoulder (topK), and cabinK is the roof the glass follows.
PROFILE_VORTICE = dict(
    topK=[(-2.061, 0.814), (-1.961, 0.851), (-1.862, 0.876), (-1.763, 0.893), (-1.664, 0.908), (-1.564, 0.921), (-1.465, 0.935), (-1.366, 0.95), (-1.267, 0.968), (-1.167, 0.988), (-1.068, 0.98), (-0.969, 0.967), (-0.87, 0.96), (-0.77, 0.97), (-0.671, 0.98), (-0.572, 0.992), (-0.473, 1.004), (-0.373, 1.019), (-0.274, 1.027), (-0.175, 1.034), (-0.076, 1.044), (0.024, 1.049), (0.123, 1.049), (0.222, 1.049), (0.321, 1.044), (0.421, 1.037), (0.52, 1.027), (0.619, 1.012), (0.718, 0.987), (0.818, 0.947), (0.917, 0.913), (1.016, 0.884), (1.115, 0.863), (1.215, 0.849), (1.314, 0.824), (1.413, 0.811), (1.512, 0.794), (1.612, 0.757), (1.711, 0.727), (1.81, 0.685), (1.909, 0.64), (2.009, 0.598), (2.108, 0.548), (2.207, 0.484), (2.257, 0.466)],
    cabinK=[(-2.061, 0.814), (-1.961, 0.851), (-1.862, 0.876), (-1.763, 0.893), (-1.664, 0.908), (-1.564, 0.921), (-1.465, 0.935), (-1.366, 0.95), (-1.267, 0.968), (-1.167, 0.988), (-1.068, 1.002), (-0.969, 1.017), (-0.87, 1.03), (-0.77, 1.04), (-0.671, 1.05), (-0.572, 1.062), (-0.473, 1.074), (-0.373, 1.089), (-0.274, 1.097), (-0.175, 1.104), (-0.076, 1.114), (0.024, 1.119), (0.123, 1.119), (0.222, 1.119), (0.321, 1.114), (0.421, 1.107), (0.52, 1.097), (0.619, 1.082), (0.718, 1.057), (0.818, 1.012), (0.917, 0.95), (1.016, 0.893), (1.115, 0.863), (1.215, 0.849), (1.314, 0.824), (1.413, 0.811), (1.512, 0.794), (1.612, 0.757), (1.711, 0.727), (1.81, 0.685), (1.909, 0.64), (2.009, 0.598), (2.108, 0.548), (2.207, 0.484), (2.257, 0.466)],
    botK=[(-2.08, 0.14), (-1.3, 0.08), (0.0, 0.06), (1.3, 0.07), (2.0, 0.10), (2.28, 0.12)],
    planK=[(-2.08, 0.6), (-2.0, 0.85), (-1.6, 0.98), (-1.0, 1.0), (0.0, 1.0), (1.0, 0.98), (1.3, 0.96), (1.8, 0.94), (2.1, 0.92), (2.28, 0.88)],
)

# The five designs. The numbers are the ones in SUPERCARS (city/src/supercars.js): keep them in step.
DESIGNS = [
    dict(name='Veloce Ardent', W=0.95, haunch=0.07, deck=0.8, cowl=0.98, nose=0.5, roof=1.03, cw=0.6, rT=0.33, rR=0.36,
         wing='wing', spoilerH=1.0, intakes=True, slimLights=True, colour=(0.75, 0.05, 0.03)),
    dict(name='Solano Tempest', W=1.0, haunch=0.1, deck=0.82, cowl=1.0, nose=0.54, roof=1.05, cw=0.64, rT=0.34, rR=0.38,
         wing='wing', spoilerH=1.02, intakes=True, slimLights=False, colour=(0.02, 0.15, 0.55)),
    dict(name='Kestrel Mk9', W=0.9, haunch=0.05, deck=0.74, cowl=0.9, nose=0.46, roof=0.98, cw=0.56, rT=0.32, rR=0.35,
         wing='fin', spoilerH=0.98, intakes=False, slimLights=True, colour=(0.85, 0.85, 0.83)),
    dict(name='Orion Apex', W=1.02, haunch=0.04, deck=0.86, cowl=1.02, nose=0.6, roof=1.07, cw=0.66, rT=0.35, rR=0.37,
         wing='wing', spoilerH=1.06, intakes=True, slimLights=False, colour=(0.9, 0.42, 0.0)),
    dict(name='Nerva S1', W=0.92, haunch=0.08, deck=0.76, cowl=0.94, nose=0.48, roof=1.01, cw=0.59, rT=0.33, rR=0.36,
         wing='fin', spoilerH=1.1, intakes=True, slimLights=True, colour=(0.02, 0.45, 0.32)),
    # from the front photo: a wide, low, blunt nose (nose_p), a wide splitter (splW) and a blade vent on the bonnet (shark).
    # A single front photo fixes the front only; the side and rear follow the other designs.
    dict(name='Vortice Sagitta', W=1.08, haunch=0.08, deck=0.8, cowl=0.96, nose=0.42, roof=0.98, cw=0.56, rT=0.333, rR=0.355,
         wing='wing', spoilerH=1.0, intakes=True, slimLights=True, colour=(0.61, 0.645, 0.69), nose_p=40.0, splW=2.0, shark=True,
         faceted=True, M=8, bn=(6.0, 4.0, 6.0), cM=8, cn=(5.0, 4.0, 5.0),   # faceted: eight-sided sections with sharp creases, flat glass
         t0=-2.06, t1=2.26, tail_p=40.0, yF=1.389, yR=-1.389, tF=0.86, tR=0.85,
         darkRims=True, caliperG=TAIL, podLights=True, photoDetails=True,
         blackNose=True, blackRoof=True, length=4.947,
         windows=dict(y0=-0.97, y1=0.55, z0=0.66, z1=0.93)),   # silver, with a black bonnet, nose and roof; dark wheels with red calipers; the published length (4,947 mm, wheelbase 2,779 mm)
]
DESIGNS[-1].update(PROFILE_VORTICE)   # the newest design takes its measured profile


# ---------- the curves ----------
def ease(knots, t):
    if t <= knots[0][0]:
        return knots[0][1]
    for (t0, v0), (t1, v1) in zip(knots, knots[1:]):
        if t <= t1:
            return v0 + (v1 - v0) * (1 - math.cos(math.pi * (t - t0) / (t1 - t0))) / 2
    return knots[-1][1]


def linspace(a, b, n):
    return [a + (b - a) * i / n for i in range(n + 1)]


def spow(v, e):
    return math.copysign(abs(v) ** e, v)


BOTTOM = [(-2.25, 0.22), (-1.4, 0.16), (0.3, 0.13), (1.5, 0.14), (2.25, 0.2)]   # the underside, along the car


def top_knots(d):
    """The roof line: a low nose, the windscreen base, the roof and a deck at the back."""
    if 'topK' in d:
        return d['topK']
    return [(-2.25, d['deck']), (-1.6, d['deck'] + 0.06), (-1.0, d['cowl'] - 0.04), (0.2, d['cowl']),
            (1.0, d['cowl'] - 0.06), (1.6, d['cowl'] - 0.2), (2.25, d['nose'])]


def plan_knots(d):
    """The half width: haunches over the rear wheels, and a narrow nose."""
    if 'planK' in d:
        return d['planK']
    W = d['W']
    return [(-2.25, W * 0.98), (-1.3, W * (1 + d['haunch'])), (-0.2, W), (1.0, W * 0.98), (1.7, W * 0.86), (2.25, W * 0.45)]


def cabin_top(d):
    if 'cabinK' in d:
        return d['cabinK']
    return [(-1.06, d['deck'] + 0.24), (-0.6, d['roof'] + 0.04), (0.1, d['roof'] + 0.02), (0.6, d['roof'] - 0.08),
            (0.99, d['cowl'] - 0.04)]


def cabin_half_w(d):
    return [(-1.06, d['cw'] * 0.95), (-0.2, d['cw'] * 1.06), (0.6, d['cw'] * 0.95), (0.99, d['cw'] * 0.55)]


def nose_ramp(t, p_nose=3.0, p_tail=6.0):
    """1 in the middle of the car, falling to 0 at the nose and the tail (the nose is pointed, the tail blunter)."""
    p = p_nose if t > 0 else p_tail
    return math.sqrt(max(0.0, 1 - (abs(t) / 2.25) ** p))


def superellipse(hw, cz, hh, M, n_side, n_top, n_bot):
    """A section: wide at the sides (n_side), a tight shoulder on top (n_top) and a rounder underside (n_bot)."""
    pts = []
    for j in range(M):
        th = 2 * math.pi * j / M
        c, s = math.cos(th), math.sin(th)
        x = hw * spow(c, 2 / n_side)
        z = cz + hh * spow(s, 2 / (n_top if s > 0 else n_bot))
        pts.append((x, z))
    return pts


def station_loft(stations, ring):
    """A closed tube through stations along Y. ring(t) gives the (x, z) points of the section at t; capped at both ends."""
    verts, faces, starts = [], [], []
    for t in stations:
        pts = ring(t)
        starts.append(len(verts))
        verts.extend((x, t, z) for x, z in pts)
    M = len(pts)
    for a, b in zip(starts, starts[1:]):
        for j in range(M):
            k = (j + 1) % M
            faces.append((a + j, a + k, b + k, b + j))
    for t, a, flip in ((stations[0], starts[0], False), (stations[-1], starts[-1], True)):
        cz = sum(z for _, z in ring(t)) / M
        c = len(verts)
        verts.append((0.0, t, cz))
        for j in range(M):
            k = (j + 1) % M
            faces.append((c, a + k, a + j) if not flip else (c, a + j, a + k))
    return verts, faces


BODY_N = (3.4, 2.9, 3.6)   # the body section's exponents: sides, top shoulder, underside (see superellipse)


def body_section(d, t):
    """The body's section at station t: its half width, the height of its centre and its half height."""
    r = nose_ramp(t, d.get('nose_p', 3.0), d.get('tail_p', 6.0))
    top, bot = ease(top_knots(d), t), ease(d.get('botK', BOTTOM), t)
    return ease(plan_knots(d), t) * r, (top + bot) / 2, (top - bot) / 2 * r


def body_ring(d):
    def ring(t):
        hw, cz, hh = body_section(d, t)
        return superellipse(hw, cz, hh, d.get('M', M_BODY), *d.get('bn', BODY_N))
    return ring


def body_top(d, t):
    """The body's top surface on the centre line at station t (with the nose's taper)."""
    _, cz, hh = body_section(d, t)
    return cz + hh


def side_x(d, t, z):
    """How far the body reaches out to the side at station t and height z; 0 where the body is not."""
    hw, cz, hh = body_section(d, t)
    f = (z - cz) / hh if hh > 0 else 2.0
    if abs(f) >= 1:
        return 0.0
    bn = d.get('bn', BODY_N)
    n_z = bn[1] if f > 0 else bn[2]
    return hw * (1 - abs(f) ** n_z) ** (1 / bn[0])


def top_x(d, t, x):
    """The body's top surface at station t and x across the car (the centre line is the highest)."""
    hw, cz, hh = body_section(d, t)
    f = abs(x) / hw if hw > 0 else 2.0
    if f >= 1:
        return cz
    bn = d.get('bn', BODY_N)
    return cz + hh * (1 - f ** bn[0]) ** (1 / bn[1])


def end_at(d, z, sgn):
    """Where the body ends at height z: the nose (sgn +1) or the tail (-1). A part set on an end sits on its surface."""
    t = 2.24 * sgn
    while side_x(d, t, z) <= 0.0 and abs(t) > 0.05:
        t -= 0.01 * sgn
    return t


def cabin_ring(d):
    bottom = d['cowl'] - 0.3   # the glass starts inside the body and rises out of it

    def ring(t):
        r = math.sqrt(max(0.0, 1 - (abs(t - 0.035) / 1.03) ** 2.6))
        y1 = ease(cabin_top(d), t)
        return superellipse(ease(cabin_half_w(d), t) * r, (bottom + y1) / 2, (y1 - bottom) / 2 * r, d.get('cM', 28), *d.get('cn', (3.0, 2.8, 3.2)))
    return ring


# ---------- simple shapes (each returns (verts, faces) with absolute coordinates) ----------
def box(c, s):
    x, y, z = c
    hx, hy, hz = s[0] / 2, s[1] / 2, s[2] / 2
    verts = [(x + a * hx, y + b * hy, z + e * hz) for a, b, e in product((-1, 1), repeat=3)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    return verts, faces


def ellipsoid(c, r, seg=14, rings=6):
    verts = [(c[0], c[1], c[2] + r[2])]
    for i in range(1, rings):
        phi = math.pi * i / rings
        for j in range(seg):
            th = 2 * math.pi * j / seg
            verts.append((c[0] + r[0] * math.sin(phi) * math.cos(th), c[1] + r[1] * math.sin(phi) * math.sin(th),
                          c[2] + r[2] * math.cos(phi)))
    bottom = len(verts)
    verts.append((c[0], c[1], c[2] - r[2]))

    def idx(i, j):
        return 1 + (i - 1) * seg + (j % seg)
    faces = [(0, idx(1, j), idx(1, j + 1)) for j in range(seg)]
    for i in range(1, rings - 1):
        for j in range(seg):
            faces.append((idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)))
    faces += [(bottom, idx(rings - 1, j + 1), idx(rings - 1, j)) for j in range(seg)]
    return verts, faces


def loft_loops(loops):
    """A tube through closed loops of points (the same count in each), capped at both ends."""
    n = len(loops[0])
    verts, faces, starts = [], [], []
    for L in loops:
        starts.append(len(verts))
        verts.extend(L)
    for a, b in zip(starts, starts[1:]):
        for j in range(n):
            k = (j + 1) % n
            faces.append((a + j, a + k, b + k, b + j))
    faces.append(tuple(starts[0] + j for j in range(n)))
    faces.append(tuple(starts[-1] + j for j in reversed(range(n))))
    return verts, faces


def cylinder(c, axis, r, length, seg=20):
    ai = 'xyz'.index(axis)
    ui, vi = [i for i in range(3) if i != ai]

    def ring(a):
        out = []
        for j in range(seg):
            th = 2 * math.pi * j / seg
            p = list(c)
            p[ai] += a
            p[ui] += r * math.cos(th)
            p[vi] += r * math.sin(th)
            out.append(tuple(p))
        return out
    return loft_loops([ring(-length / 2), ring(length / 2)])


def revolve(profile, c, seg=36):
    """A closed profile of (a, r) pairs, a along the X axis through c and r out from it, turned all the way round."""
    P = len(profile)
    verts = []
    for j in range(seg):
        th = 2 * math.pi * j / seg
        cs, sn = math.cos(th), math.sin(th)
        for a, r in profile:
            verts.append((c[0] + a, c[1] + r * cs, c[2] + r * sn))
    faces = []
    for j in range(seg):
        k = (j + 1) % seg
        for i in range(P):
            m = (i + 1) % P
            faces.append((j * P + i, k * P + i, k * P + m, j * P + m))
    return verts, faces


def rect_loop(c, phi, r, tw, ac, th):
    """A rectangle on a wheel's plane at angle phi (0 is forward, +Y): r out from the axle, tw wide, th thick."""
    ry, rz = math.cos(phi), math.sin(phi)      # the spoke's direction in (y, z)
    ty, tz = -math.sin(phi), math.cos(phi)     # across the spoke
    out = []
    for sa, st in ((-1, -1), (-1, 1), (1, 1), (1, -1)):
        a = ac + sa * th / 2
        s = st * tw / 2
        out.append((c[0] + a, c[1] + r * ry + s * ty, c[2] + r * rz + s * tz))
    return out


def merge(parts):
    verts, faces = [], []
    for v, f in parts:
        off = len(verts)
        verts.extend(v)
        faces.extend(tuple(i + off for i in face) for face in f)
    return verts, faces


# ---------- Blender objects: a solid from points, booleans, modifiers ----------
def shape_from(name, part):
    verts, faces = part
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])   # solids need outward faces for the booleans
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def apply_modifier(ob, mod):
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.modifier_apply(modifier=mod.name)


# ---------- the car: parts go into one bmesh per material group ----------
class Car:
    def __init__(self, d):
        self.d = d
        self.name = d['name']
        self.G = {g: bmesh.new() for g in range(7)}
        self.meshes = []
        self.lod = []

    def add(self, g, part):
        if g == RIM and self.d.get('darkRims'):   # dark wheels: the rims and discs take the trim's matte finish
            g = TRIM
        verts, faces = part
        tmp = bmesh.new()
        tv = [tmp.verts.new(v) for v in verts]
        tmp.verts.ensure_lookup_table()
        for f in faces:
            try:
                tmp.faces.new([tv[i] for i in f])
            except ValueError:
                pass
        bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces[:])   # each part faces outwards
        G = self.G[g]
        base = [G.verts.new(v.co) for v in tmp.verts]
        G.verts.ensure_lookup_table()
        for f in tmp.faces:
            try:
                G.faces.new([base[v.index] for v in f.verts])
            except ValueError:
                pass
        tmp.free()

    def add_object(self, g, ob):
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        verts = [tuple(v.co) for v in bm.verts]
        faces = [tuple(v.index for v in f.verts) for f in bm.faces]
        bm.free()
        self.add(g, (verts, faces))

    def add_object_split(self, g, g_alt, ob, pred):
        """Like add_object, but the faces whose centre pred accepts go to the group g_alt instead of g."""
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        bm.verts.ensure_lookup_table()
        groups = {g: [], g_alt: []}
        for f in bm.faces:
            groups[g_alt if pred(tuple(f.calc_center_median())) else g].append(f)
        for grp, faces in groups.items():
            used = sorted({v.index for f in faces for v in f.verts})
            at = {i: k for k, i in enumerate(used)}
            verts = [tuple(bm.verts[i].co) for i in used]
            self.add(grp, (verts, [tuple(at[v.index] for v in f.verts) for f in faces]))
        bm.free()

    def stretch(self, d):
        """Set the car to its published length (d['length']), keeping the wheelbase and the photo's split of the two overhangs.
        Only what lies beyond each wheel (0.42 m past its centre) moves, so the wheels stay round."""
        bf, br = d['yF'] + 0.42, -d['yR'] + 0.42
        over_f, over_r = d['t1'] - d['yF'], d['yR'] - d['t0']
        total = d['length'] - (d['yF'] - d['yR'])
        F = total * over_f / (over_f + over_r)
        R = total - F
        kf = (d['yF'] + F - bf) / (d['t1'] - bf)
        kr = (d['yR'] - R + br) / (d['t0'] + br)

        def warp(y):
            if y > bf:
                return bf + (y - bf) * kf
            if y < -br:
                return -br + (y + br) * kr
            return y
        for bm in self.G.values():
            for v in bm.verts:
                v.co.y = warp(v.co.y)

    def finalize(self):
        for g in range(7):
            bm = self.G[g]
            if not bm.faces:
                continue
            bmesh.ops.triangulate(bm, faces=bm.faces[:])
            for e in bm.edges:
                e.smooth = len(e.link_faces) == 2 and e.calc_face_angle() < SHARP
            for f in bm.faces:
                f.smooth = True
            me = bpy.data.meshes.new(f'{self.name}-{g}')
            bm.to_mesh(me)
            me.update()
            bm.free()
            self.meshes.append((g, me))

    def make_lod(self):
        """The far level of detail: each group decimated by its own ratio (the material groups stay apart)."""
        for g, me in self.meshes:
            ob = bpy.data.objects.new(f'{self.name}-lod-{g}', me.copy())
            bpy.context.scene.collection.objects.link(ob)
            mod = ob.modifiers.new('decimate', 'DECIMATE')
            mod.decimate_type = 'COLLAPSE'
            mod.ratio = LOD_RATIO[g]
            apply_modifier(ob, mod)
            self.lod.append((g, ob.data))
            bpy.data.objects.remove(ob, do_unlink=True)


# ---------- the parts of one car ----------
def wheel_centres(d):
    W = d['W']
    out = []
    for s in (-1, 1):   # the front pair sits a little inside the track, the rear pair wider and bigger
        out.append(((s * d.get('tF', 0.9 * W), d.get('yF', 1.38), d['rT']), d['rT'], 0.28, 0.18))
    for s in (-1, 1):
        out.append(((s * d.get('tR', 0.98 * W), d.get('yR', -1.32), d['rR']), d['rR'], 0.32, 0.175))
    return out


def cut_body(d, body):
    """The wheel arches and the side intakes, cut from the body in one boolean."""
    cutters = []
    for c, R, _, _ in wheel_centres(d):
        for s in (-1, 1):
            x0, x1 = 0.6 * d['W'], 3.0      # the arch is cut from the side, from the body's outer edge inwards
            cutters.append(cylinder((s * (x0 + x1) / 2, c[1], R), 'x', R + 0.045, x1 - x0, seg=28))
    if d['intakes']:
        for s in (-1, 1):
            hw = ease(plan_knots(d), 0.75)
            cutters.append(box((s * hw, 0.75, 0.6), (0.5, 0.46, 0.24)))
    cut = shape_from('cutters', merge(cutters))
    mod = body.modifiers.new('cut', 'BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.object = cut
    mod.solver = 'EXACT'
    apply_modifier(body, mod)
    bpy.data.objects.remove(cut, do_unlink=True)


WINDOW_FLOOR = 0.72   # the side window's recess: the body is cut back to this half width, and the glass sits on it


def cut_windows(d, body):
    """Each side's window: the body is cut back to a flat floor at WINDOW_FLOOR over the window, so the glass shows."""
    w = d['windows']
    cutters = []
    for s in (-1, 1):
        cutters.append(box((s * (WINDOW_FLOOR + 0.6), (w['y0'] + w['y1']) / 2, (w['z0'] + w['z1']) / 2),
                           (1.2, w['y1'] - w['y0'], w['z1'] - w['z0'])))
    cut = shape_from('window-cutters', merge(cutters))
    mod = body.modifiers.new('windows', 'BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.object = cut
    mod.solver = 'EXACT'
    apply_modifier(body, mod)
    bpy.data.objects.remove(cut, do_unlink=True)


def add_windows(car, d):
    """The side glass, on the window floor."""
    w = d['windows']
    for s in (-1, 1):
        lo, hi = sorted((s * WINDOW_FLOOR, s * (WINDOW_FLOOR + 0.015)))
        car.add(GLASS, prism([(w['y0'], w['z0']), (w['y1'], w['z0']), (w['y1'], w['z1']), (w['y0'], w['z1'])], 'yz', lo, hi))


def add_wheel(car, c, R, w, disc_r):
    rim_r = R - 0.08                     # a low-profile tyre: 8 cm of sidewall over the rim
    tyre = [(-0.46 * w, rim_r), (-0.5 * w, rim_r + 0.02), (-0.5 * w, R - 0.03), (-0.49 * w, R - 0.01), (-0.44 * w, R),
            (0.44 * w, R), (0.49 * w, R - 0.01), (0.5 * w, R - 0.03), (0.5 * w, rim_r + 0.02), (0.46 * w, rim_r)]
    car.add(TYRE, revolve(tyre, c))
    car.add(RIM, revolve([(0.07, rim_r - 0.014), (0.07, rim_r), (0.125, rim_r), (0.125, rim_r - 0.014)], c))   # lip
    car.add(RIM, revolve([(-0.018, 0.115), (-0.018, disc_r), (0.018, disc_r), (0.018, 0.115)], c))          # disc
    car.add(RIM, cylinder((c[0] + 0.115, c[1], c[2]), 'x', 0.07, 0.05, seg=20))                             # hub cap
    for k in range(5):                                                                                       # ten spokes:
        phi = 2 * math.pi * k / 5 + 0.35                                                                     # five double spokes
        for off in (-0.06, 0.06):
            car.add(RIM, loft_loops([rect_loop(c, phi + off, 0.075, 0.07, 0.085, 0.05),
                                     rect_loop(c, phi + off, 0.16, 0.06, 0.095, 0.04),
                                     rect_loop(c, phi + off, rim_r - 0.012, 0.08, 0.1, 0.03)]))
    car.add(RIM, revolve([(-0.05, 0.2), (-0.05, rim_r - 0.07), (-0.012, rim_r - 0.07), (-0.012, 0.2)], c))  # brake disc
    for k in range(5):                                                                                       # five lug nuts
        a = 2 * math.pi * k / 5 + 0.35
        car.add(RIM, cylinder((c[0] + 0.145, c[1] + 0.045 * math.cos(a), c[2] + 0.045 * math.sin(a)), 'x', 0.014, 0.03, seg=8))
    car.add(car.d.get('caliperG', TRIM), loft_loops([rect_loop(c, 0.0, 0.12, 0.08, -0.03, 0.075),                                  # caliper
                              rect_loop(c, 0.0, rim_r - 0.05, 0.08, -0.03, 0.075)]))


def add_arch_flares(d, car):
    """A painted lip round each arch, so the cut has an edge of paint rather than a hole in the body."""
    for c, R, _, _ in wheel_centres(d):
        for s in (-1, 1):
            hw = ease(plan_knots(d), c[1])
            profile = [(s * hw * 0.86, R + 0.025), (s * (hw + 0.012), R + 0.025), (s * (hw + 0.012), R + 0.05),
                       (s * hw * 0.86, R + 0.05)]
            car.add(PAINT, revolve(profile, (0.0, c[1], c[2]), seg=28))


def add_headlamps(car, d):
    """Each headlamp: a dark housing, a lens, and a light bar along its top edge."""
    yl = 1.98
    zl = body_top(d, yl) - 0.05
    for s in (-1, 1):
        xl = s * ease(plan_knots(d), yl) * 0.5
        if d['slimLights']:
            car.add(TRIM, box((xl, yl, zl - 0.006), (0.36, 0.17, 0.04)))   # the housing is sunk into the nose
            car.add(LAMP, ellipsoid((xl, yl - 0.01, zl + 0.03), (0.15, 0.06, 0.018), 12, 5))
            car.add(LAMP, ellipsoid((xl, yl + 0.07, zl + 0.028), (0.16, 0.01, 0.01), 10, 4))   # the light bar
        else:
            car.add(TRIM, ellipsoid((xl, yl, zl + 0.005), (0.12, 0.12, 0.04), 16, 6))
            car.add(LAMP, ellipsoid((xl, yl + 0.01, zl + 0.02), (0.09, 0.09, 0.02), 16, 5))


def add_tail_lamps(car, d):
    zt = body_top(d, -2.0) - 0.07
    for s in (-1, 1):
        xt = s * ease(plan_knots(d), -2.0) * 0.62
        car.add(TRIM, box((xt, -2.18, zt), (0.42, 0.06, 0.09)))
        car.add(TAIL, box((xt, -2.21, zt), (0.36, 0.03, 0.04)))


def add_intakes(d, car):
    """Side intakes: a dark inner box and louvres across the opening."""
    if not d['intakes']:
        return
    for s in (-1, 1):
        hw = ease(plan_knots(d), 0.75)
        car.add(TRIM, box((s * (hw - 0.12), 0.75, 0.6), (0.3, 0.38, 0.2)))
        for z in (0.52, 0.57, 0.62, 0.67):
            car.add(TRIM, box((s * (hw - 0.02), 0.75, z), (0.03, 0.4, 0.012)))


def add_details(car):
    d = car.d
    top = body_top(d, -1.85)
    for s in (-1, 1):                                       # door mirrors, at the top of the door
        car.add(TRIM, box((s * (ease(plan_knots(d), 0.45) + 0.06), 0.45, 0.72), (0.14, 0.2, 0.08)))
    car.add(TRIM, box((0, 2.12, 0.1), (d.get('splW', 1.5), 0.28, 0.025)))   # front splitter
    car.add(TRIM, box((0, -1.98, 0.2), (1.25, 0.5, 0.05)))   # rear diffuser
    for s in (-1, 1):                                       # twin exhaust tips
        car.add(RIM, cylinder((s * 0.3, -2.22, 0.3), 'y', 0.05, 0.12, seg=16))
    h = d['spoilerH']
    if d['wing'] == 'wing':                                  # a rear wing on two uprights
        car.add(TRIM, box((0, -1.98, h), (1.5, 0.2, 0.03)))
        for s in (-1, 1):
            car.add(TRIM, box((s * 0.45, -1.98, (h + top) / 2), (0.05, 0.12, h - top)))
    else:                                                    # a fin on the deck
        car.add(TRIM, box((0, -1.85, h), (0.03, 0.75, 0.3)))
        car.add(TRIM, box((0, -1.85, (h + top) / 2), (0.05, 0.1, h - top)))


def prism(poly, plane, lo, hi):
    """A convex polygon made into a solid: in the 'xz' plane (x, z) it runs along y from lo to hi; in 'xy' (x, y) along z."""
    n = len(poly)
    if plane == 'xz':
        a = [(x, lo, z) for x, z in poly]
        b = [(x, hi, z) for x, z in poly]
    elif plane == 'yz':
        a = [(lo, y, z) for y, z in poly]
        b = [(hi, y, z) for y, z in poly]
    else:
        a = [(x, y, lo) for x, y in poly]
        b = [(x, y, hi) for x, y in poly]
    verts = a + b
    faces = [tuple(range(n)), tuple(n + i for i in reversed(range(n)))]
    faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return verts, faces


def strip(p0, p1, w):
    """A flat strip of width w from p0 to p1, each an (a, b) pair in the plane it lies in."""
    dx, dz = p1[0] - p0[0], p1[1] - p0[1]
    L = math.hypot(dx, dz) or 1.0
    nx, nz = -dz / L * w / 2, dx / L * w / 2
    return [(p0[0] + nx, p0[1] + nz), (p1[0] + nx, p1[1] + nz), (p1[0] - nx, p1[1] - nz), (p0[0] - nx, p0[1] - nz)]


def px_yz(x, y):
    """A point of the side photo, in pixels, as (y, z) in the car's metres (nose at +y, the ground at z 0)."""
    return (1029.5 - x) / 403.02, (888.0 - y) / 403.02


def edge_y(p, q, z):
    """The y at height z along the straight edge from p to q (each a (y, z) pair)."""
    (y0, z0), (y1, z1) = p, q
    return y0 + (y1 - y0) * (z - z0) / (z1 - z0)


def add_photo_details(car, d):
    """The photo's details: the scissor doors raised, with their glass; the side scoops; the red pinstripes and nose stripes;
    the front winglets and chin intake; the rear wing's end plates and a second plate; hexagonal exhaust tips."""
    A, B = px_yz(610, 700), px_yz(790, 100)     # the door's front edge, from the sill up to the top
    C, D = px_yz(935, 250), px_yz(960, 700)     # and its rear edge
    for s in (-1, 1):
        lo, hi = sorted((s * 0.95, s * 1.0))
        car.add(PAINT, prism([A, B, C, D], 'yz', lo, hi))                    # the raised door
        g_lo, g_hi = sorted((s * 1.0, s * 1.006))
        z1 = 1.15
        car.add(GLASS, prism([(edge_y(A, B, z1), z1), B, C, (edge_y(D, C, z1), z1)], 'yz', g_lo, g_hi))   # the door glass, up to the top edge
        lo, hi = sorted((s * 0.9, s * 1.0))
        car.add(TRIM, prism([(-0.75, 0.5), (-0.95, 0.56), (-1.05, 0.72), (-0.8, 0.8)], 'yz', lo, hi))   # the side scoop
        for i in range(72):                                                  # the red pinstripe along the shoulder, dense so it reads as a line
            y = 2.0 - i * 0.055
            z = body_top(d, y) - 0.09
            x = side_x(d, y, z)
            if x > 0.0:
                car.add(TAIL, box((s * (x + 0.002), y, z), (0.012, 0.075, 0.014)))
        car.add(TRIM, prism([(s * 0.9, 0.08), (s * 1.08, 0.18), (s * 1.0, 0.2), (s * 0.9, 0.12)], 'xz', 1.95, 2.25))   # winglet
        yn = end_at(d, 0.2, 1)
        car.add(TAIL, prism(strip((s * 0.88, 0.3), (s * 0.3, 0.1), 0.015), 'xz', yn - 0.02, yn + 0.01))   # nose stripe
        lo, hi = sorted((s * 0.78, s * 0.81))
        h = d['spoilerH']
        car.add(TRIM, prism([(-1.8, h - 0.25), (-2.0, h - 0.25), (-2.0, h + 0.3), (-1.85, h + 0.3)], 'yz', lo, hi))   # end plate (short: the stretch lengthens it)
        hexa = [(s * 0.3 + 0.085 * math.cos(math.radians(60 * k)), 0.3 + 0.085 * math.sin(math.radians(60 * k))) for k in range(6)]
        car.add(RIM, prism(hexa, 'xz', -2.10, -2.16))                        # hexagonal exhaust tip, just past the tail
    yb = end_at(d, 0.236, 1)
    wb = max(side_x(d, yb - 0.12, 0.236), 0.05)
    car.add(TAIL, box((0, yb - 0.02, 0.236), (1.6 * wb, 0.08, 0.016)))   # the red lip under the splitter, as in the photo
    yc = end_at(d, 0.25, 1)
    car.add(TRIM, prism([(-0.5, 0.2), (0.5, 0.2), (0.42, 0.3), (-0.42, 0.3)], 'xz', yc - 0.06, yc + 0.02))   # chin intake
    car.add(TRIM, box((0, -2.05, d['spoilerH'] + 0.08), (1.5, 0.2, 0.03)))   # the wing's second plate


def add_pods(car, d):
    """The angled headlight pods with their LED strips (as on the photo's front), and a swept front splitter wing."""
    for s in (-1, 1):
        yf = end_at(d, 0.38, 1)
        pod = [(s * 0.22, 0.52), (s * 0.86, 0.40), (s * 0.86, 0.28), (s * 0.30, 0.22)]
        car.add(TRIM, prism(pod, 'xz', yf - 0.10, yf + 0.03))
        for p0, p1 in (((s * 0.25, 0.34), (s * 0.86, 0.42)), ((s * 0.86, 0.42), (s * 0.55, 0.55))):
            car.add(LAMP, prism(strip(p0, p1, 0.02), 'xz', yf - 0.02, yf + 0.03))   # flush with the pod's front
    car.add(TRIM, prism([(-1.0, 2.0), (1.0, 2.0), (0.9, 2.22), (-0.9, 2.22)], 'xy', 0.08, 0.12))   # the front wing


def on_side(car, d, s, g, y, z, size):
    """A box on the side of the body at (y, z): it sinks a little into the body and stands out by about its depth."""
    x = side_x(d, y, z)
    if x > 0.0:
        car.add(g, box((s * (x + size[0] / 2 - 0.004), y, z), size))


def side_hrun(car, d, s, g, y0, y1, zc, hz, depth=0.02, n=6):
    """A run of boxes along the side, from y0 to y1 at height zc and hz tall: a skirt, the glass band, a panel gap."""
    for i in range(n):
        ya = y0 + (y1 - y0) * i / n
        yb = y0 + (y1 - y0) * (i + 1) / n
        ym = (ya + yb) / 2
        x = side_x(d, ym, zc)
        if x > 0.0:
            car.add(g, box((s * (x + depth / 2 - 0.004), ym, zc), (depth, yb - ya + 0.01, hz)))


def side_vrun(car, d, s, g, y, z0, z1, depth=0.02, n=6):
    """A vertical panel gap on the side at station y, from height z0 to z1."""
    for i in range(n):
        za = z0 + (z1 - z0) * i / n
        zb = z0 + (z1 - z0) * (i + 1) / n
        zm = (za + zb) / 2
        x = side_x(d, y, zm)
        if x > 0.0:
            car.add(g, box((s * (x + depth / 2 - 0.004), y, zm), (depth, 0.012, zb - za + 0.01)))


def top_run(car, d, x, g, y0, y1, w=0.014, n=6):
    """A seam along the top of the body at x across the car, from station y0 to y1 (a hood edge)."""
    for i in range(n):
        ya = y0 + (y1 - y0) * i / n
        yb = y0 + (y1 - y0) * (i + 1) / n
        ym = (ya + yb) / 2
        car.add(g, box((x, ym, top_x(d, ym, x) - 0.002), (w, yb - ya + 0.01, 0.02)))


def add_roof(car, d):
    """A painted roof over the middle of the glasshouse, so the glass shows at the windscreen and the rear window."""
    ring = cabin_ring(d)
    loops = []
    for t in linspace(-0.62, 0.62, 12):
        pts = ring(t)
        zc = (max(z for _, z in pts) + min(z for _, z in pts)) / 2
        k = 1.015                                   # a little outside the glass
        loops.append([(x * k, t, zc + (z - zc) * k) for x, z in pts[:len(pts) // 2 + 1]])   # the top half of the ring, angles 0 to pi
    car.add(TRIM if d.get('blackRoof') else PAINT, loft_loops(loops))


# The black half-width of the nose at each height (z, in metres), from the front photo: the bonnet is black across its full
# width, the black narrows to the nose's centre, and the silver wings run outside the headlight V down to the bumper corners.
NOSE_BLACK = [(0.25, 0.5), (0.4, 0.35), (0.6, 0.6), (0.8, 0.95), (1.2, 1.0)]


def black_nose(d, c):
    """The bonnet and the nose's centre, painted black as in the photo; the wings and sides stay in the paint colour."""
    x, y, z = c
    return y > 0.9 and z > 0.25 and abs(x) < ease(NOSE_BLACK, z)


def add_extras(car):
    """The parts added to every car: bumpers, grille, fog lights and indicators, the hood and engine cover with their seams
    and vents, the panel gaps, doors and handles, side glass, skirts and fender vents, the painted roof, the exhaust, the
    plates and the fuel cap. Each part is set on the body's own surface (side_x, top_x and end_at), so none floats off it."""
    d = car.d
    if d.get('shark'):   # a dark blade vent down the middle of the bonnet, as on the photo
        car.add(TRIM, box((0, 1.45, top_x(d, 1.45, 0.0) - 0.002), (0.3, 0.7, 0.02)))
    # the nose: bumper, grille, the splitter's end plates, fog lights and front indicators
    yf = end_at(d, 0.3, 1)
    wf = max(side_x(d, yf - 0.12, 0.3), 0.05)
    car.add(TRIM, box((0, yf - 0.02, 0.3), (1.6 * wf, 0.08, 0.12)))                      # front bumper
    yg = end_at(d, 0.46, 1)
    wg = max(side_x(d, yg - 0.12, 0.46), 0.05)
    car.add(TRIM, box((0, yg - 0.015, 0.46), (0.8 * wg, 0.06, 0.08)))                    # grille opening
    for z in (0.43, 0.46, 0.49):
        car.add(TRIM, box((0, yg + 0.022, z), (0.7 * wg, 0.01, 0.008)))                  # grille bars
    for s in (-1, 1):
        car.add(TRIM, box((s * d.get('splW', 1.5) / 2, 2.12, 0.12), (0.03, 0.3, 0.12)))                    # splitter end plate
        yfog = end_at(d, 0.22, 1)
        xfog = 0.55 * max(side_x(d, yfog - 0.15, 0.22), 0.05)
        car.add(TRIM, box((s * xfog, yfog - 0.02, 0.22), (0.12, 0.06, 0.08)))           # fog light housing
        car.add(LAMP, ellipsoid((s * xfog, yfog + 0.012, 0.22), (0.035, 0.012, 0.025), 10, 4))   # fog lens
        xi = 0.85 * max(side_x(d, yf - 0.12, 0.36), 0.05)
        car.add(LAMP, box((s * xi, yf - 0.02, 0.36), (0.08, 0.04, 0.05)))               # front indicator
    # the hood: its edges, the windscreen-base seam and four vents
    for s in (-1, 1):
        top_run(car, d, s * 0.46, TRIM, 1.04, 1.8, n=14)
    car.add(TRIM, box((0, 1.04, top_x(d, 1.04, 0.0) - 0.002), (0.92, 0.014, 0.02)))
    for x in (-0.2, 0.2):
        for y in (1.3, 1.42):
            car.add(TRIM, box((x, y, top_x(d, y, x) - 0.004), (0.14, 0.05, 0.02)))      # hood vents
    # the engine cover: its seam and vents
    car.add(TRIM, box((0, -1.12, top_x(d, -1.12, 0.0) - 0.002), (1.1, 0.014, 0.02)))
    for x in (-0.22, 0.22):
        for y in (-1.3, -1.45):
            car.add(TRIM, box((x, y, top_x(d, y, x) - 0.004), (0.2, 0.06, 0.02)))       # engine cover vents
    # the tail: bumper, number plate, exhaust pipes, diffuser fins and the high brake light on a wing
    yr = end_at(d, 0.32, -1)
    car.add(TRIM, box((0, yr - 0.02, 0.32), (0.7, 0.08, 0.12)))                          # rear bumper
    car.add(TRIM, box((0, yr - 0.065, 0.3), (0.34, 0.01, 0.1)))                          # number plate
    for s in (-1, 1):
        car.add(TRIM, cylinder((s * 0.3, -2.1, 0.3), 'y', 0.042, 0.12, seg=14))          # exhaust pipes
    for x in (-0.4, 0.0, 0.4):
        car.add(TRIM, box((x, -1.98, 0.24), (0.02, 0.42, 0.14)))                         # diffuser fins
    if d['wing'] == 'wing':
        car.add(TAIL, box((0, -2.09, d['spoilerH']), (0.5, 0.02, 0.025)))               # high brake light on the wing
    # the sides: skirts, side glass, door gaps, handles, fuel cap and fender vents
    for s in (-1, 1):
        side_hrun(car, d, s, TRIM, -0.95, 0.95, 0.2, 0.1, depth=0.07, n=4)              # sill skirt
        if not d.get('faceted'):  # the faceted body's own glass is enough
            side_hrun(car, d, s, GLASS, -0.98, 0.84, 0.8, 0.2, depth=0.03, n=8)             # side glass
        side_vrun(car, d, s, TRIM, 0.46, 0.22, 0.7)                                      # front door edge
        side_vrun(car, d, s, TRIM, -0.58, 0.22, 0.7)                                     # rear door edge
        side_hrun(car, d, s, TRIM, -0.58, 0.46, 0.22, 0.02, depth=0.012, n=3)           # sill gap
        side_hrun(car, d, s, TRIM, -0.58, 0.46, 0.7, 0.02, depth=0.012, n=3)            # belt gap
        on_side(car, d, s, TRIM, 0.1, 0.6, (0.03, 0.12, 0.03))                           # door handle
        on_side(car, d, s, TRIM, -1.78, 0.6, (0.02, 0.1, 0.1))                           # fuel cap
        for y in (1.7, 1.8, 1.9):
            on_side(car, d, s, TRIM, y, 0.62, (0.02, 0.05, 0.12))                         # front fender vents
        for y in (-1.5, -1.6):
            on_side(car, d, s, TRIM, y, 0.78, (0.02, 0.05, 0.1))                          # rear fender vents
    add_roof(car, d)


def build_car(d):
    car = Car(d)
    body = shape_from(d['name'] + '-body', station_loft(linspace(d.get('t0', -2.24), d.get('t1', 2.24), N_BODY), body_ring(d)))
    bm = bmesh.new()
    bm.from_mesh(body.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(body.data)
    bm.free()
    cut_body(d, body)
    if d.get('windows'):
        cut_windows(d, body)
    if d.get('blackNose'):
        car.add_object_split(PAINT, TRIM, body, lambda c: black_nose(d, c))
    else:
        car.add_object(PAINT, body)
    bpy.data.objects.remove(body, do_unlink=True)
    cabin = shape_from(d['name'] + '-cabin', station_loft(linspace(-1.06, 0.99, 22), cabin_ring(d)))
    car.add_object(GLASS, cabin)
    bpy.data.objects.remove(cabin, do_unlink=True)
    for c, R, w, disc in wheel_centres(d):
        add_wheel(car, c, R, w, disc)
    add_arch_flares(d, car)
    if not d.get('podLights'):
        add_headlamps(car, d)
    add_tail_lamps(car, d)
    add_intakes(d, car)
    add_details(car)
    add_extras(car)
    if d.get('podLights'):
        add_pods(car, d)
    if d.get('photoDetails'):
        add_photo_details(car, d)
    if d.get('windows'):
        add_windows(car, d)
    if d.get('length'):
        car.stretch(d)          # before finalize, so the normals follow the new shape
    car.finalize()
    car.make_lod()
    return car


# ---------- export: the game's frame, quantised, and base64 like the other baked meshes ----------
def export_meshes(meshes):
    parts, tris_total, verts_total = [], 0, 0
    for g, me in meshes:
        index, pos, nrm, tris = {}, [], [], []
        cn = me.corner_normals
        for poly in me.polygons:
            for li in poly.loop_indices:
                v = me.loops[li].vertex_index
                n = cn[li].vector
                key = (v, round(n.x * 127), round(n.y * 127), round(n.z * 127))
                if key not in index:
                    index[key] = len(pos) // 3
                    co = me.vertices[v].co
                    pos.extend((round(-co.x * POS_SCALE), round(co.z * POS_SCALE), round(co.y * POS_SCALE)))
                    nrm.extend((max(-127, min(127, round(-n.x * 127))), max(-127, min(127, round(n.z * 127))),
                                max(-127, min(127, round(n.y * 127)))))
                tris.append(index[key])
        n_verts = len(pos) // 3
        assert n_verts < 65536, 'a material group has too many vertices for uint16 indices'
        parts.append(dict(g=g, n=n_verts,
                          p=base64.b64encode(struct.pack('<%dh' % len(pos), *pos)).decode('ascii'),
                          m=base64.b64encode(struct.pack('<%db' % len(nrm), *nrm)).decode('ascii'),
                          i=base64.b64encode(struct.pack('<%dH' % len(tris), *tris)).decode('ascii')))
        tris_total += len(tris) // 3
        verts_total += n_verts
    return parts, tris_total, verts_total


def write_js(all_levels):
    lines = [
        '// Generated by city/tools/make_supercars.py (Blender): the five supercars as baked geometry. Each design has a',
        '// full-detail level (hi, for near cars) and a decimated one (lo, for far cars); each level is a list of material',
        '// groups. Positions are int16 in units of 1/8192 m, normals are int8 in units of 1/127, and indices are uint16',
        '// into each group. The groups are in the material order of vehicles.js: paint, glass, tyre, rim, trim, lamp, tail.',
        'export const SUPERCAR_MESHES = {',
    ]
    for name, hi, lo in all_levels:
        lines.append(f'  {json.dumps(name)}: {{')
        for label, parts in (('hi', hi), ('lo', lo)):
            lines.append(f'    {label}: [')
            for p in parts:
                lines.append(f'      {{ g: {p["g"]}, n: {p["n"]}, p: "{p["p"]}", m: "{p["m"]}", i: "{p["i"]}" }},')
            lines.append('    ],')
        lines.append('  },')
    lines.append('};')
    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    with open(OUT_JS, 'w') as f:
        f.write('\n'.join(lines) + '\n')


# ---------- preview: Blender looks, so the models can be checked by eye ----------
def srgb_to_linear(c):
    return tuple(v ** 2.2 for v in c)


def make_material(name, colour, rough, metal=0.0, coat=0.0, emit=None, emit_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')

    def set_in(key, val):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = val
    set_in('Base Color', (*colour, 1.0))
    set_in('Roughness', rough)
    set_in('Metallic', metal)
    set_in('Coat Weight', coat)
    set_in('Coat Roughness', 0.05)
    if emit:
        set_in('Emission Color', (*emit, 1.0))
        set_in('Emission Strength', emit_strength)
    return m


def look_at(cam, target):
    direction = Vector(target) - cam.location
    cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()


def build_preview_scene(cars):
    scene = bpy.context.scene
    ground = bpy.data.meshes.new('ground')
    ground.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)])
    ground.update()
    ground.materials.append(make_material('asphalt', (0.05, 0.05, 0.055), 0.8))
    scene.collection.objects.link(bpy.data.objects.new('ground', ground))
    for i, car in enumerate(cars):
        col = srgb_to_linear(car.d['colour'])
        mats = [make_material('paint', col, 0.3, metal=0.55, coat=1.0),
                make_material('glass', (0.01, 0.015, 0.02), 0.05, coat=1.0),
                make_material('tyre', (0.02, 0.02, 0.022), 0.85),
                make_material('rim', (0.6, 0.62, 0.66), 0.28, metal=1.0),
                make_material('trim', (0.02, 0.02, 0.022), 0.4, coat=0.5),
                make_material('lamp', (0.9, 0.95, 1.0), 0.1, emit=(1.0, 0.97, 0.88), emit_strength=6.0),
                make_material('tail', (0.3, 0.01, 0.01), 0.2, emit=(1.0, 0.05, 0.03), emit_strength=3.0)]
        for g, me in car.meshes:
            me.materials.clear()
            me.materials.append(mats[g])
            ob = bpy.data.objects.new(f'{car.name}-{g}', me)
            ob.location = ((i - 2) * 4.6, 0, 0)
            ob.rotation_euler = (0, 0, math.radians(-25))
            scene.collection.objects.link(ob)
    sun = bpy.data.lights.new('sun', 'SUN')
    sun.energy = 3.5
    sun_ob = bpy.data.objects.new('sun', sun)
    sun_ob.rotation_euler = (math.radians(55), 0, math.radians(30))
    scene.collection.objects.link(sun_ob)
    world = bpy.data.worlds.new('studio')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.55, 0.6, 0.68, 1.0)
    scene.world = world


def render(cam_loc, target, lens, path, res, samples=48):
    scene = bpy.context.scene
    for ob in [o for o in scene.objects if o.type == 'CAMERA']:
        bpy.data.objects.remove(ob, do_unlink=True)
    cam_data = bpy.data.cameras.new('cam')
    cam_data.lens = lens
    cam = bpy.data.objects.new('cam', cam_data)
    scene.collection.objects.link(cam)
    cam.location = cam_loc
    look_at(cam, target)
    scene.camera = cam
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    cars = [build_car(d) for d in DESIGNS]
    all_levels = []
    for car in cars:
        hi, hi_tris, _ = export_meshes(car.meshes)
        lo, lo_tris, _ = export_meshes(car.lod)
        all_levels.append((car.name, hi, lo))
        kb = sum(len(p['p']) + len(p['m']) + len(p['i']) for p in hi + lo) // 1024
        print(f'{car.name}: hi {hi_tris} triangles, lo {lo_tris} triangles, {kb} KB base64')
    write_js(all_levels)
    print('wrote', os.path.normpath(OUT_JS))
    build_preview_scene(cars)
    render((0.0, 30.0, 5.5), (0.0, 0.0, 0.7), 35, PREVIEW, (1400, 560))   # wide enough for all six cars
    # a close-up of the first car, three-quarter from the front, to check the lamps, arches, intakes and rims
    x0 = -2 * 4.6
    render((x0 + 3.6, 6.8, 1.9), (x0, 0.4, 0.6), 50, CLOSEUP, (1200, 800), samples=64)
    # the side of the same car (its local x axis is turned by the car's -25 degrees), to check doors, skirts, glass and vents
    xs = (len(cars) - 1 - 2) * 4.6          # the side view shows the newest car alone
    for ob in bpy.context.scene.objects:
        if any(ob.name.startswith(c.name + '-') for c in cars[:-1]):
            ob.hide_render = True
    th = math.radians(-25)
    render((xs + 9.0 * math.cos(th), 9.0 * math.sin(th), 1.3), (xs, 0.0, 0.6), 50, SIDE, (1200, 520), samples=40)
    # the newest design, from the front, to compare with the photo (the side view hid the other cars, so show this one again)
    last = cars[-1].name + '-'
    for ob in bpy.context.scene.objects:
        if ob.type == 'MESH' and ob.name != 'ground':
            ob.hide_render = not ob.name.startswith(last)
    xn = (len(cars) - 1 - 2) * 4.6
    th = math.radians(-25)
    nose = (-math.sin(th), math.cos(th))    # the car's nose direction in the scene
    right = (math.cos(th), math.sin(th))    # and its right-hand side
    for path, sgn in ((FRONT, 1), (REAR, -1)):   # three-quarter views: front (nose and right side) and rear (tail and left side)
        cam = (xn + 9.5 * sgn * (0.75 * nose[0] + 0.66 * right[0]), 9.5 * sgn * (0.75 * nose[1] + 0.66 * right[1]))
        render((cam[0], cam[1], 1.3), (xn, 0.0, 0.6), 50, path, (1000, 800), samples=40)
    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
    print('front', FRONT)
    print('preview', PREVIEW)
    print('closeup', CLOSEUP)
    print('side', SIDE)
    print('blend', OUT_BLEND)


main()

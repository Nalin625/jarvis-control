# Builds the people of the city in Blender (bpy): their bodies, clothes, hair and faces as meshes skinned to one
# 20-bone skeleton, plus the motions (idle, walk, brisk walk, run), and writes city/src/meshes/humans.js.
# Run from the repo:  python3 city/tools/make_people.py      (it also saves city/tools/humans.blend to look at)
#
# Method: each body part is a signed-distance model (capsules, cones and ellipsoids blended smoothly, so the joints are
# smooth), turned into a triangle mesh with marching cubes, decimated in Blender, given smooth normals from the field,
# and skinned to the bones by distance to each bone's segment. Garments are the same shapes pushed outwards, so they
# clear the body. Motions are gait curves turned into bone rotations, with the root lifted so a foot is always on the floor.
import bpy, math, os, base64, struct, time
import numpy as np
from skimage import measure

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(HERE, '..', 'src', 'meshes', 'humans.js')
OUT_BLEND = os.path.join(HERE, 'humans.blend')
T0 = time.time()
D2R = math.pi / 180


def log(*a):
    print('[%6.1fs]' % (time.time() - T0), *a, flush=True)


bpy.ops.wm.read_factory_settings(use_empty=True)

# Blender is Z up and the figure faces -Y; the game is Y up and the figure faces +Z. CONV maps a Blender point to the game's.
CONV = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)

# ---------- the skeleton (one for every body). Blender metres, feet on z = 0. L is +x, R is -x. ----------
BONES = ['root', 'hips', 'spine', 'chest', 'neck', 'head']
for s in 'LR':
    BONES += ['upperArm.' + s, 'forearm.' + s, 'hand.' + s]
for s in 'LR':
    BONES += ['thigh.' + s, 'shin.' + s, 'foot.' + s, 'toe.' + s]
PARENT = {'root': None, 'hips': 'root', 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck'}
for s in 'LR':
    PARENT.update({'upperArm.' + s: 'chest', 'forearm.' + s: 'upperArm.' + s, 'hand.' + s: 'forearm.' + s,
                   'thigh.' + s: 'hips', 'shin.' + s: 'thigh.' + s, 'foot.' + s: 'shin.' + s, 'toe.' + s: 'foot.' + s})


def joints():
    J = {'root': np.zeros(3), 'hips': np.array([0, 0, 0.93]), 'spine': np.array([0, 0, 1.04]),
         'chest': np.array([0, 0, 1.22]), 'neck': np.array([0, 0, 1.40]), 'head': np.array([0, 0, 1.50])}
    for s, sg in (('L', 1.0), ('R', -1.0)):
        Js = np.array([sg * 0.185, 0, 1.40])                                   # shoulder
        Je = Js + 0.30 * np.array([sg * math.sin(12 * D2R), 0, -math.cos(12 * D2R)])   # elbow (arms rest a little out)
        Jw = Je + 0.26 * np.array([sg * math.sin(14 * D2R), 0, -math.cos(14 * D2R)])   # wrist
        Jt = Jw + 0.18 * np.array([sg * math.sin(10 * D2R), 0, -math.cos(10 * D2R)])   # fingertips
        Jh = np.array([sg * 0.09, 0, 0.92])                                      # hip
        Jk = np.array([sg * 0.095, 0, 0.48])                                     # knee
        Ja = np.array([sg * 0.095, 0, 0.085])                                    # ankle
        Jb = np.array([sg * 0.095, -0.17, 0.025])                                # ball of the foot
        Jtip = np.array([sg * 0.095, -0.2, 0.02])                                # toes
        J.update({'upperArm.' + s: Js, 'forearm.' + s: Je, 'hand.' + s: Jw, 'thigh.' + s: Jh, 'shin.' + s: Jk,
                  'foot.' + s: Ja, 'toe.' + s: Jb, 'tip.' + s: Jt, 'toetip.' + s: Jtip})
    return J


J = joints()


def segments():
    # where each bone's influence lies: (start, end, falloff in metres). Weights fall off with distance from it.
    S = {'hips': ((0, 0, 0.84), (0, 0, 1.04), 0.07), 'spine': ((0, 0, 1.04), (0, 0, 1.22), 0.07),
         'chest': ((0, 0, 1.22), (0, 0, 1.40), 0.08), 'neck': ((0, 0, 1.36), (0, 0, 1.50), 0.05),
         'head': ((0, 0, 1.50), (0, 0, 1.80), 0.09)}
    for s in 'LR':
        S['upperArm.' + s] = (J['upperArm.' + s], J['forearm.' + s], 0.055)
        S['forearm.' + s] = (J['forearm.' + s], J['hand.' + s], 0.045)
        S['hand.' + s] = (J['hand.' + s], J['tip.' + s], 0.035)
        S['thigh.' + s] = (J['thigh.' + s], J['shin.' + s], 0.08)
        S['shin.' + s] = (J['shin.' + s], J['foot.' + s], 0.06)
        S['foot.' + s] = (J['foot.' + s], J['toe.' + s], 0.045)
        S['toe.' + s] = (J['toe.' + s], J['toetip.' + s], 0.03)
    return S


SEGS = segments()


def seg_dist(P, a, b):
    a = np.asarray(a, float); b = np.asarray(b, float); ba = b - a
    t = np.clip(((P - a) @ ba) / (ba @ ba), 0.0, 1.0)
    return np.linalg.norm(P - (a + t[:, None] * ba), axis=1)


def skin_weights(P):
    # the four strongest bones for each vertex, with weights that sum to 1
    W = np.zeros((len(P), len(BONES)))
    for name, (a, b, fall) in SEGS.items():
        W[:, BONES.index(name)] = np.exp(-0.5 * (seg_dist(P, a, b) / fall) ** 2)
    order = np.argsort(-W, axis=1)[:, :4]
    w = np.take_along_axis(W, order, axis=1)
    tot = w.sum(1)
    bad = tot < 1e-9
    order[bad] = [BONES.index('hips'), 0, 0, 0]
    w[bad] = [1, 0, 0, 0]
    tot = w.sum(1)
    return order, w / tot[:, None]


# ---------- signed distance fields (metres) ----------
def sd_ell(P, c, r):
    q = P - np.asarray(c, float)
    r = np.asarray(r, float)
    k0 = np.linalg.norm(q / r, axis=1)
    k1 = np.linalg.norm(q / (r * r), axis=1)
    return k0 * (k0 - 1.0) / np.maximum(k1, 1e-9)


def sd_cone(P, a, b, ra, rb):
    a = np.asarray(a, float); b = np.asarray(b, float); ba = b - a
    t = np.clip(((P - a) @ ba) / (ba @ ba), 0.0, 1.0)
    d = np.linalg.norm(P - (a + t[:, None] * ba), axis=1)
    return d - (ra + (rb - ra) * t)


def smin(d1, d2, k):
    h = np.clip(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0)
    return d2 * (1 - h) + d1 * h - k * h * (1 - h)


def evaluate(prims, P, k):
    d = None
    for p in prims:
        dp = sd_ell(P, p[1], p[2]) if p[0] == 'E' else sd_cone(P, p[1], p[2], p[3], p[4])
        d = dp if d is None else smin(d, dp, k)
    return d


def inflate(prims, x):
    out = []
    for p in prims:
        if p[0] == 'E':
            out.append(('E', p[1], tuple(np.asarray(p[2]) + x)))
        else:
            out.append(('C', p[1], p[2], p[3] + x, p[4] + x))
    return out


def E(c, r):
    return ('E', tuple(c), tuple(r))


def C(a, b, ra, rb):
    return ('C', tuple(a), tuple(b), ra, rb)


def torso(b, x=0.0, pelvis=True):
    S, Cw, W, H, D = b['S'], b['C'], b['W'], b['H'], b['D']
    P = []
    if pelvis:
        P += [E((0, 0.012, 0.915), (H, H * D * 0.92, 0.085)), E((0, 0.03, 0.885), (H * 0.93, H * D * 0.86, 0.07))]
    P += [E((0, 0.0, 1.05), ((H + W) / 2, (H + W) / 2 * D * 0.95, 0.07)), E((0, 0.0, 1.12), (W, W * D, 0.065)),
          E((0, 0.0, 1.23), (Cw, Cw * D, 0.12)), E((0, 0.0, 1.34), (S * 0.97, S * D * 0.98, 0.08)),
          E((0, 0.005, 1.39), (S, S * D * 0.85, 0.05))]
    return inflate(P, x)


def arm(b, sg, x=0.0, sleeve=False):
    A = b['A']
    Js, Je, Jw = J['upperArm.' + ('L' if sg > 0 else 'R')], J['forearm.' + ('L' if sg > 0 else 'R')], J['hand.' + ('L' if sg > 0 else 'R')]
    P = [E(Js + (sg * 0.012, 0, -0.01), (A * 1.25, A * 1.2, A * 1.35)),        # shoulder ball (deltoid)
         E(Js + 0.38 * (Je - Js), (A * 1.2, A * 1.15, A * 1.5)),               # biceps
         E(Je, (A * 0.85, A * 0.8, A * 0.85))]                                 # elbow
    if sleeve:
        P = [E(Js + (sg * 0.012, 0, -0.01), (A * 1.25, A * 1.2, A * 1.35)),
             C(Js, Js + 0.62 * (Je - Js), A * 1.06, A * 0.95)]
        return inflate(P, x)
    P += [C(Js, Je, A * 1.04, A * 0.82), C(Je, Jw, A * 0.8, 0.028),
          E(Je + 0.3 * (Jw - Je), (A * 0.95, A * 0.9, A * 1.1))]                # forearm muscle
    return inflate(P, x)


def leg(b, sg, x=0.0):
    T = b['T']
    Jh, Jk, Ja = J['thigh.' + ('L' if sg > 0 else 'R')], J['shin.' + ('L' if sg > 0 else 'R')], J['foot.' + ('L' if sg > 0 else 'R')]
    P = [C(Jh, Jk, T, T * 0.72), E(Jh + 0.3 * (Jk - Jh) + (0, -0.01, 0), (T * 1.1, T * 1.05, T * 0.9)),   # thigh, quad
         E(Jk, (T * 0.72, T * 0.7, T * 0.7)),                                                              # knee
         E((Ja[0], 0.012, 0.31), (T * 0.7, T * 0.72, 0.075)),                                              # calf
         C(Jk, Ja, T * 0.72, 0.04), E(Ja, (0.04, 0.04, 0.04))]                                              # shin, ankle
    return inflate(P, x)


def body_prims(b):
    P = torso(b) + [C((0, 0, 1.36), (0, 0.005, 1.53), 0.062, 0.05)]
    for sg in (1, -1):
        P += arm(b, sg) + leg(b, sg)
    return P


def head_prims(h):
    w, hg, d = h['w'], h['hgt'], h['d']
    jaw, chin, nose, brow = h['jaw'], h['chin'], h['nose'], h['brow']
    return [E((0, 0, 1.645 + 0.005), (w, d, hg * 0.96)),
            E((0, -0.005, 1.58), (w * (1 - 0.35 * jaw), d * 0.9, hg * 0.6)),
            E((0, -d * 0.7 - chin * 0.5, 1.53), (w * 0.42, d * 0.3, hg * 0.2)),
            C((0, -d * 0.9, 1.655), (0, -d * 0.9 - nose * 1.6 - 0.01, 1.615), 0.0135, 0.011),
            E((0, -d * 0.8, 1.69), (w * 0.62, 0.014 + brow * 0.3, 0.011)),
            E((-w * 0.98, 0.0, 1.645), (0.014, 0.024, 0.03)),
            E((w * 0.98, 0.0, 1.645), (0.014, 0.024, 0.03))]


def hair_sdf(P, h, style):
    w, hg, d, hl = h['w'], h['hgt'], h['d'], h['hl']
    outer = sd_ell(P, (0, 0.01, 1.65), (w * 1.07 + 0.012, d * 1.07 + 0.012, hg * 1.05 + 0.012))
    inner = sd_ell(P, (0, 0, 1.65), (w + 0.004, d + 0.004, hg * 0.96))
    cap = np.maximum(outer, -inner)
    parts = []
    if style in ('curly', 'longCurly'):
        N, golden = 30, math.pi * (3 - math.sqrt(5))
        for i in range(N):
            a = 0.3 + (i / N) * 1.85
            t = i * golden
            x, yb, z = math.sin(a) * math.cos(t), math.sin(a) * math.sin(t), math.cos(a)
            if yb < -0.3 * d and z < 0.5:
                continue                                       # nothing over the forehead
            parts.append(sd_ell(P, (x * w * 1.1, yb * d * 1.1, 1.645 + z * hg * 1.05), (0.024 + 0.004 * (i % 3),) * 3))
    if style in ('long', 'longCurly'):
        parts.append(sd_cone(P, (0, 0.07, 1.66), (0, 0.09, 1.3), 0.07, 0.06))
        for side in (-1, 1):
            parts.append(sd_cone(P, (side * 0.07, 0.05, 1.62), (side * 0.085, 0.075, 1.36), 0.05, 0.045))
    if style == 'longCurly':
        for k in range(9):
            for side in (-1, 1):
                parts.append(sd_ell(P, (side * 0.07, 0.08 + 0.01 * (k % 2), 1.6 - k * 0.04), (0.042,) * 3))
    for p in parts:
        cap = smin(cap, p, 0.012)
    hairline = 1.745 + (hl - 0.05)
    front = np.maximum(P[:, 1] + 0.38 * d, P[:, 2] - hairline)     # the forehead: nothing there
    cap = np.maximum(cap, -front)
    if style in ('short', 'curly'):
        cap = np.maximum(cap, 1.62 - P[:, 2])                          # short hair ends at the nape
    return cap


def foot_prims(sg):
    x = sg * 0.095
    return [E((x, 0.03, 0.05), (0.047, 0.06, 0.05)), E((x, -0.105, 0.05), (0.05, 0.085, 0.045)),
            E((x, -0.165, 0.045), (0.04, 0.04, 0.036)), C((x, 0, 0.085), (x, 0.005, 0.14), 0.046, 0.05)]


def hand_prims(sg):
    s = 'L' if sg > 0 else 'R'
    Jw, Jt = J['hand.' + s], J['tip.' + s]
    d = (Jt - Jw) / np.linalg.norm(Jt - Jw)
    n = np.array([-sg, 0.0, 0.0]); n = n - (n @ d) * d; n /= np.linalg.norm(n)   # the palm faces the body
    l = np.cross(d, n); l /= np.linalg.norm(l)
    P = [E(Jw + 0.07 * d - 0.002 * n, (0.012, 0.038, 0.07)),   # palm: thin across the palm (x), wide across the hand (y)
         C(Jw - 0.03 * d, Jw + 0.01 * d, 0.026, 0.028)]
    prims = []
    for i, (lo, lens) in enumerate(zip([0.027, 0.009, -0.009, -0.026], [0.045, 0.05, 0.047, 0.038])):
        K = Jw + 0.085 * d + lo * l
        dirs = [d * math.cos(c) + n * math.sin(c) for c in (0.05, 0.25, 0.7)]
        p1 = K + lens * dirs[0]; p2 = p1 + 0.025 * dirs[1]; p3 = p2 + 0.02 * dirs[2]
        P += [C(K, p1, 0.0105, 0.0095), C(p1, p2, 0.0095, 0.0088), C(p2, p3, 0.0088, 0.0078)]
    tdir = d * 0.5 + n * 0.75 + l * 0.5; tdir /= np.linalg.norm(tdir)
    B = Jw + 0.03 * d + l * 0.042
    P += [C(B, B + 0.055 * tdir, 0.0125, 0.0105), C(B + 0.055 * tdir, B + 0.095 * tdir, 0.0105, 0.0092)]
    return P


def gown_prims(b):
    W, H = b['W'], b['H']
    return [C((0, 0, 1.0), (0, 0, 0.62), W * 1.02, H * 1.42), C((0, 0, 0.62), (0, 0, 0.03), H * 1.42, H * 2.5)]


def mini_prims(b):
    W, H = b['W'], b['H']
    return [C((0, 0, 1.0), (0, 0, 0.6), W * 1.03 + 0.008, H * 1.5 + 0.02)]


# ---------- meshes: marching cubes on a field, decimated in Blender, with smooth normals from the field ----------
def grad(f, P, e=1e-3):
    g = np.zeros_like(P)
    for i in range(3):
        dp = np.zeros(3); dp[i] = e
        g[:, i] = (f(P + dp) - f(P - dp)) / (2 * e)
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12)


def polygonize(f, lo, hi, step):
    lo = np.asarray(lo, float); hi = np.asarray(hi, float)
    n = np.ceil((hi - lo) / step).astype(int) + 1
    xs = [lo[i] + np.arange(n[i]) * step for i in range(3)]
    X, Y, Z = np.meshgrid(*xs, indexing='ij')
    vol = f(np.stack([X, Y, Z], -1).reshape(-1, 3)).reshape(n)
    V, F, _, _ = measure.marching_cubes(vol, 0.0, spacing=(step,) * 3, allow_degenerate=False)
    V = V + lo
    fc = V[F].mean(1)
    nrm = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    flip = (nrm * grad(f, fc)).sum(1) < 0
    F[flip] = F[flip][:, ::-1]
    return V, F


def blender_decimate(V, F, ratio, name):
    me = bpy.data.meshes.new(name)
    me.from_pydata(V.tolist(), [], F.tolist())
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    m = ob.modifiers.new('decimate', 'DECIMATE')
    m.decimate_type = 'COLLAPSE'
    m.ratio = ratio
    m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=m.name)
    V2 = np.array([v.co[:] for v in me.vertices])
    F2 = np.array([list(p.vertices) for p in me.polygons if len(p.vertices) == 3])
    return ob, V2, F2


def photo_v(ny, f):
    return f['ve'] + (f['vc'] - f['ve']) * (ny - 0.05) / 0.95 if ny >= 0.05 else f['ve'] + (f['ve'] - f['vch']) * (ny - 0.05) / 1.05


def face_uv(V, h):
    # the photo goes on the front of the head: u across it, v up it (as the game's head mapped it before)
    nx = (V[:, 0]) / h['w']; ny = (V[:, 2] - 1.645) / h['hgt']; nz = -V[:, 1] / h['d']
    n = np.stack([nx, ny, nz], 1)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    f = h['face']
    UV = np.zeros((len(V), 2))
    front = n[:, 2] > -0.02
    UV[front, 0] = f['ucx'] + 0.3 * n[front, 0]
    UV[front, 1] = [photo_v(y, f) for y in n[front, 1]]
    UV[~front, 0] = np.where(n[~front, 0] < 0, 0.02, 0.98)
    UV[~front, 1] = 0.5
    return UV


def planar_uv(V):
    return np.stack([(V[:, 0] + V[:, 2]) * 3.0, V[:, 1] * 2.0], 1)


CACHE = {}


def part(key, prims_or_f, lo, hi, step, ratio, uv='planar', h=None, k=0.03, weights=True):
    """One mesh piece. prims_or_f: a list of primitives (blended with k) or a field function. Cached by key."""
    if key in CACHE:
        return CACHE[key]
    f = (lambda P: evaluate(prims_or_f, P, k)) if isinstance(prims_or_f, list) else prims_or_f
    t = time.time()
    V, F = polygonize(f, lo, hi, step)
    ob, V, F = blender_decimate(V, F, ratio, key)
    for _ in range(3):                                # pull the decimated vertices back onto the surface
        V = V - f(V)[:, None] * grad(f, V)
    N = grad(f, V)
    UV = face_uv(V, h) if uv == 'face' else planar_uv(V)
    SI, SW = skin_weights(V)
    CACHE[key] = dict(ob=ob, V=V, F=F, N=N, UV=UV, SI=SI, SW=SW)
    log('%-18s %6d verts %6d tris  (%.1fs)' % (key, len(V), len(F), time.time() - t))
    return CACHE[key]


# ---------- the people: body variants ----------
BUILD = {
    'civSlim': dict(S=.15, C=.14, W=.115, H=.14, D=.62, T=.068, A=.042),
    'civBroad': dict(S=.17, C=.16, W=.14, H=.165, D=.72, T=.08, A=.05),
    'F1': dict(S=.15, C=.145, W=.12, H=.14, D=.62, T=.066, A=.042),
    'F2': dict(S=.14, C=.14, W=.105, H=.145, D=.6, T=.062, A=.038),
    'F3': dict(S=.17, C=.18, W=.16, H=.2, D=.8, T=.082, A=.05),
    'F4': dict(S=.165, C=.155, W=.125, H=.15, D=.66, T=.072, A=.046),
}
# the heads: width, half-height and depth (metres), the jaw, chin, nose and brow, and where the photo's face sits on it
HEAD = {
    'civ': dict(w=.085, hgt=.118, d=.096, jaw=.18, chin=.02, nose=.02, brow=.01, hl=.05,
                face=dict(ve=.52, vc=.92, vch=.15, ucx=.5)),
    'F1': dict(w=.098, hgt=.127, d=.1, jaw=.16, chin=.02, nose=.02, brow=.012, hl=.05,
               face=dict(ve=.52, vc=.93, vch=.12, ucx=.43)),
    'F2': dict(w=.092, hgt=.131, d=.096, jaw=.3, chin=.04, nose=.02, brow=.008, hl=.07,
               face=dict(ve=.46, vc=.9, vch=.13, ucx=.5)),
    'F3': dict(w=.108, hgt=.126, d=.104, jaw=.14, chin=.02, nose=.03, brow=.015, hl=.05,
               face=dict(ve=.52, vc=.86, vch=.2, ucx=.44)),
    'F4': dict(w=.1, hgt=.13, d=.1, jaw=.3, chin=.04, nose=.03, brow=.018, hl=.075,
               face=dict(ve=.77, vc=.94, vch=.3, ucx=.3)),
}
MATS = ['skin', 'face', 'torso', 'sleeveShort', 'sleeveLong', 'pants', 'dress', 'jacket', 'shoe']
BODY_LO, BODY_HI = (-0.42, -0.2, -0.01), (0.42, 0.2, 1.56)
HAND_STEP, BODY_STEP, GARMENT_STEP = 0.0026, 0.011, 0.012

# the bodies, their parts. Each: (material, the part). The heads and hands are shared where they match.
def garment(key, b, which, bname):
    if which == 'torso':
        return part(key, torso(b, 0.011, pelvis=False), BODY_LO, BODY_HI, GARMENT_STEP, 0.07)
    if which == 'sleeveShort':
        return part(key, arm(b, 1, 0.012, True) + arm(b, -1, 0.012, True), BODY_LO, BODY_HI, GARMENT_STEP, 0.07)
    if which == 'sleeveLong':
        return part(key, [p for sg in (1, -1) for p in arm(b, sg, 0.015)], BODY_LO, BODY_HI, GARMENT_STEP, 0.07)
    if which == 'pants':
        P = inflate(torso(b, 0.0, pelvis=True)[:2], 0.014) + [p for sg in (1, -1) for p in leg(b, sg, 0.014)]
        return part(key, P, BODY_LO, BODY_HI, GARMENT_STEP, 0.07)
    if which == 'jacket':
        P = torso(b, 0.03, pelvis=True) + [p for sg in (1, -1) for p in arm(b, sg, 0.032)]
        return part(key, P, BODY_LO, BODY_HI, GARMENT_STEP, 0.07)
    if which == 'dress:gown':
        return part(key, gown_prims(b) + inflate(torso(b, 0.0, pelvis=True)[:2], 0.01), (-0.42, -0.4, -0.01), (0.42, 0.4, 1.05), GARMENT_STEP, 0.05, k=0.04)
    if which == 'dress:mini':
        return part(key, mini_prims(b) + inflate(torso(b, 0.0, pelvis=True)[:2], 0.01), (-0.3, -0.25, 0.5), (0.3, 0.25, 1.08), GARMENT_STEP, 0.08)
    raise ValueError(which)


VARIANTS = {
    'civSlim': ('civ', 'civSlim', ['torso', 'sleeveShort', 'sleeveLong', 'pants', 'shoe']),
    'civBroad': ('civ', 'civBroad', ['torso', 'sleeveShort', 'sleeveLong', 'pants', 'shoe']),
    'F1': ('F1', 'F1', ['torso', 'sleeveShort', 'pants', 'shoe']),
    'F2': ('F2', 'F2', ['torso', 'sleeveShort', 'dress:gown']),
    'F3': ('F3', 'F3', ['torso', 'sleeveShort', 'dress:mini', 'shoe']),
    'F4': ('F4', 'F4', ['torso', 'sleeveShort', 'jacket', 'pants', 'shoe']),
}
HAIR = {'hairCiv_short': ('civ', 'short'), 'hairCiv_curly': ('civ', 'curly'), 'hairCiv_long': ('civ', 'long'),
        'hairF1': ('F1', 'curly'), 'hairF2': ('F2', 'long'), 'hairF3': ('F3', 'longCurly'), 'hairF4': ('F4', 'short')}


def build_variant(name):
    hk, bk, parts_spec = VARIANTS[name]
    b, h = BUILD[bk], HEAD[hk]
    hk_key = hk
    parts = []                                                  # (material, part)
    body = part('body_' + name, body_prims(b), BODY_LO, BODY_HI, BODY_STEP, 0.075)
    parts.append(('skin', body))
    for sg in (1, -1):
        s = 'L' if sg > 0 else 'R'
        parts.append(('skin', part('hand_' + s, hand_prims(sg), (-0.42, -0.2, 0.6), (0.42, 0.2, 0.9), HAND_STEP, 0.02, k=0.006)))
    if 'shoe' in parts_spec:
        parts.append(('shoe', part('shoes', foot_prims(1) + foot_prims(-1), (-0.2, -0.25, -0.01), (0.2, 0.1, 0.17), 0.0035, 0.012, k=0.02)))
    parts.append(('face', part('head_' + hk_key, head_prims(h), (-0.14, -0.17, 1.46), (0.14, 0.14, 1.82), 0.0022, 0.02, uv='face', h=h, k=0.02)))
    for spec in parts_spec:
        if spec == 'shoe':
            continue
        mat = 'dress' if spec.startswith('dress') else spec
        parts.append((mat, garment('%s_%s' % (spec.replace(':', '_'), bk), b, spec, bk)))
    return parts


def build_hair(name):
    hk, style = HAIR[name]
    h = HEAD[hk]
    lo, hi = (-0.14, -0.14, 1.1), (0.14, 0.14, 1.84)
    f = lambda P: hair_sdf(P, h, style)
    return part(name, f, lo, hi, 0.0035, 0.02, h=h, k=0.01)


# ---------- the motions: bone rotations per frame (Blender axes) ----------
def rot_x(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], float)


def rot_y(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], float)


def rot_z(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], float)


def periodic(kp, t):
    # a smooth curve through (phase, degrees) keypoints over one cycle (Catmull-Rom, wrapping at 1)
    t %= 1.0
    K = len(kp)
    i = max(j for j in range(K) if kp[j][0] <= t)
    i1 = (i + 1) % K
    span = (kp[i1][0] - kp[i][0]) % 1.0
    u = ((t - kp[i][0]) % 1.0) / span
    p0, p1, p2, p3 = kp[(i - 1) % K][1], kp[i][1], kp[i1][1], kp[(i + 2) % K][1]
    return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3)


WALK_HIP = [(0, 30), (0.10, 26), (0.25, 6), (0.40, -6), (0.50, -10), (0.62, 0), (0.75, 18), (0.88, 28)]
WALK_KNEE = [(0, 4), (0.12, 16), (0.25, 6), (0.40, 2), (0.50, 12), (0.62, 42), (0.73, 62), (0.85, 38), (0.95, 12)]
WALK_ANK = [(0, -3), (0.08, -6), (0.25, 4), (0.42, 10), (0.52, -16), (0.62, -12), (0.75, -2), (0.90, 4)]
RUN_HIP = [(0, 38), (0.10, 25), (0.25, -5), (0.40, -22), (0.50, -25), (0.60, -10), (0.75, 20), (0.90, 36)]
RUN_KNEE = [(0, 12), (0.10, 35), (0.20, 20), (0.35, 25), (0.50, 40), (0.60, 95), (0.72, 110), (0.85, 70), (0.95, 30)]
RUN_ANK = [(0, -8), (0.10, -12), (0.25, 5), (0.40, 15), (0.50, -25), (0.60, -20), (0.75, -5), (0.90, 0)]

CLIPS = {
    'idle': dict(dur=4.0, speed=0.0, n=32),
    'walk': dict(dur=1.0, speed=1.7, n=24, hip=WALK_HIP, knee=WALK_KNEE, ank=WALK_ANK, amp=1.0, elbow=18, arm=0.55,
                 yaw=4, roll=2, lean=2, lift=0.0),
    'brisk': dict(dur=0.8, speed=3.1, n=20, hip=WALK_HIP, knee=WALK_KNEE, ank=WALK_ANK, amp=1.2, elbow=34, arm=0.7,
                  yaw=5, roll=2.5, lean=4, lift=0.0),
    'run': dict(dur=0.55, speed=6.0, n=16, hip=RUN_HIP, knee=RUN_KNEE, ank=RUN_ANK, amp=1.0, elbow=85, arm=0.95,
                yaw=6, roll=3, lean=8, lift=0.04),
}


def locals_for(name, phi):
    L = {}
    if name == 'idle':
        s = math.sin(2 * math.pi * phi)
        L['hips'] = rot_y(1.5 * D2R * s)
        L['chest'] = rot_x(-0.9 * D2R * (0.5 + 0.5 * s))
        L['head'] = rot_z(4 * D2R * s)
        for side, off in (('L', 0.0), ('R', 0.5)):
            L['upperArm.' + side] = rot_x(-(2 + 1.5 * math.sin(2 * math.pi * (phi + off))) * D2R)
            L['forearm.' + side] = rot_x(-12 * D2R)
            L['shin.' + side] = rot_x(3 * D2R)
        return L, 0.0, 0.0
    c = CLIPS[name]
    yaw = c['yaw'] * D2R * math.cos(2 * math.pi * phi)
    roll = c['roll'] * D2R * math.sin(2 * math.pi * phi)
    lean = c['lean'] * D2R
    L['hips'] = rot_z(yaw) @ rot_y(roll)
    L['spine'] = rot_z(-yaw * 0.5) @ rot_x(-lean)
    L['chest'] = rot_z(-yaw * 0.4)
    L['head'] = rot_x(lean)                                   # the head stays level over the tilted torso
    for side, off in (('L', 0.0), ('R', 0.5)):
        ph = (phi + off) % 1.0
        hip = c['amp'] * periodic(c['hip'], ph) * D2R
        knee = c['amp'] * periodic(c['knee'], ph) * D2R
        ank = c['amp'] * periodic(c['ank'], ph) * D2R
        L['thigh.' + side] = rot_x(-hip)
        L['shin.' + side] = rot_x(knee)
        L['foot.' + side] = rot_x(-ank)
        L['toe.' + side] = rot_x(-max(0.0, -ank) * 0.5)
        L['upperArm.' + side] = rot_x(c['arm'] * hip)          # the arm swings against its leg
        L['forearm.' + side] = rot_x(-c['elbow'] * D2R * (1 + 0.08 * math.sin(4 * math.pi * ph)))
        L['hand.' + side] = rot_x(-0.1)
    return L, 0.008 * math.sin(2 * math.pi * phi), c['lift'] * (0.5 - 0.5 * math.cos(4 * math.pi * phi))


def fk(L, Jd):
    pos, R = {}, {}
    for b in BONES:
        p = PARENT[b]
        if p is None:
            pos[b], R[b] = np.zeros(3), L.get(b, np.eye(3))
        else:
            pos[b] = pos[p] + R[p] @ (Jd[b] - Jd[p])
            R[b] = R[p] @ L.get(b, np.eye(3))
    return pos, R


def Jfull():
    d = dict(J)
    d['root'] = np.zeros(3)
    return d


def quat_from_mat(M):
    tr = M[0, 0] + M[1, 1] + M[2, 2]
    if tr > 0:
        s = math.sqrt(tr + 1) * 2
        q = [0.25 * s, (M[2, 1] - M[1, 2]) / s, (M[0, 2] - M[2, 0]) / s, (M[1, 0] - M[0, 1]) / s]
    elif M[0, 0] > M[1, 1] and M[0, 0] > M[2, 2]:
        s = math.sqrt(1 + M[0, 0] - M[1, 1] - M[2, 2]) * 2
        q = [(M[2, 1] - M[1, 2]) / s, 0.25 * s, (M[0, 1] + M[1, 0]) / s, (M[0, 2] + M[2, 0]) / s]
    elif M[1, 1] > M[2, 2]:
        s = math.sqrt(1 + M[1, 1] - M[0, 0] - M[2, 2]) * 2
        q = [(M[0, 2] - M[2, 0]) / s, (M[0, 1] + M[1, 0]) / s, 0.25 * s, (M[1, 2] + M[2, 1]) / s]
    else:
        s = math.sqrt(1 + M[2, 2] - M[0, 0] - M[1, 1]) * 2
        q = [(M[1, 0] - M[0, 1]) / s, (M[0, 2] + M[2, 0]) / s, (M[1, 2] + M[2, 1]) / s, 0.25 * s]
    q = np.array(q)                                          # w, x, y, z
    q = q / np.linalg.norm(q)
    return np.array([q[1], q[2], q[3], q[0]])                # x, y, z, w (three.js order)


def bake(name):
    c = CLIPS[name]
    n = c['n']
    Jd = Jfull()
    Q = np.zeros((n + 1, len(BONES), 4))
    T = np.zeros((n + 1, 3))
    for k in range(n + 1):
        phi = k / n
        L, sway, lift = locals_for(name, phi)
        # the root is lifted so the lowest point of the feet (heel, ball and toes) sits on the ground
        pos, R = fk(L, Jd)
        pts = []
        for s in 'LR':
            pts.append(pos['foot.' + s] + R['foot.' + s] @ np.array([0, 0.035, -0.085]))
            pts.append(pos['toe.' + s] + R['toe.' + s] @ np.array([0, 0, -0.025]))
            pts.append(pos['toe.' + s] + R['toe.' + s] @ np.array([0, -0.03, -0.025]))
        lowest = min(p[2] for p in pts)
        root_b = np.array([sway, 0.0, -lowest + lift])
        for bi, b in enumerate(BONES):
            M = L.get(b, np.eye(3))
            if b == 'root':
                M = np.eye(3)
            Q[k, bi] = quat_from_mat(CONV @ M @ CONV.T)
        T[k] = CONV @ root_b
    for k in range(1, n + 1):                                # keep the quaternions continuous (no flips)
        for bi in range(len(BONES)):
            if Q[k, bi] @ Q[k - 1, bi] < 0:
                Q[k, bi] = -Q[k, bi]
    return Q, T


# ---------- export ----------
def b64(arr, code):
    arr = np.ascontiguousarray(arr)
    raw = arr.astype(code).tobytes()
    return base64.b64encode(raw).decode()


def assemble(parts):
    order = sorted(parts, key=lambda mp: MATS.index(mp[0]))
    Vs, Ns, UVs, SIs, SWs, Fs, groups = [], [], [], [], [], [], []
    off = tri = 0
    for mat, p in order:
        Vs.append(p['V']); Ns.append(p['N']); UVs.append(p['UV']); SIs.append(p['SI']); SWs.append(p['SW'])
        Fs.append(p['F'] + off)
        groups.append((MATS.index(mat), tri * 3, len(p['F']) * 3))
        off += len(p['V']); tri += len(p['F'])
    V = np.vstack(Vs); N = np.vstack(Ns); UV = np.vstack(UVs)
    SI = np.vstack(SIs); SW = np.vstack(SWs); F = np.vstack(Fs)
    assert V.shape[0] < 65535
    return V, N, UV, SI, SW, F, groups


def encode(V, N, UV, SI, SW, F, groups):
    Vt = V @ CONV.T; Nt = N @ CONV.T
    q = np.round(SW * 255).astype(int)
    q[:, 0] += 255 - q.sum(1)
    return dict(pos=b64(Vt, '<f4'), nrm=b64(Nt, '<f4'), uv=b64(UV, '<f4'), skin=b64(SI, 'u1'),
                wt=b64(q, 'u1'), idx=b64(F, '<u2'), groups=groups, n=len(V))


def main():
    log('building bodies, clothes, heads and hands')
    geos = {}
    for name in VARIANTS:
        geos[name] = encode(*assemble(build_variant(name)))
    for name in HAIR:
        hair = build_hair(name)
        geos[name] = encode(*assemble([('skin', hair)]))
        geos[name]['groups'] = [(0, 0, len(hair['F']) * 3)]
        geos[name]['hair'] = True
    log('motions')
    clips = {}
    for name in CLIPS:
        Q, T = bake(name)
        clips[name] = dict(dur=CLIPS[name]['dur'], speed=CLIPS[name]['speed'], n=CLIPS[name]['n'],
                           q=b64(Q, '<f4'), t=b64(T, '<f4'))
    # the joints, in the game's axes (rest pose), with each bone's parent
    off = []
    for b in BONES:
        p = PARENT[b]
        off.append((J[b] - (J[p] if p else np.zeros(3))) if b != 'root' else np.zeros(3))
    off = CONV @ np.array(off).T
    off = off.T
    parent = [-1 if PARENT[b] is None else BONES.index(PARENT[b]) for b in BONES]
    write_js(geos, clips, off, parent)
    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
    log('saved', os.path.normpath(OUT_BLEND))


def write_js(geos, clips, off, parent):
    L = ['// generated by city/tools/make_people.py in Blender; do not edit by hand.',
         '// pos/nrm: float32 xyz, uv: float32, skin: the 4 bone indices, wt: the 4 weights (bytes, sum 255), idx: uint16',
         '// groups: [material index, first index, index count]; q: bone quaternions (xyzw) per frame, t: root offset.',
         "export const BONES = %s;" % ('[' + ','.join("'%s'" % b for b in BONES) + ']'),
         "export const BONE_OFFSET = '%s';" % b64(off, '<f4'),
         "export const BONE_PARENT = [%s];" % ','.join(str(p) for p in parent),
         "export const MATERIALS = [%s];" % ','.join("'%s'" % m for m in MATS),
         'export const GEOS = {']
    for name, g in geos.items():
        L.append("  %s: { n: %d, pos: '%s', nrm: '%s', uv: '%s', skin: '%s', wt: '%s', idx: '%s', groups: [%s]%s }," % (
            name, g['n'], g['pos'], g['nrm'], g['uv'], g['skin'], g['wt'], g['idx'],
            ','.join('[%d,%d,%d]' % gr for gr in g['groups']), ', hair: true' if g.get('hair') else ''))
    L.append('};')
    L.append('export const CLIPS = {')
    for name, c in clips.items():
        L.append("  %s: { dur: %s, speed: %s, n: %d, q: '%s', t: '%s' }," % (name, c['dur'], c['speed'], c['n'], c['q'], c['t']))
    L.append('};')
    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    open(OUT_JS, 'w').write('\n'.join(L) + '\n')
    size = os.path.getsize(OUT_JS)
    log('wrote %s (%.0f KB)' % (os.path.normpath(OUT_JS), size / 1024))


main()

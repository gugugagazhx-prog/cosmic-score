"""The muon mantle and its luminous trail follow a hand-keyed animation path."""
from pathlib import Path
import math,bpy,json
root=Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.fps=60
sc.frame_start=1
sc.frame_end=646
with bpy.data.libraries.load(str(root/'output/万族·幽灵与光之门.blend'),link=False) as (names,out):
    out.objects=[n for n in names.objects if n in ('光织蓑衣','光锥斗笠','02    须臾剑意')]
for ob in out.objects:sc.collection.objects.link(ob)
rig=bpy.data.objects['02    须臾剑意']
rig.animation_data_clear()
rig.rotation_mode='XYZ'
# The axis of the point and the centre of the robe coincide throughout.
# Its train lifts behind the falling silhouette: there is no wrist pivot.
from math import sin,cos,pi
def cut(name,n,m,fn):
    o=bpy.data.objects[name]
    keys=o.data.shape_keys
    assert len(o.data.vertices)==n*(m+1)
    frames=[]
    for h,block in enumerate(keys.key_blocks):
        sample=[]
        for i,vertex in enumerate(block.data):
            x,y,d=fn((i%n)*2*pi/n,(i//n)/m,h*pi/2)
            vertex.co=(.01*x,.01*d,-.01*y)
            sample.append([round(x,3),round(y,3),round(d,3)])
        frames.append(sample)
        if h:
            for j in range(18):
                block.value=float(j%4==h)
                block.keyframe_insert(data_path='value',frame=1+48*j)
    return [n,m,frames]
def coat(a,v,t):
    b=a+.49*v+.14*sin(t+v*5.)
    amp=1+.112*sin(11*a+5*v+t)+.065*cos(7*v+17*a-t)
    radius=(42+81*sin(pi*v)**.68+17*v+74*v**3)*amp
    return (radius*cos(b)+v*14*sin(6*v+t),-113+287*v+v*v*(54*cos(4*a-t)+42*cos(2*a)+22*cos(8*a+t)),radius*.69*sin(b))
def hat(a,v,t):
    r=4+184*v
    return (r*cos(a),-241+108*v**.76-18*v**5+4*v**2*cos(2*a+t),r*.77*sin(a))
mesh={'hat':cut('光锥斗笠',60,7,hat),'coat':cut('光织蓑衣',52,22,coat)}
(root/'src/poem/vertical.json').write_text(json.dumps(mesh,separators=(',',':')),encoding='utf8')
# The cloth and crests move in local space. Only translation on the stage's
# Z axis and a gradual change of camera scale are allowed.
marks=[(0,-225,.73),(.53,174,.91),(1.24,354,1.14),(2.36,334,1.09),
       (3.45,284,1.05),(4.64,248,.971),(5.47,214,.849),(6.52,187,.692),
       (7.43,164,.615),(8.52,146,.543),(9.32,124,.47),(9.42,124,.47),
       (9.53,146,.47),(9.63,219,.47),(9.76667,417,.47),(9.97,798,.47),
       (10.21,1194,.47),(10.75,1820,.47)]
for t,y,z in marks:
    rig.location=(0,0,(450-y)/100)
    rig.scale=(z,)*3
    rig.rotation_euler.y=0
    rig['光迹']=pi/2
    for name in ('location','scale','rotation_euler','["光迹"]'):rig.keyframe_insert(data_path=name,frame=1+round(t*60))
for curve in rig.animation_data.action.fcurves:
    for k in curve.keyframe_points:
        k.interpolation='BEZIER'
        k.handle_left_type=k.handle_right_type='AUTO_CLAMPED'
for t,mark in [(0,'入云'),(2.43,'凝光'),(4.53,'长锋'),(7.72,'悬空'),(9.42,'天 · 直刺'),(9.77,'地 · 贯穿'),(10.14,'归去')]:
    sc.timeline_markers.new(mark,frame=1+round(60*t))
values=[]
for j in range(1,647):
    sc.frame_set(j)
    values.append([round(q,6) for q in [rig.location.x*100+800,450-100*rig.location.z,rig.scale.x,rig.rotation_euler.y,rig['光迹']]])
rig.animation_data.action.name='云端垂落 · 单轴'
assert all(v[0]==800 and v[3]==0 for v in values)
assert all(a[1]<=b[1] for a,b in zip(values[565:],values[566:]))
assert max(math.dist(a[:2],b[:2]) for a,b in zip(values,values[1:]))<40
(root/'src/poem/choreo.json').write_text(json.dumps(values,separators=(',',':')),encoding='utf8')
cam=bpy.data.cameras.new('横卷')
cam.type='ORTHO'
cam.ortho_scale=16
v=bpy.data.objects.new('正视',cam)
sc.collection.objects.link(v)
v.location=(0,-16,0)
v.rotation_euler.x=math.pi/2
sc.camera=v
sc.frame_set(204)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'output/缪子·凌空.blend'),compress=True)
print('poses',len(values),'per-frame peak',max(math.dist(a[:2],b[:2]) for a,b in zip(values,values[1:])))

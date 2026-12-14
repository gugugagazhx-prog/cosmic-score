"""A centric diatom frustule, in the same real-time mesh format as the two travelers."""
from pathlib import Path
import bpy,sys
from math import cos,sin,pi
sys.path.insert(0,str(Path(__file__).resolve().parent))
from travellers import sc,begin,grid,tube,circ,ball,line,save,root
tau=2*pi
begin('硅藻 · 硅质壳',0.)
def at(r,a,z=0):
    return (r*cos(a),r*sin(a),z)
def shell(r,a):
    return at(r,a,12+56*(1-(r/202)**2)+3*cos(a*18))
for side in (1,-1):
    for r,w,z in ((203,5,4),(197,2,13),(183,2,19),(113,2,50),(55,2,63)):
        circ(2 if r==203 else 7,0,(0,0,z*side),r,r,w,104)
for i in range(60):
    a=i*tau/60
    tube(7 if i%3 else 3,0,lambda u:shell(26+174*u,a+.23*u),lambda u:1.72-.43*u,17,5)
    tube(2,0,lambda u:shell(44+147*u,a+.23-.19*u),1.,11,4)
    line(2,0,at(202,a,-11),at(202,a,10),3.6,1,6)
    if i%3==0:
        p=at(251+13*cos(3*a),a+.26,22)
        line(7,0,shell(189,a+.23),p,lambda v:4.2*(1-v)+.34,3,5)
        ball(5,0,p,(2.2,2.2,2.2),n=6,h=4)
for j in range(7):
    r=46+j*22
    n=24+6*j
    for i in range(n):
        phi=(i+.5)*tau/n+.087*j
        tube(2 if j%2 else 7,0,lambda v:shell(r+8.3*cos(v*tau),phi+.79*pi/n*sin(tau*v)),1.44,11,4,True)
for j in range(15):
    a=tau*j/15
    tube(3 if j%3 else 2,0,lambda v:shell(23-19*cos(tau*v),a+.17*sin(tau*v)),1.59,17,4,True)
ball(7,0,(0,0,49),(13,13,26),n=20,h=9)
save('frustule')
cam=bpy.data.cameras.new('等尺度');cam.type='ORTHO';cam.ortho_scale=9.54
from mathutils import Vector
ob=bpy.data.objects.new('镜头',cam);sc.collection.objects.link(ob);ob.location=(6,-11,3);ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler();sc.camera=ob
for obj in bpy.data.collections['硅藻 · 硅质壳'].objects:
    for f in range(1,241,4):
        obj.rotation_euler.y=-.004*f
        obj.rotation_euler.z=-.41+.35*sin(f/51)
        obj.keyframe_insert(data_path='rotation_euler',frame=f)
for j,pos in enumerate([(3,-5,6),(-3,0,3),(-4,-3,-1)]):
    L=bpy.data.lights.new('照明'+str(j),'AREA');L.energy=475;L.color=[(.4,1,.91),(1,.61,.13),(.1,.51,.87)][j];L.size=4
    ob=bpy.data.objects.new('光'+str(j),L);sc.collection.objects.link(ob);ob.location=pos
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
sc.frame_set(22)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'output/隔着尺度·硅藻.blend'),compress=True)

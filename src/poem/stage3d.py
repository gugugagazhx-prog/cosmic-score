"""Animated ghost and muon mantles, chamber and triptych. No textures or raster exports."""
import bpy, json, math
from pathlib import Path
from math import sin,cos,pi
root=Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.fps=30
scene.frame_end=121
scene.unit_settings.system='NONE'
def mat(name,h):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*[int(h[i:i+2],16)/255 for i in (0,2,4)],1)
    return m
mats=[mat(*arg) for arg in [('寒玉','35c8cf'),('空青','072954'),('夜明','d5feff'),('琥珀','f6a03e'),('绛绡','f3402b')]]
def group(name,x,z):
    p=bpy.data.objects.new(name,None)
    scene.collection.objects.link(p)
    p.location=(x,0,z)
    return p
def mesh(parent,name,verts,faces,color):
    data=bpy.data.meshes.new(name)
    data.from_pydata([(x*.01,d*.01,-h*.01) for x,h,d in verts],[],faces)
    data.update()
    o=bpy.data.objects.new(name,data)
    scene.collection.objects.link(o)
    o.parent=parent
    data.materials.append(mats[color])
    return o
book={}
def serialize(pos):return [round(q*100,2) for q in (pos.x,-pos.z,pos.y)]
def drape(key,name,parent,n,m,make,material):
    def xyz(t):return [make(i/n*2*pi,j/m,t) for j in range(m+1) for i in range(n)]
    faces=[]
    for j in range(m):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    ob=mesh(parent,name,xyz(0),faces,material)
    ob.shape_key_add(name='风起')
    frames=[[serialize(v.co) for v in ob.data.vertices]]
    for k in range(1,4):
        sk=ob.shape_key_add(name='流风 '+str(k))
        for pt,(x,h,d) in zip(sk.data,xyz(k*pi/2)):pt.co=(x*.01,d*.01,-h*.01)
        for j in range(5):
            sk.value=float(k==j)
            sk.keyframe_insert(data_path='value',frame=j*30+1)
        frames.append([serialize(v.co) for v in sk.data])
    for poly in ob.data.polygons:poly.use_smooth=True
    book[key]=[n,m,frames]
nu=group('01    孤高的幽灵',-6.6,3.5)
mu=group('02    须臾剑意',2,3.5)
def shroud(a,v,t):
    hip=sin(pi*v)
    end=v*v
    f=a+v*.69+.17*sin(6*v+t)
    r=(10+72*sin(min(v*3.1,1)*pi/2)+53*v+15*cos(12*f-4*v+t)*v+11*sin(7*f+3*v))*(1-.42*end)
    x=22-214*v**2.83+15*sin(v*6+t)*v-40*math.exp(-v*17)
    z=-185+376*v+end*(42*cos(5*a+t)+29*sin(9*a+3*t)+29*cos(a)) + 16*sin(4*f+t)*v
    return (x+cos(f)*r,z,sin(f)*r*.72+v*18*cos(t+6*v))
def mantle(a,v,t):
    b=a+v*.7+.15*cos(t+7*v)
    r=(40+140*v+56*sin(v*pi)*math.exp(-((v-.24)/.29)**2))*(1+.17*sin(8*b+t+6*v)+.085*cos(17*b+v*9))
    x=-30*v-202*v**2+19*sin(v*7-t)*v
    return (x+cos(b)*r,-121+356*v+v**2*(34*cos(9*a+t)+46*cos(3*a)-38*cos(a)),sin(b)*r*.59)
def hat(a,v,t):
    r=7+151*v
    return (cos(a)*r,-229+83*v**.78+11*sin(a)*v+7*cos(3*a+t)*v**2,sin(a)*r*.75)
drape('ghost','雾衣',nu,44,26,shroud,0)
drape('coat','光织蓑衣',mu,52,22,mantle,1)
drape('hat','光锥斗笠',mu,60,7,hat,0)
# Signal chamber with 6 rings and a stepped inner layer. Use each face's real coordinates.
ch=group('03    闪烁阵列',-2,-3.4)
tiles=[];cs=[]
for j in range(6):
    band=[]
    for i in range(36):
        p=2*pi*i/36+j*.018
        vs=[]
        for u in [-1,1]:
            for r in (211,241):
                for a in [p-.076,p+.076]:vs.append(((j-2.5)*92+u*38,r*sin(a),r*cos(a)))
        face=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(1,5,7,3),(3,7,6,2),(0,2,6,4)]
        ob=mesh(ch,'读出晶体 %d·%02d'%(j+1,i+1),vs,face,3 if (j%5==0 or i%6==0) else 0)
        band.append([serialize(pt.co) for pt in ob.data.vertices])
    tiles.append(band)
for f,phi,alpha in [(1,-1.46,0),(32,-.9,.27),(72,-.18,.65),(121,.57,.96)]:
    ch.rotation_euler=(alpha,.16,phi)
    ch.keyframe_insert(data_path='rotation_euler',frame=f)
# Double doors. A small offset of the pivots makes the leading edges sweep out toward the audience.
entries=[]
for nr in range(3):
    root_door=group(['紫外花园','回声山河','微观信号城'][nr],7+nr*3.4,-3.2)
    for side in [-1,1]:
        w=117
        obj=mesh(root_door,'门扉',[(-side*x,y,d) for d in [-4,4] for x,y in [(0,228),(w,228),(w,-228),(0,-228)]],face,[2,0,3][nr])
        obj.location.x=side*w*.01
        for fr,angle in [(1,0),(11,0),(36,.42),(57,1.29),(73,1.86),(89,1.78),(121,1.78)]:
            obj.rotation_euler.z=angle*side
            obj.keyframe_insert(data_path='rotation_euler',frame=fr+nr*11)
        if nr==0:entries.append(obj)
keys=[];door=[]
for j in range(1,122):
    scene.frame_set(j)
    keys.append([round(x,5) for x in ch.rotation_euler])
    door.append([serialize(ob.matrix_local @ v.co) for ob in entries for v in ob.data.vertices[:4]])
book['detector']=[tiles,keys]
book['doors']=door
for n,k in [(1,'启程'),(36,'开门'),(65,'显影'),(91,'穿过'),(121,'回声')]:scene.timeline_markers.new(k,frame=n)
scene.frame_set(72)
scene.world=bpy.data.worlds.new('夜');scene.world.color=(.005,.011,.032)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.region_3d.view_distance=20
        area.spaces.active.region_3d.view_rotation=(.7071068,.7071068,0,0)
        area.spaces.active.region_3d.view_perspective='ORTHO'
        area.spaces.active.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
(root/'src/poem/stage3d.json').write_text(json.dumps(book,separators=(',',':')),encoding='utf8')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'output/万族·幽灵与光之门.blend'),compress=True)
print('STAGE OK',len(bpy.data.meshes),len(door),len(tiles)*36)

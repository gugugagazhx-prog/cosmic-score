"""Build and animate the writing brush. Web delivery uses mesh vertices and sampled transforms only."""
import bpy, math, json, os, sys
from math import sin,cos,pi
from pathlib import Path
root=Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.fps=30
scene.frame_start=1
scene.frame_end=253
scene.render.resolution_x=1600
scene.render.resolution_y=900
scene.render.resolution_percentage=100
scene.unit_settings.system='NONE'
scene.world=bpy.data.worlds.new('宣纸')
scene.world.color=(.74,.64,.48)
def mat(name,col,met,rough):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True
 sh=m.node_tree.nodes['Principled BSDF'];sh.inputs['Base Color'].default_value=(*col,1)
 sh.inputs['Metallic'].default_value=met;sh.inputs['Roughness'].default_value=rough
 return m
materials=[mat('墨毫',(.005,.011,.018),.08,.35),mat('白瓷',(.965,.966,.931),.035,.22),mat('鎏金',(.88,.475,.123),.88,.24),mat('朱砂',(.52,.024,.01),.18,.31),mat('青玉',(.031,.38,.301),.28,.21)]
# height, radius, face material directly above
rings=[(.05,.29,0),(4,1.61,0),(11,5,0),(20,10.2,0),(30,15.4,0),(43,21,0),(57,26.2,0),(71,29.7,0),(84,30.2,0),(99,28,0),(110,24.1,0),(113,22.2,2),(114.6,25,2),(118,25.1,3),(122,24.8,2),(123,24.7,2),(128,24.4,2),(131,20.6,4),(133,20.9,4),(140,20.9,2),(141,22,2),(144.8,22,2),(147.4,19.7,1),(156,18.7,1),(184,18.36,1),(222,17.7,1),(272,17.25,1),(328,16.97,1),(366,16.84,2),(368,17.1,1),(378,17.3,2),(380,19.65,4),(386,20.15,2),(389,20.14,1),(396,18.5,1),(401,15.4,2),(404,12.5,2),(406,4.3,2)]
sides=40
verts=[];faces=[];mats=[]
for i,(z,r,m) in enumerate(rings):
 for j in range(sides):
  a=j*2*pi/sides;rho=r*(1+.027*cos(13*a+z*.015) if m==0 else 1+.005*cos(8*a))
  verts.append((cos(a)*rho/100,sin(a)*rho/100,z/100))
  if i:
   a=(i-1)*sides+j;b=(i-1)*sides+(j+1)%sides
   faces.append((a,b,b+sides,a+sides));mats.append(rings[i-1][2])
mesh=bpy.data.meshes.new('瓷管与墨锋 · 回转体')
mesh.from_pydata(verts,[],faces);mesh.update()
brush=bpy.data.objects.new('相逢 · 白瓷墨毫',mesh);scene.collection.objects.link(brush)
for m in materials:mesh.materials.append(m)
for p,m in zip(mesh.polygons,mats):p.material_index=m;p.use_smooth=True
brush.shape_key_add(name='原笔')
flex=brush.shape_key_add(name='运笔 · 毫锋受力')
for pt in flex.data:
 z=pt.co.z
 if z<=1.13:
  pt.co.x+=.17*sin(z/1.13*pi)**1.56
  pt.co.y-=.072*sin(z/1.13*pi)
flex.slider_min=-1; flex.slider_max=1
def spline(name,co,depth,material):
 cv=bpy.data.curves.new(name,'CURVE');cv.dimensions='3D';cv.bevel_depth=depth;cv.bevel_resolution=3
 s=cv.splines.new('POLY');s.points.add(len(co)-1)
 for p,v in zip(s.points,co):p.co=(*v,1)
 obj=bpy.data.objects.new(name,cv);scene.collection.objects.link(obj)
 obj.parent=brush;cv.materials.append(material)
 return obj
for j in range(2):
 spline('缠枝金线',[(.188*cos(i*pi/54+j*pi),.188*sin(i*pi/54+j*pi),1.54+i*.0017) for i in range(141)],.008,materials[2])
spline('朱绳',[(.093*sin(i*pi/24),.02,4.053+.26*sin(i*pi/48)) for i in range(49)],.018,materials[3])
def ramp(x,a,b):
 k=max(0,min(1,(x-a)/(b-a)));return k*k*(3-2*k)
def action(t):
 enter=ramp(t,7.11,7.94);fly=ramp(t,7.94,12.36);finish=ramp(t,12.52,13.71)
 x=800-646*enter+1286*fly-72*finish
 y=397+176*ramp(t,5.89,6.92)-56*sin(enter*pi)+enter*(-14-103*sin(fly*5*pi)-19*sin(13*pi*fly))-finish*369
 tilt=.59*ramp(t,5.88,6.99)+.25*sin(enter*4.64)-.157*enter*cos(10*pi*fly)-.52*ramp(fly,.64,1)
 rot=(.147*cos(2*t),tilt,.63*sin(t*2.15)+fly*4.4)
 scale=1.107-.33*enter-.43*finish
 return ((x-800)/100,0,(450-y)/100),rot,scale
keys=[]
for i in range(1,254):
 t=5.7+(i-1)/30
 pos,ang,s=action(t);brush.location=pos;brush.rotation_euler=ang;brush.scale=(s,s,s)
 flex.value=.63+.34*sin(t*7)
 for attr in ['location','rotation_euler','scale']:brush.keyframe_insert(data_path=attr,frame=i)
 flex.keyframe_insert(data_path='value',frame=i)
for number,marker in [(9,'相逢'),(40,'化笔'),(68,'起笔'),(107,'生命'),(169,'城市'),(201,'无穷')]:scene.timeline_markers.new(marker,frame=number)
cam=bpy.data.cameras.new('横卷');cam.type='ORTHO';cam.ortho_scale=16
co=bpy.data.objects.new('正视',cam);scene.collection.objects.link(co);co.location=(0,-15,0);co.rotation_euler=(pi/2,0,0);scene.camera=co
for j,(point,en) in enumerate([((-3,-4,6),760),((3,1,2),440)]):
 light=bpy.data.lights.new('天光','AREA');light.energy=en;light.shape='DISK';light.size=4
 lamp=bpy.data.objects.new('灯 '+str(j+1),light);scene.collection.objects.link(lamp);lamp.location=point
 lamp.rotation_euler=(-lamp.location).to_track_quat('-Z','Y').to_euler()
def rounded(n):return round(float(n),5)
for i in range(1,254):
 scene.frame_set(i);wm=brush.matrix_world.copy()
 keys.append([rounded(wm[r][j]) for r in range(3) for j in range(4)]+[rounded(flex.value)])
xyz=[[round(v*100,3) for v in pt.co] for pt in mesh.vertices]
deform=[[round(v*100,4) for v in (flex.data[i*sides].co-mesh.vertices[i*sides].co)] for i in range(len(rings))]
web={'sides':sides,'mesh':xyz,'delta':deform,'materials':[mesh.polygons[i*sides].material_index for i in range(len(rings)-1)],'keys':keys,'fps':30,'offset':5.7}
(root/'src/poem/brush.json').write_text(json.dumps(web,separators=(',',':')),encoding='utf-8')
scene.frame_set(42)
bpy.context.view_layer.objects.active=brush;brush.select_set(True)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'output/相逢共落笔.blend'),compress=True)
print('BRUSH_OK',bpy.app.version_string,len(xyz),len(faces),len(keys))


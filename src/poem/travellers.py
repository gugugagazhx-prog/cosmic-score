"""Two original light travellers. Model coordinates are in hundredths of a Blender unit."""
from pathlib import Path
from math import sin,cos,pi,exp,sqrt,atan2
from mathutils import Vector as V
import bpy,struct,json
root=Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.fps=48
sc.frame_end=240
motion=json.loads((root/'src/poem/stride.json').read_text(encoding='utf-8'))
sc.render.resolution_x=1920
sc.render.resolution_y=1080
TAU=2*pi
palette=[('钨蓝',0x102234),('纱',0x102135),('孔雀绸',0x197c98),('错金',0xc7863c),('刻痕',0xffcf79),('辉光',0x8cf7ff),('绛纱',0xa52914),('钛银',0x9eb4cc),('镜面',0x020613),('梨木',0xae6026),('乌木',0x201116),('极光',0xdbffff),('杏绫',0xffce99)]
mats=[]
for i,(n,v) in enumerate(palette):
    m=bpy.data.materials.new(n);m.use_nodes=True
    color=[((v>>shift&255)/255)**2.2 for shift in [16,8,0]]+[1]
    m.diffuse_color=color
    node=m.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value=color
    node.inputs['Metallic'].default_value=.82 if i in [0,3,4,7,8] else .33
    node.inputs['Roughness'].default_value=.17 if i in [3,7,8] else .46
    if i in [5,11]:
        node.inputs['Emission Color'].default_value=color;node.inputs['Emission Strength'].default_value=3
    mats.append(m)
def begin(name,offset):
    global data,collection,dx
    data={};dx=offset
    collection=bpy.data.collections.new(name);sc.collection.children.link(collection)
def grid(m,b,n,h,fn,loop=False,ring=False):
    P,F,U=data.setdefault((m,b),([],[],[]))
    N=len(P)
    nx=n if loop else n+1
    ny=h if ring else h+1
    for j in range(ny):
        for i in range(nx):
            P.append(tuple(fn(i/n,j/h)));U.append((i/n,j/h))
    for j in range(h):
        for i in range(n):
            a=N+j*nx+i;f=N+j*nx+(i+1)%nx
            d=N+((j+1)%ny)*nx+i;e=N+((j+1)%ny)*nx+(i+1)%nx
            F.append((a,f,e,d))
def ball(m,b,xyz,r,rot=0,n=18,h=11):
    def calc(u,v):
        a=u*TAU;l=(v-.5)*3.137
        x=r[0]*cos(l)*cos(a);y=r[1]*sin(l)
        return(xyz[0]+x*cos(rot)-y*sin(rot),xyz[1]+x*sin(rot)+y*cos(rot),xyz[2]+r[2]*cos(l)*sin(a))
    grid(m,b,n,h,calc,True)
def tube(m,b,fn,r,N=17,k=6,wrap=False):
    def calc(u,v):
        l=V(fn(v+.0002))-V(fn(v-.0002));l.normalize();axis=V((0,0,1)) if abs(l.z)<.975 else V((0,1,0))
        a=axis.cross(l).normalized();d=a.cross(l)
        R=r(v) if callable(r) else r
        return V(fn(v))+(a*cos(TAU*u)+d*sin(TAU*u))*R
    grid(m,b,k,N,calc,True,wrap)
def line(m,b,a,z,r,n=1,k=7):
    tube(m,b,lambda v:V(a).lerp(V(z),v),r,n,k)
def circ(m,b,c,r,s,w=1,n=40,phi=0,skew=0):
    def pt(t):
        x,y=r*cos(TAU*t),s*sin(TAU*t)
        return (c[0]+x*cos(phi)-y*sin(phi),c[1]+x*sin(phi)+y*cos(phi),c[2]+skew*sin(TAU*t))
    tube(m,b,pt,w,n,6,True)
def limb(b,a,c,r1,r2,m=1):
    a,c=V(a),V(c)
    def rg(t):return r1*(1-t)+r2*t
    line(m,b,a,c,lambda v:rg(v)*(1+.06*cos(28*v)-.11*sin(pi*v)),11,13)
    ball(0,b,c,(r2,r2*.93,r2),n=11,h=7)
    for q in (.14,.73,.84,.92):
        line(3 if q==.84 else 0,b,a.lerp(c,q),a.lerp(c,q+.045),rg(q)+1.7,1,14)
def glove(b,x,y,z,flip):
    ball(0,b,(x,y,z),(17,16,10),-.37,n=12,h=8)
    for j in range(4):
        yy=y-10+6*j
        a=(x+flip*5,yy,z+2);h=(x+flip*(17+(j%3)*3),yy-4,z+7)
        line(7,b,a,h,3.2,1,7);line(0,b,h,(h[0]+flip*4,h[1]-6,h[2]-2),2.9,1,6)
    ball(3,b,(x-2,y+1,z+9),(6,6,2),n=8,h=4)
def cloth(b,x,y,z,w,h,m,phase,drop):
    def pt(u,v):
        f=sin(14*v+phase+5*u)
        return (x-w*u+u*(23*cos(5*v+phase)+10*sin(19*v+phase)),y+drop*u+(v-.5)*h*(.16+.92*u)+36*sin(8*u+phase)*u+17*u*f,
          z+23*sin(v*11+phase+5*u)+10*cos(19*v+2*u)+47*u*cos(7*u+phase)+67*u*(v-.5))
    grid(m,b,43,15,pt)
    for j in [.005,.052,.957,.999]:
        tube(4 if j in [.052,.957] else 3,b,lambda t: pt(t,j),.91,41,4)
def torso(bard):
    def coat(u,v):
        a=TAU*u
        f=1+.052*cos(a*12+.7*v)+.026*sin(a*29+v*6)
        r=(51+37*v**3+21*exp(-((v-.2)*5)**2))*f
        return (r*cos(a)-21*v*v,110-217*v-16*v*v*sin(3*a),.76*r*sin(a))
    grid(1,0,63,21,coat,True)
    ball(0,0,(0,62,1),(67,59,50));ball(8,0,(7,121,0),(37,47,34))
    # An interleaved gorget, wave pleats, crossed leather sash and metal fastenings.
    for j in range(7):
        def ring(t):
            a=t*TAU
            return(5+(81-j*4)*cos(a),105+6*j-21*sin(a)+9*cos(a+j*.42),(59-j*2.7)*sin(a)+8)
        tube((6 if bard else 2) if j<6 else 3,0,ring,6 if j<6 else 2.4,45,7,True)
    for j in range(2):
        dir=1 if j else -1
        path=lambda v:(dir*(-51+111*v),105-148*v,38+22*sin(v*pi)+j*6)
        tube(10,0,path,8.3,23,8)
        for f in [-1,1]:tube(3,0,lambda v:V(path(v))+V((5.1*f,-3.7*dir*f,6.2)),1.22,20,4)
    for j in range(3):
        a=76-9*j
        circ([3,10,4][j],0,(-4,-28-6*j,4),65,7,4.1 if j==1 else 2.4,37,.07,49)
    for j in range(13):
        a=j/12
        ball(3,0,(-61+115*a,-39+9*a,54-19*(2*a-1)**2),(2.4,3,3),n=7,h=4)
    for j in range(4):
        circ(3 if j<3 else 5,0,(0,58,65+j*2),18-j*4,18-j*4,1.7,21)
    # Sculpted, open hood. Its inside is a single dark specular surface.
    def hood(u,v):
        a=TAU*u
        rr=1+.065*sin(7*a+5*v)+.016*sin(24*a)
        radius=(57+9*sin(v*3.4))*rr*(1-.92*v**3)
        return(13+radius*cos(a)-36*v**2,173+1.11*radius*sin(a)+14*v+17*max(0,sin(a))**9,43-117*v+10*sin(a)+5*cos(3*a))
    if not bard:
        # Swept-back ceramic cowl with a recessed wrap-around visor. The
        # horizontal pulse in its centre is the traveller's charge signature.
        def shell(u,v):
            a=u*TAU
            w=(.98-.15*v)*(.98+.05*cos(6*a))*(1-v**4)
            return (16+56*cos(a)*w-124*v**2,177+54*w*sin(a)+52*v*v+15*max(0,sin(a)),39-98*v+5*cos(a*2))
        grid(0,2,48,16,shell,True)
        for i in range(3):
            tube([7,5,2][i],2,lambda u:shell(u,.063*i),[2.4,.84,3][i],47,5,True)
        ball(8,2,(17,176,29),(51,51,39),-.17,37,20)
        def visor(u):return (41+40*u,175+3*u,68-28*u*u)
        tube(5,2,lambda u:visor(1.45*u-.86),lambda v:3.3*(.32+sin(pi*v)**.54),26,8)
        for i in range(3):
            def panel(u,v):
                return (42-124*u-17*i,205+11*i+u*(11+i*8)+6*sin(pi*u)+14*v*(1-u),57-5*i-49*u-9*v)
            grid(0 if i!=1 else 7,2,17,5,panel)
            tube(5 if i==0 else 3,2,lambda u:panel(u,1),1.41,18,5)
        for i in range(3):
            circ([0,7,5][i],2,(-30,169,55+i),16-i*4,16-i*4,2.1,30)
        for i in range(4):
            line(7 if i else 5,2,(-20,158-5*i,53),(16-i*4,144-4*i,59),1.2)
    else:
        grid(10,2,56,20,hood,True)
        for j in range(4):
            tube([3,4,6,3][j],2,lambda u:hood(u,.043*j),1.6 if j!=2 else 3.5,59,5,True)
        ball(8,2,(15,177,30),(51,61,43),-.17,37,20)
        for j in range(7):
            r=24-j*3
            circ(3 if j%2==0 else 4,2,(25,173,74),r*.78,r,1,21,0,0)
        ball(5,2,(25,173,77),(6,12,3),n=11,h=6)
    for side in [-1,1]:
        shoulder=(side*64,79,0)
        ball(0,0,shoulder,(39,33,49),-.5*side)
        for i in range(4):
            a=side*(66+i*5)
            ball([3,0,7,0][i],0,(a,83-6*i,9+i*2),(34-i*.4,20,43),-.44*side,n=17,h=8)
        for j in range(6):
            ball(3,0,(side*(55+j*7),81-4*j,54-j),(2.3,2.7,2),n=6,h=4)
def traveller():
    begin('电子 · 风行者',3.56)
    cloth(1,-29,80,-48,431,159,1,1.62,-53)
    cloth(1,-52,91,-22,399,87,2,-.2,-89)
    cloth(1,-31,103,-34,513,22,6,1.04,21)
    cloth(1,-48,94,-34,464,17,2,3.11,28)
    cloth(1,-34,-39,-23,257,78,1,1.33,-163)
    # Two open arcs, no heavy circular pack behind the runner.
    for i in range(2):
        tube(5 if i==0 else 7,10,lambda u:(-46+141*cos(5*u+i*.2),73+140*sin(5*u+i*.2),-121+55*sin(5*u)),1.05,54,5)
    torso(False)
    for b,a,k,p in [(4,(33,-72,-19),(110,-129,12),(92,-228,27)),(5,(-34,-71,17),(-89,-173,39),(-188,-207,42))]:
        limb(b,a,k,36,24);limb(b+7,k,p,26,14,0)
        ball(7,b,k,(25,25,25),n=13,h=7)
        ball(0,b+9,(p[0]+13,p[1]-7,p[2]),(39,16,18),.13 if b==4 else .46)
        line(5,b+9,(p[0]-14,p[1]-21,p[2]+8),(p[0]+45,p[1]-(16 if b==4 else -1),p[2]+8),1.92)
    for s in [-1,1]:
        def flap(u,v):
            return(-19+63*s+(u-.5)*74-100*v*v, -54-v*(127+25*cos(pi*u)),42+14*cos(6*u+v))
        grid(2,15,12,13,flap);tube(3,15,lambda t:flap(.94,t),2,19,5)
    limb(6,(68,82,4),(115,18,15),26,19)
    limb(6,(115,18,15),(174,58,37),19,13,0)
    limb(7,(-64,78,9),(-127,16,30),28,21)
    limb(7,(-127,16,30),(-205,5,60),21,13,0);glove(7,-212,4,61,-1)
    def axis(t):return (151+t*46,-237+452*t,49)
    tube(0,6,axis,5.4,4,12)
    for j in [0,.05,.09,.42,.45,.48,.87,.89,.93,.98]:
        line(3,6,axis(j),axis(j+.018),7.1,1,11)
    for j in range(3):
        tube(4,6,lambda v: V(axis(v))+V((2*j,0,4)),.65,3,4)
    glove(6,177,52,49,1)
    for j in range(3):
        tube([7,5,3][j],6,lambda u:(202+(34+j*5)*cos(4.94*u+2.3*j),246+(46-j*5)*sin(4.94*u+2.3*j),49+18*cos(4.94*u)),1.9,43,6)
    line(5,6,(186,246,57),(218,246,57),3.8)
    save('electron')
def minstrel():
    begin('光子 · 抱琴者',-3.68)
    cloth(1,-22,84,-51,385,211,6,.31,-163)
    cloth(1,-11,83,-27,472,111,6,1.93,-28)
    cloth(1,-14,102,-28,542,31,3,-1,44)
    cloth(1,-39,101,-41,442,43,6,2.45,63)
    def robe(u,v):
        a=TAU*u;r=(52+73*max(0,v)**1.7)*(1+.07*cos(17*a+v*5))
        return(r*cos(a)-136*v*v,-39-191*v+v**3*(36*sin(a*4)+11*cos(11*a)),.68*r*sin(a)-28*v)
    grid(1,0,79,24,robe,True)
    for j in range(16):tube(3,0,lambda v:robe(j/16,v),1.5,17,4)
    for j in range(2):tube(4,0,lambda u:robe(u,1-j*.044),1.95,92,4,True)
    torso(True)
    # Bell-shaped velvet travelling hat, curled brim, plume made from individual barbs.
    def brim(u,v):
        a=TAU*u;r=46+78*v
        return(2+1.13*r*cos(a),212+11*cos(a)+38*sin(a*2+.5)*v*v-9*sin(a)-8*sin(v*3.4),.93*r*sin(a))
    grid(10,2,62,11,brim,True)
    for i in [1,.96,.87]:tube(3 if i<1 else 4,2,lambda u:brim(u,i),1.74,71,6,True)
    def crown(u,v):
        a=u*TAU;r=74*(1-v**2.15)
        return (4+r*cos(a)-44*v,200+78*v+.103*r*cos(a)+6*sin(3*a)*v,r*.83*sin(a))
    grid(6,2,47,13,crown,True)
    for j in range(5):tube(3 if j%2==0 else 10,2,lambda u:crown(u,.27+j*.065),2.76,46,6,True)
    def plume(v):return(-51-165*v,218+132*sin(v*1.79),52+27*sin(pi*v))
    tube(3,2,plume,1.58,33,5)
    for i in range(63):
        v=i/65+.03
        for d in [1,-1]:
            def barb(t):
                k=25*t*d*sin(v*pi)**.66
                return V(plume(v+.114*t))+V((k*(1-v),k,5*t*t))
            tube(4 if i%8==0 else 2,2,barb,.79,5,3)
    # The lute's compact local coordinates run along its strings.
    def L(x,y,z=0):
        return(-6+.87*x-.49*y,-21+.49*x+.87*y,100+z)
    def body(u,v):
        a=u*TAU;x=(104*cos(a)+24)*v;y=87*sin(a)*(1-.42*cos(a))*v
        return L(x,y,6*(1-v*v))
    grid(9,8,65,10,body,True)
    grid(10,8,65,3,lambda u,v:V(body(u,1))+V((0,0,-36*v)),True)
    for n in [1,.972,.93,.89]:
        tube(3 if n in [1,.93] else 4,8,lambda a:body(a,n),1.5,70,5,True)
    def board(m,x1,x2,w,z):
        grid(m,8,2,1,lambda u,v:L(x1+u*(x2-x1),w*(v*2-1),z))
    board(10,68,279,17,4)
    board(3,268,294,23,5);board(10,271,291,20,6)
    board(10,-44,-35,32,10)
    for j in range(16):
        h=83+9*j+j*j*.177
        line(3,8,L(h,-17,6),L(h,17,6),1.43)
    for i in [-1,1]:
        line(4,8,L(68,17*i,5),L(285,17*i,5),1.11)
        for x in [245,259,273,287]:
            line(3,8,L(x,17*i,7),L(x,30*i,7),3)
            ball(7,8,L(x,32*i,7),(5,7,5),.37,n=11,h=6)
    ball(8,8,L(37,0,7),(29,29,3),n=25)
    for i in range(4):circ(3 if i%2 else 4,8,L(37,0,9),28+3*i,28+3*i,1.36,37)
    for i in range(12):circ(3,8,L(37,0,11),27,9,1.04,22,i*pi/12)
    for j in range(7):
        line(4 if j%2 else 12,8,L(-43,3.7*(j-3),14),L(284,3.7*(j-3),14),.79)
    limb(3,(-61,81,41),(-116,13,94),29,24,6)
    limb(3,(-116,13,94),(-41,-34,124),25,13)
    glove(3,-31,-35,128,1)
    limb(0,(70,78,22),(122,10,16),24,19)
    limb(0,(122,10,16),(140,43,109),19,13)
    glove(0,146,52,115,-1)
    save('photon')
def save(tag):
    buf=bytearray();faces=[];count=0
    for (m,b),(points,quads,uv) in sorted(data.items()):
        me=bpy.data.meshes.new(palette[m][0]+str(b))
        me.from_pydata([(x/100,-z/100,y/100) for x,y,z in points],[],quads);me.update()
        ob=bpy.data.objects.new(me.name,me);collection.objects.link(ob)
        ob.location.x=dx
        me.materials.append(mats[m])
        for p in me.polygons:p.use_smooth=True
        layer=me.uv_layers.new()
        for loop in me.loops:layer.data[loop.index].uv=uv[loop.vertex_index]
        for j,v in enumerate(me.vertices):
            nx,ny,nz=v.normal
            vals=[*map(lambda a:round(32*a),points[j]),*[round(a*32760) for a in (nx,nz,-ny)],*[round(a*32760) for a in uv[j]],m,b]
            buf.extend(struct.pack('<10h',*vals))
        me.calc_loop_triangles()
        for tri in me.loop_triangles:faces.extend([i+count for i in tri.vertices])
        count+=len(points)
        if b==1:
            ob.shape_key_add(name='初始')
            for h in range(4):
                key=ob.shape_key_add(name='风相'+str(h))
                for p in key.data:
                    a=max(0,(-p.co.x-.32)/5)
                    p.co.z+=a*.86*sin(9*a-h*pi/2)
                    p.co.y+=a*.32*sin(11*a-h*pi/2)
                for n in range(17):
                    key.value=float(n%4==h)
                    key.keyframe_insert(data_path='value',frame=1+15*n)
        if tag=='electron':
            ob['part']=b
            for j,pose in enumerate(motion):
                c,s,x,y=pose['group'].get(str(b),(1,0,0,0))
                ob.location.x=dx+x/100
                ob.location.z=y/100+pose['bounce']
                ob.rotation_euler.y=-atan2(s,c)
                ob.keyframe_insert(data_path='location',index=2,frame=j+1)
                if str(b) in pose['group']:
                    ob.keyframe_insert(data_path='location',index=0,frame=j+1)
                    ob.keyframe_insert(data_path='rotation_euler',index=1,frame=j+1)
        if b==3:
            for j in range(25):
                ob.rotation_euler.y=.083*(-1)**j
                ob.keyframe_insert(data_path='rotation_euler',frame=1+10*j)
    assert count<65535
    Path(root/'src/poem'/(tag+'.bin')).write_bytes(struct.pack('<II',count,len(faces))+buf+struct.pack('<%dH'%len(faces),*faces))
    print(tag,count,len(faces)//3,'triangles')
if __name__=='__main__':
    traveller();minstrel()
    cam=bpy.data.cameras.new('二人像');cam.type='ORTHO';cam.ortho_scale=15
    ob=bpy.data.objects.new('镜头',cam);sc.collection.objects.link(ob);ob.location=(-.6,-25,.48);ob.rotation_euler.x=pi/2;sc.camera=ob
    for i,(x,y,z,rgb,energy) in enumerate([(-2,-5,6,(1,.68,.33),1132),(5,2,2,(.11,.62,1),2421),(-4,4,3,(1,.23,.09),1445),(4,-5,0,(.2,.55,.85),621)]):
        lamp=bpy.data.lights.new(str(i),'AREA');lamp.energy=energy;lamp.color=rgb;lamp.size=4
        ob=bpy.data.objects.new('边缘光'+str(i),lamp);sc.collection.objects.link(ob);ob.location=x,y,z
        ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
    sc.world=bpy.data.worlds.new('夜色');sc.world.color=(.01,.02,.04)
    sc.frame_set(13)
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(root/'output/光子与电子·旅人.blend'),compress=True)

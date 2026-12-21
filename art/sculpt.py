import bpy, math, json, os, random
from math import sin,cos,pi
from mathutils import Euler,Vector
from pathlib import Path
root=Path(__file__).parent
random.seed(50)
bpy.ops.wm.read_factory_settings(use_empty=True)
kit={}
def start(key):
 global verts,colors,faces,label
 verts=[];colors=[];faces=[];label=key
def add(c,x,y,z,w,h,d,rz=0,rx=0,ry=0,tip=0,n=10):
 rot=Euler((rx,ry,rz)).to_matrix()
 m=n//2;off=len(verts)
 for j in range(m+1):
  t=pi*(j/m-.5);s=cos(t)*(1-tip*sin(t))
  for i in range(n):
   u=i*2*pi/n;v=rot@Vector((w*s*cos(u),h*sin(t),d*s*sin(u)))+Vector((x,y,z))
   verts.append((v.x,-v.z,v.y));colors.append(c)
   if j:
    a=off+(j-1)*n+i;b=off+(j-1)*n+(i+1)%n
    faces.extend([(a,a+n,b),(b,a+n,b+n)])
def finish():
 mesh=bpy.data.meshes.new(label);mesh.from_pydata(verts,[],faces);mesh.update()
 ob=bpy.data.objects.new(label,mesh);bpy.context.collection.objects.link(ob)
 col=mesh.color_attributes.new(name='paint',type='BYTE_COLOR',domain='POINT')
 for v,c in zip(col.data,colors):v.color_srgb=(*[int(c[i:i+2],16)/255 for i in [0,2,4]],1)
 for p in mesh.polygons:p.use_smooth=True
 kit[label]=[[round(f,4) for v in mesh.vertices for f in (v.co.x,v.co.z,-v.co.y)],colors,[i for p in mesh.polygons for i in p.vertices]]
gold='ffbc48';milk='fff0bb';jade='267478';rose='e55652';ink='35233e'
def bloom(x,y,z,r,c):
 for i in range(5):
  t=i*2*pi/5;add(c,x-r*.64*sin(t),y+r*.64*cos(t),z,r*.47,r*.69,.42*r,t,n=8)
 add(gold,x,y,z+.05,r*.56,r*.56,r*.36)
for j,name in enumerate(['lion','bun','pig','cat','crab','fruit','dog']):
 start(name)
 if j==0:
  for k in range(24):
   t=k*pi/12;size=.84+.046*sin(7*t)
   add(['e86a23','f89738','bc4320','ffb23d'][k%4],-size*sin(t),1.39+size*cos(t),-.16,.145,.216,.206,t-.35,tip=.52,n=14)
  for k in [-1,1]:
   add('ffbc51',k*.48,1.83,.252,.161,.179,.095)
   add('ac4c2a',k*.48,1.83,.325,.096,.11,.054)
  for i in range(3):add(gold,.36+i*.132,2.19+.06*(i%2),.085,.109,.191,.073,-.21*i,tip=.91)
  add('ffb026',.485,2.078,.1,.243,.072,.131,-.18)
  add('ef5456',.478,2.094,.219,.047,.05,.028)
 if j==1:
  for i in range(3):bloom(-.41+i*.184,1.74+i*.083,.32,.114,[rose,milk,'fb92ac'][i])
  for i in [-1,1]:add('7eaa4e',.35*i,1.78,.2,.074,.203,.06,-i*.75,tip=.62)
 if j==2:
  for i,c in enumerate(['ffb565','f68bba','97d9c4','fcf2d1']):add(c,0,1.81+i*.1,.04,.157-i*.024,.118,.155-i*.023,tip=.35)
  add(rose,.079,2.18,.013,.09,.096,.09)
 if j==3:
  for i in range(3):add('327991',-.31+.155*i,1.86,.185,.119,.145,.095,.45-i*.23,tip=.6)
  for k in [-1,1]:
   for i in range(3):add(milk,k*.484,1.16+i*.09,.35,.242,.014,.016,k*(i-1)*.25)
 if j==4:
  for k in range(5):add('bd4a32',.34*cos(k*1.256),1.375,.25*sin(k*1.256),.168,.076,.144)
  bloom(-.38,1.39,.28,.13,milk)
 if j==5:
  for k in range(6):add(['63953e','a2ba39'][k%2],.16*cos(k),1.96,.17*sin(k),.099,.292,.085,k*1.05,tip=.78)
 if j==6:
  for k in [-1,1]:
   for i in range(5):add('fff7de',k*(.409+.077*cos(i*1.25)),1.261+sin(i*1.25)*.19,.11,.139,.184,.166)
  add('673653',0,1.89,-.15,.33,.103,.25)
 finish()
 start(name+'Coat')
 c=[jade,'e46c71','5199ba','194658','c44636','f58628','77568a'][j]
 add(c,0,.605,-.03,.406,.337,.403,tip=-.15,n=16)
 for i in (-1,1):
  add('99522c',i*.235,.661,.316,.04,.211,.048,i*.15)
  add(gold,i*.213,.519,.358,.042,.041,.033)
 add(milk,0,.852,.066,.422,.095,.39)
 for i in [-1,1]:add(c,i*.1,.82,.451,.143,.084,.061,.36*i)
 add(gold,0,.818,.508,.073,.072,.053)
 add('995432',0,.62,-.373,.363,.355,.212)
 # Tailored hems and a distinct clasp on each travelling coat
 trim=['ffc857','ffe7c4','ffcf90','7fd9ce','ffedbd','b3de67','e4bcff'][j]
 for k in range(16):
  t=2*pi*k/16
  add(trim,.36*sin(t),.488+.013*cos(4*t),-.024+.36*cos(t),.043,.019,.024,ry=t,n=6)
 for k in [-1,1]:
  add(trim,.14*k,.75,.395,.059,.155,.038,-k*.8,tip=.38,n=10)
 add('6c373b',0,.671,.45,.113,.121,.042,n=12)
 add(gold,0,.68,.475,.103,.108,.03,n=12)
 add(['16a598','fc638f','5ac8ee','126e89','d14720','96ae26','b974b4'][j],0,.68,.497,.067,.074,.028)
 add('fffbdf',-.018,.704,.523,.016,.017,.007,n=6)
 if j==0:
  for k in [-1,1]:
   for i in range(4):
    add('ffc76b',k*(.603+.04*sin(i)),1.13+.132*i,.276,.061,.168,.094,-k*(.38+i*.13),tip=.67)
   add('ba3832',k*.271,.836,.278,.155,.108,.17,rz=.36*k)
  for i in range(8):
   t=i*.785
   add('ffe69e',.47+.063*cos(t),2.093+.063*sin(t),.216,.017,.017,.011,n=6)
 if j==1:
  for k in [-1,1]:
   add('c84263',k*.133,.829,.49,.132,.087,.045,rz=k*.34,tip=-.34)
   add('ff8391',k*.152,.83,.523,.077,.045,.024,rz=k*.34)
 if j==2:
  for k in [-1,1]:
   for i in range(3):add('fff8db',k*(.38+i*.058),.67+i*.055,-.32,.057,.16-.02*i,.077,-k*.58,tip=.52)
 if j==3:
  add('89e0d8',0,.681,.536,.078,.038,.012)
  add('62c3cf',-.079,.681,.536,.026,.041,.011)
 if j==4:
  for i in range(5):add(milk,.118*(i-2),.48,.337-.024*(i-2)**2,.072,.061,.044)
 if j==5:
  for k in [-1,1]:add('659437',k*.125,.747,.46,.066,.131,.04,-k*.92,tip=.64)
 if j==6:
  for i in range(9):
   t=(i-4)*.34;add('fff6df',.367*sin(t),.82,.42*cos(t),.077,.081,.071,n=8)
 add('e09a48',0,.732,-.545,.337,.151,.091)
 finish()
start('grove')
for i in range(42):
 t=2.4*i;r=1.64*math.sqrt((i+.5)/42);y=3.02+1.03*math.sqrt(1-(r/1.7)**2)
 add(random.choice(['5baa57','92c94c','408e59','72b84b','a6ce52']),r*sin(t),y,r*cos(t),.41,.32,.43,t,n=8)
finish()
start('fern')
for i in range(9):
 t=2.4*i;add(['72b253','427f4c','95c54d'][i%3],.172*sin(t),.187,.172*cos(t),.088,.261,.055,-.88*sin(t),.88*cos(t),tip=.69,n=6)
finish()
start('bell')
for i in range(3):
 x=i*.115-.12;y=.32+.11*sin(i*4);add('669345',x,y*.5,0,.014,y*.5,.014,n=6);bloom(x,y,0,.075,['ffde7e','fffdeb','ff9396'][i])
finish()
(root.parent/'webapp/forest/diorama/sculpt.js').write_text('const Sculpt50='+json.dumps(kit,separators=(',',':'))+';',encoding='utf8')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Fable.blend'))


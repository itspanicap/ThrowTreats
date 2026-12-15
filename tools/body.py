"""Bake a welded, skinnable mesh. Run from the project directory."""
from pathlib import Path
import numpy as np
from skimage.measure import marching_cubes
from fast_simplification import simplify

step = .014
x, y, z = np.ogrid[-.85:.86:step, -.12:2.24:step, -.6:.61:step]
x = abs(x)
def join(a, b, r):
    return np.minimum(a,b) - np.maximum(r-abs(a-b),0)**2/(4*r)

def round_form(X,Y,Z,a,b,c,p=2):
    return ((abs(X/a)**p+abs(Y/b)**p+abs(Z/c)**p)**(1/p)-1)*np.minimum(np.minimum(a,b),c)

def limb(X,Y,Z,dx,dy,dz,r,R):
    u=np.clip((X*dx+Y*dy+Z*dz)/(dx*dx+dy*dy+dz*dz),0,1)
    return np.sqrt((X-dx*u)**2+(Y-dy*u)**2+(Z-dz*u)**2)-r-u*(R-r)

# Softly squared head, tapered waist, rounded belly
head=round_form(x, y-1.671,z-.018,.456,.452,.424,2.36)
trunk=round_form(x,y-.951,z-.021,.286+.09*(1-y),.414,.23+.09*(1-y),2.28)
trunk=join(trunk, limb(x,y-1.18,z,0,.21,0,.172,.15),.09)
body=join(trunk,head,.059)
leg=limb(x-.158,y-.665,z,-.001,-.304,.026,.136,.112)
leg=join(leg,limb(x-.157,y-.361,z-.026,.014,-.219,-.035,.112,.115),.035)
shoe=round_form(x-.172,y-.118,z-.073,.146,.126,.211,2.69)
body=join(body,join(leg,shoe,.049),.068)
# Bake an open A-pose so the inside of the arm stays distinct from the
# ribs even after edge collapse. Only the shoulder socket is welded.
arm=limb(x-.291,y-1.159,z,.244,-.196,-.018,.12,.096)
arm=join(arm,limb(x-.535,y-.963,z+.018,.129,-.194,.069,.096,.101),.04)
palm=round_form(x-.682,y-.731,z-.07,.127,.147,.127,2.14)
thumb=round_form(x-.622,y-.749,z-.157,.067,.078,.068)
arm=join(arm,join(palm,thumb,.022),.039)
field=join(body,arm,.064)
vertices, faces, *_ = marching_cubes(field,0,spacing=(step,)*3,allow_degenerate=False)
vertices += [-.85,-.12,-.6]
vertices,faces=simplify(vertices,faces.astype(np.int32),target_count=4750,agg=5)
points=vertices[faces]
if np.sum(np.cross(points[:,1],points[:,2])*points[:,0])<0:
    faces=faces[:,::-1]
edges=np.sort(np.vstack([faces[:,[i,(i+1)%3]] for i in range(3)]),axis=1)
assert (np.unique(edges,axis=0,return_counts=True)[1]==2).all()
assert len(vertices)-len(faces)//2==2
vertices[:,1] -= vertices[:,1].min()
with Path('src/body.bin').open('wb') as file:
    np.array([len(vertices)],'<u2').tofile(file)
    (vertices*12000).round().astype('<i2').tofile(file)
    faces.astype('<u2').tofile(file)
print(len(vertices),'vertices,',len(faces),'triangles')

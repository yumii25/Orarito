import sys,subprocess,os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
src,out=sys.argv[1],sys.argv[2]; maxcols=int(sys.argv[3]) if len(sys.argv)>3 else 8; start=int(sys.argv[4]) if len(sys.argv)>4 else 0
im=Image.open(src).convert('RGB'); W,H=im.size; seg=int(W*2.6 if W<600 else W*1.0)
parts=[im.crop((0,y,W,min(y+seg,H))) for y in range(0,H,seg)]
print(W,H,len(parts)); parts=parts[start:start+maxcols]
c=Image.new('RGB',(len(parts)*(W+12),seg),(255,0,0))
for i,p in enumerate(parts): c.paste(p,(i*(W+12),0))
c.thumbnail((2400,1400)); c.save(out)

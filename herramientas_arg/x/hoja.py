import sys,glob,os
from PIL import Image,ImageDraw
d,o,C,F,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]);f=sorted(glob.glob(d+'/*.jpg'));h=w*9//16
for k in range(0,len(f),C*F):
    S=Image.new('RGB',(C*w,F*h))
    for j,p in enumerate(f[k:k+C*F]):
        im=Image.open(p).resize((w,h),3);ImageDraw.Draw(im).rectangle((0,h-13,44,h),fill='black');ImageDraw.Draw(im).text((2,h-13),f"{int(os.path.basename(p)[:6])/100:.1f}",fill='yellow');S.paste(im,(j%C*w,j//C*h))
    S.save(f'{o}{k//(C*F)+1}.jpg',quality=86)

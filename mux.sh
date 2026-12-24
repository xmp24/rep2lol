set -e; which ffmpeg >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1; }
python3 - <<'P'
import json,hashlib,urllib.request as u,concurrent.futures as c
C=json.load(open('cfg.json'));B='https://raw.githubusercontent.com/xmp24/rep2lol/';g=json.load(u.urlopen(B+C['src']+'/g.json'));P=g['parts']
def f(i):
    for t in range(6):
        try:
            b=u.urlopen(B+P[i][0]+'/p',timeout=120).read()
            if hashlib.sha256(b).hexdigest()==P[i][1]: open(f'q{i:03d}','wb').write(b);return
        except Exception as e: print(i,e)
    raise SystemExit('parte')
with c.ThreadPoolExecutor(6) as e: list(e.map(f,range(len(P))))
P
cat q[0-9]* > v.mp4; rm q[0-9]*; cat a.p* > a.m4a 2>/dev/null || true
ffmpeg -v error -y -i v.mp4 -i a.m4a -map 0:v -map 1:a -c copy -movflags +faststart f.mp4; rm v.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration,bit_rate -of csv=p=0 f.mp4; ls -l f.mp4
split -b 50331648 -d -a 3 f.mp4 z; python3 - <<'P'
import glob,hashlib,json,os,subprocess as s,shutil
c=json.load(open('cfg.json'));U=f"https://x-access-token:{os.environ['T']}@github.com/{os.environ['R']}";o=[]
def push(d,b):
    g=lambda *a:s.run(['git','-C',d,'-c','user.name=a','-c','user.email=a@a',*a],check=True,capture_output=True,text=True).stdout.strip()
    g('init','-q');g('add','.');g('commit','-qm','x')
    for t in range(5):
        if s.run(['git','-C',d,'push','-q','-f',U,'HEAD:refs/heads/'+b]).returncode==0:return g('rev-parse','HEAD')
    raise SystemExit('push')
n=os.path.getsize('f.mp4')
for i,f in enumerate(sorted(glob.glob('z[0-9]*'))):
    os.makedirs('w');h=hashlib.sha256(open(f,'rb').read()).hexdigest();shutil.move(f,'w/p');o.append([push('w',f"mw-f-{c['k']}-{i}"),h]);shutil.rmtree('w')
os.makedirs('w');json.dump({'k':c['k'],'size':n,'parts':o},open('w/g.json','w'));shutil.copy('muestra.mp4','w/') if os.path.exists('muestra.mp4') else 0
print('LIB',push('w',f"mw-f-{c['k']}-lib"),n,len(o))
P

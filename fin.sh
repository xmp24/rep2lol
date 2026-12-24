set -e; . ./baja.sh; for i in $(seq 0 $((N-1))); do echo "file d/s$i/s.mp4"; done > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i m.mp4 -map 0:v -map 1:a -c copy -movflags +faststart f.mp4; rm -rf m.mp4 d
n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 f.mp4); echo FRAMES $n $F; [ "$n" = "$F" ]; ffprobe -v error -show_entries stream=codec_name,width,height,duration,bit_rate -of csv=p=0 f.mp4; ls -l f.mp4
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
    os.makedirs('w');h=hashlib.sha256(open(f,'rb').read()).hexdigest();shutil.move(f,'w/p');o.append([push('w',f"mw-4k-{c['k']}-{i}"),h]);shutil.rmtree('w')
os.makedirs('w');json.dump({'k':c['k'],'size':n,'parts':o},open('w/g.json','w'));shutil.copy('muestra.mp4','w/') if os.path.exists('muestra.mp4') else 0
print('LIB',push('w',f"mw-4k-{c['k']}-lib"),n,len(o))
P

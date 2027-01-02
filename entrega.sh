E=/dev/shm/shv/241_shorts_duelos; A=/dev/shm/shv/au; rm -rf $E
python3 - <<'P' > /dev/shm/shv/lista
from cfg import S
for k,c in S.items():print(k,c['canal'],c['n'],c['L'],c['or_'],*c['ext'])
P
while read k ca n L o ext; do d=$E/$ca/$n; mkdir -p $d/sin_musica; [ -n "$ext" ] && mkdir -p $d/doblajes $d/sin_musica/doblajes
 for s in "" _sinmusica; do [ -z "$s" ] && f=$d/$n.mp4 || f=$d/sin_musica/${n}_sin_musica.mp4
  ffmpeg -nostdin -v error -y -i /dev/shm/shv/v/$k.mp4 -i $A/${k}_$o$s.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t $L -movflags +faststart $f
  for l in $ext; do [ -z "$s" ] && g=$d/doblajes/${n}_$l.m4a || g=$d/sin_musica/doblajes/${n}_${l}_sin_musica.m4a; ffmpeg -nostdin -v error -y -i $A/${k}_$l$s.wav -c:a aac -b:a 256k -t $L $g; done; done
done < /dev/shm/shv/lista
python3 textos.py $E

sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1 || (sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg) >/dev/null 2>&1
T=$(node -e "console.log(Math.round(JSON.parse(require('fs').readFileSync('linea.json')).dur*60))"); M=60; export ESTRICTO=1 CRF=20 MAXR=28M BUF=56M
for k in $((11+I));do kk=$k; a=$((T*k/M)); b=$((T*(k+1)/M)); ( for t in 1 2;do node --max-old-space-size=4500 render.mjs $a $b salida/$(printf %03d $k).mp4 && break;done ) & done; wait
for k in $((11+I));do kk=$k; f=salida/$(printf %03d $k).mp4; n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $f); [ "$n" = $((T*(k+1)/M-T*k/M)) ] || echo "MAL $k $n";done
for k0 in $((11+I));do k=$(printf %03d $k0); ffmpeg -v error -y -i salida/$k.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset medium -tune animation -crf 24 -maxrate 4400k -bufsize 4400k -g 120 -colorspace bt709 -color_primaries bt709 -color_trc bt709 salida/h$k.mp4; done
for t in 120.9 121.4 122 124 124.6 125;do S="$S t:$t";done; [ $I = 0 ] && COLS=3 node hoja.mjs salida/med.jpg $S; true

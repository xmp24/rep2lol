sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1
K=(a1 a2 a3 mxar cove clpe arbr boec gtsv inus idin defr plit itde); k=${K[$I]}
node render.mjs $k salida/$k.mp4
# hoja: un fotograma cada 0,25 s, y la union con dos pasadas seguidas
ffmpeg -v error -y -i salida/$k.mp4 -vf "fps=4,scale=230:-1,tile=8x4" -frames:v 1 -q:v 3 salida/${k}_hoja.jpg
printf "file '%s'\nfile '%s'\n" $PWD/salida/$k.mp4 $PWD/salida/$k.mp4 > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -vf "select='between(n,470,489)*not(mod(n,2))',scale=184:-1,tile=10x1" -vsync 0 -frames:v 1 -q:v 3 salida/${k}_union.jpg

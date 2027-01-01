cd /home/claude/v_$1; g=4
for i in 1 2 3 4; do ffmpeg -v error -y -i mix.wav -af "volume=${g}dB,aresample=192000,alimiter=limit=0.8:attack=2:release=60:level=disabled,aresample=48000" -c:a pcm_s24le final.wav
L=$(ffmpeg -hide_banner -i final.wav -af ebur128=peak=true -f null - 2>&1 | tail -14 | awk '/I:/{i=$2}/Peak:/{p=$2}END{print i,p}'); echo $g $L; g=$(python3 -c "print(round($g+(-14-(${L% *})),2))"); done

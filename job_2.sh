sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1 || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1)
NF=29269; for k in 54 55; do node render.mjs $((NF*k/60)) $((NF*(k+1)/60)) salida/q$k.mp4 salida/h$k.mp4 & done
node hoja.mjs salida/h_rev.jpg 480 4 445 445.4 445.8 446 446.2 446.5 447 448 286 286.5 287 287.5 & wait

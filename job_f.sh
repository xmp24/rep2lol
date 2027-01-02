sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1 || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1)
NF=29269; k=$([ $I = 0 ] && echo 18 || echo 52); node render.mjs $((NF*k/60)) $((NF*(k+1)/60)) salida/q$k.mp4 salida/h$k.mp4

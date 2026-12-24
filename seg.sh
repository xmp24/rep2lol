set -e; . ./baja.sh; i=$1; A=$((F*i/N)); B=$((F*(i+1)/N)); ss=$(python3 -c "print(max(0,($A-.5)/60))")
V="hqdn3d=1.2:1:2:2,scale=3840:2160:flags=lanczos,unsharp=7:7:1.05:5:5:0,eq=contrast=1.07:saturation=1.13:gamma=0.99,setsar=1"
ffmpeg -v error -stats -ss $ss -i m.mp4 -map 0:v -frames:v $((B-A)) -vf "$V" -c:v libx264 -preset veryfast -crf 18 -maxrate 12500k -bufsize 25000k -profile:v high -pix_fmt yuv420p -g 120 -bf 2 -r 60 -video_track_timescale 15360 -colorspace bt709 -color_primaries bt709 -color_trc bt709 s.mp4 2>&1 | tail -c 300
n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 s.mp4); echo SEG $i $n $((B-A)); [ "$n" = "$((B-A))" ]

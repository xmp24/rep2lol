which ffmpeg >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg >/dev/null 2>&1; }
eval $(python3 -c "import json;c=json.load(open('cfg.json'));print(f'PRE={c[\"pre\"]} NP={c[\"np\"]} N={c[\"n\"]} F={c[\"frames\"]} K={c[\"k\"]} SHA={c[\"sha\"]}')")
seq 0 $((NP-1)) | xargs -P 6 -I{} curl -sfL --retry 5 -o q{} https://raw.githubusercontent.com/xmp24/rep2lol/$PRE-{}/p || exit 1
for i in $(seq 0 $((NP-1))); do cat q$i; rm q$i; done > m.mp4; sha256sum m.mp4; case "$(sha256sum m.mp4)" in $SHA*) ;; *) echo MAL SHA; exit 1;; esac

cd /home/claude; for v in pe co; do rm -f st/$v/*; node x/still.mjs r_$v st/$v EstMx .3 $(python3 -c "
import json;n=json.load(open('/home/claude/r_$v/src/arg_tl.json'))['total']/60;print(*[round($1+i*1.5,2) for i in range(int((n-$1-.05)/1.5))])") >/dev/null 2>&1; python3 x/hoja.py st/$v st/h_$v 8 13 245; echo ok $v; done

mkdir -p salida; L=(m1 m2 m3 m4 a1 a2 a3 a4 serie); v=${L[$I]}; m=mundial; [ $v = serie ] && m=serie; AN=200 COLS=10 node hoja.mjs salida/$v.jpg $m $v 0-14:0.25

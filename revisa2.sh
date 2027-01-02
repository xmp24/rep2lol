export ESTRICTO=1 ANCHO=400 COLS=6
node -e "
const D=JSON.parse(require('fs').readFileSync('linea.json')).dur,p=2.2,T=[];for(let t=1.1;t<D;t+=p)T.push(t.toFixed(2));const k=42,n=Math.ceil(T.length/k);for(let i=0;i<n;i++)console.log(i+' '+T.slice(i*k,i*k+k).map(t=>'t:'+t).join(' '))" | xargs -P 4 -L 1 sh -c 'n=$0; node hoja.mjs salida/r$n.jpg "$@"'

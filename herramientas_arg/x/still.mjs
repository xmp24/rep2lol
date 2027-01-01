import {createRequire} from 'module'; const rq=createRequire('/home/claude/r1/');
const {openBrowser,selectComposition,renderStill}=rq('@remotion/renderer');
const [,,rep,dir,comp,sc,...ts]=process.argv; const b=await openBrowser('chrome',{browserExecutable:'/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
const serveUrl=`/home/claude/${rep}/build`,c=await selectComposition({serveUrl,id:comp,puppeteerInstance:b}); const q=[...ts];
await Promise.all([0,1].map(async()=>{while(q.length){const t=q.shift();await renderStill({composition:c,serveUrl,frame:Math.round(+t*60),output:`${dir}/${String(Math.round(+t*100)).padStart(6,'0')}.jpg`,imageFormat:'jpeg',jpegQuality:82,scale:+sc,puppeteerInstance:b,onBrowserLog:l=>l.type==='error'&&console.log(l.text)});}}));
await b.close({silent:true}); process.exit(0)

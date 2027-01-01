import re
M=dict(pe="""  M1: {t: 7.0, est: HR, cam: [3.5, 48.6, 2250], pos: [500, 690, 1.2, -6], txt: <><Tx x={620} y={215} s={205}>TU PAÍS,</Tx><Tx x={1400} y={215} s={205} c="n">FUERA</Tx></>},
  M2: {t: 100, est: HR, cam: [2, 49, 2350], x: ['GB', 'IE', 'NL', 'BE', 'CH', 'DK', 'AT', 'CZ', 'DE'], pos: [430, 720, 1.05, -7], txt: <Tx x={960} y={225} s={215} c="n">BORRADOS</Tx>},
""",co="""  M1: {t: 7.0, est: HR, cam: [124.6, 35.3, 1180], pos: [500, 700, 1.2, -6], txt: <><Tx x={620} y={215} s={205}>TU PAÍS,</Tx><Tx x={1400} y={215} s={205} c="n">FUERA</Tx></>},
  M2: {t: 100, est: HR, cam: [-1, 47.5, 2500], x: ['PT', 'IE', 'NL', 'BE', 'CH', 'DK', 'AT', 'CZ'], pos: [400, 690, 1.75, -7], txt: <Tx x={960} y={225} s={215} c="n">BORRADOS</Tx>},
""")
for v in M:
    p=f'/home/claude/r_{v}/src/EstMx.tsx';s=open(p).read();i=s.index("  M1: {t:");j=s.index("};",s.index("  M1: {t:")+0)
    j=s.index("\n};",i)+1;s=s[:i]+M[v]+s[j:];open(p,'w').write(s)

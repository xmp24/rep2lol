import os,sys
O=sys.argv[1]
MUS='Música: "Movement Proposition" Kevin MacLeod (incompetech.com), licencia CC BY 4.0: http://creativecommons.org/licenses/by/4.0/'
MUSE='Music: "Movement Proposition" Kevin MacLeod (incompetech.com), licensed under CC BY 4.0: http://creativecommons.org/licenses/by/4.0/'
RONDA='''
==================================================
COMO SACAR LA RONDA SIGUIENTE
==================================================
1) A las 24 h, mira cual de los dos comentarios fijados tiene mas likes.
2) Abre /home/claude/shm/torneo.json y apunta el ganador en "resultados", con el numero de partido y el codigo del pais:
   "octavos":{"1":"mx","2":"ar","3":"co","4":"pe"}   (despues "cuartos", "semis" y "final")
   El cuadro rellena solo los huecos "?" y apaga a los eliminados en todos los videos que se rendericen despues.
3) Anade el partido nuevo en /home/claude/shm/partidos.mjs copiando una linea. Octavos: n = numero de cruce (5 a 8).
   Rondas siguientes: anade r:'cuartos' (o 'semis', 'final'), n = casilla y sub:'CUARTOS 1' (el rotulo).
   Casillas de cuartos: 1 = partidos 1 y 5 | 2 = 6 y 3 | 3 = 2 y 7 | 4 = 8 y 4. Semis: 1 = cuartos 1 y 2 | 2 = cuartos 3 y 4.
   Gags disponibles: tira, sorbe, disco, quema, cuelga, lazo, canta, cabeza.
4) Graba las 6 frases en Fish Audio (tts/<partido>_<idioma>.mp3), pon sus cortes en corta.py y ejecuta:
   python3 corta.py ; python3 audio.py <partido> <idiomas> ; VID="<partido>" con trozo.sh por nube.py ; mux.sh
Forma corta: pedirle a Claude "siguiente ronda: ganaron X, Y, Z".
'''
def w(p,s):os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(s)
M=[('mundial_1_mexico_guatemala','¿MÉXICO o GUATEMALA? 🏆 El Mundial de Shorts ha llegado','México','Guatemala','🇲🇽','🇬🇹','el tamal','16 países de Latinoamérica, una sola copa.'),
('mundial_2_argentina_uruguay','¿ARGENTINA o URUGUAY? 🧉 Mundial de Shorts, partido 2','Argentina','Uruguay','🇦🇷','🇺🇾','el mate','¿De quién es el mate?'),
('mundial_3_colombia_venezuela','¿COLOMBIA o VENEZUELA? 🫓 Mundial de Shorts, partido 3','Colombia','Venezuela','🇨🇴','🇻🇪','la arepa','¿De quién es la arepa?'),
('mundial_4_peru_chile','¿PERÚ o CHILE? 🥔 Mundial de Shorts, partido 4','Perú','Chile','🇵🇪','🇨🇱','la papa','¿De quién es la papa?')]
s='EL MAPA CURIOSO - MUNDIAL DE SHORTS DE LATAM (octavos, partidos 1 a 4)\nIdioma: español latino. Cada video tiene tambien version _sinmusica.\n\nCUADRO: 1 México-Guatemala | 5 Honduras-El Salvador | 6 Costa Rica-R. Dominicana | 3 Colombia-Venezuela || 2 Argentina-Uruguay | 7 Ecuador-Bolivia | 8 Brasil-Paraguay | 4 Perú-Chile\nMéxico y Argentina solo pueden cruzarse en la final.\n'
for f,t,a,b,ea,eb,o,d in M:
    assert len(t)<70,t
    s+=f'''
==================================================
{f}.mp4
TITULO: {t}
DESCRIPCION: {d} Hay dos comentarios: el que tenga más likes en 24 horas pasa de ronda. ¿Con quién estás?
{MUS}
HASHTAGS: #shorts #latam #{a.lower().replace('é','e').replace('ú','u')} #{b.lower()}
ETIQUETAS: mundial de shorts, latam, {a}, {b}, {a} vs {b}, countryballs, mapa, el mapa curioso, {o}
COMENTARIO 1 (publicar tal cual): {ea} {a.upper()} {ea} Dale like si {a} pasa de ronda
COMENTARIO 2 (publicar tal cual): {eb} {b.upper()} {eb} Dale like si {b} pasa de ronda
'''
s+='\nNOTA: YouTube solo deja fijar UN comentario. Fija este y publica los otros dos justo debajo: "🏆 Solo hay 2 comentarios que cuentan: '+'el de cada país. El que tenga más likes en 24 h, PASA."\n'+RONDA
w(O+'/242_shorts_mundial/mapa_curioso/textos.txt',s)
A=[('worldcup_1_india_bangladesh','INDIA or BANGLADESH? 🥭 The YouTube World Cup is here!','India','Bangladesh','🇮🇳','🇧🇩','mango','16 countries, one trophy.','Music: "Bollywood Groove" (FreePD, CC0, no credit needed)',
 [('HINDI','भारत या बांग्लादेश? 🥭 यूट्यूब वर्ल्ड कप शुरू!','16 देश, एक ट्रॉफी। दो कमेंट हैं: 24 घंटे में जिसके लाइक ज़्यादा, वो अगले राउंड में। आप किसके साथ हैं?'),('BENGALI','ভারত না বাংলাদেশ? 🥭 ইউটিউব বিশ্বকাপ শুরু!','১৬টি দেশ, একটি ট্রফি। দুটি কমেন্ট আছে: ২৪ ঘণ্টায় যার লাইক বেশি, সে পরের রাউন্ডে যাবে। আপনি কার পক্ষে?')]),
('worldcup_2_usa_mexico','USA or MEXICO? 🌮 YouTube World Cup, Match 2','USA','Mexico','🇺🇸','🇲🇽','taco','Who owns the taco?',MUSE,
 [('ESPAÑOL','¿ESTADOS UNIDOS o MÉXICO? 🌮 Mundial de YouTube, partido 2','¿De quién es el taco? Hay dos comentarios: el que tenga más likes en 24 horas pasa de ronda. ¿Con quién estás?')]),
('worldcup_3_indonesia_philippines','INDONESIA or PHILIPPINES? 🎤 YouTube World Cup, Match 3','Indonesia','Philippines','🇮🇩','🇵🇭','karaoke','Who gets the mic?',MUSE,
 [('INDONESIO','INDONESIA atau FILIPINA? 🎤 Piala Dunia YouTube, Laga 3','Siapa yang pegang mikrofon? Ada dua komentar: yang like-nya paling banyak dalam 24 jam lolos. Kamu dukung siapa?'),('FILIPINO','INDONESIA o PILIPINAS? 🎤 YouTube World Cup, Laban 3','Kanino ang mic? May dalawang komento: ang may pinakamaraming likes sa loob ng 24 oras ang panalo. Kanino ka?')]),
('worldcup_4_brazil_france','BRAZIL or FRANCE? ⚽ YouTube World Cup, Match 4','Brazil','France','🇧🇷','🇫🇷','football','Who owns football?',MUSE,
 [('PORTUGUES','BRASIL ou FRANÇA? ⚽ Copa do Mundo do YouTube, Jogo 4','De quem é o futebol? Tem dois comentários: o que tiver mais curtidas em 24 horas passa de fase. De que lado você está?'),('FRANCES','BRÉSIL ou FRANCE ? ⚽ Coupe du monde YouTube, match 4','À qui est le football ? Il y a deux commentaires : celui qui a le plus de likes en 24 heures passe. Tu es avec qui ?')])]
s='ATLAS OF WAR - YOUTUBE WORLD CUP (round of 16, matches 1 to 4)\nOriginal: ingles. Doblajes en .m4a con la misma duracion. Cada mp4 tiene version _sinmusica.\n\nCUADRO: 1 India-Bangladesh | 5 Japan-Thailand | 6 Germany-Turkey | 3 Indonesia-Philippines || 2 USA-Mexico | 7 UK-Egypt | 8 Pakistan-Vietnam | 4 Brazil-France\n'
for f,t,a,b,ea,eb,o,d,m,T in A:
    assert len(t)<70,t
    s+=f'''
==================================================
{f}.mp4
TITLE: {t}
DESCRIPTION: {d} There are two comments: the one with more likes after 24 hours goes through. Whose side are you on?
{m}
HASHTAGS: #shorts #worldcup #{a.lower()} #{b.lower()}
TAGS: youtube world cup, {a}, {b}, {a} vs {b}, countryballs, map, atlas of war, {o}
COMMENT 1 (post exactly): {ea} {a.upper()} {ea} Like this if {'the USA' if a=='USA' else a} goes through
COMMENT 2 (post exactly): {eb} {b.upper()} {eb} Like this if {'the Philippines' if b=='Philippines' else b} goes through
'''
    for n,x,y in T:
        assert len(x)<70,x
        s+=f'[{n}] {x}\n[{n}] {y}\n'
s+='\nNOTA: YouTube solo deja fijar UN comentario. Fija este y publica los otros dos: "🏆 Only 2 comments count: one per country. Most likes in 24 h goes through!"\n'+RONDA
w(O+'/242_shorts_mundial/atlas_of_war/textos.txt',s)
t='CHILE va GANANDO 👑 Guerra de suscriptores, día 1';assert len(t)<70
w(O+'/243_serie_suscriptores/textos.txt',f'''LA GUERRA DE SUSCRIPTORES - serie diaria (El Mapa Curioso, español latino, 6,0 s en bucle)
Regla de la serie: cada pais es tan grande como sus suscriptores en el canal. Cada dia se actualiza.

guerra_suscriptores_dia1.mp4 (y _sinmusica)
TITULO: {t}
DESCRIPCION: Cada país es tan grande como sus suscriptores en este canal. Suscríbete y mañana tu país crece. Datos de YouTube hasta el 31 de diciembre de 2026.
HASHTAGS: #shorts #latam #mapa #chile #mexico #argentina
ETIQUETAS: guerra de suscriptores, latam, mapa, countryballs, chile, mexico, argentina, el mapa curioso
COMENTARIO FIJADO: Chile 1.640 👑 Argentina 404, México 323. ¿Qué país crece mañana? Suscríbete y escribe tu país 👇
Musica: "Busybody" (FreePD, CC0, sin credito).

CIFRAS: las reales de YouTube Studio (subs.json). Uruguay, Costa Rica y Cuba salen con "¿?" porque YouTube no da dato. Espana (194) no sale: el mapa es solo de Latinoamerica.
El area de cada pais es proporcional a sus suscriptores; los muy pequenos tienen un tamano minimo para que se vean, y el dibujo de Chile esta ensanchado para que quepa la cara.

DIA SIGUIENTE (un solo comando):
  1) pon las cifras nuevas en /home/claude/shm/subs.json
  2) bash /home/claude/shm/dia.sh 2
El lider, la corona, los rivales, los tamanos y la voz se eligen solos. Hay voz grabada para que lidere Chile, Mexico, Argentina, Peru, Colombia, Venezuela, Ecuador, Paraguay o Guatemala, y para 14 parejas de rivales; si sale otra combinacion, el comando avisa de que frase falta.
Idea para retener: anunciar en el comentario fijado a que hora sale el mapa del dia siguiente.
''')

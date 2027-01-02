import os,sys
O=sys.argv[1]
MUS='Música: "Movement Proposition" Kevin MacLeod (incompetech.com), licencia CC BY 4.0: http://creativecommons.org/licenses/by/4.0/'
MUSE='Music: "Movement Proposition" Kevin MacLeod (incompetech.com), licensed under CC BY 4.0: http://creativecommons.org/licenses/by/4.0/'
RONDA='''
==================================================
QUE SE CUENTA A LAS 24 H Y COMO SACAR LA RONDA SIGUIENTE
==================================================
1) A las 24 h exactas de publicarse, apunta dos numeros del propio short: LIKES del video y COMENTARIOS totales.
   Likes = votos del pais del pulgar. Comentarios = votos del pais del bocadillo. El numero mas alto pasa.
   AVISO: en YouTube casi siempre hay muchos mas likes que comentarios, asi que el pais del LIKE juega con ventaja.
   Por eso se alterna: en los partidos impares el LIKE es del primer pais; en los pares, del segundo.
2) Abre /home/claude/shm/torneo.json y apunta el ganador en "resultados", con el numero de partido y el codigo del pais:
   "octavos":{"1":"mx","2":"ar","3":"co","4":"pe"}   (despues "cuartos", "semis" y "final")
3) Anade el partido nuevo en /home/claude/shm/partidos.mjs copiando una linea. Octavos: n = numero de cruce (5 a 8).
   Rondas siguientes: anade r:'cuartos' (o 'semis', 'final'), n = casilla y sub:'CUARTOS 1' (el rotulo). like:'a' o like:'b' fuerza quien lleva el LIKE.
   Casillas de cuartos: 1 = partidos 1 y 5 | 2 = 6 y 3 | 3 = 2 y 7 | 4 = 8 y 4. Semis: 1 = cuartos 1 y 2 | 2 = cuartos 3 y 4.
   Gags disponibles: tira, sorbe, disco, quema, cuelga, lazo, canta, cabeza.
4) Graba las 7 frases en Fish Audio (tts/<partido>_<idioma>.mp3), pon sus cortes en corta.py y ejecuta:
   python3 corta.py ; python3 audio.py <partido> <idiomas> ; VID="<partido>" con trozo.sh por nube.py ; mux.sh
Forma corta: pedirle a Claude "siguiente ronda: ganaron X, Y, Z".
'''
def w(p,s):os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(s)
M=[('mundial_1_mexico_guatemala','¿MÉXICO o GUATEMALA? 🏆 El Mundial de Shorts ha llegado','México','Guatemala','🇲🇽','🇬🇹','el tamal','16 países de Latinoamérica, una sola copa.'),
('mundial_2_argentina_uruguay','¿ARGENTINA o URUGUAY? 🧉 Mundial de Shorts, partido 2','Argentina','Uruguay','🇦🇷','🇺🇾','el mate','¿De quién es el mate?'),
('mundial_3_colombia_venezuela','¿COLOMBIA o VENEZUELA? 🫓 Mundial de Shorts, partido 3','Colombia','Venezuela','🇨🇴','🇻🇪','la arepa','¿De quién es la arepa?'),
('mundial_4_peru_chile','¿PERÚ o CHILE? 🥔 Mundial de Shorts, partido 4','Perú','Chile','🇵🇪','🇨🇱','la papa','¿De quién es la papa?')]
s='EL MAPA CURIOSO - MUNDIAL DE SHORTS DE LATAM (octavos, partidos 1 a 4)\nIdioma: español latino. El audio sin musica va aparte (_sinmusica.m4a).\n\nCUADRO: 1 México-Guatemala | 5 Honduras-El Salvador | 6 Costa Rica-R. Dominicana | 3 Colombia-Venezuela || 2 Argentina-Uruguay | 7 Ecuador-Bolivia | 8 Brasil-Paraguay | 4 Perú-Chile\nMéxico y Argentina solo pueden cruzarse en la final.\n'
for n_,(f,t,a,b,ea,eb,o,d) in enumerate(M,1):
    (L_,eL),(C_,eC)=((a,ea),(b,eb)) if n_%2 else ((b,eb),(a,ea))
    assert len(t)<70,t
    s+=f'''
==================================================
{f}.mp4
TITULO: {t}
DESCRIPCION: {d} Si vas con {L_}, dale LIKE {eL}. Si vas con {C_}, COMENTA {eC}. A las 24 horas contamos likes contra comentarios y el que tenga más pasa de ronda. ¿Con quién estás?
{MUS}
HASHTAGS: #shorts #latam #{a.lower().replace('é','e').replace('ú','u')} #{b.lower()}
ETIQUETAS: mundial de shorts, latam, {a}, {b}, {a} vs {b}, countryballs, mapa, el mapa curioso, {o}
COMENTARIO FIJADO: {eL} LIKE = {L_.upper()}   {eC} COMENTARIO = {C_.upper()}. Cerramos la votación en 24 horas ⏰
'''
s+=RONDA
w(O+'/mapa_curioso/textos.txt',s)
A=[('worldcup_1_india_bangladesh','INDIA or BANGLADESH? 🥭 The YouTube World Cup is here!','India','Bangladesh','🇮🇳','🇧🇩','mango','16 countries, one trophy.','Music: "Bollywood Groove" (FreePD, CC0, no credit needed)',
 [('HINDI','भारत या बांग्लादेश? 🥭 यूट्यूब वर्ल्ड कप शुरू!','16 देश, एक ट्रॉफी। भारत के लिए लाइक करो, बांग्लादेश के लिए कमेंट करो। 24 घंटे बाद लाइक और कमेंट गिने जाएँगे, जिसका नंबर ज़्यादा, वो अगले राउंड में। आप किसके साथ हैं?'),('BENGALI','ভারত না বাংলাদেশ? 🥭 ইউটিউব বিশ্বকাপ শুরু!','১৬টি দেশ, একটি ট্রফি। ভারতের জন্য লাইক দাও, বাংলাদেশের জন্য কমেন্ট করো। ২৪ ঘণ্টা পর লাইক আর কমেন্ট গোনা হবে, যার সংখ্যা বেশি সে পরের রাউন্ডে যাবে। আপনি কার পক্ষে?')]),
('worldcup_2_usa_mexico','USA or MEXICO? 🌮 YouTube World Cup, Match 2','USA','Mexico','🇺🇸','🇲🇽','taco','Who owns the taco?',MUSE,
 [('ESPAÑOL','¿ESTADOS UNIDOS o MÉXICO? 🌮 Mundial de YouTube, partido 2','¿De quién es el taco? Por México, dale LIKE. Por Estados Unidos, COMENTA. A las 24 horas contamos likes contra comentarios y el que tenga más pasa de ronda. ¿Con quién estás?')]),
('worldcup_3_indonesia_philippines','INDONESIA or PHILIPPINES? 🎤 YouTube World Cup, Match 3','Indonesia','Philippines','🇮🇩','🇵🇭','karaoke','Who gets the mic?',MUSE,
 [('INDONESIO','INDONESIA atau FILIPINA? 🎤 Piala Dunia YouTube, Laga 3','Siapa yang pegang mikrofon? Dukung Indonesia? Kasih LIKE. Dukung Filipina? KOMEN. Setelah 24 jam kami hitung like lawan komentar, yang terbanyak lolos. Kamu dukung siapa?'),('FILIPINO','INDONESIA o PILIPINAS? 🎤 YouTube World Cup, Laban 3','Kanino ang mic? Para sa Indonesia, mag-LIKE. Para sa Pilipinas, mag-COMMENT. Pagkalipas ng 24 oras, bibilangin ang likes at comments: ang mas marami ang panalo. Kanino ka?')]),
('worldcup_4_brazil_france','BRAZIL or FRANCE? ⚽ YouTube World Cup, Match 4','Brazil','France','🇧🇷','🇫🇷','football','Who owns football?',MUSE,
 [('PORTUGUES','BRASIL ou FRANÇA? ⚽ Copa do Mundo do YouTube, Jogo 4','De quem é o futebol? Pelo Brasil, COMENTA. Pela França, deixa o LIKE. Depois de 24 horas contamos curtidas contra comentários, e quem tiver mais passa de fase. De que lado você está?'),('FRANCES','BRÉSIL ou FRANCE ? ⚽ Coupe du monde YouTube, match 4','À qui est le football ? Pour le Brésil, COMMENTE. Pour la France, mets un LIKE. Après 24 heures, on compte les likes contre les commentaires : le plus grand nombre passe. Tu es avec qui ?')])]
s='ATLAS OF WAR - YOUTUBE WORLD CUP (round of 16, matches 1 to 4)\nOriginal: ingles. Doblajes en .m4a con la misma duracion. El audio sin musica va aparte (_sinmusica.m4a).\n\nCUADRO: 1 India-Bangladesh | 5 Japan-Thailand | 6 Germany-Turkey | 3 Indonesia-Philippines || 2 USA-Mexico | 7 UK-Egypt | 8 Pakistan-Vietnam | 4 Brazil-France\n'
the=lambda c:{'USA':'the USA','Philippines':'the Philippines'}.get(c,c)
for n_,(f,t,a,b,ea,eb,o,d,m,T) in enumerate(A,1):
    (L_,eL),(C_,eC)=((a,ea),(b,eb)) if n_%2 else ((b,eb),(a,ea))
    assert len(t)<70,t
    s+=f'''
==================================================
{f}.mp4
TITLE: {t}
DESCRIPTION: {d} For {the(L_)}, hit LIKE {eL}. For {the(C_)}, COMMENT {eC}. After 24 hours we count likes against comments, and the higher number goes through. Whose side are you on?
{m}
HASHTAGS: #shorts #worldcup #{a.lower()} #{b.lower()}
TAGS: youtube world cup, {a}, {b}, {a} vs {b}, countryballs, map, atlas of war, {o}
PINNED COMMENT: {eL} LIKE = {L_.upper()}   {eC} COMMENT = {C_.upper()}. Voting closes in 24 hours ⏰
'''
    for n,x,y in T:
        assert len(x)<70,x
        s+=f'[{n}] {x}\n[{n}] {y}\n'
s+=RONDA
w(O+'/atlas_of_war/textos.txt',s)
t='CHILE va GANANDO 👑 Guerra de suscriptores, día 1';assert len(t)<70
w(O+'/mapa_curioso/textos_guerra_suscriptores.txt',f'''LA GUERRA DE SUSCRIPTORES - serie diaria (El Mapa Curioso, español latino, 8,0 s en bucle: acaba preguntando "Pero hoy, ¿quién va ganando?" y al repetirse contesta "¡Chile va ganando!")
Regla de la serie: cada pais es tan grande como sus suscriptores en el canal. Cada dia se actualiza.

guerra_suscriptores_dia1.mp4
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

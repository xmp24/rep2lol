V='♪'
S={
'a1':dict(t='A',L=8,or_='es',ext=[],reg='latam',ti=[['¿EL MEJOR PAÍS','DE LATAM?'],['EL COMENTARIO CON','MÁS LIKES GANA']],canal='mapa_curioso',n='A1_mejor_pais_latinoamerica',mus='Cumbish'),
'a2':dict(t='A',L=8,or_='en',ext='de fr it pl'.split(),reg='eu',ti=[["WHO'S THE BEST",'IN EUROPE?'],['MOST LIKED','COMMENT WINS']],canal='nation_games',n='A2_best_country_europe',mus='Pixel Peeker Polka'),
'a3':dict(t='A',L=8,or_='en',ext='hi id es pt de fr it pl nl tr ja ko ar ru th vi tl ur'.split(),reg='mundo',ti=[["WHO'S THE BEST",'IN THE WORLD?'],['MOST LIKED','COMMENT WINS']],canal='atlas_of_war',n='A3_best_country_world',mus='Breaking Bollywood'),
'mxar':dict(e='ring',A='mx',B='ar',NA='MÉXICO',NB='ARGENTINA',f=['EL QUE PIERDA','PAGA LOS TACOS'],mus='Del Rio Bravo',dir=1),
'cove':dict(e='arepa',A='co',B='ve',NA='COLOMBIA',NB='VENEZUELA',f=['EL GANADOR SE','QUEDA LA AREPA'],mus='Be Jammin',dir=-1),
'clpe':dict(e='comida',A='cl',B='pe',NA='CHILE',NB='PERÚ',f=['EL QUE PIERDA','LAVA LOS PLATOS'],mus='Busybody',dir=1),
'arbr':dict(e='futbol',A='ar',B='br',NA='ARGENTINA',NB='BRASIL',f=['ESTO NO LO','ARREGLA NI EL VAR'],mus='Funshine',dir=-1),
'boec':dict(e='llamas',A='bo',B='ec',NA='BOLIVIA',NB='ECUADOR',f=['EL ÚLTIMO ALIMENTA','A LA LLAMA'],mus='carefree',dir=1),
'gtsv':dict(e='baile',A='gt',B='sv',NA='GUATEMALA',NB='EL SALVADOR',f=['EL QUE PIERDA','BAILA SOLO'],mus='Pina Colada',dir=-1),
'inus':dict(e='pulso',A='in',B='us',NA='INDIA',NB='USA',f=['LOSER BUYS SNACKS','FOR A BILLION'],mus='Bollywood Groove',dir=1,ext=['hi']),
'idin':dict(e='chile',A='id',B='in',NA='INDONESIA',NB='INDIA',f=['LOSER EATS','THE WHOLE CHILI'],mus='Managing Mischief',dir=-1,ext=['id','hi']),
'defr':dict(e='pan',A='de',B='fr',NA='GERMANY',NB='FRANCE',f=['LOSER ADMITS THE','OTHER BREAD WINS'],mus='Le Baguette',dir=1,ext=['de','fr']),
'plit':dict(e='espagueti',A='pl',B='it',NA='POLAND',NB='ITALY',f=['LOSER EATS','PINEAPPLE PIZZA'],mus='Village Tarantella',dir=-1,ext=['it','pl']),
'itde':dict(e='coches',A='it',B='de',NA='ITALY',NB='GERMANY',f=['LOSER WASHES',"WINNER'S CAR"],mus='Movement Proposition',dir=1,ext=['it','de']),
}
Q={'mxar': ['¿CÓMO AYUDO', 'A MI PAÍS?'], 'cove': ['¿CÓMO ME GANO', 'ESA AREPA?'], 'clpe': ['¿CÓMO ME SALVO', 'DE LAVAR?'], 'arbr': ['¿Y CÓMO', 'SE DECIDE?'], 'boec': ['¿CÓMO CORRO', 'MÁS RÁPIDO?'], 'gtsv': ['¿CÓMO CONSIGO', 'PAREJA?'], 'inus': ['A BILLION?!', 'HOW DO I WIN?'], 'idin': ['JUST MY SNACK!', 'HOW DO I WIN?'], 'defr': ['HOW DO I SAVE', 'MY BAGUETTE?'], 'plit': ['PINEAPPLE?!', 'HOW DO I STOP IT?'], 'itde': ['ME?! WASHING?', 'HOW DO I WIN?']}
NN=dict(mxar='B01_mexico_argentina',cove='B02_colombia_venezuela',clpe='B03_chile_peru',arbr='B04_argentina_brasil',boec='B05_bolivia_ecuador',gtsv='B06_guatemala_el_salvador',inus='B07_india_usa',idin='B08_indonesia_india',defr='B09_germany_france',plit='B10_poland_italy',itde='B11_italy_germany')
for k,c in S.items():
    c.setdefault('t','B');c.setdefault('L',8);c['q']=Q.get(k);en=k in('inus','idin','defr','plit','itde','a2','a3');c.setdefault('or_','en' if en else 'es');c.setdefault('ext',[]);c.setdefault('canal','mapa_curioso' if not en else 'atlas_of_war' if k in('inus','idin') else 'nation_games');c.setdefault('n',NN.get(k))

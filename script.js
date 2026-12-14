/* ===== YO-KAI WATCH 1 — GUIDE COMPLET (panneau JS de CodePen) ===== */

/* ---------- TRIBUS ---------- */
const TRIBES = {
  V:{name:"Vaillant",icon:"🔥",color:"var(--V)",bonus:"Augmente l'Attaque.",desc:"Les cogneurs : attaques physiques puissantes, parfaits en première ligne.",ex:"Feulion, Benkei, Scarnage, Shogunyan"},
  M:{name:"Mystérieux",icon:"🌀",color:"var(--M)",bonus:"Augmente l'Esprit (puissance des techniques).",desc:"Des Yo-kai imprévisibles, forts en techniques élémentaires et en envoûtements bizarres.",ex:"Tengu, Kyubi, Télémir, Chaipô"},
  C:{name:"Costaud",icon:"🪨",color:"var(--C)",bonus:"Augmente la Défense.",desc:"Les tanks : énormément de PV et de défense, ils encaissent pour l'équipe.",ex:"Robonyan, Castelius, Misterre, Nanpart"},
  G:{name:"Mignon",icon:"💗",color:"var(--G)",bonus:"Augmente la Vitesse.",desc:"Rapides et souvent très populaires : ils agissent avant tout le monde.",ex:"Jibanyan, Komasan, Baku, Blizzaria"},
  B:{name:"Bienveillant",icon:"💚",color:"var(--B)",bonus:"Augmente les PV maximum.",desc:"Les soigneurs et soutiens : indispensables pour les longs combats et les boss.",ex:"Granpapéti, Hyprapillon, Tata Câlin, Jojojoyeux"},
  S:{name:"Sombre",icon:"🌑",color:"var(--S)",bonus:"Augmente l'Esprit.",desc:"Spécialistes des envoûtements négatifs : ils affaiblissent l'ennemi.",ex:"Nihilistik, Timidémon, Chauvekipeut, Égaroni"},
  E:{name:"Étrange",icon:"👻",color:"var(--E)",bonus:"Augmente la Défense de l'Esprit.",desc:"Des Yo-kai effrayants qui gênent l'adversaire avec des effets inattendus.",ex:"Lulugubre, Corniot, Flamente, Insomnelle"},
  I:{name:"Insaisissable",icon:"🐍",color:"var(--I)",bonus:"Augmente l'Esquive / la vitesse.",desc:"Difficiles à toucher et à envoûter : de très bons combattants polyvalents.",ex:"Noko, Octorgone, Dracounet, Sire Dragon"},
  X:{name:"Boss",icon:"👹",color:"#1f2140",bonus:"",desc:"",ex:""}
};

const FOODS = {riz:"🍙 Riz",jus:"🥤 Jus",mer:"🐟 Fruits de mer",viande:"🍖 Viande",chinois:"🥟 Cuisine chinoise",bonbons:"🍬 Bonbons",hamb:"🍔 Hamburger",ramen:"🍜 Ramen",pain:"🍞 Pain",legumes:"🥦 Légumes",lait:"🥛 Lait","":"—"};

/* ---------- MEDALLIUM : no|nom FR|nom anglais|tribu|rang|nourriture|où le trouver ---------- */
const RAW = `
1|Woko|Pandle|V|E|riz|Coteau fleuri : sous les distributeurs ; Vieux manoir ; Pièce rouge
2|Pagno|Undy|V|C|riz|Quartier des boutiques (résidence) ; évolution de Woko niv. 18
3|Alfoncéo|Tanbo|V|B|riz|Coteau fleuri : gare, sous distributeurs et voitures
4|Toumou|Cutta-nah|V|E|jus|Mont Sylvestre : tunnel abandonné
5|Lamlam'mou|Cutta-nah-nah|V|C|jus|Centre-ville : chantier (nuit)
6|Samoumouraï|Slacka-slash|V|B|jus|Centre-ville : chantier 2e étage (nuit) ; Pièce rouge
7|Sumochi|Mochismo|V|D|riz|Les Hauts : la petite criée, sous distributeurs/voitures ; Pièce rouge
8|Mochimacho|Minochi|V|D|riz|Centre-ville : Tour de commerce Granval, 4e étage
9|Heaumer|Helmsman|V|D|legumes|Coteau fleuri : Vieux manoir, arbres ; Limbes éternelles 3-4
10|Bushidos|Reuknight|V|A|legumes|Fusion Heaumer + Hauber ; Monde des Yo-kai
11|Âmiral|Corptain|V|S|legumes|Histoire / défi du rang S ; quêtes du Musée et du Vieux manoir
12|Feulion|Blazion|V|C|viande|Centre-ville : chantier ; Limbes éternelles 3-4
13|Vibrilion|Quaken|V|B|viande|Les Hauts : école, 2e étage (nuit)
14|Siro|Siro|V|A|viande|Les Hauts : herbes devant l'école (nuit de pluie) ; Pièce rouge
15|Bonneto|Chansin|V|C|mer|Quartier des boutiques : sous distributeurs/voitures ; Pièce rouge ou spéciale
16|Sabri|Sheen|V|A|mer|Fusion Bonneto + épée légendaire ; Pièce 5 étoiles
17|Padelou|Snee|V|A|mer|Fusion Bonneto + épée maudite
18|Orox|Gleam|V|S|mer|Fusion Bonneto + épée sacrée
19|Benkei|Benkei|V|B|chinois|La Corniche : lotissement, sous distributeurs/voitures ; Pièce rouge
20|B3-NK1|B3-NK1|V|B|chinois|La Corniche : Musée lac des Coloquintes (nuit)
21|Sushiyama|Sushiyama|V|B|riz|École de Granval 1er étage ; Limbes éternelles 5-6
22|Kapunki|Kapunki|V|A|riz|Les Hauts : école 1er étage (nuit) ; Pièce rouge
23|Scatcheur|Beetler|V|B|legumes|Mont Sylvestre : sentier, arbres (nuit)
24|Scarmouche|Beetall|V|S|legumes|Les Hauts : arbres près de la petite criée (nuit) ; fusion Scatcheur + âme de général
25|Scarnage|Cruncha|V|S|legumes|Bingo-kai : Pièce rouge, spéciale ou 5 étoiles
26|Zerberker|Zerberker|V|S|viande|Histoire / défi du rang S ; tombe du Temple de la Voie
27|Fouétar|Snartle|V|S|viande|Résidence : sous voitures / devant les portes (nuit)
28|Morvobec|Snotsolong|M|E|mer|Les Hauts : fleuve ouest ; Coteau fleuri : Vieux manoir / rivière ; Pièce jaune
29|Matchou|Duchoo|M|D|mer|La Corniche : fleuve ouest
30|Chaipô|Wazzat|M|E|bonbons|Centre-ville : arbres (jour)
31|Gagalurin|Dummkap|M|E|bonbons|Centre-ville : arbres (nuit)
32|Papa Ress|D'wanna|M|E|hamb|Coteau fleuri : Vieux manoir
33|Ralbouc|N'more|M|C|hamb|Évolution de Papa Ress niv. 15 ; tombe du temple ; résidence
34|Bastata|Q'wit|M|C|hamb|Résidence (appartement B201) ; Pièce jaune
35|Marra|Lafalotta|M|D|hamb|Coteau fleuri : Colline de la Couronne, arbres (jour)
36|Violette|Blips|M|C|hamb|Coteau fleuri : arbres (nuit)
37|Toutouïe|Tattletell|M|D|ramen|Histoire (chap. 3) ; terrain vague, poubelles ; Vieux manoir
38|Babalance|Tattlecast|M|B|ramen|Fusion Toutouïe + Marra
39|Mémétal|Skranny|M|C|ramen|Hôpital abandonné, 2e-3e étage
40|Cupistol|Cupistol|M|D|pain|Centre-ville : arbres ; Tour de commerce, 4e étage
41|Donjouant|Casanuva|M|A|pain|Hôpital abandonné ; fusion Cupistol + objet « briseur de cœurs »
42|Nonjuan|Casanono|M|A|pain|Centre-ville : quartier des affaires, distributeurs (nuit) ; Pièce jaune
43|Padrézo|Signibble|M|D|riz|Poteaux du Coteau fleuri et du Quartier des boutiques ; Pièce jaune ou spéciale
44|Émettor|Signiton|M|A|riz|Fusion Padrézo + orbe GHz ; Limbes éternelles 1-2 ; Pièce jaune
45|Dynamo|Statiking|M|S|riz|Limbes éternelles, cercle 2
46|Télémir|Mirapo|M|C|chinois|Histoire (chap. 8) ; La Corniche : arbres (jour)
47|Mircle*|Mircle|M|A|chinois|La Corniche : arbres (nuit) ; Hôpital abandonné
48|Hiblusion|Illoo|M|C|chinois|La Corniche : sous distributeurs/voitures
49|Elloo*|Elloo|M|C|chinois|Centre-ville : chantier, arbres, distributeurs, voitures
50|Hibourling|Alloo|M|B|chinois|Hôpital abandonné 1er-2e étage ; Pièce jaune
51|Espi|Espy|M|B|legumes|Musée lac des Coloquintes (nuit) ; Pièce jaune ou spéciale
52|Étassivilia|Infour|M|B|legumes|Les Hauts : intérieur de l'école (nuit) ; Limbes éternelles 7
53|Tengu|Tengu|M|S|bonbons|Histoire / défi du rang S ; quêtes de La Corniche et du Coteau fleuri
54|Tengurou|Flengu|M|S|bonbons|Coteau fleuri : col du clair de lune, arbres (jour)
55|Kyubi|Kyubi|M|S|mer|Être ami avec Zerberker, Misterre et Tengu : toit de l'école / sanctuaire du Mont Sylvestre
56|Barakabo|Frostail|M|S|mer|Bingo-kai : Pièce jaune, spéciale ou 5 étoiles
57|Darabajoie|Dulluma|C|E|pain|Les Hauts : sous distributeurs/voitures ; allée sinistre
58|Darumastar|Darumacho|C|B|pain|Coteau fleuri : gare ; fusion Darabajoie + Sumochi ; Pièce orange
59|Goruma|Goruma|C|B|pain|Les Hauts : école 2e-3e étage (nuit)
60|Nanpart|Noway|C|E|ramen|Les Hauts : buissons ; Pièce orange
61|Passpa|Impass|C|A|ramen|Évolution de Nanpart niv. 29 ; Monde des Yo-kai
62|Granpart|Walldin|C|A|ramen|Monde des Yo-kai (route des voyous) ; Pièce orange
63|Hauber|Armsman|C|D|legumes|Coteau fleuri : Vieux manoir
64|Pachycoul|Fidgephant|C|C|riz|Les Hauts : buissons de l'école (jour)
65|Persévéfant|Touphant|C|C|riz|Les Hauts : buissons de l'école (nuit)
66|Boulapic|Blowkade|C|D|lait|Centre-ville : chantier
67|Bouldacier|Ledballoon|C|D|lait|Égouts de Granval ; Pièce orange
68|Lama Laya|Mad Mountain|C|C|riz|Mont Sylvestre : tunnel abandonné ; Pièce orange
69|Etna Magma|Lava Lord|C|B|riz|Musée lac des Coloquintes (nuit)
70|Loubarbare|Roughraff|C|E|ramen|Les Hauts : allée sinistre ; Limbes éternelles 1-2
71|Racaïd|Badude|C|B|ramen|Évolution de Loubarbare niv. 26 ; Musée (nuit) ; Pièce orange
72|Frérosse|Bruff|C|A|ramen|La Corniche : parc du lac ; Monde des Yo-kai ; Pièce orange
73|Coléroptère|Rhinoggin|C|B|legumes|Mont Sylvestre : sentier, arbres (nuit) ; Pièce spéciale
74|Rhinormous*|Rhinormous|C|S|legumes|Les Hauts : arbres de la petite criée (nuit) ; fusion Coléroptère + âme invincible
75|Corniaque|Hornaplenty|C|S|legumes|Mont Sylvestre : sentier, arbres (nuit)
76|Castelius III|Castelius III|C|C|lait|Centre-ville : chantier
77|Castelius II|Castelius II|C|B|lait|Fusion Castelius III + Castelius III ; Musée (nuit)
78|Castelius I|Castelius I|C|A|lait|Fusion Castelius II + Castelius II
79|Castelius MAX|Castelius Max|C|S|lait|La Corniche : parc du lac, arbres (nuit) ; fusion Castelius I + lingot de platine
80|Robonyan|Robonyan|C|A|mer|Centre-ville : poubelles du chantier (nuit) ; Pièce de jeu
81|Oronyan|Goldenyan|C|S|mer|Bingo-kai : Pièce orange, frisson, 5 étoiles ou spéciale
82|Misterre|Dromp|C|S|legumes|Histoire / défi du rang S ; quête du Musée ; grotte du Mont Sylvestre
83|Ressak|Swosh|C|S|legumes|Centre-ville : océan du parc du bord de mer (nuit de pluie)
84|Squarlett|Dazzabel|G|E|hamb|Coteau fleuri : terrain vague
85|Margoth|Rattelle|G|C|hamb|La Corniche : buissons ; fusion Squarlett + Cupistol ; Musée (nuit)
86|Squelèbelle|Skelebella|G|B|hamb|Musée lac des Coloquintes (nuit) ; Pièce rose ou frisson
87|Cigalopin|Cadin|G|E|jus|Histoire (chap. 1) ; arbres du Coteau fleuri et des Hauts
88|Cigaillard|Cadable|G|C|jus|La Corniche : arbres ; évolution de Cigalopin niv. 21 ; Pièce rose
89|Cigazouille|Singcada|G|B|jus|La Corniche : parc du lac, arbres (jour) ; Pièce rose
90|Chihuaglagla|Pupsicle|G|E|ramen|Mont Sylvestre : étang ; Coteau fleuri ; Limbes éternelles 7 ; Pièce rose
91|Froahuahua|Chilhuahua|G|S|ramen|Fusion Chihuaglagla + cape de blizzard ; étang (jour)
92|Cho-cho|Swelterrier|G|S|ramen|Limbes éternelles, cercle 7
93|Jibanyan|Jibanyan|G|D|mer|Histoire (chap. 2) ; Limbes éternelles 5-6 ; Pièce frisson
94|Épinyan|Thornyan|G|B|mer|Fusion Jibanyan + Malmidal
95|Bandinyan|Baddinyan|G|B|mer|Fusion Jibanyan + Loubarbare
96|Kappacap|Walkappa|G|D|legumes|Histoire (chap. 5) ; Les Hauts : fleuve ouest
97|Appak|Appak|G|A|legumes|Évolution de Kappacap niv. 32 ; Hôpital abandonné ; rivière est
98|Kappaloha|Supyo|G|A|legumes|Centre-ville : océan du parc du bord de mer (jour) ; Pièce rose
99|Komasan|Komasan|G|D|lait|Histoire (chap. 7) ; Limbes éternelles 1-2
100|Komaous|Komane|G|A|lait|Évolution de Komasan niv. 35 ; Monde des Yo-kai (pont)
101|Komajiro|Komajiro|G|D|lait|Coteau fleuri : Vieux manoir ; Pièce rose
102|Komistigri|Komiger|G|A|lait|Hôpital abandonné ; évolution de Komajiro niv. 35
103|Baku|Baku|G|D|jus|Histoire (chap. 4) ; Coteau fleuri : chemin des bambous
104|Tapur|Whapir|G|C|jus|Résidence, bâtiment C, appartement 303
105|Pitou|Shmoopie|G|C|hamb|Sanctuaire du Mont Sylvestre, buissons ; Pièce rose ou spéciale
106|Choubidou|Pinkipoo|G|B|hamb|Monde des Yo-kai (pont) ; fusion Pitou + sceptre d'amour ; Pièce 5 étoiles
107|Satandre|Pookivil|G|A|hamb|Monde des Yo-kai (pont) ; Pièce de jeu
108|Angélik|Frostina|G|B|bonbons|Les Hauts : intérieur de l'école (nuit) ; Pièce 5 étoiles ou spéciale
109|Blizzaria|Blizzaria|G|S|bonbons|Fusion Angélik + pince glaciale
110|Damona|Damona|G|S|bonbons|Bingo-kai : Pièce rose, 5 étoiles ou spéciale
111|Noripop|Wiglin|B|E|ramen|Centre-ville : océan (jour)
112|Wakapoeira|Steppa|B|E|ramen|Centre-ville : océan (nuit)
113|Salsalga|Rhyth|B|D|ramen|Centre-ville : océan du parc du bord de mer
114|Amoiz|Wantston|B|E|ramen|Coteau fleuri : terrain vague
115|Pikor|Grubsnitch|B|D|ramen|Quartier des boutiques : buissons
116|Granpapéti|Hungramps|B|E|riz|Les Hauts : ruelle sombre, poubelles ; Pièce verte
117|Puissanfon|Hungorge|B|B|riz|Évolution de Granpapéti niv. 22 ; école (nuit) ; Pièce verte
118|Grainpère|Grainpa|B|B|riz|Monde des Yo-kai : col de la faim (derrière le cadenas S)
119|Nomoné|Lodo|B|D|lait|Centre-ville et Quartier des boutiques : poubelles (nuit) ; Pièce verte
120|Noproblemo|Chippa|B|C|lait|Centre-ville et Quartier des boutiques : poubelles (jour)
121|Papiltation|Enerfly|B|D|jus|Mont Sylvestre : sentier, arbres (jour)
122|Papiltension|Enefly|B|D|jus|Mont Sylvestre : sentier, arbres (nuit)
123|Hyprapillon|Betterfly|B|A|jus|Hôpital abandonné 2e étage ; fusion Papiltation + Papiltension
124|Peppillon|Peppillon|B|S|jus|Mont Sylvestre : arbres de la maison abandonnée (jour)
125|Jojojoyeux|Happierre|B|C|pain|Centre-ville : arbres ; Pièce verte
126|Paradoxa|Reversa|B|A|pain|Monde des Yo-kai ; fusion Jojojoyeux + Lulugubre
127|Potaumorose|Reversette|B|A|pain|Monde des Yo-kai : montagne des menteurs ; Pièce verte
128|Ratatam|Ol' Saint Trick|B|B|lait|Les Hauts : arbres (nuit)
129|Supernoël|Ol' Fortune|B|B|lait|Les Hauts : école (nuit) ; Pièce verte
130|Rollen*|Rollen|B|A|bonbons|Monde des Yo-kai : montagne des menteurs
131|Dédestin|Dubbles|B|A|bonbons|La Corniche : distributeurs/voitures ; Pièce verte
132|Tontonerre|Papa Bolt|B|A|viande|Coteau fleuri : poteaux de la colline (nuit)
133|Omnitonton|Uncle Infinite|B|S|viande|Coteau fleuri : poteaux de la colline (nuit de pluie)
134|Tata Aura|Mama Aura|B|S|legumes|Limbes éternelles 3-4
135|Tata Câlin|Auntie Heart|B|S|legumes|Bingo-kai : Pièce verte, 5 étoiles ou spéciale
136|Égaroni|Leadoni|S|E|bonbons|Les Hauts : buissons
137|Onisoi|Mynimo|S|D|bonbons|Centre-ville : derrière le magasin de glaces ; Pièce bleue
138|Tortico|Ake|S|E|bonbons|Coteau fleuri : Vieux manoir
139|Payn*|Payn|S|C|bonbons|Mont Sylvestre : buissons, tunnel est ; fusion Tortico + haltère
140|Contracto|Agon|S|B|bonbons|Mont Sylvestre : tunnel ouest (cadenas C) ; Pièce bleue
141|Nihilistik|Negatibuzz|S|E|jus|Les Hauts : arbres ; Pièce bleue
142|Émousstik|Moskevil|S|C|jus|Évolution de Nihilistik niv. 17 ; chantier (nuit)
143|Grattoptère|Scritchy|S|A|jus|Les Hauts : arbres (jour) ; Pièce bleue
144|Marcognito|Dimmy|S|E|riz|Les Hauts : distributeurs
145|Ninjamévu|Blandon|S|B|riz|Évolution de Marcognito niv. 24 ; La Corniche : chemin escarpé
146|Nihilo|Nul|S|A|riz|Hôpital abandonné 1er-2e étage ; Pièce bleue ou frisson
147|Chauvekipeut|Hidabat|S|D|viande|Mont Sylvestre : tunnel abandonné ; Limbes éternelles 5-6
148|Chauv'coucou|Abodabat|S|A|viande|Monde des Yo-kai ; fusion Chauvekipeut + Tengubre
149|Vampiloc|Belfree|S|A|viande|Monde des Yo-kai : route des voyous
150|Suspicioni|Suspicioni|S|D|chinois|Centre-ville : distributeurs
151|Ragioni|Tantroni|S|D|chinois|Centre-ville : raccourci de l'académie ; Limbes éternelles 1-2
152|Contrarioni|Contrarioni|S|B|chinois|Musée lac des Coloquintes (nuit) ; Pièce bleue
153|Tengubre|Tengloom|S|C|legumes|Résidence : arbres (nuit) ; Pièce bleue
154|Bibliotengu|Nird|S|B|legumes|Résidence : arbres (jour)
155|Nimpégase|Negasus|S|A|legumes|Arbres de la route de la chouette (jour) ; Pièce frisson
156|Hennimi|Neighfarious|S|A|legumes|Arbres de la route de l'ombre (nuit) ; Pièce frisson
157|Timidémon|Timidevil|S|A|ramen|Monde des Yo-kai ; Limbes éternelles 7
158|Belzel|Beelzebold|S|S|ramen|Centre-ville : poubelles (jour) ; fusion Timidémon + éclat maléfique
159|Dente|Count Cavity|S|S|ramen|Bingo-kai : Pièce bleue, 5 étoiles ou spéciale
160|Vénaldo|Greesel|S|S|viande|Limbes éternelles 1-2
161|Maltesse|Awevil|S|S|viande|Suivre les 4 chemins des leviers (égouts, quai de livraison, La Corniche, fleuve ouest)
162|Malmidal|Coughkoff|E|E|pain|Les Hauts : arbres
163|Écchinose|Hurchin|E|D|pain|Égouts de Granval, dans l'eau
164|Chiperpiou|Peckpocket|E|E|hamb|Mont Sylvestre : buissons ; Pièce violette
165|Pioubidou|Rockabelly|E|D|hamb|Centre-ville : Tour de commerce, 4e et 13e étage
166|Flamente|Buhu|E|E|pain|Mont Sylvestre : arbres (combat du chap. 1)
167|Volibrius|Flumpy|E|C|pain|Quartier des boutiques : arbres
168|Skreek*|Skreek|E|A|pain|Quêtes de la maison de M. Byrd ; passage secret ; bibliothèque
169|Corniot|Manjimutt|E|E|chinois|Coteau fleuri : poubelles du terrain vague ; Pièce violette
170|Bicorniot|Multimutt|E|B|chinois|Fusion Corniot + Corniot ; école (nuit) ; Limbes éternelles 7
171|Cerbébert|Sir Berus|E|A|chinois|Les Hauts : école 3e étage (nuit) ; Pièce violette ou de jeu
172|Humidon|Droplette|E|E|jus|Les Hauts : canal solitaire
173|Délujien|Drizzle|E|B|jus|Évolution d'Humidon niv. 25 ; égouts de Granval
174|Fryzeur|Slush|E|E|jus|Égouts de Granval
175|Kongel|Alhail|E|B|jus|Évolution de Fryzeur niv. 25 ; égouts de Granval
176|Hémorhino|Gush|E|D|jus|Égouts de Granval, dans l'eau
177|Blablara|Chatalie|E|D|pain|Centre-ville : Tour de commerce, 4e et 13e étage
178|Umilie|Nagatha|E|C|pain|Centre-ville : quartier des affaires (jour) ; Pièce violette
179|Lulugubre|Dismarelda|E|D|pain|Histoire (chap. 2) ; raccourci de l'académie, poubelles
180|Pégaz|Cheeksqueek|E|C|lait|Quartier des boutiques : ruelle commerçante
181|Méphito|Cuttincheez|E|A|lait|Hôpital abandonné ; Pièce violette
182|Misterbide|Compunzer|E|A|chinois|Hôpital abandonné ; Limbes éternelles 7
183|Flopito|Lamedian|E|A|chinois|Monde des Yo-kai
184|Cenridion|Grumples|E|B|lait|La Corniche : herbes du lotissement ; Musée (nuit) ; Pièce violette
185|Jouvencia|Everfore|E|S|lait|Fusion Cenridion + poudre d'éternité
186|Éterna|Eterna|E|S|lait|Bingo-kai : Pièce violette, 5 étoiles ou spéciale
187|Insomnelle|Insomni|E|S|bonbons|Limbes éternelles 5-6
188|Morféa|Sandi|E|S|bonbons|Limbes éternelles, cercle 6
189|Noko|Noko|I|E|hamb|Passage secret du Temple de la Voie ; tunnel ouest ; montagne des menteurs
190|Nénunoko|Bloominoko|I|A|hamb|Limbes éternelles 7 ; fusion Noko + goutte de joie
191|Pandanoko|Pandanoko|I|A|hamb|Auberge des voyageurs, chambre à la porte rouge (StreetPass)
192|Anghihihille|Heheheel|I|D|viande|Étang (jour) ; égouts ; Limbes éternelles 3-4 ; Pièce bleu ciel
193|Méroubadour|Croonger|I|C|viande|Étang (nuit) ; chantier 1er-2e étage (nuit)
194|Urnaconda|Urnaconda|I|C|viande|Chantier (nuit) ; rivière du tunnel (pluie)
195|Murhaine|Fishpicable|I|D|viande|Fleuve ouest ; Quartier des boutiques ; égouts ; Pièce bleu ciel
196|Saumhonni|Rageon|I|B|viande|Évolution de Murhaine niv. 27 ; cours d'eau ; Pièce bleu ciel
197|Vexturgeon|Tunatic|I|A|viande|Quartier des boutiques : rivière est (nuit) ; égouts ; Pièce bleu ciel ou de jeu
198|Dracounet|Draggie|I|D|chinois|Histoire (chap. 10) ; Limbes éternelles 3-4
199|Sire Dragon|Dragon Lord|I|S|chinois|Coteau fleuri : chemin des bambous (jour) ; fusion Dracounet + orbe du dragon
200|Dragô|Azure Dragon|I|S|chinois|Limbes éternelles, cercle 4
201|Bababou|Daiz|I|C|bonbons|Herbes de la route de la chouette (jour) ; égouts ; Pièce frisson
202|Tourneboul|Confuze|I|B|bonbons|Herbes de la route de l'ombre (nuit) ; Pièce frisson
203|Croquin|Chummer|I|C|legumes|Égouts de Granval ; Pièce bleu ciel ou spéciale
204|Inisquale|Shrook|I|B|legumes|La Corniche : chemin escarpé
205|Claquille|Spenp|I|C|pain|La Corniche : fleuve ouest, dans l'eau
206|Cocpille|Almi|I|B|pain|Lire à la librairie ; 20 offrandes au sanctuaire
207|Jacquasseur|Babblong|I|C|bonbons|Résidence : sous voitures/portes ; tunnel abandonné
208|Bananar|Bananose|I|A|bonbons|Résidence : sous voitures/portes (jour)
209|Vipètesec|Copperled|I|B|mer|Les Hauts : école 1er-3e étage (nuit)
210|Vipérâle|Cynake|I|B|mer|Herbes de la route du lever du soleil ; égouts ; Pièce bleu ciel
211|Vipairflay|Slitheref|I|A|mer|Monde des Yo-kai ; égouts ; Pièce bleu ciel
212|Octorgone|Venoct|I|S|mer|Histoire (chap. 11)
213|Octorgombre|Shadow Venoct|I|S|mer|Bingo-kai : Pièce bleu ciel, 5 étoiles ou spéciale
214|Shogunyan|Shogunyan|V|S|mer|LÉGENDAIRE : être ami avec les 7 Yo-kai de sa page
215|Komashura|Komashura|M|S|lait|LÉGENDAIRE : être ami avec les 8 Yo-kai de sa page
216|Cabotin|Dandoodle|E|S|chinois|LÉGENDAIRE : être ami avec les 8 Yo-kai de sa page
217|Camaïeul|Elder Bloom|B|S|riz|LÉGENDAIRE : être ami avec les 8 Yo-kai de sa page
218|Gorgouille|Gilgaros|C|S|viande|LÉGENDAIRE : être ami avec les 8 Yo-kai de sa page
219|Saphinyan|Sapphinyan|G|A|mer|QR code de la banque (Pièce saphir) ; aquarium aux dauphins du parc
220|Émeranyan|Emenyan|G|A|mer|QR code de la banque (Pièce émeraude) ; maison abandonnée du Mont Sylvestre
221|Rubinyan|Rubinyan|G|A|mer|QR code de la banque (Pièce rubis) ; école 1er étage
222|Topanyan|Topanyan|G|A|mer|QR code de la banque (Pièce topaze) ; au sud de la maison de M. Byrd
223|Diamanyan|Dianyan|G|A|mer|QR code de la banque (Pièce diamant) ; Musée 2e étage
224|Slimamander|Slimamander|X|-||Boss du chapitre 3
225|Sproink|Sproink|X|-||Boss du chapitre 4
226|SV Snaggerjag|SV Snaggerjag|X|-||Boss du chapitre 5
227|Massiface|Massiface|X|-||Boss du chapitre 7
228|Phantasmurai|Phantasmurai|X|-||Boss du chapitre 8
229|Tarantutor|Tarantutor|X|-||Boss du chapitre 9
230|Dr. Maddiman|Dr. Maddiman|X|-||Boss du chapitre 10
231|McKraken|McKraken|X|-||Boss final (chapitre 11)
232|McKraken (forme finale)|McKraken (final form)|X|-||Boss final (chapitre 11)
233|Duwheel|Duwheel|X|-||Défi du rang S ; pièces de wagonnet du tunnel abandonné
234|Chirpster|Chirpster|X|-||Quêtes du Vieux manoir, combat du banquet des Yo-kai
235|Eyedra|Eyedra|X|-||Limbes éternelles, cercle 1
236|Hoggles|Hoggles|X|-||Limbes éternelles, cercle 2
237|Styx Mk.VI|Styx Mk.VI|X|-||Limbes éternelles, cercle 3
238|Clipso|Clipso|X|-||Limbes éternelles, cercle 4
239|Dr. Nogut|Dr. Nogut|X|-||Limbes éternelles, cercle 5
240|Spooklunk|Spooklunk|X|-||Limbes éternelles, cercle 6
241|Squisker|Squisker|X|-||Limbes éternelles, cercle 7
242|Wobblewok|Wobblewok|X|-||Limbes éternelles, cercle 8 (boss ultime)
243|Gargaros|Gargaros|X|-||Terr'heure : s'il t'attrape
244|Ogralus|Ogralus|X|-||Terr'heure : après avoir battu Gargaros
245|Orcanos|Orcanos|X|-||Terr'heure : après avoir battu Ogralus
`;

const YOKAI = RAW.trim().split("\n").map(l=>{
  const [no,fr,en,t,rank,food,loc]=l.split("|");
  const unsure = fr.endsWith("*");
  return {no:+no,fr:fr.replace("*",""),en,t,rank,food,loc,unsure};
});
const byEn = Object.fromEntries(YOKAI.map(y=>[y.en,y]));
const frOf = en => byEn[en] ? byEn[en].fr : en;

/* ---------- LIEUX ---------- */
const PLACES = [
  ["🏡 Les Hauts de Granval","Le quartier résidentiel où tu vis. École élémentaire de Granval, la petite criée et le fameux carrefour de Jibanyan."],
  ["🌸 Coteau fleuri","Quartier traditionnel au nord : Vieux manoir, temple (fusions), Au Phil du temps, sources chaudes, gare."],
  ["🛍️ Quartier des boutiques","Rues commerçantes, rivière est et le sinistre hôpital abandonné (chapitre 10)."],
  ["🏙️ Centre-ville de Granval","Gare centrale, Tour de commerce Granval, chantier, parc du bord de mer et océan."],
  ["🏛️ La Corniche","Quartier chic : maison de Matt, lotissement, Musée lac des Coloquintes."],
  ["⛰️ Mont Sylvestre","Forêt, sanctuaire, Arbre sacré, étang, tunnel abandonné. Là où tout commence."],
  ["🚇 Égouts de Granval","Réseau souterrain plein de Yo-kai aquatiques et de leviers à actionner."],
  ["🌫️ Monde des Yo-kai","Accessible au chapitre 11 par l'ascenseur de l'Arbre sacré : col de la faim, montagne des menteurs, route des voyous."],
  ["🔥 Limbes éternelles","Donjon d'après-jeu en 8 cercles, rempli de Yo-kai de haut niveau et de boss surpuissants."]
];

/* ---------- SOLUCE ---------- */
const CHAPTERS = [
 {t:"Chapitre 1 : Entre dans le monde des Yo-kai",intro:"Les vacances commencent : un devoir sur les insectes va tout changer.",
  steps:["Récupère ton filet à insectes dans ta chambre et parle à maman en bas.","Va attraper des insectes au parc, puis parle au gardien.","Monte au Mont Sylvestre et ouvre le passage grâce aux cigales.","Mets une pièce dans la vieille machine à capsules près de l'Arbre sacré : Whisper apparaît et te donne la Yo-kai Watch !","Apprends à utiliser le radar et la loupe pour trouver ton premier Yo-kai.","Combat contre Flamente (aidé de Cigalopin), puis rentre à la maison."],
  yk:["Cigalopin","Flamente"],boss:"Aucun (combat tutoriel contre Flamente)",tip:"Charge l'Animaximum de Cigalopin pour finir le combat plus vite."},
 {t:"Chapitre 2 : Voici Jibanyan !",intro:"Tes parents se disputent sans raison… un Yo-kai doit être derrière tout ça.",
  steps:["Utilise la loupe à la maison : Lulugubre envoûte tes parents.","Fais-toi au moins 3 nouveaux amis Yo-kai dans le quartier.","Fais le plein d'objets à la supérette et au bureau de poste.","Rends-toi au carrefour de la petite criée : c'est Jibanyan !","Récupère la photo d'Amy volée par une bande de Loubarbare dans la ruelle derrière la petite criée (objets interdits pendant ces combats).","Rends la photo à Jibanyan : il devient ton ami.","Retourne à la maison avec Jibanyan dans l'équipe et bats Lulugubre."],
  yk:["Jibanyan","Lulugubre"],boss:"Lulugubre (Dismarelda)",tip:"Elle envoûte beaucoup : fais tourner la roue et utilise Purifier. Mets Jibanyan dans l'équipe au bureau de poste avant le combat. Le Bingo-kai se débloque ensuite."},
 {t:"Chapitre 3 : Protéger les sceaux !",intro:"Katie s'est disputée avec une amie, et un homme d'affaires louche rôde en ville.",
  steps:["Rejoins Katie au parc du triangle, puis va à la rivière pour l'aider à s'excuser (Toutouïe).","Suis la piste d'énergie jusqu'au bureau de poste et démasque l'homme d'affaires (Tengubre déguisé).","Protège les 4 sceaux de la ville : tirelire de la banque, près du centre communautaire, statue de l'école…","Combats les Yo-kai qui attaquent les sceaux (Chiperpiou, Égaroni, Sumochi, Suspicioni).","Affronte Slimamander.","Rentre te reposer : le lendemain, direction la boutique de montres Au Phil du temps."],
  yk:["Toutouïe"],boss:"Slimamander",tip:"Il a 3 têtes : vise-en une jusqu'à ce que son œil caché apparaisse, puis tape cette tête. L'œil change de place quand les têtes se referment."},
 {t:"Chapitre 4 : Au Phil du temps",intro:"Pour voir des Yo-kai plus rares, il faut améliorer la montre.",
  steps:["L'horloger d'Au Phil du temps (Coteau fleuri) a besoin d'un rouage, d'une vis et d'un ressort.","Obtiens la vis de montre chez le vendeur de vélos.","Obtiens le ressort auprès du propriétaire de l'Auberge des voyageurs (accepte de la gérer).","Explore le Vieux manoir, trouve la clé et ouvre la grille puis la porte.","Réveille Baku et bats-le pour obtenir le rouage : il devient ton ami.","De nuit, va aux sources chaudes avec l'aide de Baku et survis à la Terr'heure.","Trouve Sproink dans les bains et bats-le pour récupérer le slip volé.","Rapporte tout à l'horloger : montre rang D ! Accepte ensuite la quête « fusions » au temple."],
  yk:["Baku"],boss:"Sproink",tip:"Frappe sa tête quand son nombril est couvert, puis le nombril quand il est visible. Méfie-toi de son attaque de feu sur la ligne avant."},
 {t:"Chapitre 5 : Pêche à la bague",intro:"Ton ami a perdu une bague précieuse dans l'eau…",
  steps:["Trouve le kappa dans la rivière des Hauts de Granval.","Pêche 3 carpes pour Kappacap.","Va à l'étang du Mont Sylvestre (nord-ouest du sanctuaire) récupérer la bague.","Bats SV Snaggerjag, puis rentre aux Hauts de Granval."],
  yk:["Kappacap"],boss:"SV Snaggerjag",tip:"Pas de point faible : élimine d'abord le poisson rouge ou bleu (le vert le soigne). Retirer au moins un poisson empêche son Animaximum. Les Yo-kai de foudre sont efficaces. Récompense : canne à pêche."},
 {t:"Chapitre 6 : Papa tête en l'air",intro:"Papa a oublié des documents importants. Course contre la montre !",
  steps:["Récupère les documents auprès de l'employé de la gare du Coteau fleuri.","Prends le train jusqu'à la gare centrale de Granval et sors côté sud.","Rejoins le bureau de papa en moins de 3 minutes en évitant les Chaipô qui bloquent les rues.","Prends l'ascenseur et livre les documents.","Retrouve le Chaipô qui t'a envoûté (au coin de rue au nord-est de la gare) et deviens son ami à la boulangerie."],
  yk:["Chaipô"],boss:"Aucun",tip:"Repère bien les rues bloquées avant de courir : le chrono est serré."},
 {t:"Chapitre 7 : Kyubi le terrible",intro:"Un centre commercial va remplacer le quartier… et un incendie mystérieux inquiète tout le monde.",
  steps:["Prends ton vélo (offert par papa) jusqu'à la rue des fleurs et découvre le projet de centre commercial.","Interroge les habitants au sujet de l'incendie.","Trouve Kyubi près de l'hôpital abandonné.","Passe la montre au rang C grâce à la quête de l'horloger (Padrézo, Suspicioni, Ragioni…).","Entre dans le chantier du centre-ville de nuit et suis Kyubi.","Bats Massiface et découvre la vérité sur Kyubi, puis va chez Matt."],
  yk:["Komasan"],boss:"Massiface",tip:"Garde un Bienveillant pour soigner et purifie régulièrement. Des trésors t'attendent à l'étage inférieur du chantier."},
 {t:"Chapitre 8 : Matt mène l'enquête",intro:"Matt est persuadé qu'un trésor se cache au musée.",
  steps:["Passe la montre au rang B : bats Tengubre, Volibrius et Lama Laya pour l'horloger.","Ouvre l'accès à la maison de Matt (La Corniche) avec le cadenas B.","Visite le Musée lac des Coloquintes avec Matt.","Reviens la nuit et entre par le miroir (Télémir).","Trouve la clé de la salle des coffres et désactive les barrières de sécurité.","Bats l'armure de la salle des coffres : Phantasmurai."],
  yk:["Télémir"],boss:"Phantasmurai",tip:"Quand l'avant de son armure se brise, vise la souris qui en sort. Télémir débloque ensuite les téléportations entre miroirs."},
 {t:"Chapitre 9 : Cap ou pas cap ?",intro:"Un défi de courage à l'école en pleine nuit…",
  steps:["Récupère la clé de l'entrée de service sur le tableau en liège de l'école.","Retrouve tes amis disparus un par un.","Rends sa côte à Margoth (ton ami l'a emportée en classe 5-2).","Trouve la partition de Cupistol à la bibliothèque.","Bats Tarantutor, puis regarde le feu d'artifice sur le toit."],
  yk:["Margoth"],boss:"Tarantutor",tip:"Frappe ses 4 pattes avant jusqu'à ce qu'il tombe du plafond, puis attaque son ventre quand il est au sol."},
 {t:"Chapitre 10 : L'hôpital de la peur",intro:"Un indice mène vers le terrible hôpital abandonné.",
  steps:["Cherche un indice à l'école.","Va au Temple de la Voie (Coteau fleuri) : la boule de cristal abrite Dracounet.","Apporte-lui un gros lucane (Mont Sylvestre).","Améliore ta montre pour entrer dans l'hôpital (quartier des boutiques).","Passe les examens : taille, vue, radio… (réponds normalement sinon Égaroni t'attaque).","Survis à « l'opération » et bats le directeur : Dr. Maddiman."],
  yk:["Dracounet"],boss:"Dr. Maddiman",tip:"Éclate les cœurs qui battent en arrière-plan avec l'épingle pour l'empêcher de se soigner. Son Animaximum empoisonne ta ligne avant : fais tourner la roue et purifie."},
 {t:"Chapitre 11 : Adieu les Yo-kai",intro:"Le grand final : direction le monde des Yo-kai.",
  steps:["Va à l'Arbre sacré du Mont Sylvestre et prends l'ascenseur des Yo-kai.","Bats Octorgone : il te donne sa médaille.","Ramène Lucas chez lui.","Passe les portes : Gargaros (assez de quêtes faites), Ogralus (réponds « je suis un enfant »), Orcanos (assez de combats gagnés).","Affronte McKraken.","De retour à Granval, fais fleurir les cerisiers en battant les Yo-kai blancs (Passpa, Rollen, Frérosse).","Bats la forme finale de McKraken et regarde la fin… puis la scène post-générique !"],
  yk:["Octorgone"],boss:"Octorgone, McKraken (2 formes)",tip:"McKraken : frappe ses mains jusqu'à ce qu'elles rougissent, puis les tentacules, puis la tête vers la moitié de ses PV. Forme finale : retire les 2 tentacules-moustaches puis vise la langue."},
 {t:"Après-jeu : Limbes éternelles & rang S",intro:"L'aventure continue après le générique !",
  steps:["Défi du rang S : parle à l'horloger d'Au Phil du temps, puis bats les 3 Yo-kai marqués (drapeau bleu) dans le Monde des Yo-kai : Timidémon (col de la faim), Passpa (montagne des menteurs), Appak (route des voyous).","Limbes éternelles : à La Corniche, parle au vieil homme de la maison la plus au nord, puis à Mme Stone qui te donne une clé.","Va à l'ouest du temple du Coteau fleuri, passe par la barrière et suis le tunnel jusqu'à une prairie.","Ouvre la porte de la cabane et descends l'échelle : bienvenue dans les Limbes éternelles (8 cercles, 8 boss).","Complète les pages des Yo-kai légendaires dans le Médallium.","Bats les boss cachés : Duwheel, Chirpster et les 3 Oni de la Terr'heure."],
  yk:[],boss:"Eyedra, Hoggles, Styx Mk.VI, Clipso, Dr. Nogut, Spooklunk, Squisker, Wobblewok",tip:"Monte une équipe de rang S niveau 60+ avec au moins un soigneur avant d'attaquer les derniers cercles."}
];

/* ---------- BOSS ---------- */
const BOSSES = [
 ["Lulugubre","Chapitre 2","Envoûte tes Yo-kai en boucle. Garde Jibanyan en ligne avant et purifie dès qu'un allié est touché."],
 ["Slimamander","Chapitre 3","3 têtes : tape la même jusqu'à révéler l'œil caché, puis concentre-toi dessus. L'œil change de tête après chaque fermeture."],
 ["Sproink","Chapitre 4","Vise la tête quand le nombril est couvert, le nombril quand il est exposé. Son attaque de feu frappe toute la ligne avant."],
 ["SV Snaggerjag","Chapitre 5","Élimine d'abord le poisson rouge ou bleu ; le vert soigne le boss. Sans poisson, pas d'Animaximum. Apporte des Yo-kai de foudre."],
 ["Massiface","Chapitre 7","Combat long : un soigneur Bienveillant et des purifications régulières font la différence."],
 ["Phantasmurai","Chapitre 8","Brise l'avant de l'armure, puis épingle la souris qui sort : c'est elle le vrai point faible."],
 ["Tarantutor","Chapitre 9","Frappe les 4 pattes avant pour le faire tomber du plafond, puis attaque le ventre au sol."],
 ["Dr. Maddiman","Chapitre 10","Éclate les cœurs en arrière-plan pour bloquer ses soins. Purifie après son Animaximum empoisonné."],
 ["Octorgone","Chapitre 11","Rapide et puissant en foudre : mets des Costauds en avant et garde de quoi soigner."],
 ["McKraken","Chapitre 11 (final)","Mains → tentacules → tête. Forme finale : les 2 tentacules-moustaches puis la langue. Défense physique élevée : privilégie les techniques."],
 ["Duwheel","Défi rang S","Lié aux pièces de wagonnet du tunnel abandonné. Prévois une équipe solide."],
 ["Chirpster","Après-jeu","À la fin de la série de quêtes du Vieux manoir (banquet des Yo-kai)."],
 ["Gargaros / Ogralus / Orcanos","Terr'heure","Les Oni de la Terr'heure. Normalement on les fuit, mais une équipe très forte peut les battre s'ils t'attrapent."],
 ["Boss des Limbes éternelles","Cercles 1 à 8","Versions surpuissantes : Eyedra, Hoggles, Styx Mk.VI, Clipso, Dr. Nogut, Spooklunk, Squisker et Wobblewok (le plus dur, au cercle 8)."]
];

/* ---------- EVOLUTIONS & FUSIONS (noms anglais -> convertis en FR) ---------- */
const EVOS = [["Pandle",18,"Undy"],["D'wanna",15,"N'more"],["Noway",29,"Impass"],["Roughraff",26,"Badude"],["Cadin",21,"Cadable"],["Walkappa",32,"Appak"],["Komasan",35,"Komane"],["Komajiro",35,"Komiger"],["Hungramps",22,"Hungorge"],["Negatibuzz",17,"Moskevil"],["Dimmy",24,"Blandon"],["Droplette",25,"Drizzle"],["Slush",25,"Alhail"],["Fishpicable",27,"Rageon"]];
const FUSIONS = [
 ["Helmsman","Armsman","Reuknight"],["Chansin","🗡️ Épée légendaire","Sheen"],["Chansin","🗡️ Épée maudite","Snee"],["Chansin","🗡️ Épée sacrée","Gleam"],
 ["Beetler","💪 Âme de général","Beetall"],["Tattletell","Lafalotta","Tattlecast"],["Cupistol","💔 Briseur de cœurs","Casanuva"],["Signibble","📡 Orbe GHz","Signiton"],
 ["Dulluma","Mochismo","Darumacho"],["Rhinoggin","🛡️ Âme invincible","Rhinormous"],["Castelius III","Castelius III","Castelius II"],["Castelius II","Castelius II","Castelius I"],
 ["Castelius I","🥈 Lingot de platine","Castelius Max"],["Dazzabel","Cupistol","Rattelle"],["Pupsicle","❄️ Cape de blizzard","Chilhuahua"],["Jibanyan","Coughkoff","Thornyan"],
 ["Jibanyan","Roughraff","Baddinyan"],["Shmoopie","💘 Sceptre d'amour","Pinkipoo"],["Frostina","🧊 Pince glaciale","Blizzaria"],["Enerfly","Enefly","Betterfly"],
 ["Happierre","Dismarelda","Reversa"],["Ake","🏋️ Haltère","Payn"],["Hidabat","Tengloom","Abodabat"],["Timidevil","😈 Éclat maléfique","Beelzebold"],
 ["Manjimutt","Manjimutt","Multimutt"],["Grumples","⏳ Poudre d'éternité","Everfore"],["Noko","💧 Goutte de joie","Bloominoko"],["Draggie","🐉 Orbe du dragon","Dragon Lord"]
];

/* ---------- LEGENDAIRES ---------- */
const LEGENDS = [
 {en:"Shogunyan",req:null,txt:"L'ancêtre samouraï de Jibanyan. Sa page demande 7 Yo-kai (tous visibles dans le Médallium une fois rencontrés)."},
 {en:"Komashura",req:["Blazion","Casanuva","Komajiro","Komane","Kyubi","Lava Lord","Mad Mountain","Quaken"],txt:"Le grand frère enflammé de Komasan."},
 {en:"Dandoodle",req:["Compunzer","Cuttincheez","Drizzle","Everfore","Insomni","Manjimutt","Nagatha","Skreek"],txt:"Un Yo-kai Étrange de rang S."},
 {en:"Elder Bloom",req:["Betterfly","Bloominoko","Castelius Max","Dromp","Heheheel","Hungramps","Negasus","Timidevil"],txt:"Soigneur Bienveillant très puissant."},
 {en:"Gilgaros",req:["Auntie Heart","Count Cavity","Cruncha","Damona","Eterna","Frostail","Goldenyan","Shadow Venoct"],txt:"Le plus exigeant : presque tous ses Yo-kai viennent du Bingo-kai."}
];

/* ---------- ASTUCES ---------- */
const TIPS = [
 ["🎰 Le Bingo-kai","Machine à pièces débloquée au chapitre 2. Une pièce gratuite par jour ! Chaque couleur de pièce favorise une tribu (rouge = Vaillant, jaune = Mystérieux, orange = Costaud, rose = Mignon, verte = Bienveillant, bleue = Sombre, violette = Étrange, bleu ciel = Insaisissable). Les pièces spéciales et 5 étoiles donnent des Yo-kai rares."],
 ["👹 La Terr'heure","Parfois la nuit, la ville vire au rouge : un Oni te poursuit. Ramasse les trésors puis fonce vers la sortie (la porte lumineuse). Utilise la loupe pour repérer les Yo-kai qui bloquent ton chemin."],
 ["🚦 Feux rouges","Traverser au rouge déclenche un combat contre un Yo-kai très fort… mais il peut aussi rapporter gros si tu es puissant."],
 ["🍙 La bonne nourriture","Donner sa nourriture préférée à un Yo-kai ennemi augmente beaucoup les chances qu'il devienne ton ami. Tu ne peux en donner qu'une fois par combat."],
 ["🌧️ Jour, nuit et pluie","Beaucoup de Yo-kai rares n'apparaissent qu'à certains moments : Siro sous la pluie la nuit, Ressak dans l'océan par nuit pluvieuse… Dors dans ton lit pour changer l'heure."],
 ["🪞 Télémir","Après le chapitre 8, les miroirs Télémir servent de téléporteurs rapides entre les quartiers."],
 ["🙏 Offrandes","Fais des offrandes au sanctuaire chaque jour : au bout de 20 offrandes, Cocpille apparaît !"],
 ["🍬 Les Nyan précieux","Saphinyan, Émeranyan, Rubinyan, Topanyan et Diamanyan s'obtiennent avec des codes QR spéciaux (à scanner à la banque) qui donnent des pièces du Bingo-kai."],
 ["📈 Monter vite de niveau","Les EXPorbes et l'après-jeu sont tes meilleurs alliés. Garde en équipe les Yo-kai à monter : seuls ceux qui combattent gagnent de l'expérience."],
 ["🔒 Cadenas de couleur","Note les cadenas que tu croises : chaque rang de montre en ouvre de nouveaux, souvent avec un coffre ou un Yo-kai rare derrière."],
 ["🎒 Requêtes et quêtes","Les requêtes des habitants rapportent de l'expérience et des objets rares. Les portes du chapitre 11 demandent d'en avoir fait suffisamment !"],
 ["📸 Photo Yo-kai","L'appareil photo de la console peut faire apparaître des Yo-kai sur tes photos et donner des objets (comme l'orbe du dragon)."]
];

/* =================================================================
   SAUVEGARDE (localStorage)
================================================================= */
const store = {
  get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let owned = new Set(store.get("ykw1_owned",[]));
let steps = new Set(store.get("ykw1_steps",[]));
const saveOwned=()=>store.set("ykw1_owned",[...owned]);
const saveSteps=()=>store.set("ykw1_steps",[...steps]);

/* =================================================================
   OUTILS
================================================================= */
const $ = s=>document.querySelector(s);
const el = (tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");

/* =================================================================
   ONGLETS
================================================================= */
function openTab(id){
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===id));
  if(id==="legendaires") renderLegends();
  window.scrollTo({top:$(".tabs").offsetTop,behavior:"smooth"});
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)openTab(b.dataset.tab)});

/* =================================================================
   PROGRESSION
================================================================= */
const TOTAL_STEPS = CHAPTERS.reduce((n,c)=>n+c.steps.length,0);
function updateProgress(){
  $("#countFriends").textContent=owned.size;
  $("#barFriends").style.width=(owned.size/245*100)+"%";
  $("#countSteps").textContent=steps.size;
  $("#totalSteps").textContent=TOTAL_STEPS;
  $("#barSteps").style.width=(steps.size/TOTAL_STEPS*100)+"%";
}

/* =================================================================
   ACCUEIL & BASES
================================================================= */
PLACES.forEach(([n,d])=>$("#placesList").append(el("div","card",`<h3>${n}</h3><p>${d}</p>`)));
Object.entries(FOODS).filter(([k])=>k).forEach(([k,v])=>{
  const c=el("button","chip",v);
  c.onclick=()=>{$("#fFood").value=k;renderYokai();openTab("medallium")};
  $("#foodChips").append(c);
});

/* =================================================================
   SOLUCE
================================================================= */
function renderChapters(){
  const wrap=$("#chapters");wrap.innerHTML="";
  CHAPTERS.forEach((c,ci)=>{
    const done=c.steps.filter((_,si)=>steps.has(ci+"-"+si)).length;
    const d=el("details","chapter"+(done===c.steps.length?" done":""));
    d.innerHTML=`<summary><span class="num">${ci<11?ci+1:"★"}</span><span class="ch-title">${c.t}</span><span class="ch-prog">${done}/${c.steps.length}</span></summary>`;
    const body=el("div","ch-body");
    body.append(el("p","ch-intro",c.intro));
    const ul=el("ul","steps");
    c.steps.forEach((s,si)=>{
      const key=ci+"-"+si;
      const li=el("li",steps.has(key)?"checked":"");
      const cb=el("input");cb.type="checkbox";cb.checked=steps.has(key);
      cb.onchange=()=>{cb.checked?steps.add(key):steps.delete(key);saveSteps();li.classList.toggle("checked",cb.checked);
        const n=c.steps.filter((_,i)=>steps.has(ci+"-"+i)).length;
        d.querySelector(".ch-prog").textContent=n+"/"+c.steps.length;d.classList.toggle("done",n===c.steps.length);updateProgress()};
      li.append(cb,el("span","",s));ul.append(li);
    });
    body.append(ul);
    const meta=el("div","ch-meta");
    meta.append(el("div","box boss",`<b>👹 Boss</b>${c.boss}`));
    meta.append(el("div","box",`<b>💡 Conseil</b>${c.tip}`));
    if(c.yk.length) meta.append(el("div","box",`<b>🤝 Nouveaux amis</b>${c.yk.join(", ")}`));
    body.append(meta);d.append(body);wrap.append(d);
  });
}

/* =================================================================
   MEDALLIUM
================================================================= */
Object.entries(TRIBES).forEach(([k,t])=>$("#fTribe").append(new Option(t.icon+" "+t.name,k)));
Object.entries(FOODS).filter(([k])=>k).forEach(([k,v])=>$("#fFood").append(new Option(v,k)));

function yokaiCard(y){
  const t=TRIBES[y.t];
  const c=el("div","yk"+(owned.has(y.no)?" owned":""));
  c.style.setProperty("--tc",t.color);
  c.innerHTML=`<span class="no">N°${String(y.no).padStart(3,"0")}</span>
    <button class="own" title="Ami ?">${owned.has(y.no)?"✔":""}</button>
    <h4>${esc(y.fr)}${y.unsure?"*":""}</h4>
    ${y.en!==y.fr?`<div class="en">VO : ${esc(y.en)}</div>`:""}
    <div class="tags"><span class="tag tribe">${t.icon} ${t.name}</span>${y.rank!=="-"?`<span class="rank rank-${y.rank}">${y.rank}</span>`:""}${y.food?`<span class="tag">${FOODS[y.food]}</span>`:""}</div>
    <div class="loc">📍 ${esc(y.loc)}</div>`;
  c.querySelector(".own").onclick=e=>{e.stopPropagation();toggleOwned(y.no)};
  c.onclick=()=>openYokai(y);
  return c;
}
function toggleOwned(no){owned.has(no)?owned.delete(no):owned.add(no);saveOwned();renderYokai();updateProgress()}

function renderYokai(){
  const q=norm($("#search").value.trim()),ft=$("#fTribe").value,fr=$("#fRank").value,ff=$("#fFood").value,fo=$("#fOwned").value;
  const list=YOKAI.filter(y=>
    (!q||norm(y.fr+" "+y.en+" "+y.loc+" "+y.no).includes(q))&&(!ft||y.t===ft)&&(!fr||y.rank===fr)&&(!ff||y.food===ff)&&
    (!fo||(fo==="yes"?owned.has(y.no):!owned.has(y.no))));
  const g=$("#yokaiGrid");g.innerHTML="";
  const frag=document.createDocumentFragment();list.forEach(y=>frag.append(yokaiCard(y)));g.append(frag);
  $("#resultCount").textContent=`${list.length} Yo-kai affiché${list.length>1?"s":""}`;
}
["#search","#fTribe","#fRank","#fFood","#fOwned"].forEach(s=>$(s).addEventListener("input",renderYokai));
$("#resetFilters").onclick=()=>{["#search","#fTribe","#fRank","#fFood","#fOwned"].forEach(s=>$(s).value="");renderYokai()};

/* MODALE */
function openYokai(y){
  const t=TRIBES[y.t];
  $(".modal-box").style.setProperty("--tc",t.color);
  const evo=EVOS.find(e=>e[0]===y.en||e[2]===y.en);
  const fus=FUSIONS.filter(f=>f.includes(y.en));
  $("#modalContent").innerHTML=`<span class="no">N°${String(y.no).padStart(3,"0")}</span>
    <h2>${esc(y.fr)}</h2>${y.en!==y.fr?`<p class="muted">Nom anglais : ${esc(y.en)}${y.unsure?" (nom VF non vérifié)":""}</p>`:""}
    <div class="tags"><span class="tag tribe" style="--tc:${t.color}">${t.icon} ${t.name}</span>${y.rank!=="-"?`<span class="rank rank-${y.rank}">${y.rank}</span>`:""}${y.food?`<span class="tag">${FOODS[y.food]}</span>`:""}</div>
    <p><b>📍 Où le trouver :</b><br>${esc(y.loc)}</p>
    ${evo?`<p><b>🔼 Évolution :</b> ${frOf(evo[0])} → niv. ${evo[1]} → ${frOf(evo[2])}</p>`:""}
    ${fus.length?`<p><b>🔮 Fusion :</b><br>${fus.map(f=>`${frOf(f[0])} + ${frOf(f[1])} = <b>${frOf(f[2])}</b>`).join("<br>")}</p>`:""}
    ${y.t!=="X"&&t.bonus?`<p><b>🛡️ Bonus de tribu :</b> ${t.bonus}</p>`:""}
    <button class="ghost" id="modalOwn">${owned.has(y.no)?"✔ Déjà ami (retirer)":"➕ Marquer comme ami"}</button>`;
  $("#modalOwn").onclick=()=>{toggleOwned(y.no);openYokai(y)};
  $("#modal").classList.add("open");
}
$("#modalClose").onclick=()=>$("#modal").classList.remove("open");
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("open")};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#modal").classList.remove("open")});

/* =================================================================
   TRIBUS / BOSS / FUSIONS / LEGENDAIRES / ASTUCES
================================================================= */
Object.entries(TRIBES).filter(([k])=>k!=="X").forEach(([k,t])=>{
  const n=YOKAI.filter(y=>y.t===k).length;
  const c=el("div","card tribe-card",`<div class="icon">${t.icon}</div><h3>${t.name} <span class="muted">(${n} Yo-kai)</span></h3>
    <p>${t.desc}</p><p><b>Bonus :</b> ${t.bonus}</p><p><b>Exemples :</b> ${t.ex}</p>
    <button class="ghost small" style="margin:6px 0 0">Voir la tribu dans le Médallium →</button>`);
  c.style.setProperty("--tc",t.color);
  c.querySelector("button").onclick=()=>{$("#fTribe").value=k;renderYokai();openTab("medallium")};
  $("#tribeCards").append(c);
});

BOSSES.forEach(([n,w,s])=>$("#bossCards").append(el("div","card boss-card",`<span class="where">${w}</span><h3>👹 ${n}</h3><p>${s}</p>`)));

const lnk = en=>{const y=byEn[en];return y?`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`:esc(en)};
EVOS.forEach(([a,l,b])=>$("#evoTable tbody").append(el("tr","",`<td>${lnk(a)}</td><td>Niveau ${l}</td><td>${lnk(b)}</td>`)));
FUSIONS.forEach(([a,b,r])=>$("#fusionTable tbody").append(el("tr","",`<td>${lnk(a)}</td><td class="op">+</td><td>${lnk(b)}</td><td class="op">=</td><td><b>${lnk(r)}</b></td>`)));
document.addEventListener("click",e=>{const l=e.target.closest(".lnk");if(l)openYokai(YOKAI.find(y=>y.no==l.dataset.no))});

function renderLegends(){
  const w=$("#legendCards");w.innerHTML="";
  LEGENDS.forEach(L=>{
    const y=byEn[L.en];
    let reqHtml="";
    if(L.req){
      const ok=L.req.filter(r=>owned.has(byEn[r].no)).length;
      reqHtml=`<p><b>Yo-kai requis (${ok}/${L.req.length}) :</b></p><ul class="req">${L.req.map(r=>`<li class="${owned.has(byEn[r].no)?"ok":""}">${lnk(r)}</li>`).join("")}</ul>`;
    }
    w.append(el("div","card legend-card",`<h3>✨ ${esc(y.fr)} <span class="rank rank-S">S</span></h3><p class="muted">${TRIBES[y.t].icon} ${TRIBES[y.t].name} · N°${y.no}</p><p>${L.txt}</p>${reqHtml}
      <p>${owned.has(y.no)?"✔ <b>Obtenu !</b>":""}</p>`));
  });
}

TIPS.forEach(([t,d])=>$("#tipCards").append(el("div","card",`<h3>${t}</h3><p>${d}</p>`)));

/* RESET */
$("#resetAll").onclick=()=>{
  if(confirm("Effacer toute ta progression (Médallium + soluce) ?")){owned.clear();steps.clear();saveOwned();saveSteps();renderChapters();renderYokai();renderLegends();updateProgress()}
};

/* =================================================================
   LANCEMENT
================================================================= */
renderChapters();
renderYokai();
renderLegends();
updateProgress();


/* =================================================================
   AJOUT : 7 NOUVELLES SECTIONS DE GUIDE
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const NEW_TABS = [
    ["lieux","🗺️ Par lieu"],["bingo","🎰 Bingo-kai"],["equipes","🏆 Équipes"],
    ["checklist","✅ Checklist 100%"],["stats","📊 Ma progression"],["lexique","📚 Lexique"],["faq","❓ FAQ"]
  ];
  const tabsBar = $("#tabs"), mainEl = document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{
    const b=el("button","",label); b.dataset.tab=id; tabsBar.append(b);
    const s=el("section","panel"); s.id=id; mainEl.append(s);
  });

  /* ---------- 1. YO-KAI PAR LIEU ---------- */
  const ZONES = [
    ["🏡 Les Hauts de Granval",["les hauts","ecole","petite criee","allee sinistre","canal solitaire","ruelle sombre"]],
    ["🌸 Coteau fleuri",["coteau fleuri","vieux manoir","temple de la voie","terrain vague","bambous"]],
    ["🛍️ Quartier des boutiques",["quartier des boutiques","hopital","residence","librairie"]],
    ["🏙️ Centre-ville de Granval",["centre-ville","tour de commerce","chantier","parc du bord de mer","ocean","academie"]],
    ["🏛️ La Corniche",["la corniche","musee"]],
    ["⛰️ Mont Sylvestre",["mont sylvestre","etang","tunnel","sanctuaire"]],
    ["🚇 Égouts de Granval",["egouts"]],
    ["🛣️ Routes (chouette, ombre, lever du soleil)",["route de la chouette","route de l'ombre","route du lever"]],
    ["🌫️ Monde des Yo-kai",["monde des yo-kai","montagne des menteurs","col de la faim"]],
    ["🔥 Limbes éternelles",["limbes"]],
    ["📖 Histoire (obtenu automatiquement)",["histoire"]],
    ["🔮 Uniquement par fusion / évolution",["fusion","evolution"]]
  ];
  function renderLieux(){
    const p=$("#lieux");
    const moment=p.dataset.m||"";
    p.innerHTML=`<h2 class="title">Yo-kai par lieu</h2>
      <p class="muted">Tous les Yo-kai classés par quartier, d'après le Médallium. Filtre selon le moment de la journée pour savoir quoi chercher <b>maintenant</b>.</p>
      <div class="chips" id="momentChips"></div><div id="zoneList"></div>`;
    [["","Tous"],["jour","☀️ Jour"],["nuit","🌙 Nuit"],["pluie","🌧️ Pluie"]].forEach(([k,l])=>{
      const c=el("button","chip"+(moment===k?" chip-on":""),l);
      c.onclick=()=>{p.dataset.m=k;renderLieux()};$("#momentChips").append(c);
    });
    ZONES.forEach(([name,keys])=>{
      let list=YOKAI.filter(y=>y.t!=="X"&&keys.some(k=>norm(y.loc).includes(k)));
      if(moment) list=list.filter(y=>norm(y.loc).includes(moment));
      if(!list.length) return;
      const ok=list.filter(y=>owned.has(y.no)).length;
      const d=el("details","chapter zone");
      d.innerHTML=`<summary><span class="num">${list.length}</span><span class="ch-title">${name}</span><span class="ch-prog">${ok}/${list.length} amis</span></summary>`;
      const g=el("div","grid yokai ch-body");list.forEach(y=>g.append(yokaiCard(y)));
      d.append(g);$("#zoneList").append(d);
    });
  }

  /* ---------- 2. BINGO-KAI ---------- */
  const COINS = [
    ["rouge","🔴 Pièce rouge","Vaillant"],["jaune","🟡 Pièce jaune","Mystérieux"],["orange","🟠 Pièce orange","Costaud"],
    ["rose","🩷 Pièce rose","Mignon"],["verte","🟢 Pièce verte","Bienveillant"],["bleue","🔵 Pièce bleue","Sombre"],
    ["violette","🟣 Pièce violette","Étrange"],["bleu ciel","🩵 Pièce bleu ciel","Insaisissable"],
    ["speciale","⭐ Pièce spéciale","Rares, toutes tribus"],["5 etoiles","🌟 Pièce 5 étoiles","Très rares"],
    ["frisson","⚡ Pièce frisson","Rares variés"],["de jeu","🎮 Pièce de jeu","Robonyan, Satandre…"]
  ];
  function coinsOf(y){
    const n=norm(y.loc), i=n.indexOf("piece ");
    if(i<0) return [];
    const seg=n.slice(i+6).split(";")[0];
    return seg.split(/,| ou /).map(s=>s.trim()).filter(Boolean);
  }
  function renderBingo(){
    const p=$("#bingo");
    p.innerHTML=`<h2 class="title">Guide du Bingo-kai</h2>
      <div class="grid cards2">
        <div class="card"><h3>🎰 Comment ça marche</h3><p>Le Bingo-kai se débloque au chapitre 2. Mets une pièce, tourne la manivelle : tu obtiens un objet ou un Yo-kai. Tu as droit à <b>une pièce gratuite par jour</b>.</p></div>
        <div class="card"><h3>🎯 Bien choisir sa pièce</h3><p>Chaque couleur favorise une tribu. Les pièces <b>spéciales, 5 étoiles et frisson</b> donnent les Yo-kai les plus rares, dont plusieurs demandés pour Gorgouille.</p></div>
        <div class="card"><h3>💎 Les pièces précieuses</h3><p>Saphir, émeraude, rubis, topaze et diamant viennent de codes QR spéciaux et donnent les Nyan précieux (Saphinyan, Émeranyan…).</p></div>
      </div>
      <div id="coinList"></div>`;
    COINS.forEach(([k,label,tribe])=>{
      const list=YOKAI.filter(y=>coinsOf(y).some(c=>c===k));
      if(!list.length) return;
      const ok=list.filter(y=>owned.has(y.no)).length;
      const d=el("details","chapter");
      d.innerHTML=`<summary><span class="num">${list.length}</span><span class="ch-title">${label} <span class="muted">· ${tribe}</span></span><span class="ch-prog">${ok}/${list.length} amis</span></summary>`;
      const g=el("div","grid yokai ch-body");list.forEach(y=>g.append(yokaiCard(y)));
      d.append(g);$("#coinList").append(d);
    });
  }

  /* ---------- 3. EQUIPES RECOMMANDEES ---------- */
  const TEAMS = [
    {t:"🌱 Début de partie (chapitres 1 à 4)",ids:["Jibanyan","Cadin","Tattletell","Hungramps","Walkappa","Baku"],
     d:"Jibanyan est ton meilleur attaquant au début. Granpapéti soigne, Toutouïe et Cigalopin complètent. Recrute un maximum de Yo-kai de rang E et D dans les Hauts de Granval."},
    {t:"🌿 Milieu de partie (chapitres 5 à 8)",ids:["Jibanyan","Komasan","Walkappa","Mirapo","Betterfly","Robonyan"],
     d:"Hyprapillon soigne toute l'équipe, Robonyan (Pièce de jeu) encaisse. Commence à jouer les bonus de tribu : 2 ou 3 Mignons côte à côte, par exemple."},
    {t:"🌳 Fin de l'histoire (chapitres 9 à 11)",ids:["Draggie","Blizzaria","Komasan","Castelius I","Betterfly","Jibanyan"],
     d:"Prévois au moins un soigneur et un Costaud solide. Les boss frappent fort : fais tourner la roue souvent pour protéger les Yo-kai blessés."},
    {t:"🔥 Après-jeu / Limbes éternelles",ids:["Venoct","Kyubi","Shogunyan","Auntie Heart","Castelius Max","Dragon Lord"],
     d:"Équipe de rang S. Tata Câlin pour les soins, Castelius MAX pour encaisser, et des attaquants massifs. Monte-les au-delà du niveau 60 avant les derniers cercles."},
    {t:"🛡️ Équipe « tribu Costaud » (anti-boss)",ids:["Dromp","Castelius Max","Goldenyan","Robonyan","Hornaplenty","Bruff"],
     d:"Le bonus Costaud augmente la défense : idéal pour survivre aux Animaximums des boss. À compléter avec des objets de soin."},
    {t:"💚 Équipe « soin infini »",ids:["Auntie Heart","Elder Bloom","Betterfly","Mama Aura","Venoct","Kyubi"],
     d:"Trois Bienveillants à l'arrière pour soigner en continu, et deux gros attaquants devant. Très efficace dans les longs combats."}
  ];
  const TIER = [
    ["S","Octorgone, Kyubi, Shogunyan, Tata Câlin, Camaïeul, Sire Dragon, Castelius MAX, Misterre"],
    ["A","Blizzaria, Zerberker, Tengu, Gorgouille, Komashura, Hyprapillon, Oronyan, Barakabo"],
    ["B","Robonyan, Jibanyan, Komaous, Dracounet, Castelius I, Frérosse, Vexturgeon"],
    ["C","Komasan, Kappacap, Télémir, Granpapéti, Baku, Toutouïe"]
  ];
  function renderEquipes(){
    const p=$("#equipes");
    p.innerHTML=`<h2 class="title">Équipes recommandées</h2>
      <p class="muted">Ce sont des suggestions : n'importe quelle équipe bien montée peut finir le jeu. Clique sur un Yo-kai pour voir où le trouver.</p>
      <div class="grid cards2" id="teamCards"></div>
      <h2 class="title">Classement des Yo-kai les plus utiles</h2>
      <p class="muted">Avis de joueurs, surtout pour l'après-jeu. Tes chouchous peuvent très bien faire l'affaire !</p>
      <div id="tierList"></div>
      <h2 class="title">Construire une bonne équipe</h2>
      <div class="grid cards2">
        <div class="card"><h3>1️⃣ Les 3 rôles</h3><p>Un <b>attaquant</b> (Vaillant), un <b>soigneur</b> (Bienveillant) et un <b>tank</b> (Costaud) sur la partie active : c'est la base qui marche partout.</p></div>
        <div class="card"><h3>2️⃣ Les bonus de tribu</h3><p>Place 2 ou 3 Yo-kai de la même tribu côte à côte. Pense aussi à la partie inactive : au moment de tourner la roue, les bonus se recalculent.</p></div>
        <div class="card"><h3>3️⃣ Les éléments</h3><p>Contre un boss, regarde son élément : un Yo-kai de foudre contre un boss aquatique, par exemple, fait la différence.</p></div>
        <div class="card"><h3>4️⃣ La roue est ton arme</h3><p>Un Yo-kai à moitié mort ou envoûté ? Tourne la roue ! Ceux de l'arrière récupèrent un peu et peuvent être purifiés.</p></div>
      </div>`;
    TEAMS.forEach(T=>{
      const c=el("div","card",`<h3>${T.t}</h3><div class="team"></div><p>${T.d}</p>`);
      T.ids.forEach(en=>{const y=byEn[en];if(!y)return;
        const m=el("span","mini"+(owned.has(y.no)?" have":""),`${TRIBES[y.t].icon} ${esc(y.fr)}`);
        m.style.setProperty("--tc",TRIBES[y.t].color);m.onclick=()=>openYokai(y);c.querySelector(".team").append(m)});
      $("#teamCards").append(c);
    });
    TIER.forEach(([r,names])=>$("#tierList").append(el("div","tier",`<span class="rank rank-${r==="S"?"S":r==="A"?"A":r==="B"?"B":"C"} big">${r}</span><span>${names}</span>`)));
  }

  /* ---------- 4. CHECKLIST 100% ---------- */
  let goals=new Set(store.get("ykw1_goals",[]));
  const GOALS = [
    ["Histoire",["Terminer le chapitre 11 et voir la scène post-générique","Obtenir la montre de rang S","Débloquer les téléportations Télémir","Avoir le vélo"]],
    ["Médallium",["Être ami avec tous les Yo-kai de rang E à C","Obtenir tous les Yo-kai de rang S","Obtenir les 5 Nyan précieux (QR codes)","Obtenir Pandanoko (StreetPass)","Obtenir Maltesse (leviers des égouts)","Obtenir Cocpille (20 offrandes)"]],
    ["Légendaires",["Shogunyan","Komashura","Cabotin","Camaïeul","Gorgouille"]],
    ["Boss & défis",["Battre Duwheel","Battre Chirpster (banquet des Yo-kai)","Battre Gargaros pendant la Terr'heure","Battre Ogralus","Battre Orcanos"]],
    ["Limbes éternelles",["Cercle 1 : Eyedra","Cercle 2 : Hoggles","Cercle 3 : Styx Mk.VI","Cercle 4 : Clipso","Cercle 5 : Dr. Nogut","Cercle 6 : Spooklunk","Cercle 7 : Squisker","Cercle 8 : Wobblewok"]],
    ["Activités",["Finir toutes les requêtes des habitants","Compléter la collection d'insectes","Compléter la collection de poissons","Ouvrir tous les cadenas de couleur","Trouver tous les coffres des donjons"]]
  ];
  function renderChecklist(){
    const p=$("#checklist");
    const total=GOALS.reduce((n,g)=>n+g[1].length,0);
    p.innerHTML=`<h2 class="title">Checklist du 100 %</h2>
      <p class="muted">Tout ce qu'il faut faire pour finir le jeu à fond. <b>${goals.size}/${total}</b> objectifs cochés (sauvegardé).</p>
      <div class="bar big-bar"><div style="width:${goals.size/total*100}%"></div></div>
      <div class="grid cards2" id="goalCards"></div>`;
    GOALS.forEach(([cat,items],gi)=>{
      const c=el("div","card",`<h3>${cat}</h3>`);const ul=el("ul","steps");
      items.forEach((it,ii)=>{const k=gi+"-"+ii;const li=el("li",goals.has(k)?"checked":"");
        const cb=el("input");cb.type="checkbox";cb.checked=goals.has(k);
        cb.onchange=()=>{cb.checked?goals.add(k):goals.delete(k);store.set("ykw1_goals",[...goals]);renderChecklist()};
        li.append(cb,el("span","",it));ul.append(li)});
      c.append(ul);$("#goalCards").append(c);
    });
  }

  /* ---------- 5. MA PROGRESSION ---------- */
  function renderStats(){
    const p=$("#stats");
    const real=YOKAI.filter(y=>y.t!=="X");
    p.innerHTML=`<h2 class="title">Ma progression</h2>
      <p class="muted">Calculé automatiquement à partir des Yo-kai cochés dans le Médallium.</p>
      <div class="grid cards">
        <div class="card stat"><span>${owned.size}</span>Yo-kai amis</div>
        <div class="card stat"><span>${Math.round(owned.size/245*100)}%</span>du Médallium</div>
        <div class="card stat"><span>${real.filter(y=>y.rank==="S"&&owned.has(y.no)).length}</span>Yo-kai de rang S</div>
        <div class="card stat"><span>${LEGENDS.filter(L=>owned.has(byEn[L.en].no)).length}/5</span>légendaires</div>
      </div>
      <h2 class="title">Par tribu</h2><div class="card" id="statTribe"></div>
      <h2 class="title">Par rang</h2><div class="card" id="statRank"></div>
      <h2 class="title">Prochains Yo-kai faciles à obtenir</h2>
      <p class="muted">Des Yo-kai de rang E ou D qu'il te manque encore.</p>
      <div class="grid yokai" id="nextEasy"></div>`;
    const line=(label,ok,tot,color)=>`<div class="sline"><span>${label}</span><div class="bar"><div style="width:${ok/tot*100}%;background:${color}"></div></div><b>${ok}/${tot}</b></div>`;
    Object.entries(TRIBES).filter(([k])=>k!=="X").forEach(([k,t])=>{
      const l=real.filter(y=>y.t===k);$("#statTribe").insertAdjacentHTML("beforeend",line(t.icon+" "+t.name,l.filter(y=>owned.has(y.no)).length,l.length,t.color))});
    ["E","D","C","B","A","S"].forEach(r=>{
      const l=real.filter(y=>y.rank===r);$("#statRank").insertAdjacentHTML("beforeend",line("Rang "+r,l.filter(y=>owned.has(y.no)).length,l.length,"var(--red)"))});
    real.filter(y=>(y.rank==="E"||y.rank==="D")&&!owned.has(y.no)).slice(0,12).forEach(y=>$("#nextEasy").append(yokaiCard(y)));
  }

  /* ---------- 6. LEXIQUE ---------- */
  const LEX = [
    ["Animaximum","Soultimate","Super-attaque d'un Yo-kai quand sa jauge d'âme est pleine."],
    ["Médallium","Medallium","L'encyclopédie de tous les Yo-kai rencontrés et amis."],
    ["Bingo-kai","Crank-a-kai","La machine à pièces qui donne objets et Yo-kai."],
    ["Terr'heure","Terror Time","Moment de nuit où un Oni te poursuit dans la ville rouge."],
    ["Limbes éternelles","Infinite Inferno","Le grand donjon d'après-jeu en 8 cercles."],
    ["Au Phil du temps","Timers & More","La boutique de l'horloger qui améliore ta montre."],
    ["Granval","Springdale","La ville où se passe le jeu."],
    ["Les Hauts de Granval","Uptown Springdale","Ton quartier."],
    ["Coteau fleuri","Blossom Heights","Le quartier traditionnel au nord."],
    ["Quartier des boutiques","Shopper's Row","Les rues commerçantes."],
    ["Centre-ville","Downtown Springdale","Gare, bureaux, chantier, bord de mer."],
    ["La Corniche","Breezy Hills","Le quartier chic du musée."],
    ["Mont Sylvestre","Mount Wildwood","La montagne de l'Arbre sacré."],
    ["Envoûtement","Inspirit","Effet qu'un Yo-kai applique à un autre (bonus ou malus)."],
    ["Purifier","Purify","Retirer un envoûtement négatif à un Yo-kai à l'arrière de la roue."],
    ["Épingle","Target pin","Marqueur pour forcer tes Yo-kai à viser une cible ou un point faible."],
    ["Roue","Wheel","Le cercle de 6 Yo-kai qu'on fait tourner en combat."],
    ["Tribu","Tribe","La famille d'un Yo-kai (8 au total)."],
    ["Nyan précieux","Gemnyans","Saphinyan, Émeranyan, Rubinyan, Topanyan, Diamanyan."],
    ["Pièce frisson","Excitement Coin","Pièce du Bingo-kai pour des Yo-kai rares variés."]
  ];
  const ELEMENTS = [
    ["🔥 Feu","Attaques brûlantes. Efficace contre les Yo-kai sensibles au feu."],["💧 Eau","Inonde l'adversaire. Souvent chez les Yo-kai aquatiques."],
    ["⚡ Foudre","Très utile contre les boss aquatiques comme SV Snaggerjag."],["🪨 Terre","Attaques lourdes, fréquentes chez les Costauds."],
    ["❄️ Glace","Gèle l'ennemi. Blizzaria en est la reine."],["🌪️ Vent","Attaques tranchantes et rapides."],
    ["🌀 Absorption","Vole des PV à l'adversaire."],["💚 Restauration","Soigne les alliés : l'élément des soigneurs."]
  ];
  function renderLexique(){
    const p=$("#lexique");
    p.innerHTML=`<h2 class="title">Lexique français / anglais</h2>
      <p class="muted">Pratique pour suivre une vidéo ou un guide en anglais.</p>
      <input id="lexSearch" type="search" placeholder="Chercher un mot…" class="lex-search">
      <div class="table-wrap"><table><thead><tr><th>Français</th><th>Anglais</th><th>Explication</th></tr></thead><tbody id="lexBody"></tbody></table></div>
      <h2 class="title">Les éléments (attributs)</h2>
      <div class="grid cards2">${ELEMENTS.map(([n,d])=>`<div class="card"><h3>${n}</h3><p>${d}</p></div>`).join("")}</div>`;
    const fill=()=>{const q=norm($("#lexSearch").value);
      $("#lexBody").innerHTML=LEX.filter(r=>!q||norm(r.join(" ")).includes(q)).map(([f,e,d])=>`<tr><td><b>${f}</b></td><td>${e}</td><td>${d}</td></tr>`).join("")};
    $("#lexSearch").oninput=fill;fill();
  }

  /* ---------- 7. FAQ ---------- */
  const FAQ = [
    ["Un Yo-kai ne veut jamais devenir mon ami, que faire ?","Donne-lui sa nourriture préférée pendant le combat, gagne vite et réessaie : c'est en partie du hasard. Les Yo-kai de rang élevé sont plus durs à convaincre."],
    ["Je ne trouve pas un Yo-kai à l'endroit indiqué.","Vérifie le moment : jour, nuit ou pluie. Dors dans ton lit pour passer de l'un à l'autre. Certains n'apparaissent aussi qu'avec le bon rang de montre."],
    ["Comment avoir Kyubi ?","Sois ami avec Zerberker, Misterre et Tengu (obtenus via le défi du rang S et des quêtes), puis cherche-le sur le toit de l'école ou au sanctuaire du Mont Sylvestre."],
    ["Où est le temple pour les fusions ?","Au Coteau fleuri. Les fusions se débloquent après le chapitre 4 avec la quête de l'horloger."],
    ["Comment entrer dans les Limbes éternelles ?","Après la fin du jeu : parle au vieil homme puis à Mme Stone à La Corniche, prends la clé, et va à l'ouest du temple du Coteau fleuri jusqu'à la cabane."],
    ["Je me fais attraper pendant la Terr'heure.","Utilise la loupe pour repérer les Yo-kai qui bloquent le passage, cache-toi derrière les obstacles et ne ramasse les trésors que s'ils sont sur ton chemin."],
    ["Mon Yo-kai est envoûté et ne sert plus à rien.","Tourne la roue pour le mettre à l'arrière, puis appuie sur Purifier et réussis le mini-jeu."],
    ["Comment monter mes Yo-kai plus vite ?","Garde-les dans les 3 places actives, utilise les EXPorbes, fais les requêtes et va combattre dans les zones de haut niveau (Monde des Yo-kai, Limbes)."],
    ["Le Médallium affiche « ??? » sur une page de légendaire.","C'est normal : les Yo-kai demandés n'apparaissent qu'une fois que tu les as rencontrés. Complète le Médallium et la liste se dévoilera."],
    ["Je n'arrive pas à avoir Pandanoko.","Il demande une rencontre StreetPass (Auberge des voyageurs, porte rouge). Sans StreetPass, c'est très difficile à obtenir."]
  ];
  function renderFaq(){
    $("#faq").innerHTML=`<h2 class="title">Questions fréquentes</h2>`+FAQ.map(([q,a])=>
      `<details class="chapter"><summary><span class="num">?</span><span class="ch-title">${q}</span></summary><div class="ch-body"><p>${a}</p></div></details>`).join("");
  }

  /* ---------- branchement aux onglets ---------- */
  const RENDER = {lieux:renderLieux,bingo:renderBingo,equipes:renderEquipes,checklist:renderChecklist,stats:renderStats,lexique:renderLexique,faq:renderFaq};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen = openTab;
  openTab = function(id){ oldOpen(id); if(RENDER[id]) RENDER[id](); };
})();


/* =================================================================
   AJOUT 2 : 7 NOUVELLES SECTIONS (à coller tout à la fin de script.js,
   APRÈS le premier ajout)
================================================================= */
(function(){
  const NEW_TABS = [
    ["planning","🧭 Que faire maintenant ?"],["chasse","⭐ Ma liste de chasse"],["monequipe","🛠️ Mon équipe"],
    ["compare","⚖️ Comparateur"],["familles","🧬 Familles"],["index","🔤 Index A-Z"],["donnees","💾 Mes notes & sauvegarde"]
  ];
  const tabsBar=$("#tabs"), mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{
    const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);
    const s=el("section","panel");s.id=id;mainEl.append(s);
  });

  let wish=new Set(store.get("ykw1_wish",[]));
  const saveWish=()=>store.set("ykw1_wish",[...wish]);
  const RANKS=["E","D","C","B","A","S"];
  const isItem=s=>/^[^A-Za-z0-9]/.test(s);
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const options=(list,sel)=>`<option value="">— choisir —</option>`+list.map(y=>`<option value="${y.no}" ${+sel===y.no?"selected":""}>${esc(y.fr)} (${TRIBES[y.t].name}, ${y.rank})</option>`).join("");

  /* ---------- étoile « liste de chasse » dans chaque fiche ---------- */
  const oldOpenYokai=openYokai;
  openYokai=function(y){
    oldOpenYokai(y);
    if(y.t==="X") return;
    const b=el("button","ghost",wish.has(y.no)?"⭐ Dans ma liste de chasse (retirer)":"☆ Ajouter à ma liste de chasse");
    b.style.marginLeft="8px";
    b.onclick=()=>{wish.has(y.no)?wish.delete(y.no):wish.add(y.no);saveWish();openYokai(y)};
    $("#modalContent").append(b);
  };

  /* ---------- 1. QUE FAIRE MAINTENANT ? ---------- */
  const STAGES=[
    {label:"Chapitres 1 à 3",rank:"E",post:false,fus:false,todo:["Recrute un maximum de Yo-kai de rang E dans les Hauts de Granval et le Coteau fleuri.","Visite les arbres, buissons, distributeurs et poubelles à chaque passage : les Yo-kai changent de jour et de nuit.","Achète un peu de chaque nourriture à la supérette pour tester les préférences.","Utilise ta pièce gratuite du Bingo-kai chaque jour dès le chapitre 2."]},
    {label:"Chapitres 4 à 6",rank:"D",post:false,fus:true,todo:["Ta montre voit maintenant les rangs D : refais le tour des quartiers.","Les fusions sont débloquées au temple du Coteau fleuri : regarde l'onglet Évolutions & fusions.","Gère l'Auberge des voyageurs et commence les requêtes des habitants.","Pêche avec la canne à pêche obtenue au chapitre 5."]},
    {label:"Chapitre 7",rank:"C",post:false,fus:true,todo:["Rang C : ouvre les cadenas de rang C que tu avais repérés.","Profite du vélo pour faire de longs trajets de chasse.","Explore le chantier du centre-ville de nuit."]},
    {label:"Chapitres 8 et 9",rank:"B",post:false,fus:true,todo:["Rang B : le Musée lac des Coloquintes la nuit est plein de Yo-kai rares.","Débloque les téléportations Télémir pour gagner du temps.","Monte ton équipe vers le niveau 30-40 avant l'école de nuit."]},
    {label:"Chapitres 10 et 11",rank:"A",post:false,fus:true,todo:["Rang A : l'hôpital abandonné cache des Yo-kai de rang A.","Fais beaucoup de requêtes et de combats : les portes du chapitre 11 l'exigent.","Prépare un soigneur et un tank pour McKraken."]},
    {label:"Après-jeu",rank:"S",post:true,fus:true,todo:["Fais le défi du rang S auprès de l'horloger.","Attaque les Limbes éternelles cercle par cercle.","Complète les pages des légendaires (onglet Légendaires).","Vise les Yo-kai de rang S du Bingo-kai pour Gorgouille."]}
  ];
  const POST_ONLY=["limbes","monde des yo-kai","montagne des menteurs","col de la faim","legendaire","rang s","qr code"];
  function availableAt(st){
    const max=RANKS.indexOf(st.rank);
    return realYokai.filter(y=>{
      const n=norm(y.loc);
      if(RANKS.indexOf(y.rank)>max) return false;
      if(!st.post&&POST_ONLY.some(k=>n.includes(k))&&!/(les hauts|coteau|centre-ville|corniche|mont sylvestre|quartier|egouts)/.test(n.split(";")[0])) return false;
      if(!st.fus&&/^(fusion|evolution)/.test(n)) return false;
      return true;
    });
  }
  function renderPlanning(){
    const p=$("#planning");const si=+(store.get("ykw1_stage",0));const st=STAGES[si];
    const list=availableAt(st), miss=list.filter(y=>!owned.has(y.no));
    p.innerHTML=`<h2 class="title">Que faire maintenant ?</h2>
      <p class="muted">Choisis où tu en es dans l'histoire : le guide te dit quoi faire et quels Yo-kai tu peux déjà aller chercher (selon le rang de ta montre).</p>
      <div class="chips" id="stageChips"></div>
      <div class="grid cards2" style="margin-top:14px">
        <div class="card"><h3>⌚ Ta montre : rang ${st.rank}</h3><p>Tu peux voir les Yo-kai jusqu'au rang <b>${st.rank}</b>.</p>
          <p><b>${list.length-miss.length}</b> / ${list.length} Yo-kai accessibles déjà dans ton Médallium.</p>
          <div class="bar big-bar"><div style="width:${list.length?(list.length-miss.length)/list.length*100:0}%"></div></div></div>
        <div class="card"><h3>📝 Objectifs du moment</h3><ul>${st.todo.map(t=>`<li>${t}</li>`).join("")}</ul></div>
      </div>
      <h2 class="title">À aller chercher (${miss.length})</h2>
      <div class="grid yokai" id="planGrid"></div>`;
    STAGES.forEach((s,i)=>{const c=el("button","chip"+(i===si?" chip-on":""),s.label);c.onclick=()=>{store.set("ykw1_stage",i);renderPlanning()};$("#stageChips").append(c)});
    miss.sort((a,b)=>RANKS.indexOf(a.rank)-RANKS.indexOf(b.rank)).forEach(y=>$("#planGrid").append(yokaiCard(y)));
    if(!miss.length) $("#planGrid").append(el("p","muted","Bravo, tu as tout ce qui est accessible pour l'instant ! 🎉"));
  }

  /* ---------- 2. LISTE DE CHASSE ---------- */
  const ZONE_KEYS=[["Les Hauts de Granval","les hauts"],["Coteau fleuri","coteau fleuri"],["Quartier des boutiques","quartier des boutiques"],["Centre-ville","centre-ville"],["La Corniche","la corniche"],["Mont Sylvestre","mont sylvestre"],["Égouts","egouts"],["Monde des Yo-kai","monde des yo-kai"],["Limbes éternelles","limbes"],["Bingo-kai","piece"],["Fusion / évolution","fusion"]];
  function renderChasse(){
    const p=$("#chasse");
    const list=[...wish].map(no=>YOKAI.find(y=>y.no===no)).filter(Boolean);
    p.innerHTML=`<h2 class="title">Ma liste de chasse</h2>
      <p class="muted">Ouvre la fiche d'un Yo-kai (dans n'importe quel onglet) et clique sur <b>☆ Ajouter à ma liste de chasse</b>. Ici, ta liste est rangée par lieu et par moment pour préparer ta tournée.</p>
      <div class="chips"><button class="chip" id="wishClean">🧹 Retirer ceux déjà obtenus</button><button class="chip" id="wishClear">🗑️ Vider la liste</button></div>
      <div id="huntList"></div>`;
    $("#wishClean").onclick=()=>{wish=new Set([...wish].filter(n=>!owned.has(n)));saveWish();renderChasse()};
    $("#wishClear").onclick=()=>{if(confirm("Vider ta liste de chasse ?")){wish.clear();saveWish();renderChasse()}};
    if(!list.length){$("#huntList").append(el("div","card","<p>Ta liste est vide pour l'instant. Ajoute des Yo-kai depuis leur fiche ⭐</p>"));return}
    ["jour","nuit","pluie",""].forEach(m=>{
      const ml=list.filter(y=>m?norm(y.loc).includes(m):!/(jour|nuit|pluie)/.test(norm(y.loc)));
      if(!ml.length) return;
      $("#huntList").append(el("h3","hunt-title",{jour:"☀️ À chercher le jour",nuit:"🌙 À chercher la nuit",pluie:"🌧️ Quand il pleut","":"🕒 N'importe quand"}[m]));
      ZONE_KEYS.forEach(([z,k])=>{
        const zl=ml.filter(y=>norm(y.loc).includes(k));if(!zl.length)return;
        const box=el("div","card hunt-zone",`<b>📍 ${z}</b>`);const g=el("div","grid yokai");zl.forEach(y=>g.append(yokaiCard(y)));box.append(g);$("#huntList").append(box);
      });
    });
  }

  /* ---------- 3. MON ÉQUIPE ---------- */
  function renderEquipe(){
    const p=$("#monequipe");let team=store.get("ykw1_team",["","","","","",""]);
    const pool=owned.size?realYokai.filter(y=>owned.has(y.no)):realYokai;
    const ys=team.map(n=>YOKAI.find(y=>y.no===+n));
    const active=ys.slice(0,3).filter(Boolean);
    const count={};active.forEach(y=>count[y.t]=(count[y.t]||0)+1);
    const bonus=Object.entries(count).filter(([,n])=>n>=2);
    const foods=[...new Set(ys.filter(Boolean).map(y=>y.food))];
    p.innerHTML=`<h2 class="title">Mon équipe actuelle</h2>
      <p class="muted">Compose ta roue de 6 Yo-kai ${owned.size?"(parmi tes amis cochés)":"(coche tes amis dans le Médallium pour filtrer la liste)"}. Les places 1 à 3 sont la partie active.</p>
      <div class="wheel" id="wheel"></div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>🛡️ Bonus de tribu actifs</h3>${bonus.length?bonus.map(([t,n])=>`<p>${TRIBES[t].icon} <b>${TRIBES[t].name} ×${n}</b> : ${TRIBES[t].bonus}</p>`).join(""):"<p class='muted'>Aucun : place 2 ou 3 Yo-kai de la même tribu en places 1 à 3.</p>"}</div>
        <div class="card"><h3>🧩 Analyse</h3>${analyse(ys)}</div>
        <div class="card"><h3>🛒 Nourritures à acheter</h3><p>${foods.length?foods.map(f=>FOODS[f]).join(" · "):"—"}</p><p class="muted">Pour remonter leur moral et leur jauge d'âme en combat.</p></div>
      </div>`;
    ys.forEach((y,i)=>{
      const slot=el("div","slot"+(i<3?" active":""),`<span class="slot-n">${i+1}${i<3?" ⚔️":" 💤"}</span>`);
      if(y){slot.style.setProperty("--tc",TRIBES[y.t].color);slot.insertAdjacentHTML("beforeend",`<b>${TRIBES[y.t].icon} ${esc(y.fr)}</b><span class="rank rank-${y.rank}">${y.rank}</span>`)}
      const s=el("select","",options(pool,team[i]));s.onchange=()=>{team[i]=s.value;store.set("ykw1_team",team);renderEquipe()};
      slot.append(s);$("#wheel").append(slot);
    });
  }
  function analyse(ys){
    const l=ys.filter(Boolean);if(!l.length)return"<p class='muted'>Choisis des Yo-kai pour voir l'analyse.</p>";
    const has=t=>l.some(y=>y.t===t);const out=[];
    out.push(has("B")?"✔ Tu as un soigneur (Bienveillant).":"⚠️ Pas de Bienveillant : pense à un soigneur pour les boss.");
    out.push(has("C")?"✔ Tu as un tank (Costaud).":"⚠️ Pas de Costaud : ton équipe risque de tomber vite.");
    out.push(has("V")||has("I")?"✔ Tu as de quoi frapper fort.":"⚠️ Peu d'attaquants : ajoute un Vaillant ou un Insaisissable.");
    const avg=l.reduce((n,y)=>n+RANKS.indexOf(y.rank),0)/l.length;out.push(`Rang moyen de l'équipe : <b>${RANKS[Math.round(avg)]}</b>`);
    if(l.length<6)out.push(`Il te reste ${6-l.length} place(s) libre(s).`);
    return out.map(t=>`<p>${t}</p>`).join("");
  }

  /* ---------- 4. COMPARATEUR ---------- */
  function renderCompare(){
    const p=$("#compare");let sel=store.get("ykw1_cmp",["","",""]);
    const ys=sel.map(n=>YOKAI.find(y=>y.no===+n));
    const legFor=y=>LEGENDS.filter(L=>L.req&&L.req.includes(y.en)).map(L=>byEn[L.en].fr).join(", ")||"—";
    const evo=y=>{const e=EVOS.find(e=>e[0]===y.en||e[2]===y.en);return e?`${frOf(e[0])} → niv. ${e[1]} → ${frOf(e[2])}`:"—"};
    const fus=y=>FUSIONS.filter(f=>f.includes(y.en)).map(f=>`${frOf(f[0])} + ${frOf(f[1])} = ${frOf(f[2])}`).join("<br>")||"—";
    const rows=[["Tribu",y=>`${TRIBES[y.t].icon} ${TRIBES[y.t].name}`],["Rang",y=>`<span class="rank rank-${y.rank}">${y.rank}</span>`],["Nourriture",y=>FOODS[y.food]],
      ["Bonus de tribu",y=>TRIBES[y.t].bonus],["Où le trouver",y=>esc(y.loc)],["Évolution",evo],["Fusions",fus],["Requis pour un légendaire",legFor],["Dans mon Médallium",y=>owned.has(y.no)?"✔ Oui":"✘ Non"]];
    p.innerHTML=`<h2 class="title">Comparateur de Yo-kai</h2>
      <p class="muted">Compare jusqu'à 3 Yo-kai pour choisir lequel monter ou chercher en priorité.</p>
      <div class="filters" id="cmpSel"></div>
      <div class="table-wrap"><table><thead><tr><th></th>${ys.map(y=>`<th>${y?esc(y.fr):"—"}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([l,f])=>`<tr><td><b>${l}</b></td>${ys.map(y=>`<td>${y?f(y):""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    sel.forEach((v,i)=>{const s=el("select","",options(realYokai,v));s.onchange=()=>{sel[i]=s.value;store.set("ykw1_cmp",sel);renderCompare()};$("#cmpSel").append(s)});
  }

  /* ---------- 5. FAMILLES ---------- */
  function renderFamilles(){
    const parent={};const find=a=>(parent[a]??=a)===a?a:(parent[a]=find(parent[a]));const join=(a,b)=>{parent[find(a)]=find(b)};
    EVOS.forEach(([a,,b])=>join(a,b));
    FUSIONS.forEach(([a,b,r])=>{join(a,r);if(!isItem(b))join(b,r)});
    const groups={};Object.keys(parent).forEach(k=>{(groups[find(k)]??=[]).push(k)});
    const fams=Object.values(groups).sort((a,b)=>b.length-a.length);
    const p=$("#familles");
    p.innerHTML=`<h2 class="title">Familles de Yo-kai</h2>
      <p class="muted">Tous les Yo-kai liés entre eux par une évolution ou une fusion, regroupés en familles. Pratique pour savoir qui garder avant de fusionner !</p>
      <div class="grid cards2" id="famCards"></div>
      <h2 class="title">Les familles de chats « -nyan »</h2><div class="grid yokai" id="nyanGrid"></div>`;
    fams.forEach(f=>{
      const recipes=[...EVOS.filter(e=>f.includes(e[0])).map(e=>`${lnkFr(e[0])} <span class="op">→ niv. ${e[1]} →</span> ${lnkFr(e[2])}`),
        ...FUSIONS.filter(x=>f.includes(x[2])).map(x=>`${lnkFr(x[0])} <span class="op">+</span> ${isItem(x[1])?x[1]:lnkFr(x[1])} <span class="op">=</span> <b>${lnkFr(x[2])}</b>`)];
      const have=f.filter(en=>byEn[en]&&owned.has(byEn[en].no)).length;
      $("#famCards").append(el("div","card fam",`<h3>Famille ${esc(frOf(f[0]))} <span class="muted">(${have}/${f.length})</span></h3>${recipes.map(r=>`<p>${r}</p>`).join("")}`));
    });
    realYokai.filter(y=>/nyan/i.test(y.fr)||/nyan/i.test(y.en)).forEach(y=>$("#nyanGrid").append(yokaiCard(y)));
  }
  const lnkFr=en=>{const y=byEn[en];return y?`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`:esc(en)};

  /* ---------- 6. INDEX A-Z ---------- */
  function renderIndex(){
    const p=$("#index");
    const sorted=[...YOKAI].sort((a,b)=>norm(a.fr).localeCompare(norm(b.fr)));
    const letters=[...new Set(sorted.map(y=>norm(y.fr)[0].toUpperCase()))];
    p.innerHTML=`<h2 class="title">Index alphabétique</h2>
      <p class="muted">Les 245 Yo-kai et boss par ordre alphabétique. Clique sur une lettre pour y aller, puis sur un nom pour ouvrir sa fiche.</p>
      <div class="letters">${letters.map(l=>`<a href="#idx-${l}">${l}</a>`).join("")}</div><div id="idxList"></div>`;
    letters.forEach(l=>{
      const box=el("div","card idx-block",`<h3 id="idx-${l}">${l}</h3>`);const ul=el("div","idx-names");
      sorted.filter(y=>norm(y.fr)[0].toUpperCase()===l).forEach(y=>ul.insertAdjacentHTML("beforeend",
        `<span class="lnk idx-item ${owned.has(y.no)?"have":""}" data-no="${y.no}">${TRIBES[y.t].icon} ${esc(y.fr)} <small>#${y.no}</small></span>`));
      box.append(ul);$("#idxList").append(box);
    });
    p.querySelectorAll(".letters a").forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView({behavior:"smooth",block:"center"})});
  }

  /* ---------- 7. NOTES & SAUVEGARDE ---------- */
  function renderDonnees(){
    const p=$("#donnees");const notes=store.get("ykw1_notes",{});
    p.innerHTML=`<h2 class="title">Mon journal de partie</h2>
      <p class="muted">Écris tes notes : où tu as vu un Yo-kai rare, tes objectifs, ce que tu dois acheter… Tout est enregistré automatiquement.</p>
      <div class="grid cards2">
        <div class="card"><h3>🎯 Objectif du moment</h3><textarea class="note-area small-area" data-k="goal" placeholder="Ex : obtenir Kyubi avant samedi">${esc(notes.goal||"")}</textarea></div>
        <div class="card"><h3>👀 Yo-kai rares repérés</h3><textarea class="note-area small-area" data-k="seen" placeholder="Ex : Siro devant l'école, nuit de pluie">${esc(notes.seen||"")}</textarea></div>
      </div>
      <div class="card" style="margin-top:16px"><h3>📓 Journal</h3><textarea class="note-area" data-k="journal" placeholder="Raconte ta partie, chapitre par chapitre…">${esc(notes.journal||"")}</textarea><p class="muted" id="saveInfo"></p></div>
      <h2 class="title">Sauvegarder ma progression</h2>
      <p class="muted">Ta progression est rangée dans ce navigateur. Pour la garder en sécurité ou la passer sur un autre appareil, copie ton code de sauvegarde et colle-le ailleurs.</p>
      <div class="grid cards2">
        <div class="card"><h3>📤 Exporter</h3><textarea class="note-area small-area" id="exportBox" readonly></textarea><button class="ghost" id="copyBtn">📋 Copier le code</button></div>
        <div class="card"><h3>📥 Importer</h3><textarea class="note-area small-area" id="importBox" placeholder="Colle ici ton code de sauvegarde"></textarea><button class="ghost" id="importBtn">Charger ce code</button><p class="muted" id="importInfo"></p></div>
      </div>`;
    p.querySelectorAll("textarea[data-k]").forEach(t=>t.oninput=()=>{const n=store.get("ykw1_notes",{});n[t.dataset.k]=t.value;store.set("ykw1_notes",n);$("#saveInfo").textContent="✔ Enregistré à "+new Date().toLocaleTimeString("fr-FR")});
    const data={};Object.keys(localStorage).filter(k=>k.startsWith("ykw1_")).forEach(k=>data[k]=localStorage.getItem(k));
    $("#exportBox").value=btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    $("#copyBtn").onclick=()=>{$("#exportBox").select();navigator.clipboard?.writeText($("#exportBox").value);$("#copyBtn").textContent="✔ Copié !"};
    $("#importBtn").onclick=()=>{
      try{const d=JSON.parse(decodeURIComponent(escape(atob($("#importBox").value.trim()))));
        Object.entries(d).forEach(([k,v])=>{if(k.startsWith("ykw1_"))localStorage.setItem(k,v)});
        $("#importInfo").textContent="✔ Progression chargée ! La page va se recharger…";setTimeout(()=>location.reload(),900);
      }catch(e){$("#importInfo").textContent="✘ Ce code n'est pas valide."}
    };
  }

  /* ---------- branchement aux onglets ---------- */
  const RENDER={planning:renderPlanning,chasse:renderChasse,monequipe:renderEquipe,compare:renderCompare,familles:renderFamilles,index:renderIndex,donnees:renderDonnees};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;
  openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 3 : nouvelles sections + options du site
   (à coller tout à la fin de script.js, APRÈS l'ajout 2)
================================================================= */
(function(){
  const NEW_TABS=[["objets","🎒 Objets & boutiques"],["quotidien","📅 Chaque jour"],["chrono","🕰️ Chronologie de mes amis"],["imprimer","🖨️ Imprimer"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const localDay=d=>new Date(d).toLocaleDateString("sv-SE");
  const today=()=>localDay(Date.now());

  /* =========== BARRE D'OPTIONS : recherche globale, mode sombre, anti-spoiler =========== */
  const tools=el("div","toolbar",`
    <div class="gsearch"><input id="gSearch" type="search" placeholder="🔎 Rechercher dans tout le guide (Yo-kai, boss, chapitre, astuce…)"><div id="gResults" class="gresults"></div></div>
    <button class="tool-btn" id="darkBtn">🌙 Mode sombre</button>
    <button class="tool-btn" id="spoilBtn">🙈 Anti-spoiler : OFF</button>`);
  tabsBar.after(tools);

  // Mode sombre
  const applyDark=()=>{document.body.classList.toggle("dark",store.get("ykw1_dark",false));$("#darkBtn").textContent=store.get("ykw1_dark",false)?"☀️ Mode clair":"🌙 Mode sombre"};
  $("#darkBtn").onclick=()=>{store.set("ykw1_dark",!store.get("ykw1_dark",false));applyDark()};applyDark();

  // Anti-spoiler : floute boss, légendaires et intros de chapitres. Clic = révéler.
  const SPOIL_SEL=".box.boss, .boss-card, .legend-card, .ch-intro";
  const markSpoilers=()=>document.querySelectorAll(SPOIL_SEL).forEach(e=>e.classList.add("spoil"));
  const applySpoil=()=>{const on=store.get("ykw1_nospoil",false);document.body.classList.toggle("nospoil",on);$("#spoilBtn").textContent=on?"🙈 Anti-spoiler : ON":"🙈 Anti-spoiler : OFF";markSpoilers()};
  $("#spoilBtn").onclick=()=>{store.set("ykw1_nospoil",!store.get("ykw1_nospoil",false));document.querySelectorAll(".spoil.shown").forEach(e=>e.classList.remove("shown"));applySpoil()};
  document.addEventListener("click",e=>{const s=e.target.closest("body.nospoil .spoil:not(.shown)");if(s){e.preventDefault();e.stopPropagation();s.classList.add("shown")}},true);
  new MutationObserver(markSpoilers).observe(mainEl,{childList:true,subtree:true});
  applySpoil();

  // Recherche globale
  function gsearch(){
    const q=norm($("#gSearch").value.trim());const box=$("#gResults");box.innerHTML="";
    if(q.length<2){box.classList.remove("open");return}
    const res=[];
    realYokai.filter(y=>norm(y.fr+" "+y.en).includes(q)).slice(0,6).forEach(y=>res.push({ic:TRIBES[y.t].icon,t:y.fr,s:"Yo-kai · "+TRIBES[y.t].name+" · rang "+y.rank,go:()=>openYokai(y)}));
    document.querySelectorAll(".panel").forEach(p=>{
      const tabName=(document.querySelector(`.tabs button[data-tab="${p.id}"]`)||{}).textContent||"";
      p.querySelectorAll("h3, summary .ch-title, .steps li span, td:first-child").forEach(n=>{
        if(res.length>=16)return;const txt=n.textContent.trim();
        if(txt&&norm(txt).includes(q)&&!n.closest(".yk"))res.push({ic:"📄",t:txt.length>80?txt.slice(0,80)+"…":txt,s:tabName,go:()=>{openTab(p.id);setTimeout(()=>{
          const d=n.closest("details");if(d)d.open=true;n.scrollIntoView({behavior:"smooth",block:"center"});n.classList.add("flash");setTimeout(()=>n.classList.remove("flash"),1800)},350)}});
      });
    });
    if(!res.length)box.innerHTML=`<div class="gr muted">Aucun résultat</div>`;
    res.forEach(r=>{const d=el("div","gr",`<span>${r.ic}</span><div><b>${esc(r.t)}</b><small>${esc(r.s)}</small></div>`);d.onclick=()=>{box.classList.remove("open");$("#gSearch").value="";r.go()};box.append(d)});
    box.classList.add("open");
  }
  $("#gSearch").addEventListener("input",gsearch);
  document.addEventListener("click",e=>{if(!e.target.closest(".gsearch"))$("#gResults").classList.remove("open")});

  // Bouton retour en haut
  const up=el("button","to-top","⬆");up.title="Retour en haut";up.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});document.body.append(up);
  window.addEventListener("scroll",()=>up.classList.toggle("show",window.scrollY>600));

  /* =========== YO-KAI DU JOUR (sur l'accueil) =========== */
  const dayNum=Math.floor(Date.now()/864e5);const yod=realYokai[dayNum%realYokai.length];
  const yodBox=el("div","card yod",`<span class="yod-label">✨ Yo-kai du jour</span><h2>${TRIBES[yod.t].icon} ${esc(yod.fr)}</h2>
    <div class="tags"><span class="tag tribe" style="--tc:${TRIBES[yod.t].color}">${TRIBES[yod.t].name}</span><span class="rank rank-${yod.rank}">${yod.rank}</span><span class="tag">${FOODS[yod.food]}</span></div>
    <p>📍 ${esc(yod.loc)}</p><p class="muted">Un nouveau Yo-kai est mis en avant chaque jour. ${owned.has(yod.no)?"Tu l'as déjà ✔":"Tu ne l'as pas encore : bonne chasse !"}</p>
    <button class="ghost">Voir la fiche</button>`);
  yodBox.querySelector("button").onclick=()=>openYokai(yod);
  $("#accueil").prepend(yodBox);

  /* =========== CHRONOLOGIE : enregistre la date de chaque nouvel ami =========== */
  let dates=store.get("ykw1_dates",{});
  const oldToggle=toggleOwned;
  toggleOwned=function(no){
    const had=owned.has(no);oldToggle(no);
    if(!had)dates[no]=new Date().toISOString();else delete dates[no];
    store.set("ykw1_dates",dates);
  };

  function renderChrono(){
    const p=$("#chrono");
    const withDate=[...owned].filter(n=>dates[n]).sort((a,b)=>dates[b].localeCompare(dates[a]));
    const without=[...owned].filter(n=>!dates[n]);
    const byDay={};withDate.forEach(n=>{(byDay[localDay(dates[n])]??=[]).push(n)});
    const fmt=d=>new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    const best=Object.entries(byDay).sort((a,b)=>b[1].length-a[1].length)[0];
    p.innerHTML=`<h2 class="title">Chronologie de mes amis</h2>
      <p class="muted">Chaque Yo-kai que tu coches est daté automatiquement : voilà l'histoire de ton Médallium !</p>
      <div class="grid cards">
        <div class="card stat"><span>${withDate.length}</span>amis datés</div>
        <div class="card stat"><span>${Object.keys(byDay).length}</span>jours de chasse</div>
        <div class="card stat"><span>${best?best[1].length:0}</span>record en un jour</div>
        <div class="card stat"><span>${byDay[today()]?byDay[today()].length:0}</span>amis aujourd'hui</div>
      </div><div id="timeline" class="timeline"></div>`;
    if(!withDate.length&&!without.length){$("#timeline").append(el("div","card","<p>Coche des Yo-kai dans le Médallium pour commencer ta chronologie.</p>"));return}
    Object.entries(byDay).forEach(([d,nos])=>{
      const b=el("div","tl-day",`<div class="tl-dot"></div><h3>${fmt(d)} <span class="muted">· ${nos.length} ami${nos.length>1?"s":""}</span></h3>`);
      const g=el("div","tl-list");nos.forEach(n=>{const y=YOKAI.find(y=>y.no===n);
        g.insertAdjacentHTML("beforeend",`<span class="mini have lnk" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${TRIBES[y.t].icon} ${esc(y.fr)} <small>${new Date(dates[n]).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</small></span>`)});
      b.append(g);$("#timeline").append(b);
    });
    if(without.length){const b=el("div","tl-day",`<div class="tl-dot"></div><h3>Avant la chronologie <span class="muted">· ${without.length}</span></h3>`);
      b.append(el("div","tl-list",without.map(n=>{const y=YOKAI.find(y=>y.no===n);return`<span class="mini have lnk" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${esc(y.fr)}</span>`}).join("")));$("#timeline").append(b)}
  }

  /* =========== OBJETS & BOUTIQUES =========== */
  const SHOPS=[
    ["🏪 Tout pour tous (supérette)","La boutique de base : nourriture de toutes les catégories et objets de soin. Il y en a dans plusieurs quartiers."],
    ["🏤 Bureau de poste / Banque","Pour récupérer des objets, gérer ton argent et, à la banque, utiliser les codes QR qui donnent des pièces du Bingo-kai."],
    ["⛩️ Temple de la Voie","Au Coteau fleuri : fusions de Yo-kai (après le chapitre 4) et offrandes."],
    ["⌚ Au Phil du temps","La boutique de l'horloger : améliorations de la montre et défis de rang."],
    ["🛏️ Auberge des voyageurs","Que tu gères à partir du chapitre 4 : elle accueille des visiteurs grâce au StreetPass."],
    ["🎰 Bingo-kai","Devant la supérette : une pièce gratuite par jour, des Yo-kai et des objets à gagner."]
  ];
  const ITEM_CATS=[
    ["🍙 Nourriture","Chaque Yo-kai a une catégorie préférée (riz, pain, bonbons, lait, jus, hamburger, légumes, viande, fruits de mer, ramen, cuisine chinoise). En combat, elle augmente fortement les chances qu'un Yo-kai ennemi devienne ton ami. Donnée à un allié, elle remonte ses PV et sa jauge d'âme."],
    ["💊 Soins","Les objets de soin remontent les PV de tes Yo-kai. Garde-en toujours avant un boss : pendant que tu en donnes un, la roue continue de tourner."],
    ["📿 Équipements","Chaque Yo-kai peut porter un objet (bracelet, anneau, badge…) qui augmente une de ses statistiques. Équipe en priorité tes attaquants et ton tank."],
    ["🟢 EXPorbes","Des orbes d'expérience à donner à un Yo-kai pour le faire monter de niveau sans combattre. Parfait pour rattraper un nouveau venu."],
    ["🔮 Objets de fusion","Certains Yo-kai fusionnent avec un objet au lieu d'un deuxième Yo-kai (voir la liste ci-dessous). Ces objets s'obtiennent dans des coffres, des quêtes ou au Bingo-kai."],
    ["🗝️ Objets clés","Clés, documents, canne à pêche, filet… Ils servent à l'histoire et ne se vendent pas."]
  ];
  function renderObjets(){
    const items=FUSIONS.filter(f=>/^[^A-Za-z0-9]/.test(f[1]));
    $("#objets").innerHTML=`<h2 class="title">Les lieux utiles</h2><div class="grid cards2">${SHOPS.map(([n,d])=>`<div class="card"><h3>${n}</h3><p>${d}</p></div>`).join("")}</div>
      <h2 class="title">Les types d'objets</h2><div class="grid cards2">${ITEM_CATS.map(([n,d])=>`<div class="card"><h3>${n}</h3><p>${d}</p></div>`).join("")}</div>
      <h2 class="title">Objets de fusion</h2>
      <p class="muted">Ne les vends pas : chacun sert à créer un Yo-kai puissant.</p>
      <div class="table-wrap"><table><thead><tr><th>Objet</th><th>À fusionner avec</th><th>Donne</th><th>Rang</th></tr></thead><tbody>
      ${items.map(([a,o,r])=>`<tr><td><b>${o}</b></td><td><span class="lnk" data-no="${byEn[a].no}">${esc(byEn[a].fr)}</span></td><td><span class="lnk" data-no="${byEn[r].no}">${esc(byEn[r].fr)}</span></td><td><span class="rank rank-${byEn[r].rank}">${byEn[r].rank}</span></td></tr>`).join("")}
      </tbody></table></div>
      <h2 class="title">Nourriture : combien de Yo-kai l'adorent ?</h2>
      <p class="muted">Pour savoir quoi acheter en priorité.</p><div class="card" id="foodStats"></div>`;
    const counts=Object.keys(FOODS).filter(k=>k).map(k=>[k,realYokai.filter(y=>y.food===k).length]).sort((a,b)=>b[1]-a[1]);
    const max=counts[0][1];
    counts.forEach(([k,n])=>$("#foodStats").insertAdjacentHTML("beforeend",`<div class="sline"><span>${FOODS[k]}</span><div class="bar"><div style="width:${n/max*100}%;background:var(--gold)"></div></div><b>${n}</b></div>`));
  }

  /* =========== CHAQUE JOUR (routine qui se remet à zéro) =========== */
  const DAILY=["Utiliser la pièce gratuite du Bingo-kai","Faire une offrande au sanctuaire","Regarder les nouvelles requêtes des habitants","Faire un tour de nuit pour les Yo-kai nocturnes","Vérifier la météo du jeu : s'il pleut, chasser les Yo-kai de pluie","Avancer d'un objectif de ma liste de chasse","Monter un Yo-kai faible de quelques niveaux"];
  function renderQuotidien(){
    let st=store.get("ykw1_daily",{date:today(),done:[]});if(st.date!==today())st={date:today(),done:[]};
    let custom=store.get("ykw1_daily_custom",[]);
    const all=[...DAILY,...custom];const save=()=>store.set("ykw1_daily",st);
    let streak=store.get("ykw1_streak",{last:"",n:0});
    $("#quotidien").innerHTML=`<h2 class="title">Ma routine de chaque jour</h2>
      <p class="muted">Les cases se décochent toutes seules chaque nouveau jour. Ajoute tes propres tâches en bas.</p>
      <div class="grid cards">
        <div class="card stat"><span>${st.done.length}/${all.length}</span>tâches du jour</div>
        <div class="card stat"><span>${streak.n}</span>jour(s) d'affilée complet(s)</div>
      </div>
      <div class="card" style="margin-top:16px"><ul class="steps" id="dailyList"></ul>
      <div class="filters" style="margin-top:10px"><input id="newDaily" placeholder="Nouvelle tâche quotidienne…"><button class="ghost" id="addDaily">➕ Ajouter</button></div></div>`;
    all.forEach((t,i)=>{
      const li=el("li",st.done.includes(t)?"checked":"");const cb=el("input");cb.type="checkbox";cb.checked=st.done.includes(t);
      cb.onchange=()=>{cb.checked?st.done.push(t):st.done=st.done.filter(x=>x!==t);save();
        if(st.done.length===all.length&&streak.last!==today()){const y=localDay(Date.now()-864e5);streak={last:today(),n:streak.last===y?streak.n+1:1};store.set("ykw1_streak",streak)}
        renderQuotidien()};
      li.append(cb,el("span","",esc(t)));
      if(i>=DAILY.length){const x=el("button","del","✕");x.title="Supprimer";x.onclick=()=>{custom=custom.filter(c=>c!==t);store.set("ykw1_daily_custom",custom);renderQuotidien()};li.append(x)}
      $("#dailyList").append(li);
    });
    $("#addDaily").onclick=()=>{const v=$("#newDaily").value.trim();if(v&&!all.includes(v)){custom.push(v);store.set("ykw1_daily_custom",custom);renderQuotidien()}};
  }

  /* =========== IMPRIMER =========== */
  function renderImprimer(){
    $("#imprimer").innerHTML=`<h2 class="title">Versions à imprimer</h2>
      <p class="muted">Pratique pour avoir une feuille à côté de ta console. Les listes tiennent compte de ta progression.</p>
      <div class="grid cards2">
        <div class="card"><h3>📒 Yo-kai qui me manquent</h3><p>Liste compacte par tribu, avec le lieu de chaque Yo-kai et une case à cocher au stylo.</p><button class="ghost" data-print="missing">🖨️ Imprimer</button></div>
        <div class="card"><h3>📖 Soluce en checklist</h3><p>Toutes les étapes des chapitres avec des cases, sans les conseils.</p><button class="ghost" data-print="soluce">🖨️ Imprimer</button></div>
        <div class="card"><h3>⭐ Ma liste de chasse</h3><p>Les Yo-kai que tu as mis dans ta liste de chasse, avec leurs lieux.</p><button class="ghost" data-print="hunt">🖨️ Imprimer</button></div>
        <div class="card"><h3>📋 Médallium complet</h3><p>Les 245 entrées avec tribu, rang et nourriture.</p><button class="ghost" data-print="all">🖨️ Imprimer</button></div>
      </div>`;
    $("#imprimer").querySelectorAll("[data-print]").forEach(b=>b.onclick=()=>doPrint(b.dataset.print));
  }
  function doPrint(kind){
    let html="";const row=y=>`<tr><td>☐</td><td>${y.no}</td><td><b>${esc(y.fr)}</b></td><td>${y.rank}</td><td>${FOODS[y.food]}</td><td>${esc(y.loc)}</td></tr>`;
    const table=list=>`<table><thead><tr><th></th><th>N°</th><th>Yo-kai</th><th>Rang</th><th>Nourriture</th><th>Où</th></tr></thead><tbody>${list.map(row).join("")}</tbody></table>`;
    if(kind==="missing"){html="<h1>Yo-kai qui me manquent</h1>";Object.entries(TRIBES).filter(([k])=>k!=="X").forEach(([k,t])=>{const l=realYokai.filter(y=>y.t===k&&!owned.has(y.no));if(l.length)html+=`<h2>${t.name} (${l.length})</h2>`+table(l)})}
    if(kind==="all"){html="<h1>Médallium complet</h1>"+table(YOKAI)}
    if(kind==="hunt"){const l=store.get("ykw1_wish",[]).map(n=>YOKAI.find(y=>y.no===n)).filter(Boolean);html="<h1>Ma liste de chasse</h1>"+(l.length?table(l):"<p>Liste vide.</p>")}
    if(kind==="soluce"){html="<h1>Soluce Yo-kai Watch 1</h1>"+CHAPTERS.map(c=>`<h2>${c.t}</h2><ul>${c.steps.map(s=>`<li>☐ ${s}</li>`).join("")}</ul>`).join("")}
    let area=$("#printArea");if(!area){area=el("div","");area.id="printArea";document.body.append(area)}
    area.innerHTML=html;document.body.classList.add("printing");
    setTimeout(()=>{window.print();document.body.classList.remove("printing")},100);
  }

  /* =========== branchement =========== */
  const RENDER={objets:renderObjets,quotidien:renderQuotidien,chrono:renderChrono,imprimer:renderImprimer};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 4 : carte de Granval, carnet, vue tableau, fiches enrichies
   (à coller tout à la fin de script.js, APRÈS l'ajout 3)
================================================================= */
(function(){
  const NEW_TABS=[["carte","🗺️ Carte de Granval"],["carnet","📇 Mon carnet"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const RANKS=["E","D","C","B","A","S"];
  let carnet=store.get("ykw1_carnet",{});
  const saveCarnet=()=>store.set("ykw1_carnet",carnet);
  const entry=no=>carnet[no]||(carnet[no]={lvl:"",nick:"",note:"",fav:false});

  /* =========== 1. CARTE SCHÉMATIQUE DE GRANVAL =========== */
  const DISTRICTS=[
    {id:"sylv",name:"Mont Sylvestre",ic:"⛰️",x:20,y:18,w:200,h:120,c:"#5bab6b",keys:["mont sylvestre","etang","tunnel","sanctuaire"],
     d:"La montagne boisée au nord-ouest. L'Arbre sacré (ascenseur vers le Monde des Yo-kai au chapitre 11), le sanctuaire, l'étang aux poissons et le tunnel abandonné.",lieux:["Arbre sacré","Sanctuaire","Étang","Tunnel abandonné","Maison abandonnée"]},
    {id:"coteau",name:"Coteau fleuri",ic:"🌸",x:240,y:18,w:220,h:120,c:"#ff8fb8",keys:["coteau fleuri","vieux manoir","temple de la voie","terrain vague","bambous"],
     d:"Le vieux quartier traditionnel. Le temple pour les fusions, la boutique Au Phil du temps, le Vieux manoir et les sources chaudes.",lieux:["Au Phil du temps","Temple de la Voie","Vieux manoir","Sources chaudes","Gare","Chemin des bambous"]},
    {id:"corniche",name:"La Corniche",ic:"🏛️",x:480,y:18,w:200,h:120,c:"#9b8cf0",keys:["la corniche","musee"],
     d:"Le quartier chic : grandes maisons (dont celle de Matt), le parc et le Musée lac des Coloquintes, plein de Yo-kai la nuit.",lieux:["Maison de Matt","Musée lac des Coloquintes","Parc du lac","Lotissement","Chemin escarpé"]},
    {id:"hauts",name:"Les Hauts de Granval",ic:"🏡",x:130,y:158,w:240,h:120,c:"#ffb347",keys:["les hauts","ecole","petite criee","allee sinistre","canal solitaire","ruelle sombre"],
     d:"Ton quartier ! Ta maison, l'école élémentaire de Granval (géniale la nuit), la petite criée et le carrefour de Jibanyan.",lieux:["Ta maison","École élémentaire de Granval","La petite criée","Carrefour de Jibanyan","Fleuve ouest","Allée sinistre"]},
    {id:"boutiques",name:"Quartier des boutiques",ic:"🛍️",x:390,y:158,w:240,h:120,c:"#4ec5d4",keys:["quartier des boutiques","hopital","residence","librairie"],
     d:"Les rues commerçantes, la librairie, la résidence et l'inquiétant hôpital abandonné du chapitre 10.",lieux:["Rue commerçante","Librairie","Résidence","Hôpital abandonné","Rivière est"]},
    {id:"centre",name:"Centre-ville de Granval",ic:"🏙️",x:200,y:298,w:360,h:110,c:"#6c8cff",keys:["centre-ville","tour de commerce","chantier","parc du bord de mer","ocean","academie"],
     d:"La grande ville au sud : gare centrale, Tour de commerce Granval (bureau de papa), chantier de nuit, parc du bord de mer et océan.",lieux:["Gare centrale","Tour de commerce Granval","Chantier","Parc du bord de mer","Océan"]},
    {id:"egouts",name:"Égouts de Granval",ic:"🚇",x:20,y:298,w:160,h:110,c:"#7f8c8d",keys:["egouts"],
     d:"Le réseau souterrain : beaucoup de Yo-kai aquatiques et des leviers à actionner (indispensables pour Maltesse).",lieux:["Galeries","Leviers","Cours d'eau souterrains"]},
    {id:"monde",name:"Monde des Yo-kai",ic:"🌫️",x:580,y:298,w:100,h:52,c:"#b06ad8",keys:["monde des yo-kai","montagne des menteurs","col de la faim"],
     d:"Accessible par l'Arbre sacré au chapitre 11 : col de la faim, montagne des menteurs, route des voyous.",lieux:["Col de la faim","Montagne des menteurs","Route des voyous"]},
    {id:"limbes",name:"Limbes éternelles",ic:"🔥",x:580,y:356,w:100,h:52,c:"#e63946",keys:["limbes"],
     d:"Le donjon d'après-jeu en 8 cercles, sous une cabane à l'ouest du temple du Coteau fleuri.",lieux:["Cercles 1 à 8","Boss de chaque cercle"]}
  ];
  function renderCarte(sel){
    const p=$("#carte");sel=sel||store.get("ykw1_mapsel","hauts");store.set("ykw1_mapsel",sel);
    const D=DISTRICTS.find(d=>d.id===sel);
    const svg=`<svg viewBox="0 0 700 430" class="map-svg">
      <rect x="0" y="0" width="700" height="430" rx="22" class="map-bg"/>
      ${DISTRICTS.map(d=>{const list=realYokai.filter(y=>d.keys.some(k=>norm(y.loc).includes(k)));const ok=list.filter(y=>owned.has(y.no)).length;
        const small=d.h<60;
        return `<g class="district ${d.id===sel?"sel":""}" data-id="${d.id}">
          <rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" rx="18" fill="${d.c}"/>
          <text x="${d.x+d.w/2}" y="${d.y+(small?22:d.h/2-6)}" class="m-ic" font-size="${small?16:28}">${d.ic}</text>
          <text x="${d.x+d.w/2}" y="${d.y+(small?40:d.h/2+20)}" class="m-name" font-size="${small?10:15}">${d.name}</text>
          ${small?"":`<text x="${d.x+d.w/2}" y="${d.y+d.h/2+40}" class="m-count">${ok}/${list.length} Yo-kai</text>`}
        </g>`}).join("")}
    </svg>`;
    const list=realYokai.filter(y=>D.keys.some(k=>norm(y.loc).includes(k)));
    const ok=list.filter(y=>owned.has(y.no)).length;
    p.innerHTML=`<h2 class="title">Carte de Granval</h2>
      <p class="muted">Plan simplifié (pas la carte exacte du jeu) : clique sur un quartier pour voir ses lieux et ses Yo-kai.</p>
      <div class="map-wrap">${svg}
        <div class="card map-info" style="--tc:${D.c}"><h3>${D.ic} ${D.name}</h3><p>${D.d}</p>
          <p><b>Lieux importants :</b></p><div class="tags">${D.lieux.map(l=>`<span class="tag">${l}</span>`).join("")}</div>
          <p style="margin-top:12px"><b>${ok}/${list.length}</b> Yo-kai de ce quartier dans ton Médallium</p>
          <div class="bar big-bar"><div style="width:${list.length?ok/list.length*100:0}%;background:${D.c}"></div></div>
          <p class="muted">Rangs présents : ${RANKS.filter(r=>list.some(y=>y.rank===r)).join(" · ")}</p></div>
      </div>
      <h2 class="title">Yo-kai de ${D.name} (${list.length})</h2>
      <div class="chips" id="mapFilter"></div><div class="grid yokai" id="mapGrid"></div>`;
    p.querySelectorAll(".district").forEach(g=>g.onclick=()=>renderCarte(g.dataset.id));
    let f=p.dataset.f||"all";
    [["all","Tous"],["miss","Il me manque"],["have","Déjà amis"]].forEach(([k,l])=>{const c=el("button","chip"+(f===k?" chip-on":""),l);c.onclick=()=>{p.dataset.f=k;renderCarte(sel)};$("#mapFilter").append(c)});
    list.filter(y=>f==="all"||(f==="miss"?!owned.has(y.no):owned.has(y.no))).forEach(y=>$("#mapGrid").append(yokaiCard(y)));
  }

  /* =========== 2. MON CARNET (niveau, surnom, favoris, notes) =========== */
  function renderCarnet(){
    const p=$("#carnet");
    const mine=realYokai.filter(y=>owned.has(y.no));
    const favs=realYokai.filter(y=>carnet[y.no]&&carnet[y.no].fav);
    const sortBy=p.dataset.sort||"no";
    const sorted=[...mine].sort((a,b)=>sortBy==="lvl"?(+entry(b.no).lvl||0)-(+entry(a.no).lvl||0):sortBy==="name"?norm(a.fr).localeCompare(norm(b.fr)):sortBy==="fav"?(entry(b.no).fav-entry(a.no).fav):a.no-b.no);
    const lvls=mine.map(y=>+entry(y.no).lvl).filter(Boolean);
    p.innerHTML=`<h2 class="title">Mon carnet de Yo-kai</h2>
      <p class="muted">Pour chacun de tes amis (cochés dans le Médallium), note son niveau, le surnom que tu lui as donné et tes remarques. Marque tes chouchous avec ❤️.</p>
      <div class="grid cards">
        <div class="card stat"><span>${mine.length}</span>Yo-kai dans le carnet</div>
        <div class="card stat"><span>${favs.length}</span>chouchous ❤️</div>
        <div class="card stat"><span>${lvls.length?Math.max(...lvls):"—"}</span>niveau le plus haut</div>
        <div class="card stat"><span>${lvls.length?Math.round(lvls.reduce((a,b)=>a+b,0)/lvls.length):"—"}</span>niveau moyen</div>
      </div>
      ${favs.length?`<h2 class="title">Mes chouchous</h2><div class="team">${favs.map(y=>`<span class="mini have lnk" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">❤️ ${esc(entry(y.no).nick||y.fr)}</span>`).join("")}</div>`:""}
      <h2 class="title">Tous mes amis</h2>
      <div class="chips" id="carnetSort"></div>
      <div class="table-wrap"><table class="carnet"><thead><tr><th>❤️</th><th>Yo-kai</th><th>Niveau</th><th>Surnom</th><th>Notes</th></tr></thead><tbody id="carnetBody"></tbody></table></div>`;
    [["no","N°"],["name","Nom"],["lvl","Niveau"],["fav","Chouchous d'abord"]].forEach(([k,l])=>{const c=el("button","chip"+(sortBy===k?" chip-on":""),"Trier : "+l);c.onclick=()=>{p.dataset.sort=k;renderCarnet()};$("#carnetSort").append(c)});
    if(!mine.length){$("#carnetBody").innerHTML=`<tr><td colspan="5">Coche des Yo-kai dans le Médallium pour remplir ton carnet.</td></tr>`;return}
    sorted.forEach(y=>{const e=entry(y.no);
      const tr=el("tr","",`<td><button class="fav ${e.fav?"on":""}">${e.fav?"❤️":"🤍"}</button></td>
        <td><span class="lnk" data-no="${y.no}">${TRIBES[y.t].icon} ${esc(y.fr)}</span> <span class="rank rank-${y.rank}">${y.rank}</span></td>
        <td><input type="number" min="1" max="99" value="${esc(e.lvl)}" data-f="lvl" class="c-in c-lvl"></td>
        <td><input value="${esc(e.nick)}" data-f="nick" class="c-in" placeholder="Surnom"></td>
        <td><input value="${esc(e.note)}" data-f="note" class="c-in c-note" placeholder="Ex : à monter, garder pour fusion…"></td>`);
      tr.querySelector(".fav").onclick=()=>{e.fav=!e.fav;saveCarnet();renderCarnet()};
      tr.querySelectorAll(".c-in").forEach(i=>i.onchange=()=>{e[i.dataset.f]=i.value;saveCarnet()});
      $("#carnetBody").append(tr);
    });
  }

  /* =========== 3. MÉDALLIUM : VUE TABLEAU TRIABLE =========== */
  let viewMode=store.get("ykw1_view","grid"),tSort={k:"no",dir:1};
  const viewBtn=el("button","ghost",viewMode==="grid"?"📋 Vue tableau":"🔲 Vue cartes");
  $("#resetFilters").after(viewBtn);
  const tableBox=el("div","table-wrap");tableBox.id="yokaiTable";$("#yokaiGrid").after(tableBox);
  viewBtn.onclick=()=>{viewMode=viewMode==="grid"?"table":"grid";store.set("ykw1_view",viewMode);viewBtn.textContent=viewMode==="grid"?"📋 Vue tableau":"🔲 Vue cartes";renderYokai()};
  function currentList(){
    const q=norm($("#search").value.trim()),ft=$("#fTribe").value,fr=$("#fRank").value,ff=$("#fFood").value,fo=$("#fOwned").value;
    return YOKAI.filter(y=>(!q||norm(y.fr+" "+y.en+" "+y.loc+" "+y.no).includes(q))&&(!ft||y.t===ft)&&(!fr||y.rank===fr)&&(!ff||y.food===ff)&&(!fo||(fo==="yes"?owned.has(y.no):!owned.has(y.no))));
  }
  function renderTable(){
    const cols=[["no","N°"],["fr","Nom"],["t","Tribu"],["rank","Rang"],["food","Nourriture"],["loc","Où le trouver"],["own","Ami"]];
    const val=(y,k)=>k==="own"?(owned.has(y.no)?1:0):k==="rank"?RANKS.indexOf(y.rank):k==="t"?TRIBES[y.t].name:k==="no"?y.no:norm(String(y[k]));
    const list=currentList().sort((a,b)=>{const A=val(a,tSort.k),B=val(b,tSort.k);return (A>B?1:A<B?-1:0)*tSort.dir});
    tableBox.innerHTML=`<table class="med-table"><thead><tr>${cols.map(([k,l])=>`<th data-k="${k}" class="sortable">${l}${tSort.k===k?(tSort.dir>0?" ▲":" ▼"):""}</th>`).join("")}</tr></thead>
      <tbody>${list.map(y=>`<tr><td>${y.no}</td><td><span class="lnk" data-no="${y.no}">${esc(y.fr)}</span></td><td>${TRIBES[y.t].icon} ${TRIBES[y.t].name}</td>
      <td>${y.rank!=="-"?`<span class="rank rank-${y.rank}">${y.rank}</span>`:""}</td><td>${FOODS[y.food]}</td><td class="small-loc">${esc(y.loc)}</td>
      <td><button class="own-t ${owned.has(y.no)?"on":""}" data-no="${y.no}">${owned.has(y.no)?"✔":"＋"}</button></td></tr>`).join("")}</tbody></table>`;
    tableBox.querySelectorAll("th").forEach(th=>th.onclick=()=>{tSort={k:th.dataset.k,dir:tSort.k===th.dataset.k?-tSort.dir:1};renderTable()});
    tableBox.querySelectorAll(".own-t").forEach(b=>b.onclick=()=>toggleOwned(+b.dataset.no));
  }
  const oldRender=renderYokai;
  renderYokai=function(){
    oldRender();
    const t=viewMode==="table";$("#yokaiGrid").style.display=t?"none":"";tableBox.style.display=t?"":"none";
    if(t)renderTable();
  };
  ["#search","#fTribe","#fRank","#fFood","#fOwned"].forEach(s=>$(s).addEventListener("input",()=>{if(viewMode==="table")renderYokai()}));
  renderYokai();

  /* =========== 4. FICHES ENRICHIES : précédent/suivant, favori, Yo-kai proches =========== */
  let current=null;
  const oldOpenYokai=openYokai;
  openYokai=function(y){
    current=y;oldOpenYokai(y);
    const box=$("#modalContent");
    if(y.t!=="X"){
      const e=entry(y.no);
      const fav=el("button","ghost",e.fav?"❤️ Chouchou":"🤍 Mettre en chouchou");fav.style.margin="8px 8px 0 0";
      fav.onclick=()=>{e.fav=!e.fav;saveCarnet();openYokai(y)};box.append(fav);
      if(owned.has(y.no)&&(e.lvl||e.nick||e.note))box.append(el("p","carnet-mini",`📇 ${e.nick?`« ${esc(e.nick)} » · `:""}${e.lvl?`niv. ${esc(e.lvl)}`:""}${e.note?` · ${esc(e.note)}`:""}`));
      const near=realYokai.filter(o=>o.no!==y.no&&o.t===y.t&&o.rank===y.rank).slice(0,6);
      if(near.length)box.append(el("div","near",`<p><b>Même tribu et même rang :</b></p><div class="team">${near.map(o=>`<span class="mini lnk ${owned.has(o.no)?"have":""}" data-no="${o.no}" style="--tc:${TRIBES[o.t].color}">${esc(o.fr)}</span>`).join("")}</div>`));
    }
    const nav=el("div","modal-nav");
    const prev=YOKAI.find(o=>o.no===y.no-1),next=YOKAI.find(o=>o.no===y.no+1);
    nav.innerHTML=`<button class="ghost" ${prev?"":"disabled"}>◀ ${prev?esc(prev.fr):""}</button><button class="ghost" ${next?"":"disabled"}>${next?esc(next.fr):""} ▶</button>`;
    const [b1,b2]=nav.querySelectorAll("button");if(prev)b1.onclick=()=>openYokai(prev);if(next)b2.onclick=()=>openYokai(next);
    box.append(nav);
  };

  /* =========== 5. CONFORT : taille du texte, couleur, raccourcis clavier =========== */
  const tb=document.querySelector(".toolbar");
  const sizeBox=el("div","size-box",`<button class="tool-btn" id="fsMinus" title="Texte plus petit">A−</button><button class="tool-btn" id="fsPlus" title="Texte plus grand">A+</button>`);
  const colors=[["#e63946","Rouge Yo-kai"],["#3a86ff","Bleu"],["#2ec27e","Vert"],["#9b5de5","Violet"],["#ff6fb5","Rose"]];
  const colorBox=el("div","color-box",colors.map(([c,n])=>`<button class="dot" style="background:${c}" data-c="${c}" title="${n}"></button>`).join(""));
  tb.append(sizeBox,colorBox);
  const applySize=()=>{document.documentElement.style.fontSize=store.get("ykw1_fs",100)+"%"};
  $("#fsMinus").onclick=()=>{store.set("ykw1_fs",Math.max(80,store.get("ykw1_fs",100)-10));applySize()};
  $("#fsPlus").onclick=()=>{store.set("ykw1_fs",Math.min(140,store.get("ykw1_fs",100)+10));applySize()};
  const applyColor=()=>{const c=store.get("ykw1_color","#e63946");document.documentElement.style.setProperty("--red",c);colorBox.querySelectorAll(".dot").forEach(d=>d.classList.toggle("on",d.dataset.c===c))};
  colorBox.querySelectorAll(".dot").forEach(d=>d.onclick=()=>{store.set("ykw1_color",d.dataset.c);applyColor()});
  applySize();applyColor();

  document.addEventListener("keydown",e=>{
    const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if(e.key==="/"&&!typing){e.preventDefault();$("#gSearch").focus()}
    if($("#modal").classList.contains("open")&&current&&!typing){
      if(e.key==="ArrowLeft"){const p=YOKAI.find(o=>o.no===current.no-1);if(p)openYokai(p)}
      if(e.key==="ArrowRight"){const n=YOKAI.find(o=>o.no===current.no+1);if(n)openYokai(n)}
    }
  });
  $("#gSearch").placeholder+=" — raccourci : /";

  /* =========== branchement =========== */
  const RENDER={carte:()=>renderCarte(),carnet:renderCarnet};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 5 : GROSSE SÉRIE (8 sections + menu des sections)
   (à coller tout à la fin de script.js, APRÈS l'ajout 4)
================================================================= */
(function(){
  const NEW_TABS=[["medailles","🏅 Classeur de médailles"],["collections","🗃️ Collections"],["graphiques","📈 Graphiques"],
    ["guides","🎓 Guides pratiques"],["objectifs","🎯 Mes objectifs"],["sessions","⏱️ Mes sessions de jeu"],["profil","🪪 Ma carte de joueur"],["plan","🧭 Plan du site"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const RANKS=["E","D","C","B","A","S"];
  const tribeKeys=Object.keys(TRIBES).filter(k=>k!=="X");
  const localDay=d=>new Date(d).toLocaleDateString("sv-SE");
  const pct=(a,b)=>b?Math.round(a/b*100):0;

  /* =========== 1. CLASSEUR DE MÉDAILLES =========== */
  function renderMedailles(){
    const p=$("#medailles");const page=p.dataset.page||"V";
    const list=YOKAI.filter(y=>y.t===page);const ok=list.filter(y=>owned.has(y.no)).length;
    p.innerHTML=`<h2 class="title">Classeur de médailles</h2>
      <p class="muted">Comme un vrai classeur : une page par tribu. Les médailles que tu as brillent, les autres restent grises. Clique sur une médaille pour ouvrir la fiche.</p>
      <div class="chips" id="medPages"></div>
      <div class="binder" style="--tc:${TRIBES[page].color}">
        <div class="binder-head"><h3>${TRIBES[page].icon} Page ${TRIBES[page].name}</h3><b>${ok}/${list.length}</b></div>
        <div class="medal-grid" id="medalGrid"></div>
      </div>`;
    [...tribeKeys,"X"].forEach(k=>{const n=YOKAI.filter(y=>y.t===k);const c=el("button","chip"+(k===page?" chip-on":""),`${TRIBES[k].icon} ${TRIBES[k].name} (${n.filter(y=>owned.has(y.no)).length}/${n.length})`);c.onclick=()=>{p.dataset.page=k;renderMedailles()};$("#medPages").append(c)});
    list.forEach(y=>{const have=owned.has(y.no);
      const m=el("div","medal"+(have?" have":""),`<div class="medal-coin"><span class="medal-ic">${have?TRIBES[y.t].icon:"?"}</span><span class="medal-rank">${y.rank!=="-"?y.rank:"★"}</span></div><span class="medal-name">${have?esc(y.fr):"N°"+y.no}</span>`);
      m.onclick=()=>openYokai(y);$("#medalGrid").append(m)});
  }

  /* =========== 2. COLLECTIONS THÉMATIQUES =========== */
  const COLLS=[
    ["🐱 Les chats",["Jibanyan","Thornyan","Baddinyan","Robonyan","Goldenyan","Shogunyan","Sapphinyan","Emenyan","Rubinyan","Topanyan","Dianyan"]],
    ["🐶 Les chiens",["Komasan","Komane","Komajiro","Komiger","Pupsicle","Chilhuahua","Swelterrier","Manjimutt","Multimutt","Sir Berus","Komashura"]],
    ["🐉 Dragons & serpents",["Draggie","Dragon Lord","Azure Dragon","Cynake","Copperled","Slitheref","Urnaconda","Venoct","Shadow Venoct"]],
    ["🐛 Insectes",["Cadin","Cadable","Singcada","Beetler","Beetall","Rhinoggin","Rhinormous","Hornaplenty","Negatibuzz","Moskevil","Scritchy","Enerfly","Enefly","Betterfly","Peppillon"]],
    ["🐟 Créatures de l'eau",["Walkappa","Appak","Supyo","Fishpicable","Rageon","Tunatic","Heheheel","Croonger","Hurchin","Spenp","Almi","Chummer"]],
    ["🦊 Renards & tengus",["Kyubi","Frostail","Tengu","Flengu","Tengloom","Nird"]],
    ["🦇 Chauves-souris",["Hidabat","Abodabat","Belfree"]],
    ["👹 Les Oni",["Leadoni","Suspicioni","Tantroni","Contrarioni","Mynimo"]],
    ["⚔️ Chevaliers & guerriers",["Helmsman","Armsman","Reuknight","Corptain","Slacka-slash","Chansin","Sheen","Snee","Gleam","Benkei","B3-NK1","Castelius III","Castelius II","Castelius I","Castelius Max"]],
    ["👴 La famille",["Hungramps","Hungorge","Grainpa","Papa Bolt","Uncle Infinite","Mama Aura","Auntie Heart","D'wanna","Ol' Saint Trick","Ol' Fortune"]],
    ["❄️ Glace & neige",["Frostina","Blizzaria","Pupsicle","Chilhuahua","Slush","Alhail","Frostail"]],
    ["💘 Amour & charme",["Cupistol","Casanuva","Casanono","Shmoopie","Pinkipoo","Pookivil","Dazzabel","Rattelle"]],
    ["🌟 Les rang S",realYokai.filter(y=>y.rank==="S").map(y=>y.en)],
    ["🌧️ Yo-kai de pluie",realYokai.filter(y=>norm(y.loc).includes("pluie")).map(y=>y.en)]
  ];
  function renderCollections(){
    const p=$("#collections");
    p.innerHTML=`<h2 class="title">Collections thématiques</h2>
      <p class="muted">Les Yo-kai regroupés par thème (classement du guide, pas du jeu). Complète-les une par une !</p><div class="grid cards2" id="collCards"></div>`;
    COLLS.forEach(([name,ens])=>{
      const ys=ens.map(e=>byEn[e]).filter(Boolean);const ok=ys.filter(y=>owned.has(y.no)).length;const done=ok===ys.length;
      const c=el("div","card coll"+(done?" coll-done":""),`<h3>${name} ${done?"🏆":""}</h3><p class="muted">${ok}/${ys.length} obtenus</p>
        <div class="bar big-bar"><div style="width:${pct(ok,ys.length)}%"></div></div>
        <div class="team">${ys.map(y=>`<span class="mini lnk ${owned.has(y.no)?"have":""}" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${esc(y.fr)}</span>`).join("")}</div>`);
      $("#collCards").append(c);
    });
  }

  /* =========== 3. GRAPHIQUES =========== */
  function renderGraphiques(){
    const p=$("#graphiques");const dates=store.get("ykw1_dates",{});
    // Courbe de progression
    const days=[...new Set(Object.values(dates).map(localDay))].sort();
    let cum=Object.keys(dates).length?[...owned].filter(n=>!dates[n]).length:0;
    const start=cum;const pts=days.map(d=>{cum+=Object.values(dates).filter(v=>localDay(v)===d).length;return[d,cum]});
    if(pts.length)pts.unshift(["Début",start]);const W=640,H=240,P=40;const maxY=Math.max(10,...pts.map(x=>x[1]));
    const X=i=>P+(pts.length>1?i/(pts.length-1):.5)*(W-2*P),Y=v=>H-P-v/maxY*(H-2*P);
    const line=pts.map((x,i)=>`${X(i)},${Y(x[1])}`).join(" ");
    const curve=pts.length?`<svg viewBox="0 0 ${W} ${H}" class="chart">
      ${[0,.25,.5,.75,1].map(f=>`<line x1="${P}" x2="${W-P}" y1="${Y(maxY*f)}" y2="${Y(maxY*f)}" class="grid-l"/><text x="${P-6}" y="${Y(maxY*f)+4}" class="ax" text-anchor="end">${Math.round(maxY*f)}</text>`).join("")}
      <polyline points="${P},${H-P} ${line} ${X(pts.length-1)},${H-P}" class="area"/><polyline points="${line}" class="ln"/>
      ${pts.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x[1])}" r="5" class="pt"><title>${x[0]} : ${x[1]} amis</title></circle>`).join("")}
      <text x="${P}" y="${H-12}" class="ax">${pts[0][0]}</text><text x="${W-P}" y="${H-12}" class="ax" text-anchor="end">${pts[pts.length-1][0]}</text></svg>`
      :`<p class="muted">La courbe apparaîtra quand tu cocheras des Yo-kai (ils sont datés automatiquement).</p>`;
    // Donut par tribu
    const mine=realYokai.filter(y=>owned.has(y.no));let a0=0;const R=80,C=100;
    const arcs=tribeKeys.map(k=>{const n=mine.filter(y=>y.t===k).length;if(!n)return"";const a1=a0+n/mine.length*Math.PI*2;
      const large=a1-a0>Math.PI?1:0;const p1=[C+R*Math.sin(a0),C-R*Math.cos(a0)],p2=[C+R*Math.sin(a1),C-R*Math.cos(a1)];
      const path=n===mine.length?`<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="${TRIBES[k].color}" stroke-width="34"/>`:`<path d="M${p1} A${R},${R} 0 ${large} 1 ${p2}" fill="none" stroke="${TRIBES[k].color}" stroke-width="34"><title>${TRIBES[k].name} : ${n}</title></path>`;a0=a1;return path}).join("");
    // Barres rang
    const bars=RANKS.map(r=>{const all=realYokai.filter(y=>y.rank===r).length,mineR=mine.filter(y=>y.rank===r).length;return{r,all,mineR}});
    const maxB=Math.max(...bars.map(b=>b.all));
    p.innerHTML=`<h2 class="title">Graphiques de ma collection</h2>
      <div class="card"><h3>📈 Évolution de mon Médallium</h3>${curve}</div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>🍩 Mes amis par tribu</h3>${mine.length?`<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut">${arcs}<text x="100" y="98" text-anchor="middle" class="donut-n">${mine.length}</text><text x="100" y="118" text-anchor="middle" class="ax">amis</text></svg>
          <div class="legend">${tribeKeys.map(k=>{const n=mine.filter(y=>y.t===k).length;return`<span><i style="background:${TRIBES[k].color}"></i>${TRIBES[k].name} : <b>${n}</b> (${pct(n,mine.length)}%)</span>`}).join("")}</div></div>`:"<p class='muted'>Aucun ami coché pour l'instant.</p>"}</div>
        <div class="card"><h3>📊 Rangs : Médallium vs moi</h3><div class="rank-bars">${bars.map(b=>`<div class="rb"><div class="rb-col"><div class="rb-all" style="height:${b.all/maxB*100}%"><div class="rb-me" style="height:${pct(b.mineR,b.all)}%"></div></div></div><span class="rank rank-${b.r}">${b.r}</span><small>${b.mineR}/${b.all}</small></div>`).join("")}</div>
          <p class="muted">Colonne claire = tous les Yo-kai du rang, partie foncée = les tiens.</p></div>
      </div>`;
  }

  /* =========== 4. GUIDES PRATIQUES =========== */
  const DEBUTANT=[
    ["Explore tout, tout le temps","Chaque arbre, buisson, voiture ou poubelle peut cacher un Yo-kai ou un objet. Le radar de la montre t'aide : quand il s'agite, sors la loupe."],
    ["Achète de la nourriture variée","Au début, garde 1 ou 2 nourritures de chaque catégorie : tu pourras ainsi en donner une adaptée à n'importe quel Yo-kai que tu veux recruter."],
    ["Pense au Bingo-kai chaque jour","La pièce gratuite quotidienne s'additionne vite et peut donner des Yo-kai rares dès le début."],
    ["Joue avec la roue","Ne laisse pas un Yo-kai blessé ou envoûté devant : tourne la roue. C'est la base de tous les combats."],
    ["Utilise l'épingle","Sur les boss, épingle les points faibles. Ça change complètement la durée d'un combat."],
    ["Lance les Animaximums","Ils font très mal et réussir le mini-jeu vite les rend encore plus forts. N'hésite pas à les utiliser souvent."],
    ["Fais les requêtes","Elles donnent beaucoup d'expérience et d'objets, et le chapitre 11 demande d'en avoir fait assez."],
    ["Change le moment de la journée","Dors dans ton lit pour passer du jour à la nuit : beaucoup de Yo-kai ne sortent qu'à un seul moment."],
    ["Garde un soigneur","Un Yo-kai Bienveillant dans l'équipe évite bien des défaites, surtout contre les boss."],
    ["Ne vends pas les objets bizarres","Épées, âmes, orbes, poudres… servent souvent aux fusions (voir l'onglet Objets)."]
  ];
  const ERREURS=[
    ["Fusionner trop vite","Une fusion fait disparaître les Yo-kai utilisés. Vérifie dans l'onglet Familles si tu ne les veux pas pour un légendaire."],
    ["Oublier la nourriture préférée","Sans elle, les chances de recruter un Yo-kai rare sont bien plus faibles."],
    ["Négliger la partie arrière de la roue","Les Yo-kai de l'arrière ne gagnent pas d'expérience s'ils ne combattent jamais : fais-les tourner."],
    ["Traverser au rouge sans être prêt","Le Yo-kai des feux rouges est très fort en début de partie."],
    ["Rester toujours de jour","Tu rates la moitié des Yo-kai et l'école de nuit, l'un des meilleurs endroits du jeu."],
    ["Ignorer les cadenas de couleur","Note-les : tu y reviendras avec une meilleure montre pour trouver coffres et Yo-kai rares."],
    ["Laisser les envoûtements","Un Yo-kai envoûté peut devenir inutile, voire gênant. Purifie-le dès que possible."],
    ["Arriver aux Limbes sous-équipé","Les derniers cercles sont très durs : monte une équipe de rang S avant de t'y attaquer."]
  ];
  const POSTGAME=[
    ["1. Le défi du rang S","Parle à l'horloger d'Au Phil du temps et bats les 3 Yo-kai marqués d'un drapeau bleu dans le Monde des Yo-kai. Ta montre passe au rang S et voit enfin tous les Yo-kai."],
    ["2. Les Limbes éternelles","Va voir Mme Stone à La Corniche pour la clé, puis entre par la cabane à l'ouest du temple. Avance cercle par cercle : chacun a son boss (Eyedra, Hoggles, Styx Mk.VI, Clipso, Dr. Nogut, Spooklunk, Squisker et Wobblewok)."],
    ["3. Les Yo-kai du Bingo-kai","Les rang S comme Scarnage, Barakabo, Oronyan, Damona, Dente, Éterna, Tata Câlin ou Octorgombre sortent du Bingo-kai. Ils comptent pour Gorgouille."],
    ["4. Les légendaires","Complète les listes de l'onglet Légendaires : Camaïeul, Komashura, Cabotin, Gorgouille et Shogunyan."],
    ["5. Les boss cachés","Duwheel, Chirpster, puis les trois Oni de la Terr'heure (Gargaros, Ogralus, Orcanos) quand ton équipe est au sommet."],
    ["6. Le 100 %","Termine les requêtes, les collections d'insectes et de poissons, et tous les coffres. La Checklist 100% t'aide à suivre."]
  ];
  function renderGuides(){
    const sec=(t,arr,ic)=>`<h2 class="title">${t}</h2><div class="grid cards2">${arr.map(([a,b],i)=>`<div class="card tipnum"><span class="tip-n">${ic||i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>`;
    $("#guides").innerHTML=`<div class="chips" id="guideNav">
        <a class="chip" href="#g1">🌱 Bien débuter</a><a class="chip" href="#g2">⚠️ Erreurs à éviter</a><a class="chip" href="#g3">🔥 L'après-jeu pas à pas</a></div>
      <div id="g1">${sec("🌱 10 conseils pour bien débuter",DEBUTANT)}</div>
      <div id="g2">${sec("⚠️ Les erreurs à éviter",ERREURS,"✘")}</div>
      <div id="g3">${sec("🔥 L'après-jeu pas à pas",POSTGAME,"★")}</div>`;
    $("#guideNav").querySelectorAll("a").forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.getAttribute("href")).scrollIntoView({behavior:"smooth"})});
  }

  /* =========== 5. MES OBJECTIFS PERSO =========== */
  const GTYPES={total:"Avoir N Yo-kai au total",tribe:"Avoir N Yo-kai d'une tribu",rank:"Avoir N Yo-kai d'un rang",manual:"Objectif libre (je coche moi-même)"};
  function goalProgress(g){
    if(g.type==="total")return[owned.size,+g.n];
    if(g.type==="tribe")return[realYokai.filter(y=>y.t===g.opt&&owned.has(y.no)).length,+g.n];
    if(g.type==="rank")return[realYokai.filter(y=>y.rank===g.opt&&owned.has(y.no)).length,+g.n];
    return[g.done?1:0,1];
  }
  function renderObjectifs(){
    const p=$("#objectifs");let goals=store.get("ykw1_mygoals",[]);const save=()=>store.set("ykw1_mygoals",goals);
    p.innerHTML=`<h2 class="title">Mes objectifs personnels</h2>
      <p class="muted">Fixe-toi tes propres objectifs. Ceux liés au Médallium avancent tout seuls quand tu coches des Yo-kai.</p>
      <div class="card"><h3>➕ Nouvel objectif</h3><div class="filters">
        <input id="gTitle" placeholder="Nom (ex : Tous les chiens avant Noël)">
        <select id="gType">${Object.entries(GTYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>
        <select id="gOpt"></select><input id="gN" type="number" min="1" placeholder="N" style="max-width:90px">
        <input id="gDate" type="date" title="Date limite (facultatif)"><button class="ghost" id="gAdd">Ajouter</button></div></div>
      <div class="grid cards2" id="goalList" style="margin-top:16px"></div>`;
    const fillOpt=()=>{const t=$("#gType").value;$("#gOpt").style.display=(t==="tribe"||t==="rank")?"":"none";$("#gN").style.display=t==="manual"?"none":"";
      $("#gOpt").innerHTML=t==="tribe"?tribeKeys.map(k=>`<option value="${k}">${TRIBES[k].name}</option>`).join(""):RANKS.map(r=>`<option value="${r}">Rang ${r}</option>`).join("")};
    $("#gType").onchange=fillOpt;fillOpt();
    $("#gAdd").onclick=()=>{const t=$("#gType").value;const title=$("#gTitle").value.trim()||GTYPES[t];
      if(t!=="manual"&&!(+$("#gN").value>0)){$("#gN").focus();return}
      goals.push({title,type:t,opt:$("#gOpt").value,n:$("#gN").value,date:$("#gDate").value,done:false,id:Date.now()});save();renderObjectifs()};
    if(!goals.length)$("#goalList").append(el("div","card","<p class='muted'>Aucun objectif pour l'instant. Ajoute-en un au-dessus !</p>"));
    goals.forEach(g=>{const[a,b]=goalProgress(g);const done=a>=b;
      const left=g.date?Math.ceil((new Date(g.date)-new Date(localDay(Date.now())))/864e5):null;
      const sub=g.type==="tribe"?TRIBES[g.opt].name:g.type==="rank"?"Rang "+g.opt:"";
      const c=el("div","card goal"+(done?" goal-done":""),`<h3>${done?"🏆":"🎯"} ${esc(g.title)}</h3>
        <p class="muted">${GTYPES[g.type]}${sub?" · "+sub:""}${left!==null?` · ${left>0?`encore ${left} jour(s)`:left===0?"c'est aujourd'hui !":"date dépassée"}`:""}</p>
        <div class="bar big-bar"><div style="width:${Math.min(100,pct(a,b))}%"></div></div><p><b>${g.type==="manual"?(done?"Terminé ✔":"En cours"):`${Math.min(a,b)}/${b}`}</b></p>
        <div class="chips">${g.type==="manual"?`<button class="chip g-tog">${done?"↩ Pas fini":"✔ Terminé"}</button>`:""}<button class="chip g-del">🗑️ Supprimer</button></div>`);
      const tog=c.querySelector(".g-tog");if(tog)tog.onclick=()=>{g.done=!g.done;save();renderObjectifs()};
      c.querySelector(".g-del").onclick=()=>{goals=goals.filter(x=>x.id!==g.id);save();renderObjectifs()};
      $("#goalList").append(c)});
  }

  /* =========== 6. SESSIONS DE JEU =========== */
  function renderSessions(){
    const p=$("#sessions");let ss=store.get("ykw1_sessions",[]);const save=()=>store.set("ykw1_sessions",ss);
    const total=ss.reduce((n,s)=>n+(+s.min||0),0);const h=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,"0")}`;
    const weekAgo=localDay(Date.now()-6*864e5);const week=ss.filter(s=>s.date>=weekAgo).reduce((n,s)=>n+(+s.min||0),0);
    p.innerHTML=`<h2 class="title">Mes sessions de jeu</h2>
      <p class="muted">Note chaque fois que tu joues : combien de temps, où tu en es et ce que tu as fait.</p>
      <div class="grid cards">
        <div class="card stat"><span>${h(total)}</span>temps total noté</div>
        <div class="card stat"><span>${ss.length}</span>sessions</div>
        <div class="card stat"><span>${h(week)}</span>ces 7 derniers jours</div>
        <div class="card stat"><span>${ss.length?h(Math.round(total/ss.length)):"—"}</span>par session en moyenne</div>
      </div>
      <div class="card" style="margin-top:16px"><h3>➕ Nouvelle session</h3><div class="filters">
        <input id="sDate" type="date" value="${localDay(Date.now())}"><input id="sMin" type="number" min="1" placeholder="Minutes" style="max-width:110px">
        <select id="sCh">${CHAPTERS.map((c,i)=>`<option value="${i}">${c.t.split(" :")[0]}</option>`).join("")}</select>
        <input id="sNote" placeholder="Ce que j'ai fait (ex : battu Slimamander, eu Komasan)"><button class="ghost" id="sAdd">Ajouter</button></div></div>
      <div class="table-wrap" style="margin-top:16px"><table><thead><tr><th>Date</th><th>Durée</th><th>Où j'en étais</th><th>Ce que j'ai fait</th><th></th></tr></thead><tbody id="sBody"></tbody></table></div>`;
    $("#sCh").value=store.get("ykw1_lastch","0");
    $("#sAdd").onclick=()=>{if(!(+$("#sMin").value>0)){$("#sMin").focus();return}
      ss.unshift({date:$("#sDate").value,min:$("#sMin").value,ch:$("#sCh").value,note:$("#sNote").value,id:Date.now()});store.set("ykw1_lastch",$("#sCh").value);save();renderSessions()};
    if(!ss.length)$("#sBody").innerHTML=`<tr><td colspan="5" class="muted">Aucune session notée.</td></tr>`;
    [...ss].sort((a,b)=>b.date.localeCompare(a.date)).forEach(s=>{const tr=el("tr","",`<td>${new Date(s.date+"T12:00").toLocaleDateString("fr-FR")}</td><td>${h(+s.min)}</td><td>${esc(CHAPTERS[s.ch].t.split(" :")[0])}</td><td>${esc(s.note)}</td><td><button class="chip">🗑️</button></td>`);
      tr.querySelector("button").onclick=()=>{ss=ss.filter(x=>x.id!==s.id);save();renderSessions()};$("#sBody").append(tr)});
  }

  /* =========== 7. MA CARTE DE JOUEUR =========== */
  function renderProfil(){
    const p=$("#profil");const pr=store.get("ykw1_profile",{name:"",hero:"Nathan",fav:"",motto:""});
    const fav=YOKAI.find(y=>y.no===+pr.fav);const steps=store.get("ykw1_steps",[]).length;
    const legends=LEGENDS.filter(L=>owned.has(byEn[L.en].no)).length;
    const title=owned.size>=245?"Maître absolu des Yo-kai":owned.size>=150?"Grand maître Yo-kai":owned.size>=80?"Chasseur confirmé":owned.size>=30?"Apprenti chasseur":"Débutant de Granval";
    p.innerHTML=`<h2 class="title">Ma carte de joueur</h2>
      <p class="muted">Personnalise ta carte, puis télécharge-la en image ou copie le résumé pour le partager.</p>
      <div class="profile-wrap">
        <div class="card"><h3>✏️ Personnaliser</h3>
          <p><label>Pseudo<br><input id="pName" class="c-in" value="${esc(pr.name)}" placeholder="Ton pseudo"></label></p>
          <p><label>Personnage<br><select id="pHero" class="c-in"><option ${pr.hero==="Nathan"?"selected":""}>Nathan</option><option ${pr.hero==="Katie"?"selected":""}>Katie</option></select></label></p>
          <p><label>Yo-kai préféré<br><select id="pFav" class="c-in"><option value="">—</option>${realYokai.map(y=>`<option value="${y.no}" ${+pr.fav===y.no?"selected":""}>${esc(y.fr)}</option>`).join("")}</select></label></p>
          <p><label>Devise<br><input id="pMotto" class="c-in" value="${esc(pr.motto)}" placeholder="Ex : Tous les Yo-kai sont mes amis !"></label></p>
          <div class="chips"><button class="ghost" id="pPng">🖼️ Télécharger en image</button><button class="ghost" id="pTxt">📋 Copier le résumé</button></div><p class="muted" id="pInfo"></p></div>
        <div class="player-card" style="--tc:${fav?TRIBES[fav.t].color:"var(--red)"}">
          <div class="pc-top"><span class="pc-watch">⌚</span><div><b>${esc(pr.name||"Joueur mystère")}</b><small>${title}</small></div></div>
          <div class="pc-fav">${fav?`${TRIBES[fav.t].icon}<b>${esc(fav.fr)}</b><small>Yo-kai préféré</small>`:"<small>Choisis ton Yo-kai préféré</small>"}</div>
          <div class="pc-stats"><div><b>${owned.size}</b><small>/245 Yo-kai</small></div><div><b>${legends}/5</b><small>légendaires</small></div><div><b>${pct(steps,TOTAL_STEPS)}%</b><small>histoire</small></div></div>
          ${pr.motto?`<p class="pc-motto">« ${esc(pr.motto)} »</p>`:""}<p class="pc-foot">Personnage : ${esc(pr.hero)} · Yo-kai Watch 1</p></div>
      </div>`;
    const upd=()=>{store.set("ykw1_profile",{name:$("#pName").value,hero:$("#pHero").value,fav:$("#pFav").value,motto:$("#pMotto").value});renderProfil()};
    ["#pHero","#pFav"].forEach(s=>$(s).onchange=upd);["#pName","#pMotto"].forEach(s=>$(s).onchange=upd);
    const summary=`🎮 Yo-kai Watch 1 — ${pr.name||"Joueur mystère"} (${title})\n📒 Médallium : ${owned.size}/245\n✨ Légendaires : ${legends}/5\n📖 Histoire : ${pct(steps,TOTAL_STEPS)}%${fav?`\n❤️ Yo-kai préféré : ${fav.fr}`:""}${pr.motto?`\n« ${pr.motto} »`:""}`;
    $("#pTxt").onclick=()=>{navigator.clipboard?.writeText(summary);$("#pInfo").textContent="✔ Résumé copié !"};
    $("#pPng").onclick=()=>{
      const cv=document.createElement("canvas");cv.width=800;cv.height=450;const x=cv.getContext("2d");
      const accent=getComputedStyle(document.documentElement).getPropertyValue("--red").trim()||"#e63946";
      const g=x.createLinearGradient(0,0,800,450);g.addColorStop(0,accent);g.addColorStop(1,"#ffc93c");x.fillStyle=g;x.fillRect(0,0,800,450);
      x.fillStyle="rgba(31,33,64,.88)";x.beginPath();x.roundRect(30,30,740,390,28);x.fill();
      x.fillStyle="#fff";x.font="bold 44px Fredoka, sans-serif";x.fillText(pr.name||"Joueur mystère",70,105);
      x.fillStyle="#ffc93c";x.font="24px Nunito, sans-serif";x.fillText(title,70,145);
      x.fillStyle="#fff";x.font="bold 30px Fredoka, sans-serif";
      [[owned.size+"/245","Yo-kai"],[legends+"/5","légendaires"],[pct(steps,TOTAL_STEPS)+"%","histoire"]].forEach(([v,l],i)=>{x.fillText(v,70+i*230,230);x.font="20px Nunito, sans-serif";x.fillStyle="#c9cbef";x.fillText(l,70+i*230,258);x.fillStyle="#fff";x.font="bold 30px Fredoka, sans-serif"});
      if(fav){x.font="26px Nunito, sans-serif";x.fillText("❤️ Yo-kai préféré : "+fav.fr,70,320)}
      if(pr.motto){x.font="italic 22px Nunito, sans-serif";x.fillStyle="#ffc93c";x.fillText("« "+pr.motto+" »",70,365)}
      x.fillStyle="#c9cbef";x.font="18px Nunito, sans-serif";x.fillText("Yo-kai Watch 1 · "+pr.hero,70,400);
      const a=document.createElement("a");a.download="carte-joueur-yokai.png";a.href=cv.toDataURL("image/png");a.click();$("#pInfo").textContent="✔ Image téléchargée !"};
  }

  /* =========== 8. PLAN DU SITE + MENU RAPIDE =========== */
  const DESC={accueil:"Présentation, lieux, personnages, Yo-kai du jour",bases:"Comment jouer, combats, rangs de montre",soluce:"Les 11 chapitres + l'après-jeu à cocher",medallium:"Les 245 Yo-kai, filtres et vue tableau",tribus:"Les 8 tribus et leurs bonus",boss:"Stratégies contre tous les boss",fusions:"Évolutions par niveau et fusions",legendaires:"Les 5 légendaires et leurs conditions",astuces:"Secrets et conseils",lieux:"Yo-kai rangés par quartier",bingo:"Que donne chaque pièce",equipes:"Équipes conseillées et classement",checklist:"Tout pour le 100 %",stats:"Ma progression détaillée",lexique:"Mots français / anglais",faq:"Questions fréquentes",planning:"Quoi faire selon mon chapitre",chasse:"Ma liste de Yo-kai à chercher",monequipe:"Composer et analyser ma roue",compare:"Comparer 3 Yo-kai",familles:"Liens d'évolution et de fusion",index:"Tous les noms de A à Z",donnees:"Journal et code de sauvegarde",objets:"Objets, boutiques, objets de fusion",quotidien:"Routine qui se remet à zéro chaque jour",chrono:"La date de chaque nouvel ami",imprimer:"Feuilles à imprimer",carte:"Plan cliquable des quartiers",carnet:"Niveaux, surnoms et chouchous",medailles:"Mes médailles page par page",collections:"Yo-kai regroupés par thème",graphiques:"Courbe et diagrammes",guides:"Débuter, erreurs à éviter, après-jeu",objectifs:"Mes objectifs personnels",sessions:"Mon temps de jeu",profil:"Ma carte de joueur à partager",plan:"Toutes les sections du site"};
  const GROUPS=[["📖 Le jeu",["plan","accueil","bases","soluce","boss","guides","astuces","faq","lexique"]],["📒 Les Yo-kai",["medallium","tribus","fusions","familles","legendaires","collections","index","compare"]],
    ["🗺️ Trouver",["planning","lieux","carte","bingo","chasse","objets"]],["🏆 Ma progression",["checklist","stats","graphiques","medailles","chrono","objectifs"]],["🎒 Mon espace",["monequipe","carnet","sessions","quotidien","profil","donnees","imprimer"]]];
  const label=id=>{const b=document.querySelector(`.tabs button[data-tab="${id}"]`);return b?b.textContent:id};
  function renderPlan(){
    $("#plan").innerHTML=`<h2 class="title">Plan du site</h2><p class="muted">Toutes les sections du guide, rangées par thème.</p>
      <div class="grid cards2">${GROUPS.map(([g,ids])=>`<div class="card"><h3>${g}</h3>${ids.filter(i=>$("#"+i)).map(i=>`<p class="plan-l" data-go="${i}"><b>${label(i)}</b><br><small class="muted">${DESC[i]||""}</small></p>`).join("")}</div>`).join("")}</div>`;
    $("#plan").querySelectorAll("[data-go]").forEach(e=>e.onclick=()=>openTab(e.dataset.go));
  }
  // Menu rapide dans la barre d'outils
  const menuBtn=el("button","tool-btn","☰ Sections");const menu=el("div","quick-menu");
  const wrap=el("div","menu-wrap");wrap.append(menuBtn,menu);document.querySelector(".toolbar").prepend(wrap);
  menuBtn.onclick=e=>{e.stopPropagation();menu.innerHTML=GROUPS.map(([g,ids])=>`<div class="qm-g"><b>${g}</b>${ids.filter(i=>$("#"+i)).map(i=>`<span data-go="${i}">${label(i)}</span>`).join("")}</div>`).join("");
    menu.querySelectorAll("[data-go]").forEach(s=>s.onclick=()=>{menu.classList.remove("open");openTab(s.dataset.go)});menu.classList.toggle("open")};
  document.addEventListener("click",e=>{if(!e.target.closest(".menu-wrap"))menu.classList.remove("open")});

  /* =========== branchement =========== */
  const RENDER={medailles:renderMedailles,collections:renderCollections,graphiques:renderGraphiques,guides:renderGuides,objectifs:renderObjectifs,sessions:renderSessions,profil:renderProfil,plan:renderPlan};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 6 : TOUS LES OBJETS, BOUTIQUES, INSECTES & POISSONS, CODES
   (à coller tout à la fin de script.js, APRÈS l'ajout 5)
================================================================= */
(function(){
  const NEW_TABS=[["tousobjets","🧰 Tous les objets"],["magasins","🏪 Les magasins"],["bestioles","🐞 Insectes & poissons"],["codes","🔑 Codes secrets"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});

  /* ---------- correction du vocabulaire officiel français ---------- */
  const FIX={"Animaximums":"Âmultimes","Animaximum":"Âmultime","Briseur de cœurs":"Six-coups foudre","briseur de cœurs":"six-coups foudre","Âme de général":"Âme du général","âme de général":"âme du général",
    "Âme invincible":"Âme imbattable","âme invincible":"âme imbattable","Haltère":"Poids","haltère":"poids","Poudre d'éternité":"Poudre de jouvence","poudre d'éternité":"poudre de jouvence",
    "Pince glaciale":"Pince de glace","pince glaciale":"pince de glace","Éclat maléfique":"Éclat démoniaque","éclat maléfique":"éclat démoniaque","Orbe du dragon":"Orbe de dragon","orbe du dragon":"orbe de dragon"};
  const FIX_RE=new RegExp(Object.keys(FIX).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
  const fixStr=s=>s.replace(FIX_RE,m=>FIX[m]);
  FUSIONS.forEach(f=>{f[1]=fixStr(f[1])});YOKAI.forEach(y=>{y.loc=fixStr(y.loc)});
  CHAPTERS.forEach(c=>{c.tip=fixStr(c.tip);c.steps=c.steps.map(fixStr)});TIPS.forEach(t=>{t[1]=fixStr(t[1])});
  const fixNode=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(FIX_RE.test(n.nodeValue)){FIX_RE.lastIndex=0;n.nodeValue=fixStr(n.nodeValue)}FIX_RE.lastIndex=0}};
  fixNode(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(a=>{if(a.nodeType===1)fixNode(a);else if(a.nodeType===3&&FIX_RE.test(a.nodeValue)){FIX_RE.lastIndex=0;a.nodeValue=fixStr(a.nodeValue)}FIX_RE.lastIndex=0}))).observe(document.body,{childList:true,subtree:true});

  /* ---------- DONNÉES : catégorie | nom | effet | où le trouver | prix | magasin ---------- */
  const ITEMS_RAW=`
riz|Riz à la prune|Rend très peu de PV|Tout pour tous (tous les quartiers)|1,00 €|tpt
riz|Riz dans une feuille|Rend très peu de PV|Tout pour tous, à partir du chapitre 4|1,40 €|tpt
riz|Riz œufs saumon|Rend pas mal de PV|Tout pour tous, à partir du chapitre 7|3,00 €|tpt
riz|Riz à la crevette|Rend beaucoup de PV|Tout pour tous de La Corniche, à partir du chapitre 8|6,00 €|tpt
pain|Sandwich|Rend un peu de PV|Tout pour tous|2,20 €|tpt
pain|Patte d'ours|Rend très peu de PV|Boulangerie La Malice ; boutique du Mont Sylvestre|1,00 €|malice
pain|Pain au curry|Rend un peu de PV|La Malice ; Mont Sylvestre|1,80 €|malice
pain|Baguette|Rend pas mal de PV|La Malice ; Mont Sylvestre|3,80 €|malice
pain|Blablagel|Rend beaucoup de PV|La Malice ; Mont Sylvestre|6,00 €|malice
bonbons|Chewing-gum|Rend très peu de PV|Bonbonnière ; Mont Sylvestre|0,10 €|bonbon
bonbons|Bonbon poisseux|Rend très peu de PV|Bonbonnière ; Mont Sylvestre|0,20 €|bonbon
bonbons|Chips géante|Rend très peu de PV|Bonbonnière ; Mont Sylvestre|0,30 €|bonbon
bonbons|Bonbons aux fruits|Rend très peu de PV|Bonbonnière ; Mont Sylvestre|1,20 €|bonbon
bonbons|Granité|Rend pas mal de PV|Bonbonnière à partir du chapitre 10 ; Mont Sylvestre|3,00 €|bonbon
bonbons|Pomme d'amour|Rend pas mal de PV|Bonbonnière à partir du chapitre 10 ; Mont Sylvestre|3,50 €|bonbon
lait|Lait|Remplit un peu la jauge d'âme|Accueil des sources chaudes ; Mont Sylvestre|1,20 €|sources
lait|Café au lait|Remplit pas mal la jauge d'âme|Sources chaudes ; Mont Sylvestre|2,00 €|sources
lait|Lait aux fruits|Remplit pas mal la jauge d'âme|Sources chaudes ; Mont Sylvestre|2,80 €|sources
lait|Lait merveilleux|Remplit énormément la jauge d'âme|Sources chaudes ; Mont Sylvestre|15,00 €|sources
jus|Y-Cola|Remplit un peu la jauge d'âme|Tout pour tous ; distributeurs (gare centrale, sources chaudes)|1,20 €|tpt
jus|Thé de l'âme|Remplit un peu la jauge d'âme|Distributeurs ; Mont Sylvestre|1,20 €|distrib
jus|Spiritizer Y|Remplit un peu la jauge d'âme|Distributeurs ; Mont Sylvestre|1,20 €|distrib
jus|VoltXtrême|Remplit toute la jauge d'âme|Rarement : combats et coffres|—|
hamb|Hamburger|Rend un peu de PV|Miam Burger ; Tout pour tous|2,60 €|miam
hamb|Cheeseburger|Rend pas mal de PV|Miam Burger|3,40 €|miam
hamb|Double burger|Rend beaucoup de PV|Miam Burger|5,00 €|miam
hamb|Burger Miam|Rend énormément de PV|Miam Burger, à partir du chapitre 8|8,80 €|miam
ramen|Ramen minute|Rend un peu de PV|Tout pour tous, à partir du chapitre 6|1,80 €|tpt
ramen|Ramen au poulet|Rend pas mal de PV|Ramen Bise du Nord|4,20 €|bise
ramen|Ramen deluxe|Rend beaucoup de PV|Ramen Bise du Nord|6,50 €|bise
ramen|Ramen complet|Rend énormément de PV|Ramen Bise du Nord|12,00 €|bise
chinois|Raviolis chinois|Rend un peu de PV|Pavillon du Soleil|1,80 €|soleil
chinois|Foie à l'oignon|Rend un peu de PV|Pavillon du Soleil|2,60 €|soleil
chinois|Omelette crabe|Rend pas mal de PV|Pavillon du Soleil|3,80 €|soleil
chinois|Crevette piment|Rend beaucoup de PV|Pavillon du Soleil|5,50 €|soleil
legumes|Carotte|Rend très peu de PV|Rue Marchande ; Mont Sylvestre|1,00 €|rue
legumes|Concombre|Rend très peu de PV|Rue Marchande ; Mont Sylvestre|1,00 €|rue
legumes|Pousse de bambou|Rend beaucoup de PV|Rue Marchande ; Mont Sylvestre|5,00 €|rue
legumes|Matsutake|Rend énormément de PV|Rue Marchande ; Mont Sylvestre|80,00 €|rue
viande|Cuisse de poulet|Rend un peu de PV|Rue Marchande ; Mont Sylvestre|1,80 €|rue
viande|Morceau de lard|Rend pas mal de PV|Rue Marchande ; Mont Sylvestre|3,40 €|rue
viande|Langue de bœuf|Rend beaucoup de PV|Rue Marchande ; Mont Sylvestre|5,50 €|rue
viande|Bœuf persillé|Rend énormément de PV|Rue Marchande ; Mont Sylvestre|180,00 €|rue
mer|Maquereau séché|Rend très peu de PV|La petite criée (Les Hauts de Granval)|1,40 €|criee
mer|Sériole|Rend un peu de PV|La petite criée|2,60 €|criee
mer|Oursin cru|Rend énormément de PV|La petite criée, à partir du chapitre 6|13,00 €|criee
mer|Thon premier choix|Rend énormément de PV|La petite criée, à partir du chapitre 9|150,00 €|criee
soin|Remède infect|Ranime un Yo-kai K.O. avec 25 % de ses PV|Hôpital (comptoir) ; Troc Safari ; combats ; coffres|30,00 €|hopital
soin|Remède amer|Ranime un Yo-kai K.O. avec 50 % de ses PV|Hôpital ; Troc Safari ; combats ; coffres|60,00 €|hopital
soin|Remède puissant|Ranime un Yo-kai K.O. avec 100 % de ses PV|Hôpital ; Troc Safari ; combats ; coffres|120,00 €|hopital
soin|Staminum|Endurance illimitée pendant 30 secondes (pour courir)|Hôpital ; coffres ; cachettes de Yo-kai|12,00 €|hopital
soin|Staminum alpha|Endurance illimitée pendant 60 secondes|Hôpital ; coffres|30,00 €|hopital
exp|Mini EXPorbe|Donne 10 points d'EXP|Troc Safari ; combats ; coffres|—|
exp|Petit EXPorbe|Donne 50 points d'EXP|Bric-et-Broc ; Troc Safari ; combats ; coffres|30,00 €|bric
exp|EXPorbe moyen|Donne 500 points d'EXP|Bric-et-Broc à partir du chapitre 10 ; combats ; coffres|150,00 €|bric
exp|Grand EXPorbe|Donne 2 000 points d'EXP|Bric-et-Broc ; combats ; coffres|540,00 €|bric
exp|Méga EXPorbe|Donne 8 000 points d'EXP|Combats ; coffres ; code secret|—|
exp|EXPorbe Sacré|Donne 20 000 points d'EXP|Combats ; coffres ; Yo-criminels|—|
poupee|Poupée de fuite|Permet de fuir un combat|Tout pour tous|5,00 €|tpt
poupee|Poupée de bronze|À revendre : 20 € au Tout pour tous|Combats ; coffres|—|
poupee|Poupée d'argent|À revendre : 200 € au Tout pour tous|Combats ; coffres|—|
poupee|Poupée d'or|À revendre : 600 € au Tout pour tous|Combats ; coffres ; code secret|—|
talisman|Talisman de force|Augmente la force d'un allié (en combat)|M. Talisman, Mont Sylvestre ; coffres|10,00 €|talisman
talisman|Talisman d'esprit|Augmente l'esprit d'un allié|M. Talisman, Mont Sylvestre ; coffres|10,00 €|talisman
talisman|Talisman de défense|Augmente la défense d'un allié|M. Talisman, Mont Sylvestre ; coffres|10,00 €|talisman
talisman|Talisman de vitesse|Augmente la vitesse d'un allié|M. Talisman, Mont Sylvestre ; coffres|10,00 €|talisman
livre|Les coups secrets|Augmente le niveau de l'attaque|Librairie Plume ; coffres|200,00 €|plume
livre|Techniques tip-top|Augmente le niveau de la technique|Librairie Plume ; coffres|200,00 €|plume
livre|Secrets de l'âme|Augmente le niveau de l'Âmultime|Librairie Plume ; coffres|200,00 €|plume
livre|La vie en tête|Réduit les chances que le Yo-kai flâne|Librairie Plume ; coffres|250,00 €|plume
livre|Pensez Karaté|Rend le Yo-kai grognon|Librairie Plume ; Troc Safari (3 sauterelles ou 1 ★)|9,80 €|plume
livre|Vivez Karaté|Rend le Yo-kai dur|Librairie Plume ; Troc Safari (3 daurades)|50,00 €|plume
livre|Dico-tech|Rend le Yo-kai logique|Librairie Plume ; Troc Safari (3 tortues ou 1 ★)|9,80 €|plume
livre|Techni-clopédie|Rend le Yo-kai futé|Librairie Plume ; Troc Safari (3 lucioles)|50,00 €|plume
livre|La défense de A à Z|Rend le Yo-kai prudent|Librairie Plume ; Troc Safari (3 coccinelles ou 1 ★)|9,80 €|plume
livre|Tout sur la défense|Rend le Yo-kai calme|Librairie Plume ; Troc Safari (3 ayus)|50,00 €|plume
livre|Docteur Tit'ange|Rend le Yo-kai gentil|Librairie Plume ; Troc Safari (3 carpes ou 1 ★)|9,80 €|plume
livre|Au revoir, Tit'ange|Rend le Yo-kai tendre|Librairie Plume ; Troc Safari (3 machaons)|50,00 €|plume
livre|Petite teigne|Rend le Yo-kai bizarre|Librairie Plume ; Troc Safari (3 poissons-chats ou 1 ★)|9,80 €|plume
livre|La teigne parfaite|Rend le Yo-kai cruel|Librairie Plume ; Troc Safari (3 black-bass)|50,00 €|plume
livre|Secours mag #7|Rend le Yo-kai altruiste|Librairie Plume ; Troc Safari (3 cétoines ou 1 ★)|9,80 €|plume
livre|Secours hors-série|Rend le Yo-kai dévoué|Librairie Plume ; Troc Safari (3 cigales du soir)|50,00 €|plume
equip|Bracelet usé|FOR +10 · VIT −5|Bric-et-Broc ; Troc Safari (5 coccinelles + 3 mantes) ; sur Tengubre ; coffre du Vieux manoir|50,00 €|bric
equip|Bracelet de rocker|FOR +18 · VIT −10|Bric-et-Broc ; Troc Safari (5 poissons-becs + 3 cigales brunes) ; récompense de requête|160,00 €|bric
equip|Bracelet de brute|FOR +25 · VIT −15|Bric-et-Broc ; Yo-criminel (semaine 2)|380,00 €|bric
equip|Bracelet solaire|FOR très augmentée · VIT diminuée (version encore plus forte)|Coffres de la Terr'heure ; Yo-criminel (semaine 22)|—|
equip|Bracelet obscur|FOR +50 · VIT −50|Coffres de la Terr'heure ; sur Zerberker ; Yo-criminel (semaine 26)|—|
equip|Anneau rouillé|ESP +10 · DÉF −5|Bric-et-Broc ; sur Toutouïe|50,00 €|bric
equip|Bague mimi|ESP +18 · DÉF −10|Bric-et-Broc ; récompense de requête|160,00 €|bric
equip|Anneau d'illusion|ESP +25 · DÉF −15|Bric-et-Broc ; récompense de requête|380,00 €|bric
equip|Anneau lunaire|ESP +35 · DÉF −20|Coffres de la Terr'heure ; Yo-criminel (semaine 7)|—|
equip|Anneau obscur|ESP très augmenté, gros défaut|Yo-criminel (semaine 52) ; coffres rares|—|
equip|Amulette vieillotte|DÉF +10 · ESP −5|Bric-et-Broc ; Troc Safari (tortues + sébastes) ; récompense de requête|50,00 €|bric
equip|Amulette runique|DÉF +18 · ESP −10|Bric-et-Broc ; récompense de requête|160,00 €|bric
equip|Amulette armure|DÉF +25 · ESP −15|Bric-et-Broc ; récompense de requête|380,00 €|bric
equip|Amulette céleste|DÉF très augmentée (meilleure amulette « normale »)|Récompense de la requête « Banquet des Yo-kai » ; coffres|—|
equip|Amulette obscure|DÉF très augmentée, gros défaut|Yo-criminel (semaine 18) ; coffres rares|—|
equip|Badge simple|VIT +10 · FOR −5|Bric-et-Broc|50,00 €|bric
equip|Badge brillant|VIT +18 · FOR −10|Bric-et-Broc|160,00 €|bric
equip|Badge d'Hermès|VIT +25 · FOR −15|Bric-et-Broc|380,00 €|bric
equip|Badge étoiles|VIT très augmentée (meilleur badge « normal »)|Récompense de la requête « Cache-cache ultime » ; coffres|—|
equip|Badge obscur|VIT très augmentée, gros défaut|Yo-criminel (semaine 11) ; coffres rares|—|
elem|Anneau du feu|Augmente la puissance du feu, baisse la défense contre le feu|Fusion : Bague normale + Rubis|—|
elem|Anneau de l'eau|Augmente la puissance de l'eau, baisse la défense contre l'eau|Fusion : Bague normale + Aigue-marine|—|
elem|Anneau de la foudre|Augmente la puissance de la foudre, baisse la défense contre la foudre|Fusion : Bague normale + Topaze|—|
elem|Anneau de la terre|Augmente la puissance de la terre, baisse la défense contre la terre|Fusion : Bague normale + Tourmaline|—|
elem|Anneau de la glace|Augmente la puissance de la glace, baisse la défense contre la glace|Fusion : Bague normale + Opale|—|
elem|Anneau du vent|Augmente la puissance du vent, baisse la défense contre le vent|Fusion : Bague normale + Émeraude|—|
elem|Amulette antifeu|Protège du feu, baisse un peu la défense|Fusion : Amulette vide + Rubis|—|
elem|Amulette imperméable|Protège de l'eau, baisse un peu la défense|Fusion : Amulette vide + Aigue-marine|—|
elem|Amulette parafoudre|Protège de la foudre, baisse un peu la défense|Fusion : Amulette vide + Topaze|—|
elem|Amulette antiterre|Protège de la terre, baisse un peu la défense|Fusion : Amulette vide + Tourmaline|—|
elem|Amulette antigel|Protège de la glace, baisse un peu la défense|Fusion : Amulette vide + Opale|—|
elem|Amulette coupevent|Protège du vent, baisse un peu la défense|Fusion : Amulette vide + Émeraude|—|
elem|Bague normale|Base des anneaux élémentaires|Bric-et-Broc|100,00 €|bric
elem|Amulette vide|Base des amulettes élémentaires|Bric-et-Broc|100,00 €|bric
elem|Rubis, Aigue-marine, Topaze, Tourmaline, Opale, Émeraude|Pierres pour les fusions élémentaires|Coffres ; combats|—|
special|Écaille ancienne|Équipement spécial|Fusion : Eau sacrée + Écaille cracra ; Yo-criminel (semaine 41)|—|
special|Octorgantelet|Équipement spécial|Fusion : Aura Octorgone + Gantelet abîmé ; Yo-criminel (semaine 35)|—|
special|Boule de cristal|Équipement spécial|Fusion : Cristal fissuré + Éclat de cristal ; Yo-criminel (semaine 47)|—|
special|Écharpe céleste|Équipement spécial|Fusion : Toupropre + Écharpe jaunie ; Yo-criminel (semaine 33)|—|
special|Clochettes (force, charme, vigueur, vitesse)|FOR +30 / ESP +50 / DÉF +50 / VIT +30, réservées aux Yo-kai cigales|Yo-criminels (semaines 3, 14, 20, 24) ; code secret|—|
special|Éventail de tengu|ESP +100 · VIT +100, réservé à la famille Tengu|Coffres / quêtes rares|—|
special|Gemme de protection, Ceinture de retenue…|Équipements à effet spécial|Codes secrets et Yo-criminels (voir l'onglet Codes secrets)|—|
fusion|Épée légendaire|Bonneto + cette épée = Sabri|Troc Safari (2 lucanes + 3 poissons à tête de serpent) ; quête au Coteau fleuri|—|
fusion|Épée maudite|Bonneto + cette épée = Padelou|Troc Safari (2 calmars lucioles + 3 criquets) ; quête au Coteau fleuri ; Photo Yo-kai|—|
fusion|Épée sacrée|Bonneto + cette épée = Orox|Laissée par Orcanos (5 %)|—|
fusion|Âme du général|Scatcheur + cette âme = Scarmouche|Troc Safari|—|
fusion|Âme imbattable|Coléroptère + cette âme = Rhinormous|Troc Safari (2 baudroies ★ + 3 scarabées rhinocéros ★) ; coffres de la Terr'heure|—|
fusion|Six-coups foudre|Cupistol + cet objet = Donjouant|Laissé par Donjouant (5 %)|—|
fusion|Sceptre d'amour*|Pitou + ce sceptre = Choubidou|Laissé par Choubidou (4 %)|—|
fusion|Orbe GHz|Padrézo + cet orbe = Émettor|Laissé par Émettor (5 %)|—|
fusion|Cape de blizzard|Chihuaglagla + cette cape = Froahuahua|Coffres de la Terr'heure ; quête de la montagne des menteurs (Monde des Yo-kai)|—|
fusion|Pince de glace|Angélik + cette pince = Blizzaria|Coffres de la Terr'heure ; quête du col de la faim (Monde des Yo-kai)|—|
fusion|Poids|Tortico + ce poids = Payn|Laissé par Payn (5 %)|—|
fusion|Éclat démoniaque|Timidémon + cet éclat = Belzel|Coffres de la Terr'heure ; quête de la montagne des menteurs|—|
fusion|Poudre de jouvence|Cenridion + cette poudre = Jouvencia|Coffres de la Terr'heure ; quête du col de la faim|—|
fusion|Goutte de joie|Noko + cette goutte = Nénunoko|Laissée par Noko (5 %)|—|
fusion|Orbe de dragon|Dracounet + cet orbe = Sire Dragon|Coffres de la Terr'heure ; quête de la route des voyous ; Photo Yo-kai|—|
fusion|Lingot de platine|Castelius I + ce lingot = Castelius MAX|Scène avec Castelius I au centre-ville ; laissé par Castelius MAX (2 %)|—|
fusion|Eau sacrée + Écaille cracra|Se fusionnent en Écaille ancienne|Coffres ; combats|—|
fusion|Aura Octorgone + Gantelet abîmé|Se fusionnent en Octorgantelet|Coffres ; combats|—|
fusion|Cristal fissuré + Éclat de cristal|Se fusionnent en Boule de cristal|Coffres ; combats|—|
fusion|Toupropre + Écharpe jaunie|Se fusionnent en Écharpe céleste|Coffres ; récompenses de requêtes|—|
piece|Pièces de couleur (8 couleurs)|1 Yo-kai ou objet au Bingo-kai, souvent de la tribu de la couleur|Troc Safari (insectes + poissons, voir l'onglet Insectes & poissons) ; coffres ; codes secrets|—|
piece|Pièce spéciale|Yo-kai rares de toutes les tribus|Coffres ; événements|—|
piece|Pièce 5 étoiles|Yo-kai très rares|Codes secrets (ex. « Thank you ») ; récompenses|—|
piece|Pièce frisson|Yo-kai rares variés|Codes secrets ; récompenses|—|
piece|Pièces précieuses (saphir, émeraude, rubis, topaze, diamant)|Donnent les Nyan précieux|Codes QR à la banque|—|
`;
  const CATS={riz:"🍙 Riz",pain:"🍞 Pain",bonbons:"🍬 Bonbons",lait:"🥛 Lait",jus:"🥤 Jus",hamb:"🍔 Hamburgers",ramen:"🍜 Ramen",chinois:"🥟 Chinois",legumes:"🥦 Légumes",viande:"🍖 Viande",mer:"🐟 Fruits de mer",
    soin:"💊 Soins & remèdes",exp:"🟢 EXPorbes",poupee:"🧸 Poupées",talisman:"🧿 Talismans",livre:"📚 Livres",equip:"📿 Équipements",elem:"🔥 Équipements élémentaires",special:"✨ Équipements spéciaux",fusion:"🔮 Objets de fusion",piece:"🪙 Pièces du Bingo-kai"};
  const FOODCATS=["riz","pain","bonbons","lait","jus","hamb","ramen","chinois","legumes","viande","mer"];
  const ITEMS=ITEMS_RAW.trim().split("\n").map((l,i)=>{const[c,n,e,w,p,s]=l.split("|");return{id:i,c,n,e,w,p,s}});
  let gotItems=new Set(store.get("ykw1_items",[]));

  /* =========== 1. TOUS LES OBJETS =========== */
  function renderTousObjets(){
    const p=$("#tousobjets");const st=p.dataset;
    const cat=st.cat||"";const q=norm(st.q||"");
    const list=ITEMS.filter(it=>(!cat||(cat==="nourriture"?FOODCATS.includes(it.c):it.c===cat))&&(!q||norm(it.n+" "+it.e+" "+it.w).includes(q)));
    p.innerHTML=`<h2 class="title">Tous les objets du jeu</h2>
      <p class="muted">${ITEMS.length} fiches : nourriture, soins, EXPorbes, livres, équipements, objets de fusion, pièces… avec leur effet, où les trouver et leur prix. Coche ceux que tu possèdes (${gotItems.size} cochés).</p>
      <div class="filters"><input id="itSearch" type="search" placeholder="Chercher un objet, un effet, un magasin…" value="${esc(st.q||"")}"></div>
      <div class="chips" id="itCats"></div>
      <p class="muted">${list.length} objet(s)</p><div id="itList"></div>
      <div class="card" style="margin-top:18px"><h3>💡 Bon à savoir</h3>
        <p>• <b>Coffres de la Terr'heure</b> : beaucoup d'objets de fusion rares s'y cachent. Ramasse-les avant de sortir !</p>
        <p>• <b>« Laissé par »</b> : l'objet peut tomber à la fin d'un combat contre ce Yo-kai (le pourcentage est la chance).</p>
        <p>• <b>Troc Safari</b> : échange tes insectes et poissons contre des objets (voir l'onglet Insectes & poissons).</p>
        <p class="muted">Les prix sont ceux de la version 3DS. Les noms marqués * n'ont pas pu être vérifiés en version française.</p></div>`;
    const ic=$("#itCats");
    [["","Tous"],["nourriture","🍽️ Toute la nourriture"],...Object.entries(CATS)].forEach(([k,l])=>{const c=el("button","chip"+(cat===k?" chip-on":""),l);c.onclick=()=>{st.cat=k;renderTousObjets()};ic.append(c)});
    const si=$("#itSearch");si.oninput=()=>{st.q=si.value;const pos=si.selectionStart;renderTousObjets();const n=$("#itSearch");n.focus();n.setSelectionRange(pos,pos)};
    const groups={};list.forEach(it=>{(groups[it.c]??=[]).push(it)});
    Object.entries(groups).forEach(([c,its])=>{
      const box=el("div","card it-group",`<h3>${CATS[c]} <span class="muted">(${its.length})</span></h3>`);
      const t=el("div","table-wrap");t.innerHTML=`<table class="it-table"><thead><tr><th>✔</th><th>Objet</th><th>Effet</th><th>Où le trouver</th><th>Prix</th></tr></thead><tbody></tbody></table>`;
      its.forEach(it=>{const tr=el("tr",gotItems.has(it.n)?"it-have":"",`<td><input type="checkbox" ${gotItems.has(it.n)?"checked":""}></td><td><b>${esc(it.n)}</b></td><td>${esc(it.e)}</td><td class="small-loc">${esc(it.w)}</td><td class="nowrap">${esc(it.p)}</td>`);
        tr.querySelector("input").onchange=e=>{e.target.checked?gotItems.add(it.n):gotItems.delete(it.n);store.set("ykw1_items",[...gotItems]);tr.classList.toggle("it-have",e.target.checked)};
        t.querySelector("tbody").append(tr)});
      box.append(t);$("#itList").append(box);
    });
  }

  /* =========== 2. LES MAGASINS =========== */
  const SHOPS=[
    {k:"tpt",n:"🏪 Tout pour tous",w:"Supérettes dans plusieurs quartiers (Coteau fleuri, Les Hauts, centre-ville, Quartier des boutiques, La Corniche)",d:"Le magasin de base. Le stock s'agrandit au fil des chapitres. Celui de La Corniche vend en plus le Riz à la crevette."},
    {k:"malice",n:"🥐 Boulangerie La Malice",w:"En ville (et stand au Mont Sylvestre)",d:"Tous les pains."},
    {k:"bonbon",n:"🍭 Bonbonnière",w:"En ville (et stand au Mont Sylvestre)",d:"Bonbons pas chers, idéals pour les Yo-kai qui adorent les bonbons."},
    {k:"sources",n:"♨️ Sources chaudes",w:"Coteau fleuri",d:"L'accueil vend tous les laits. Des distributeurs se trouvent aussi dans le hall."},
    {k:"distrib",n:"🥤 Distributeurs",w:"Gare centrale de Granval, sources chaudes…",d:"Jus pour remplir la jauge d'âme. Le VoltXtrême, lui, ne s'achète pas."},
    {k:"miam",n:"🍔 Miam Burger",w:"Ville",d:"Tous les hamburgers. Le Burger Miam arrive au chapitre 8."},
    {k:"bise",n:"🍜 Ramen Bise du Nord",w:"Ville",d:"Les ramens les plus nourrissants."},
    {k:"soleil",n:"🥟 Pavillon du Soleil",w:"Ville",d:"Restaurant de cuisine chinoise."},
    {k:"rue",n:"🥕 Rue Marchande",w:"Quartier des boutiques",d:"Primeur (légumes) et boucherie (viande). Le Mont Sylvestre a aussi des stands similaires."},
    {k:"criee",n:"🐟 La petite criée",w:"Les Hauts de Granval",d:"Fruits de mer. Vend aussi des poissons et de l'appât (1,00 €) pour la pêche."},
    {k:"hopital",n:"🏥 Hôpital (comptoir)",w:"Ville",d:"Remèdes pour ranimer tes Yo-kai et Staminums pour courir plus longtemps."},
    {k:"bric",n:"🏺 Bric-et-Broc",w:"Quartier des boutiques (antiquaire)",d:"Le magasin des équipements et des EXPorbes. Vend aussi quelques équipements spéciaux à effet unique."},
    {k:"plume",n:"📚 Librairie Plume",w:"En ville",d:"Les livres qui améliorent les attaques ou changent le caractère de tes Yo-kai."},
    {k:"talisman",n:"🧿 M. Talisman",w:"Mont Sylvestre",d:"Les quatre talismans qui renforcent un allié en combat."},
    {k:"troc",n:"🦗 Troc Safari",w:"En ville",d:"Pas d'argent ici : tu échanges tes insectes et poissons contre des pièces du Bingo-kai, des livres, des équipements et des objets de fusion rares. Vend aussi du sirop pour attirer les insectes (1,00 €)."}
  ];
  function renderMagasins(){
    const p=$("#magasins");
    p.innerHTML=`<h2 class="title">Les magasins de Granval</h2>
      <p class="muted">Chaque magasin avec tout ce qu'il vend et à quel prix (version 3DS). Clique sur un magasin pour voir son stock.</p>
      <div id="shopList"></div>`;
    SHOPS.forEach(s=>{
      const its=ITEMS.filter(it=>it.s===s.k);
      const extra=s.k==="troc"?TRADES.map(([r,c])=>`<tr><td><b>${r}</b></td><td>${c}</td></tr>`).join(""):"";
      const d=el("details","chapter");
      d.innerHTML=`<summary><span class="num">${s.k==="troc"?TRADES.length:its.length}</span><span class="ch-title">${s.n} <span class="muted">· ${s.w}</span></span></summary>
        <div class="ch-body"><p>${s.d}</p><div class="table-wrap"><table><thead><tr><th>${s.k==="troc"?"Tu obtiens":"Objet"}</th><th>${s.k==="troc"?"Tu donnes":"Prix"}</th>${s.k==="troc"?"":"<th>Effet</th>"}</tr></thead><tbody>
        ${s.k==="troc"?extra:its.map(it=>`<tr><td><b>${esc(it.n)}</b></td><td class="nowrap">${esc(it.p)}</td><td>${esc(it.e)}${/chapitre/.test(it.w)?` <small class="muted">(${esc(it.w.match(/à partir du chapitre \d+/)?.[0]||"")})</small>`:""}</td></tr>`).join("")}
        </tbody></table></div></div>`;
      $("#shopList").append(d);
    });
  }

  /* =========== 3. INSECTES & POISSONS =========== */
  const BUGS=["Cigale brune","Cigale verte","Cigale du soir","Coccinelle","Sauterelle","Criquet","Mante religieuse","Luciole","Machaon","Cétoine","Longicorne","Scarabée rhinocéros","Lucane","Lucane cerf-volant"];
  const FISH=["Carpe","Poisson-chat","Black-bass","Ayu","Poisson à tête de serpent","Tortue","Sébaste","Maquereau","Daurade","Poisson-bec","Baudroie","Poisson-vache","Calmar luciole","Méduse","Huchon géant","Marlin"];
  const TRADES=[
    ["🔴 Pièce rouge","1 poisson-bec + 2 sauterelles"],["🟡 Pièce jaune","1 cigale brune + 2 sébastes"],["🟠 Pièce orange","1 longicorne + 2 poissons-chats"],["🩷 Pièce rose","1 machaon + 3 carpes"],
    ["🟢 Pièce verte","1 mante religieuse + 3 tortues"],["🔵 Pièce bleue","1 maquereau + 3 cigales vertes"],["🟣 Pièce violette","1 luciole + 3 coccinelles"],["🩵 Pièce bleu ciel","1 black-bass + 2 cétoines"],
    ["📚 Pensez Karaté","3 sauterelles (ou 1 ★)"],["📚 Dico-tech","3 tortues (ou 1 ★)"],["📚 La défense de A à Z","3 coccinelles (ou 1 ★)"],["📚 Docteur Tit'ange","3 carpes (ou 1 ★)"],
    ["📚 Petite teigne","3 poissons-chats (ou 1 ★)"],["📚 Secours mag #7","3 cétoines (ou 1 ★)"],["📚 Vivez Karaté","3 daurades"],["📚 Techni-clopédie","3 lucioles"],
    ["📚 Tout sur la défense","3 ayus"],["📚 Au revoir, Tit'ange","3 machaons"],["📚 La teigne parfaite","3 black-bass"],["📚 Secours hors-série","3 cigales du soir"],
    ["📿 Bracelet usé","5 coccinelles + 3 mantes religieuses"],["📿 Bracelet de rocker","5 poissons-becs + 3 cigales brunes"],
    ["🗡️ Épée légendaire","2 lucanes + 3 poissons à tête de serpent"],["🗡️ Épée maudite","2 calmars lucioles + 3 criquets"],["💪 Âme imbattable","2 baudroies ★ + 3 scarabées rhinocéros ★"],["💪 Âme du général","Échange au Troc Safari"]
  ];
  function renderBestioles(){
    let caught=new Set(store.get("ykw1_caught",[]));
    const p=$("#bestioles");
    const all=[...BUGS,...FISH];const uses=n=>{const re=new RegExp("(^|[^a-z])"+norm(n).replace(/([a-z])(?=[ -]|$)/g,"$1s?")+"($|[^a-z])");return TRADES.filter(t=>{let x=norm(t[1]);if(!/calmar/.test(norm(n)))x=x.replace(/calmars? lucioles?/g,"#");return re.test(x)}).map(t=>t[0])};
    p.innerHTML=`<h2 class="title">Insectes & poissons</h2>
      <p class="muted">Attrape les insectes avec le filet (arbres, herbes) et pêche avec la canne (obtenue au chapitre 5). Chaque espèce existe aussi en version rare ★. Coche ceux que tu as attrapés : <b>${[...caught].filter(c=>all.includes(c)).length}/${all.length}</b>.</p>
      <div class="grid cards2">
        <div class="card"><h3>🐞 Insectes (${BUGS.length})</h3><ul class="steps" id="bugList"></ul></div>
        <div class="card"><h3>🎣 Poissons (${FISH.length})</h3><ul class="steps" id="fishList"></ul></div>
      </div>
      <h2 class="title">Le Troc Safari : à quoi servent tes prises ?</h2>
      <p class="muted">Garde tes insectes et poissons : ils s'échangent contre des pièces du Bingo-kai, des livres, des équipements et des objets de fusion.</p>
      <div class="table-wrap"><table><thead><tr><th>Tu obtiens</th><th>Tu donnes</th></tr></thead><tbody>${TRADES.map(([r,c])=>`<tr><td><b>${r}</b></td><td>${c}</td></tr>`).join("")}</tbody></table></div>
      <div class="card" style="margin-top:16px"><h3>🎯 Astuces de capture</h3>
        <p>• Les insectes se cachent dans les <b>arbres</b> (cigales, scarabées, lucanes) et les <b>hautes herbes</b> (sauterelles, mantes…). Le sirop du Troc Safari en attire davantage.</p>
        <p>• Pour pêcher, il faut de l'<b>appât</b> (petite criée). Rivières, étang du Mont Sylvestre et bord de mer n'ont pas les mêmes poissons.</p>
        <p>• Les versions <b>★</b> sont rares mais valent souvent bien plus au Troc Safari.</p>
        <p class="muted">Noms d'insectes et de poissons traduits par le guide : ils peuvent différer un peu du jeu.</p></div>`;
    const fill=(arr,id)=>arr.forEach(n=>{const li=el("li",caught.has(n)?"checked":"");const cb=el("input");cb.type="checkbox";cb.checked=caught.has(n);
      cb.onchange=()=>{cb.checked?caught.add(n):caught.delete(n);store.set("ykw1_caught",[...caught]);renderBestioles()};
      const u=uses(n);li.append(cb,el("span","",`${esc(n)}${u.length?` <small class="muted">→ ${u.slice(0,3).join(", ")}${u.length>3?"…":""}</small>`:""}`));$(id).append(li)});
    fill(BUGS,"#bugList");fill(FISH,"#fishList");
  }

  /* =========== 4. CODES SECRETS =========== */
  const CODES=[["SHARP3R","Reversword*"],["SH1N1ER","Poupée d'or"],["H3ALTH13R","Méga EXPorbe"],["PR0T3CT10N","Gemme de protection"],["MOOOOOOO","Clochette de force"],
    ["C0URAG3","Pièce rouge"],["MYST3RY","Pièce jaune"],["STR3NGTH","Pièce orange"],["CHAR1SMA","Pièce rose"],["WARMTH","Pièce verte"],["C00LN3SS","Pièce bleue"],["W31RDN3SS","Pièce violette"],["CAG1N3SS","Pièce bleu ciel"],
    ["Thank you","Pièce 5 étoiles"],["L3TM3W1N","Pièce 5 étoiles"],["G00DLUCK","Pièce 5 étoiles"],["G3TAG00D1","Pièce 5 étoiles"],["PL3AS3W1N","Pièce 5 étoiles"],["1G00DTURN","Pièce 5 étoiles"],
    ["5P3CT3R","Pièce 5 étoiles"],["5P1R1T","Pièce 5 étoiles"],["5P00KY","Pièce 5 étoiles"],["B1Z4RR3","Pièce 5 étoiles"],["UNC@NNY","Pièce 5 étoiles"],["MY5T3R10U5","Pièce 5 étoiles"],["3N16M4T1C","Pièce 5 étoiles"],["CRYPT1C","Pièce 5 étoiles"],["PH@NT0M","Pièce 5 étoiles"],["GH0STL1K3","Pièce 5 étoiles"],
    ["TW0B1T5","Pièce frisson"],["FOURB1T5","Pièce frisson"],["31GHTB1T5","Pièce frisson"],["AD0LLAR","Pièce frisson"],["U4WH15P3R","Pièce frisson"],["ST4NDUP","Pièce frisson"],["ANDH0LL3R","Pièce frisson"],
    ["GH05TLY","Pièce frisson"],["3TH3R3@L","Pièce frisson"],["5P3CTR@L","Pièce frisson"],["PH@NT@5M","Pièce frisson"],["33R13","Pièce frisson"],["WR@1THL1K3","Pièce frisson"],["UN34RTHLY","Pièce frisson"],["H4UNT3D","Pièce frisson"],["5H@D0WY","Pièce frisson"],["@PP@R1T10N","Pièce frisson"]];
  const CRIMINALS=[["Nogo","asc","Grand EXPorbe"],["Fullgramps","Ank","Bracelet de brute"],["Doppelnyan","ojXr","Clochette de vitesse"],["Tattletwin","HhZ7","Poupée d'argent"],["Bogusus","cTvth","Méga EXPorbe"],["Blazioff","z4jy3","Pièce bleue"],
    ["Falsina","ERGddj","Anneau lunaire"],["Grimples","8RMtS9a","Reflector*"],["Shin","YKz58zb","EXPorbe Sacré"],["Papa Dolt","cXBmoYmv","Vampiric Fangs*"],["Zerogu","fkcKmC9o","Badge obscur"],["Cadout","tjG","Pièce jaune"],
    ["Mochisless","NaIx","Manteau d'allégresse"],["Buher","TwG","Clochette de vigueur"],["Sushinoma","rQYqwf","Ceinture de retenue"],["Chaninverse","mJBJK","Poupée d'or"],["Castelilose","C3j5rBs","Gourde sans fond"],["Zeroberker","rAzkFDUV","Amulette obscure"],
    ["Roughraffony","HzK","Pièce orange"],["Enofly","hNcD","Clochette de charme"],["Fi-knight","srsvv","Turnabeads*"],["Lodon't","2rBkYbb","Bracelet solaire"],["Daizn't","uSF","Coiffe de singe"],["Ol' Slap Stick","cJxR","Clochette de force"],
    ["Neverfore","enyQKc","Batte cloutée"],["Manjimitate","kHfynh5Y","Bracelet obscur"],["Negatibuzz-kill","WdF","EXPorbe Sacré"],["Watkappa","dqu","Reversword*"],["Komasham","zDCJ","Ritzy Studs*"],["Whoopie","Eqyf","Meteor Badge*"],
    ["Illow","FPKZj","Thick Specs*"],["Copyled","F3FAcW9G","Pièce rose"],["Pakka","AkLdjF3","Écharpe céleste"],["Koshame","cjUwfYN","Sleepillow*"],["Fussky","xDRt9n84","Octorgantelet"],["Recap","Afx","Sleep 'n' Study*"],
    ["Fouwl","JSGpG","Die of Fate*"],["Dullabel","MkE","Pièce verte"],["Cheatler","h4QRad","Iron Plates*"],["Impistol","sPFE","Pièce violette"],["Blamedian","Fxw4SnF","Écaille ancienne"],["Rhinopposite","LWjsEP","Cicada Sword*"],
    ["Geezel","WakHxN5X","Gemme de protection"],["Pandull","xyg","Pièce rouge"],["Conger","KsBP","Ski Mask*"],["Bummer","HtXLA","Galaxy Charm*"],["Mimicevil","T6hQXwz","Boule de cristal"],["Trippa","gkH","Sticker of Hate*"],
    ["Shaggie","KwPS","Pièce bleu ciel"],["Sdend","trzSf","Poupée d'or"],["Falspy","rFFP8m","EXPorbe Sacré"],["Apni","zbMk2Cph","Anneau obscur"]];
  function renderCodes(){
    let used=new Set(store.get("ykw1_codes",[]));
    const week=Math.floor((Date.now()-new Date("2015-11-09T00:00:00").getTime())/(7*864e5))%52;
    const cur=CRIMINALS[week];
    const p=$("#codes");
    p.innerHTML=`<h2 class="title">Codes secrets</h2>
      <div class="card warn"><p>🔑 Les codes se tapent au <b>2e guichet du bureau de poste</b> des Hauts de Granval. Chaque code ne marche <b>qu'une fois par sauvegarde</b>.</p>
      <p class="muted">⚠️ Ces codes viennent de la version 3DS en anglais. Ils devraient fonctionner aussi en version française, mais je n'ai pas pu le vérifier. Les noms d'équipements marqués * sont en anglais (nom VF non vérifié).</p></div>
      <h2 class="title">Codes d'objets (${CODES.length})</h2>
      <p class="muted">Clique sur un code pour le copier, coche-le une fois utilisé (${[...used].filter(c=>CODES.some(x=>x[0]===c)).length}/${CODES.length}).</p>
      <div class="code-grid" id="codeGrid"></div>
      <h2 class="title">Les Yo-criminels</h2>
      <div class="card"><p>Chaque semaine, un « Yo-criminel » (un faux Yo-kai recherché) se cache en ville. Retrouve-le et il te donne son <b>mot de passe</b> lettre par lettre. Tape-le au bureau de poste pour gagner un <b>trophée</b> et un objet. Un code ne marche que <b>pendant sa semaine</b>, et la liste recommence toutes les 52 semaines.</p>
      <p class="this-week">📅 Cette semaine (calcul pour la version 3DS) : <b>semaine ${week+1}</b> → <b>${esc(cur[0])}</b> · code <code>${esc(cur[1])}</code> · récompense : ${esc(cur[2])}</p></div>
      <div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Sem.</th><th>Yo-criminel (VO)</th><th>Code</th><th>Objet gagné</th></tr></thead>
      <tbody>${CRIMINALS.map((c,i)=>`<tr class="${i===week?"cur-week":""}"><td>${i+1}</td><td>${esc(c[0])}</td><td><code>${esc(c[1])}</code></td><td>${esc(c[2])}</td></tr>`).join("")}</tbody></table></div>`;
    CODES.forEach(([code,rew])=>{const d=el("div","code-card"+(used.has(code)?" used":""),`<code>${esc(code)}</code><span>${esc(rew)}</span><label><input type="checkbox" ${used.has(code)?"checked":""}> utilisé</label>`);
      d.querySelector("code").onclick=()=>{navigator.clipboard?.writeText(code);d.querySelector("code").classList.add("copied");setTimeout(()=>d.querySelector("code").classList.remove("copied"),900)};
      d.querySelector("input").onchange=e=>{e.target.checked?used.add(code):used.delete(code);store.set("ykw1_codes",[...used]);d.classList.toggle("used",e.target.checked)};
      $("#codeGrid").append(d)});
  }

  /* =========== branchement =========== */
  const RENDER={tousobjets:renderTousObjets,magasins:renderMagasins,bestioles:renderBestioles,codes:renderCodes};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 7 : QUÊTES, REQUÊTES, MÉCANIQUES CACHÉES, COMBATS QUOTIDIENS
   (à coller tout à la fin de script.js, APRÈS l'ajout 6)
================================================================= */
(function(){
  const NEW_TABS=[["quetes","📜 Les 111 quêtes"],["requetes","🙋 Les requêtes"],["mecaniques","⚙️ Mécaniques cachées"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});

  /* ---------- corrections de l'ajout 6 (sources de 2 équipements) ---------- */
  const FIX7={"Récompense de la requête « Banquet des Yo-kai » ; coffres":"Quête « Big Boss Cat » (laverie, chapitre 11) ; coffres",
    "Récompense de la requête « Cache-cache ultime » ; coffres":"Quête « Yo-kai Banquet » (Vieux manoir, chapitre 11) ; coffres"};
  const fix7=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){for(const k in FIX7)if(n.nodeValue.includes(k))n.nodeValue=n.nodeValue.split(k).join(FIX7[k])}};
  fix7(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(a=>{if(a.nodeType===1)fix7(a)}))).observe(document.body,{childList:true,subtree:true});

  /* ---------- traductions lieux / personnages / objets ---------- */
  const PLACE=[["Springdale Elementary Roof","Toit de l'école de Granval"],["Springdale Elementary","École de Granval"],["Uptown Springdale","Les Hauts de Granval"],["Blossom Heights","Coteau fleuri"],["Downtown Springdale","Centre-ville"],
    ["Shopper's Row","Quartier des boutiques"],["Breezy Hills","La Corniche"],["Mount Wildwood","Mont Sylvestre"],["Banter Bakery","Boulangerie La Malice"],["Jungle Hunter","Troc Safari"],["Bernstein House","Maison de Bear"],
    ["Hot Springs Lobby","Sources chaudes (accueil)"],["Candy Stop","Bonbonnière"],["Shoten Temple","Temple de la Voie"],["Springdale Community Center","Centre communautaire"],["Foundation Academy","Académie"],
    ["Everymart Downtown","Tout pour tous (centre-ville)"],["Springdale Business Tower","Tour de commerce Granval"],["Arcadia Arcade","Salle d'arcade"],["Frostia's Place","Bar de Mme Frost"],["Springdale Central Station","Gare centrale"],
    ["Sun Pavilion","Pavillon du Soleil"],["North Wind Ramen","Ramen Bise du Nord"],["Superior Style","Salon de coiffure"],["Mary's Coin Laundry","Laverie"],["Timers & More","Au Phil du temps"],["Tranquility Apts.","Résidence"],
    ["Springdale Flower Road","Rue Marchande"],["Whatta Find","Bric-et-Broc"],["Fortune Hospital","Hôpital"],["Gourd Pond Museum","Musée lac des Coloquintes"],["Old Mansion Main House","Vieux manoir (maison principale)"],
    ["Nom Burger","Miam Burger"],["Archer House","Maison de Matt"],["Wisteria Gardens Entrance","Entrée des jardins de glycines"],["Byrd House Main Room","Maison de M. Byrd"],["Liar Mountain","Montagne des menteurs (Monde des Yo-kai)"],
    ["Hooligan Road","Route des voyous (Monde des Yo-kai)"],["Hungry Pass","Col de la faim (Monde des Yo-kai)"],["Yo-kai World Entry Hall","Monde des Yo-kai (entrée)"],["Infinite Inferno 1st Circle","Limbes éternelles (cercle 1)"],["Mount Wildwood","Mont Sylvestre"]];
  const NPC={"Mom":"Maman","Staff":"Employé","Man":"Homme","Woman":"Femme","Lady":"Dame","Boy":"Garçon","Girl":"Fille","Student":"Élève","Office Worker":"Employé de bureau","Officer":"Policier","Eddie":"Matt",
    "Mr. Goodsight":"l'horloger","Mr. Zen":"le moine","Worker":"Ouvrier","Site Foreman":"Chef de chantier","Caregiver":"Puéricultrice","High Schooler":"Lycéen","Guy":"Jeune homme","Nurse":"Infirmière","Boyfriend":"Petit ami",
    "Businessman":"Homme d'affaires","Eddie's Mom":"Mère de Matt","Station Staff":"Employé de gare","Plain Idol":"Idole","Doctor":"Médecin","Old Man":"Vieil homme","Wise Old Man":"Vieux sage","Dog":"Chien","Bird":"Oiseau","Mr. Stone":"M. Stone","Fancy Pants":"Élégant","Mr. Byrd":"M. Byrd","Request":"Panneau","Side quest":""};
  const ITEM_FR={"10-Cent Gum":"Chewing-gum","Gooey Candy":"Bonbon poisseux","Giant Cracker":"Chips géante","Blehgel":"Blablagel","Li'l Angel Heals":"Docteur Tit'ange","Defense Talisman":"Talisman de défense","Nasty Medicine":"Remède infect",
    "Bronze Doll":"Poupée de bronze","Silver Doll":"Poupée d'argent","Chicken Thigh":"Cuisse de poulet","Support Life #7":"Secours mag #7","Fruit Drops":"Bonbons aux fruits","Spell Bell":"Clochette de charme","Worn Bangle":"Bracelet usé",
    "Slab Bacon":"Morceau de lard","Cheery Coat":"Manteau d'allégresse","Medium Exporb":"EXPorbe moyen","Small Exporb":"Petit EXPorbe","Skill Compendium":"Dico-tech","Plain Ring":"Bague normale","Blank Charm":"Amulette vide",
    "Simple Badge":"Badge simple","Shrimp Rice Ball":"Riz à la crevette","Get Guarding":"La défense de A à Z","Spirit Talisman":"Talisman d'esprit","Aged Charm":"Amulette vieillotte","Staminum Alpha":"Staminum alpha",
    "Fresh Urchin":"Oursin cru","The Pest's Quest":"Petite teigne","Roe Rice Ball":"Riz œufs saumon","Shiny Badge":"Badge brillant","A Serious Life":"La vie en tête","Think Karate":"Pensez Karaté","Use Karate":"Vivez Karaté",
    "Runic Charm":"Amulette runique","Pot Stickers":"Raviolis chinois","Beef Tongue":"Langue de bœuf","Hidden Hits":"Les coups secrets","Pork Ramen":"Ramen au poulet","Guard Gloriously":"Tout sur la défense",
    "Speed Talisman":"Talisman de vitesse","The Perfect Pest":"La teigne parfaite","Illusion Ring":"Anneau d'illusion","Hermes Badge":"Badge d'Hermès","Everything Ramen":"Ramen complet","Nail Bat":"Batte cloutée",
    "Support Special":"Secours hors-série","Nom Burger":"Burger Miam","Ramen Cup":"Ramen minute","Big Bottle":"Gourde sans fond","Clenzall":"Toupropre","VoltXtreme":"VoltXtrême","Skill Encyclopedia":"Techni-clopédie",
    "Tourmaline":"Tourmaline","Water Ring":"Anneau de l'eau","Bitter Medicine":"Remède amer","Flood Charm":"Amulette imperméable","Opal":"Opale","Lightning Ring":"Anneau de la foudre","Emerald":"Émeraude","Pretty Ring":"Bague mimi",
    "Yellowed Sash":"Écharpe jaunie","Brute Bracer":"Bracelet de brute","Crystal Shard":"Éclat de cristal","Aquamarine":"Aigue-marine","Ruby":"Rubis","Rocker Wrist":"Bracelet de rocker","Armor Charm":"Amulette armure",
    "Bolt Charm":"Amulette parafoudre","Cracked Crystal":"Cristal fissuré","Lunar Ring":"Anneau lunaire","Topaz":"Topaze","Restraint Belt":"Ceinture de retenue","Tattered Gauntlet":"Gantelet abîmé","Tough Bell":"Clochette de vigueur",
    "Holy Water":"Eau sacrée","Monkey Circlet":"Coiffe de singe","Orochi Aura":"Aura Octorgone","Frost Charm":"Amulette antigel","Earth Ring":"Anneau de la terre","Ice Ring":"Anneau de la glace","Wind Ring":"Anneau du vent",
    "Blaze Charm":"Amulette antifeu","Tengu Fan":"Éventail de tengu","Dingy Scale":"Écaille cracra","Beefy Bell":"Clochette de force","Speed Bell":"Clochette de vitesse","Hamburger":"Hamburger","Cheeseburger":"Cheeseburger","Y-Cola":"Y-Cola",
    "Spiritizer Y":"Spiritizer Y","Staminum":"Staminum"};
  const trItem=s=>s.split(", ").map(p=>{const m=p.match(/^(.*?)( ×\d+)?$/);const n=m[1].trim();return(ITEM_FR[n]||n+"*")+(m[2]||"")}).join(", ");
  const trPlace=s=>{let out=s;PLACE.forEach(([e,f])=>{out=out.split(e).join(f)});return out};

  /* ---------- 111 QUÊTES : n|titre VO|lieu|PNJ|chapitre|récompense ---------- */
  const Q=`1|Y-Cola to the Rescue!|Uptown Springdale|Mom|3|10-Cent Gum, Gooey Candy, Giant Cracker
2|The Buzzkill Baker|Banter Bakery|Staff|3|Blehgel
3|The Invisible Girl|Uptown Springdale|Shelly|3|Dancing Star ×2
4|The Too-Visible Girl|Uptown Springdale|Plain Idol|3|Li'l Angel Heals, Defense Talisman
5|Sneeze School|Uptown Springdale|Caregiver|3|Nasty Medicine ×2
6|Battle Beetle|Jungle Hunter|Man|3|Bronze Doll
7|Hungry Lulu|Uptown Springdale|Lulu|3|Hamburger ×2, Cheeseburger
8|Chickens Take Flight!|Springdale Elementary 1F South|Boy|3|Chicken Thigh ×3
9|School Pranks|Springdale Elementary 1F South|Janitor|3|Support Life #7, Fruit Drops
10|Talisman Man, Man|Mount Wildwood||4|Spell Bell
11|Too Hot to Work|Bernstein House 1F|Worker|4|Worn Bangle
12|But I PROMISED|Blossom Heights|Student|4|Slab Bacon ×2
13|Nat's Pop-Star Mania|Hot Springs Lobby|Alex|4|Li'l Angel Heals, Nasty Medicine
14|Now with Mushrooms|Uptown Springdale|Site Foreman|4|Cheery Coat
15|Mixed-Up Drinks|Candy Stop|Student|4|10-Cent Gum, Gooey Candy, Staminum
16|Noko Hunt!|Mount Wildwood|Lady|4|Medium Exporb
17|Detective Quest ①|Uptown Springdale|Andy|4|Skill Compendium
18|Fusion Time!|Shoten Temple|Mr. Zen|5|Plain Ring, Blank Charm
19|Groovalicious Dance|Springdale Community Center||5|Simple Badge
20|Trying to Laugh|Hot Springs Lobby|Staff|5|Shrimp Rice Ball ×2
21|Lock It Down|Blossom Heights|Officer|5|Get Guarding
22|Comic-Book Caper|Uptown Springdale|Boy|5|Spirit Talisman
23|Sneaking Suspicion|Springdale Community Center|Lina|5|Bronze Doll
24|Out of Step|Springdale Community Center|Guy|5|Dancing Star ×2
25|The Lost Family|Blossom Heights|Girl|5|Aged Charm
26|Hide-and-Seek|Hot Springs Lobby|Alex|5|Staminum ×2, Staminum Alpha
27|The Giant Huchen|Uptown Springdale|Man|5|Fresh Urchin, Small Exporb ×2
28|Detective Quest ②|Uptown Springdale|Andy|5|The Pest's Quest, Roe Rice Ball
29|Walkappa's Bottle|Blossom Heights||6|Shiny Badge
30|Grades of Gloom|Foundation Academy|Student|6|A Serious Life
31|Officer Slacker|Downtown Springdale|Officer|6|Think Karate
32|Just Say NO|Everymart Downtown|High Schooler|6|Runic Charm
33|Toy Nabber|Blossom Heights|Boy|6|Dancing Star ×2
34|Rank C Challenge!|Timers & More|Mr. Goodsight|6|Dancing Star ×3
35|Two Only Live Once|Springdale Business Tower 1F|Office Worker|6|Pot Stickers, Beef Tongue, Y-Cola
36|Crane-Game Mania|Arcadia Arcade|Staff|6|Hidden Hits
37|Ramen Roundup|Blossom Heights|Office Worker|7|Pork Ramen
38|Song Sung Long|Frostia's Place|Office Worker|7|Get Guarding, Guard Gloriously
39|Working Hard...ly|Springdale Business Tower 1F|Student|7|Nasty Medicine, Staminum Alpha
40|Hyper Hide-and-Seek|Arcadia Arcade|Eddie|6|Medium Exporb, Speed Talisman
41|Energyummy|Springdale Central Station|Station Staff|7|The Perfect Pest, Nasty Medicine
42|Home, Sweetie, Home|Uptown Springdale|Woman|7|Illusion Ring
43|Suddenly Selective|Sun Pavilion|Lady|7|Hermes Badge
44|Pressurized|North Wind Ramen|Staff|7|Everything Ramen
45|That Meeting Mood|Springdale Business Tower 7F|Office Worker|7|Medium Exporb, Spiritizer Y ×2
46|No More Mr. Nice Kid|Foundation Academy|Stephen|7|Nail Bat
47|Super Style!|Superior Style|Lady|7|Support Special, Small Exporb ×2
48|A Little Mixed Up|Downtown Springdale|Student|7|Small Exporb, Medium Exporb
49|PUUUMPED UUUUP!|Downtown Springdale|Lady|7|Nom Burger, Fresh Urchin, Ramen Cup
50|Rank B Challenge!|Timers & More|Mr. Goodsight|7|Dancing Star ×3
51|Save Walkappa Again!|Mary's Coin Laundry||7|Big Bottle
52|Detective Quest ③|Uptown Springdale|Andy|7|Clenzall
53|Detective Quest ④|Uptown Springdale|Andy|8|VoltXtreme
54|Mega Hide-and-Seek|Shopper's Row|Eric|8|Ski Mask
55|Get the Ball Back!|Blossom Heights|Boy|8|Bronze Doll, Medium Exporb
56|Rank A Challenge!|Timers & More|Mr. Goodsight|8|Dancing Star ×3
57|Unlucky Family|Tranquility Apts. B-104|Boy|8|Skill Encyclopedia, 10-Cent Gum ×2
58|Shopping Spree|Shopper's Row|Eric|8|Bronze Doll ×3
59|More Like Bombedy...|Breezy Hills|Guy|8|Speed Bell
60|Inside Blues|Springdale Flower Road|Woman|8|Tourmaline
61|The Wimpy Worker|Downtown Springdale|Worker|8|Iron Plates
62|The Peon's Poems|Tranquility Apts. A-202|Guy|8|A Serious Life
63|Marry Me Someday?|Whatta Find|Boy|8|Water Ring
64|Ms. Frost's Favor|Frostia's Place|Ms. Frost|8|Bitter Medicine ×2
65|Yo-kai Abduction?|Breezy Hills||8|Flood Charm
66|Detective Quest ⑤|Uptown Springdale|Andy|8|Sleep 'n' Study
67|Fishy Business|Uptown Springdale|Lina|8|Opal
68|Phony Phoning|Blossom Heights|Boy|8|Lightning Ring
69|Sweet Old Man|Fortune Hospital 1F|Nurse|8|Emerald
70|Superfandom|Whatta Find|Man|8|Pretty Ring
71|Biggest. Crisis. EVER.|Gourd Pond Museum 1F|Boy|8|Yellowed Sash
72|Troublesome Yo-kai!|Old Mansion Main House||8|Brute Bracer
73|The Floating Helmet|Uptown Springdale|Lina|9|Crystal Shard
74|Haunted Homes|Shopper's Row|Woman|9|Aquamarine
75|The Sleepy Student|Nom Burger|High Schooler|9|Sticker of Hate
76|Need Ingredients!|Old Mansion Main House||9|Thick Specs
77|Re-Mom-Bear Me|Bernstein House 3F|Bear|9|Ruby
78|Super Hide-and-Seek|Archer House 2F|Eddie|10|Rocker Wrist
79|Yo-kai Aren't Real!|Archer House 2F|Eddie|10|Armor Charm
80|Beach Cleanup|Downtown Springdale|Lady|10|Ritzy Studs
81|Get a Rare Model Kit|Breezy Hills|Man|10|Bolt Charm
82|Voice in the Darkness|Uptown Springdale|Lina|10|Silver Doll
83|The Test Fraud|Foundation Academy|Student|10|Think Karate, Use Karate
84|The Indecisive Man|Nom Burger|Boyfriend|10|A Serious Life ×2
85|Keep the Park Clean!|Breezy Hills|Man|10|Die of Fate
86|The Hot Salesman!|Breezy Hills|Man|10|Cracked Crystal
87|The Lost Earring|Wisteria Gardens Entrance|Lady|10|Lunar Ring
88|The Time Capsule|Shopper's Row|Office Worker|10|Topaz
89|The Leg Puller|Uptown Springdale|Girl|10|Restraint Belt
90|The Terrifying Kashima|Uptown Springdale|Zoey|10|Turnabeads
91|Head Juggling|Uptown Springdale|Zoey|10|Reflector
92|Start the Yo-kai Party!|Old Mansion Main House||10|Reversword
93|Ultra Hide-and-Seek|Uptown Springdale|Andy|10|Tattered Gauntlet
94|Yo-kai Banquet|Old Mansion Main House||11|Meteor Badge
95|Big Boss Cat|Mary's Coin Laundry|Woman|11|Galaxy Charm
96|Precious Illusion|Blossom Heights|Man|11|Tough Bell
97|Talk Like the Wind|Gourd Pond Museum 2F|Businessman|11|Cicada Sword
98|No Escape|Uptown Springdale|Zoey|11|Holy Water
99|Bird Collection 2|Byrd House Main Room|Mr. Byrd|11|Monkey Circlet
100|Rank S Challenge!|Timers & More|Mr. Goodsight|11|Orochi Aura
101|Insulting the Egg|Liar Mountain||12|Dancing Star ×3
102|A Whole New Draggie|Hooligan Road||12|Frost Charm
103|Snowy Accessory|Hungry Pass||12|Earth Ring
104|Powder of Youth|Hungry Pass||12|Ice Ring
105|The Bold Beelzebold!|Liar Mountain||12|Wind Ring
106|Sleepless Salaryman|Shopper's Row|Office Worker|12|Blaze Charm
107|An Offered Sword|Fortune Hospital 1F|Woman|12|Sleepillow
108|Take Out Tengu!|Archer House 1F|Eddie's Mom|12|Vampiric Fangs
109|Flower for the Shrine|Gourd Pond Museum 1F|Office Worker|12|Tengu Fan
110|The Legendary Kyubi|Springdale Elementary Roof||12|Dingy Scale
111|Yo-kai Are REAL?|Uptown Springdale|Lady|12|Beefy Bell`;
  const QUESTS=Q.split("\n").map(l=>{const[n,t,w,p,c,r]=l.split("|");return{n:+n,t,w,p,c:+c,r}});
  const chName=c=>c>=12?"Après-jeu":"Chapitre "+c;

  function renderQuetes(){
    const p=$("#quetes");const st=p.dataset;let done=new Set(store.get("ykw1_quests",[]));
    const ch=st.ch||"";const q=norm(st.q||"");const hide=st.hide==="1";
    const list=QUESTS.filter(x=>(!ch||String(x.c)===ch)&&(!q||norm(x.t+" "+trPlace(x.w)+" "+trItem(x.r)+" "+x.r).includes(q))&&(!hide||!done.has(x.n)));
    p.innerHTML=`<h2 class="title">Les 111 quêtes</h2>
      <p class="muted">Toutes les quêtes annexes, avec où les trouver, à partir de quel chapitre, et ce qu'elles rapportent. <b>${done.size}/111</b> terminées.</p>
      <div class="bar big-bar"><div style="width:${done.size/111*100}%"></div></div>
      <div class="filters"><input id="qSearch" type="search" placeholder="Chercher une quête, un lieu, une récompense…" value="${esc(st.q||"")}">
        <select id="qCh"><option value="">Tous les chapitres</option>${[3,4,5,6,7,8,9,10,11,12].map(c=>`<option value="${c}" ${ch==c?"selected":""}>${chName(c)}</option>`).join("")}</select>
        <label class="chip"><input type="checkbox" id="qHide" ${hide?"checked":""}> Cacher les terminées</label></div>
      <div class="table-wrap"><table><thead><tr><th>✔</th><th>N°</th><th>Quête (titre VO)</th><th>Où / qui</th><th>Dès</th><th>Récompense</th></tr></thead><tbody id="qBody"></tbody></table></div>
      <p class="note">Les titres sont ceux de la version anglaise (je n'ai pas trouvé les titres français officiels). Les récompenses marquées * gardent leur nom anglais.</p>`;
    list.forEach(x=>{const npc=x.p?(NPC[x.p]??x.p):"";
      const tr=el("tr",done.has(x.n)?"it-have":"",`<td><input type="checkbox" ${done.has(x.n)?"checked":""}></td><td>${x.n}</td><td><b>${esc(x.t)}</b></td><td class="small-loc">${esc(trPlace(x.w))}${npc?` · ${esc(npc)}`:""}</td><td class="nowrap">${x.c>=12?"Fin":"Ch. "+x.c}</td><td>${esc(trItem(x.r))}</td>`);
      tr.querySelector("input").onchange=e=>{e.target.checked?done.add(x.n):done.delete(x.n);store.set("ykw1_quests",[...done]);renderQuetes()};
      $("#qBody").append(tr)});
    const si=$("#qSearch");si.oninput=()=>{st.q=si.value;const pos=si.selectionStart;renderQuetes();const n=$("#qSearch");n.focus();n.setSelectionRange(pos,pos)};
    $("#qCh").onchange=e=>{st.ch=e.target.value;renderQuetes()};$("#qHide").onchange=e=>{st.hide=e.target.checked?"1":"";renderQuetes()};
  }

  /* ---------- 20 REQUÊTES ---------- */
  const R=`Young Person's Game|Blossom Heights|Kenny|5|8,00 €
Evil Aura|Shopper's Row|Old Man|5|14,00 €
Ruff Ruff Ruff!|Blossom Heights|Dog|11|28,00 €
Prankster Problem|Breezy Hills|Wise Old Man|5|111 EXP + 11,11 €
I Want It ALL!|Downtown Springdale|Daikichi|11|33,00 €
Guidance Counseling|Springdale Elementary 1F South|Office Worker|11|500 EXP + 16,00 €
For the Birds|Mount Wildwood|Bird|11|620 EXP + 13,00 €
Piece of Cake|Infinite Inferno 1st Circle|Request|11|969 EXP + 9,69 €
Strong Yo-kai|Yo-kai World Entry Hall|Boy|12|2 000 EXP
Here, Fishy, Fishy|Mount Wildwood|Girl|12|5 000 EXP + 100,00 €
Master Fisher|Downtown Springdale|Man|3|300 EXP
Miss Blossom Heights|Blossom Heights|Mr. Stone|7|500 EXP
Working Overtime|Springdale Business Tower 7F|Office Worker|5|200 EXP
Mystery Medicine|Fortune Hospital 1F|Doctor|7|300 EXP
Maintain the Cool|Uptown Springdale|Fancy Pants|7|450 EXP
Nyunger!|Blossom Heights|Mr. Byrd|7|600 EXP
Something Incredible!|Whatta Find|Staff|5|200 EXP
Landing a Whopper|Breezy Hills|Office Worker|8|840 EXP + 20,00 €
Tuna!|Uptown Springdale|Request|8|800 EXP`;
  const FAVORS=R.split("\n").map((l,i)=>{const[t,w,p,c,r]=l.split("|");return{i,t,w,p,c:+c,r}});
  function renderRequetes(){
    const p=$("#requetes");let done=new Set(store.get("ykw1_favors",[]));
    p.innerHTML=`<h2 class="title">Les requêtes</h2>
      <p class="muted">Les petites demandes des habitants. Elles rapportent surtout de l'<b>argent</b> et de l'<b>EXP</b>, alors que les quêtes donnent des objets. <b>${done.size}/${FAVORS.length}</b> faites.</p>
      <div class="grid cards2" id="favCards"></div>
      <p class="note">Titres de la version anglaise. Montants lus sur des images par la source : ils peuvent être légèrement différents dans le jeu.</p>`;
    [...FAVORS].sort((a,b)=>a.c-b.c).forEach(f=>{const npc=NPC[f.p]??f.p;
      const c=el("div","card fav-card"+(done.has(f.i)?" goal-done":""),`<label class="fav-head"><input type="checkbox" ${done.has(f.i)?"checked":""}><b>${esc(f.t)}</b></label>
        <p>📍 ${esc(trPlace(f.w))}${npc?` · ${esc(npc)}`:""}</p><p>⏱️ ${f.c>=12?"Après la fin":"Dès le chapitre "+f.c} · 🎁 <b>${esc(f.r)}</b></p>`);
      c.querySelector("input").onchange=e=>{e.target.checked?done.add(f.i):done.delete(f.i);store.set("ykw1_favors",[...done]);renderRequetes()};
      $("#favCards").append(c)});
  }

  /* ---------- MÉCANIQUES CACHÉES ---------- */
  const DAILY_B=[["Corptain","Vieux manoir, grenier de l'annexe",38,"1/512 (0,2 %)"],["Skreek","Maison de M. Byrd, pièce cachée",33,"1/128 (0,78 %)"],
    ["Dianyan","Musée lac des Coloquintes, 2e étage (avec la clochette diamant)",10,"1/128"],["Sapphinyan","Centre-ville (avec la clochette saphir)",10,"1/128"],
    ["Emenyan","Mont Sylvestre (avec la clochette émeraude)",10,"1/128"],["Rubinyan","École de Granval, 2e étage (avec la clochette rubis)",10,"1/128"],
    ["Topanyan","Coteau fleuri (avec la clochette topaze)",10,"1/128"],["Grainpa","Monde des Yo-kai, col de la faim",27,"1/128"],["Awevil","Égouts de Granval",40,"1/256 (0,39 %)"]];
  function renderMeca(){
    const p=$("#mecaniques");
    p.innerHTML=`<h2 class="title">Mécaniques cachées</h2>
      <p class="muted">Ce que le jeu ne t'explique pas, avec les vrais chiffres.</p>
      <div class="chips" id="mecaNav"><a class="chip" href="#m1">🤝 Se faire des amis</a><a class="chip" href="#m2">🌧️ La météo</a><a class="chip" href="#m3">👹 La Terr'heure</a><a class="chip" href="#m4">📅 Combats quotidiens</a></div>

      <h2 class="title" id="m1">🤝 Les vraies chances de se faire un ami</h2>
      <div class="grid cards2">
        <div class="card"><h3>🎲 La chance de base</h3><p>Chaque Yo-kai a une « classe » d'amitié : de <b>1 chance sur 8</b> (12,5 %) pour les plus faciles à <b>1 sur 1 024</b> (0,1 %) pour les plus durs.</p><p>Plus tu as d'exemplaires d'un même Yo-kai, plus la chance baisse : Woko passe de 1/8 pour le premier à 1/32 pour le deuxième. Tu peux avoir au maximum <b>6 exemplaires</b> d'un Yo-kai.</p></div>
        <div class="card"><h3>🍙 La nourriture</h3><p><b>Seule la première nourriture lancée compte</b> : inutile d'en donner plusieurs.</p><p>Le bonus dépend de la qualité de la nourriture (rang 1 à 4) et de la classe du Yo-kai : jusqu'à <b>+25 %</b> pour les plus faciles, seulement +1 à +3 % pour les plus durs.</p><p>Nourriture préférée : bonus <b>×1,5</b>. Nourriture détestée : <b>×0,4</b>. Les autres : ×1.</p></div>
        <div class="card"><h3>⭐ Les autres bonus</h3><p><b>Popularité</b> : un Yo-kai populaire dans ton équipe ajoute un bonus (+10 % pour les classes faciles, +1 % pour les plus dures). Un Yo-kai impopulaire en enlève.</p><p>Un Yo-kai qui aide à se faire des amis ajoute +10 % (sa version forte : +100 %).</p><p>À <b>100 % ou plus</b>, le Yo-kai te rejoint à coup sûr.</p></div>
        <div class="card"><h3>👥 Plusieurs ennemis</h3><p>Chaque Yo-kai vaincu a sa propre chance. Si plusieurs réussissent, c'est <b>le plus rare</b> qui te rejoint, et <b>un seul</b> par combat.</p><p class="muted">Exemple Jibanyan : 1,56 % de base + Thon premier choix (sa préférée, +10,5 %) + popularité (+4 %) = <b>16,06 %</b>.</p></div>
      </div>

      <h2 class="title" id="m2">🌧️ Comment marche la pluie</h2>
      <div class="grid cards2">
        <div class="card"><h3>☔ Une journée entière</h3><p>Chaque jour est soit beau, soit pluvieux, du matin au soir. Un nouveau jour commence à <b>6 h</b>.</p><p>Il y a <b>1 chance sur 7</b> (14,3 %) qu'il pleuve, peu importe le temps de la veille.</p></div>
        <div class="card"><h3>📱 Prévoir la pluie</h3><p>La météo est décidée <b>3 jours à l'avance</b> : c'est ce qu'affiche l'appli Météo du jeu. Regarde-la pour préparer ta chasse aux Yo-kai de pluie.</p></div>
        <div class="card"><h3>🐸 Ce qui change</h3><p>Quand il pleut, les Yo-kai, les insectes, les poissons et les objets cachés ne sont plus les mêmes : ils suivent une liste « pluie ».</p><p>⚠️ Le compte à rebours de la Terr'heure va <b>4 fois plus vite</b> sous la pluie !</p></div>
      </div>

      <h2 class="title" id="m3">👹 La Terr'heure en détail</h2>
      <div class="grid cards2">
        <div class="card"><h3>⏰ Quand ça arrive</h3><p>Un compte à rebours caché, tiré au hasard entre <b>36 secondes et 90 minutes</b> de jeu, à partir du <b>chapitre 4</b>. Il ne tourne que quand tu te promènes. Un nouveau est tiré après chaque Terr'heure.</p><p>Elle peut se déclencher dans 5 quartiers : Les Hauts, Coteau fleuri, centre-ville, Quartier des boutiques et La Corniche.</p></div>
        <div class="card"><h3>🚪 La sortie</h3><p>Chaque quartier a 5 ou 6 portes. Une seule est la sortie, tirée au hasard, et ce n'est <b>jamais la plus proche de toi</b>.</p></div>
        <div class="card"><h3>👹 Les Oni</h3><p>D'abord toujours <b>Gargaros</b> (6 000 PV). Une fois battu, Gargaros ou <b>Ogralus</b> (8 000 PV). Après Ogralus, l'un des trois, y compris <b>Orcanos</b> (9 900 PV). Tous sont <b>niveau 99</b>.</p><p>Ils marchent lentement mais <b>accélèrent</b> au bout d'environ 30 secondes de poursuite. Orcanos apparaît le plus près de toi et se repose le moins.</p></div>
        <div class="card"><h3>👀 Ne pas se faire voir</h3><p>L'Oni voit devant lui dans un cône, et les <b>murs bloquent sa vue</b>. Égaroni et Suspicioni font des rondes : s'ils te voient, ils appellent l'Oni. Plus tu traînes, plus il y en a.</p></div>
        <div class="card"><h3>🎁 Les coffres</h3><p>5 à 7 coffres apparaissent par Terr'heure (parmi 9 à 12 emplacements). Chacun donne un objet au hasard parmi ceux disponibles à ton chapitre : environ 10 % par objet au chapitre 4, 3 à 6 % plus tard, environ 3 % après la fin.</p></div>
        <div class="card"><h3>⚔️ Si tu te fais attraper</h3><p><b>Victoire</b> : tu gardes tes objets, et battre Gargaros débloque Ogralus, puis Orcanos.</p><p><b>Défaite</b> : tu te réveilles dans ta chambre et tu <b>perds les objets</b> trouvés pendant cette Terr'heure.</p></div>
      </div>

      <h2 class="title" id="m4">📅 Les combats quotidiens</h2>
      <p class="muted">Certains Yo-kai te proposent un combat <b>une fois par jour</b>. Parle-leur une première fois (présentation), puis une deuxième pour combattre. Le combat compte dès qu'il commence, même si tu fuis. Ils se réinitialisent quand la <b>date de la console</b> change, pas quand tu dors.</p>
      <div class="table-wrap"><table><thead><tr><th>Yo-kai</th><th>Où</th><th>Niv.</th><th>Chance de base</th></tr></thead><tbody>
        ${DAILY_B.map(([en,w,l,c])=>{const y=byEn[en];return`<tr><td>${y?`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`:esc(en)}</td><td>${esc(w)}</td><td>${l}</td><td>${c}</td></tr>`}).join("")}
      </tbody></table></div>
      <div class="card" style="margin-top:12px"><p>💎 Les 5 Nyan précieux n'apparaissent que si tu as leur <b>clochette</b> sur toi, et <b>jamais la nuit</b>. Une fois un Yo-kai obtenu, tu peux continuer à le combattre chaque jour pour en avoir d'autres exemplaires. Les boss, eux, ne peuvent jamais devenir tes amis.</p></div>`;
    p.querySelectorAll("#mecaNav a").forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.getAttribute("href")).scrollIntoView({behavior:"smooth"})});
  }

  /* =========== branchement =========== */
  const RENDER={quetes:renderQuetes,requetes:renderRequetes,mecaniques:renderMeca};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 8 : FICHES DES BOSS, LIMBES CERCLE PAR CERCLE, AUBERGE,
   BINGO-KAI EN CHIFFRES, CARACTÈRES & LIVRES
   (à coller tout à la fin de script.js, APRÈS l'ajout 7)
================================================================= */
(function(){
  const NEW_TABS=[["bossfiches","📊 Fiches des boss"],["limbes","🔥 Limbes cercle par cercle"],["auberge","🛏️ Auberge des voyageurs"],["bingochiffres","🎲 Bingo-kai en chiffres"],["caracteres","🧠 Caractères & livres"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const lk=en=>{const y=byEn[en];return y?`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`:esc(en)};
  const EL={feu:"🔥 Feu",eau:"💧 Eau",foudre:"⚡ Foudre",terre:"🪨 Terre",glace:"❄️ Glace",vent:"🌪️ Vent"};

  /* ---------- 1. FICHES DES BOSS ---------- */
  // nom | quand | PV | faiblesses (el:mult,...) | résistances | objets lâchés | groupe
  const BOSS=`Slimamander|Chapitre 3|529|vent:1,5|feu:0,5|Badge simple (100 %)|histoire
Sproink|Chapitre 4|800 puis 900|glace:1,5,eau:1,2|feu:0,3|Badge brillant (100 %)|histoire
SV Snaggerjag|Chapitre 5|1 100|foudre:1,5|eau:0,5|Anneau de l'eau (100 %)|histoire
Massiface|Chapitre 7|1 800|feu:1,7,eau:1,2|terre:0,4|Bracelet de brute (100 %)|histoire
Phantasmurai|Chapitre 8|1 200|terre:1,5,glace:1,2|vent:0,3|Amulette armure (100 %)|histoire
Tarantutor|Chapitre 9|2 400|feu:1,5|foudre:0,3|Anneau de la foudre (100 %)|histoire
Dr. Maddiman|Chapitre 10|3 000|foudre:1,5,vent:1,2|feu:0,3|Techniques tip-top (100 %)|histoire
McKraken|Chapitre 11 (2 formes)|3 800 par forme|||Remède puissant (100 %), EXPorbe Sacré (5 %) ; forme finale : Méga EXPorbe (100 %)|histoire
Duwheel|Tunnel abandonné ouest|4 500|glace:1,5,eau:1,5|feu:0,1|Anneau du feu (100 %)|cache
Chirpster|Vieux manoir (banquet des Yo-kai)|6 500|feu:1,5|vent:0,3|Poupée d'or (100 %)|cache
Eyedra|Limbes éternelles|8 000 (4 parties)|vent:1,5|feu:0,5|Bracelet solaire (100 %), Pièce rouge (50 %)|limbes
Hoggles|Limbes éternelles|4 700|glace:1,5,eau:1,2|feu:0,3|Techniques tip-top (100 %), Pièce jaune (50 %)|limbes
Styx Mk.VI|Limbes éternelles|4 500|foudre:1,5|eau:0,5|Galaxy Charm* (100 %), Pièce orange (50 %)|limbes
Clipso|Limbes éternelles|4 900|feu:1,7,eau:1,2|terre:0,4|Anneau lunaire (100 %), Pièce rose (50 %)|limbes
Dr. Nogut|Limbes éternelles|4 500|foudre:1,5,vent:1,2|feu:0,3|Meteor Badge* (100 %), Pièce bleue (50 %)|limbes
Spooklunk|Limbes éternelles|4 000|terre:1,5,glace:1,2|vent:0,3|Les coups secrets (100 %), Pièce verte (50 %)|limbes
Squisker|Limbes éternelles|4 600|||Secrets de l'âme (100 %), Pièce violette (50 %)|limbes
Wobblewok|Limbes éternelles|5 000|||Méga EXPorbe (100 %), Pièce bleu ciel (50 %)|limbes
Gargaros|Terr'heure (Oni rouge) · niv. 99|6 000|||300 € et 6 700 EXP · Les coups secrets (50 %), Badge obscur (5 %)|oni
Ogralus|Terr'heure (Oni bleu) · niv. 99|8 000|||400 € et 10 000 EXP · Techniques tip-top (50 %), Anneau obscur (5 %)|oni
Orcanos|Terr'heure (Oni noir) · niv. 99|9 900|||500 € et 15 000 EXP · Secrets de l'âme (50 %), Épée sacrée (5 %)|oni`;
  const BOSSES2=BOSS.split("\n").map(l=>{const[n,w,hp,wk,rs,dr,g]=l.split("|");const parse=s=>s?s.split(/,(?=[a-z])/).map(x=>{const[e,m]=x.split(":");return[e,m]}):[];return{n,w,hp,wk:parse(wk),rs:parse(rs),dr,g}});
  const GROUPS={histoire:"📖 Boss de l'histoire",cache:"🕵️ Boss cachés",limbes:"🔥 Boss des Limbes éternelles",oni:"👹 Les Oni de la Terr'heure"};
  function renderBossFiches(){
    const p=$("#bossfiches");const f=p.dataset.el||"";
    p.innerHTML=`<h2 class="title">Fiches techniques des boss</h2>
      <p class="muted">PV, faiblesses, résistances et objets lâchés de chaque boss. Un multiplicateur ×1,5 veut dire que l'élément fait 50 % de dégâts en plus ; ×0,3 qu'il ne fait presque rien.</p>
      <div class="card"><h3>🎯 Quel élément apporter ?</h3><p class="muted">Clique sur un élément pour voir les boss qui le craignent.</p><div class="chips" id="elChips"></div></div>
      <div id="bossGroups"></div>
      <p class="note">PV et chiffres de la version 3DS. Les noms marqués * sont en anglais (nom VF non vérifié). L'ordre des boss des Limbes n'est donné qu'à titre indicatif.</p>`;
    const c0=el("button","chip"+(f===""?" chip-on":""),"Tous");c0.onclick=()=>{p.dataset.el="";renderBossFiches()};$("#elChips").append(c0);
    Object.entries(EL).forEach(([k,l])=>{const n=BOSSES2.filter(b=>b.wk.some(w=>w[0]===k)).length;const c=el("button","chip"+(f===k?" chip-on":""),`${l} (${n} boss)`);c.onclick=()=>{p.dataset.el=k;renderBossFiches()};$("#elChips").append(c)});
    Object.entries(GROUPS).forEach(([g,title])=>{
      const list=BOSSES2.filter(b=>b.g===g&&(!f||b.wk.some(w=>w[0]===f)));if(!list.length)return;
      $("#bossGroups").insertAdjacentHTML("beforeend",`<h2 class="title">${title}</h2>`);
      const grid=el("div","grid cards2");
      list.forEach(b=>{grid.append(el("div","card bossfiche spoil-ok",`<span class="where">${esc(b.w)}</span><h3>👹 ${esc(b.n)}</h3>
        <div class="hp"><span>❤️ PV</span><b>${esc(b.hp)}</b></div>
        <p><b>Faible contre :</b> ${b.wk.length?b.wk.map(([e,m])=>`<span class="tag el-weak">${EL[e]} ×${m}</span>`).join(" "):"<span class='muted'>aucun élément</span>"}</p>
        <p><b>Résiste à :</b> ${b.rs.length?b.rs.map(([e,m])=>`<span class="tag el-res">${EL[e]} ×${m}</span>`).join(" "):"<span class='muted'>—</span>"}</p>
        <p><b>🎁 Lâche :</b> ${esc(b.dr)}</p>`))});
      $("#bossGroups").append(grid);
    });
  }

  /* ---------- 2. LIMBES ÉTERNELLES CERCLE PAR CERCLE ---------- */
  const CIRCLES=[
    {yk:["Signiton","Roughraff","Komasan","Negatibuzz","Tantroni","Greesel","Manjimutt"],ch:"Méga EXPorbe, Poupée d'or, Les coups secrets, Pièce bleue",boss:"Eyedra",extra:"La requête « Piece of Cake » se fait ici (969 EXP + 9,69 €)."},
    {yk:["Signiton","Roughraff","Komasan","Negatibuzz","Tantroni","Greesel","Manjimutt","Statiking"],ch:"Anneau du vent",boss:"Hoggles",extra:"Mêmes Yo-kai qu'au cercle 1, plus Dynamo."},
    {yk:["Helmsman","Blazion","Mama Aura","Suspicioni","Tengloom","Heheheel","Draggie"],ch:"Techniques tip-top, Anneau de l'eau, Amulette antifeu, Anneau de la glace, Remède puissant, Pièce rose",boss:"Styx Mk.VI",extra:"Bon endroit pour Feulion, Tata Aura et Dracounet."},
    {yk:["Helmsman","Blazion","Mama Aura","Suspicioni","Tengloom","Heheheel","Draggie","Azure Dragon"],ch:"Anneau de la foudre, Pièce violette, Amulette imperméable",boss:"Clipso",extra:"Mêmes Yo-kai qu'au cercle 3, plus Dragô (rang S)."},
    {yk:["Sushiyama","Jibanyan","Blandon","Hidabat","Grumples","Insomni"],ch:"Staminum alpha, Pièce rouge",boss:"Dr. Nogut",extra:"Insomnelle (rang S) apparaît ici."},
    {yk:["Sushiyama","Jibanyan","Blandon","Hidabat","Grumples","Insomni","Sandi"],ch:"La vie en tête, Pièce jaune",boss:"Spooklunk",extra:"Mêmes Yo-kai qu'au cercle 5, plus Morféa (rang S)."},
    {yk:["Zerberker","Infour","Pupsicle","Swelterrier","Timidevil","Multimutt","Compunzer","Bloominoko"],ch:"Anneau lunaire, Secrets de l'âme",boss:"Squisker",extra:"Le cercle le plus riche : Cho-cho, Nénunoko, Zerberker…"},
    {yk:[],ch:"—",boss:"Wobblewok",extra:"Pas de Yo-kai sauvages : seulement le dernier boss."}
  ];
  function renderLimbes(){
    let done=new Set(store.get("ykw1_circles",[]));
    const p=$("#limbes");
    p.innerHTML=`<h2 class="title">Les Limbes éternelles, cercle par cercle</h2>
      <p class="muted">Le donjon d'après-jeu. Pour chaque cercle : les Yo-kai sauvages, le contenu des coffres et le boss. Coche les cercles terminés (<b>${done.size}/8</b>).</p>
      <div class="circles" id="circleList"></div>
      <p class="note">Yo-kai et coffres d'après un wiki spécialisé. L'association boss ↔ cercle est indicative.</p>`;
    CIRCLES.forEach((c,i)=>{const b=BOSSES2.find(x=>x.n===c.boss);
      const d=el("details","chapter circle"+(done.has(i)?" done":""));
      d.innerHTML=`<summary><span class="num">${i+1}</span><span class="ch-title">Cercle ${i+1} · boss : ${esc(c.boss)}</span><span class="ch-prog">${c.yk.filter(e=>byEn[e]&&owned.has(byEn[e].no)).length}/${c.yk.length} Yo-kai</span></summary>
        <div class="ch-body"><label class="fav-head"><input type="checkbox" ${done.has(i)?"checked":""}> Cercle terminé</label>
        <div class="ch-meta">
          <div class="box"><b>👾 Yo-kai sauvages</b>${c.yk.length?c.yk.map(lk).join(", "):"Aucun"}</div>
          <div class="box"><b>🎁 Coffres</b>${esc(c.ch)}</div>
          <div class="box boss"><b>👹 ${esc(c.boss)}</b>${b?`${esc(b.hp)} PV · faible : ${b.wk.length?b.wk.map(([e,m])=>EL[e]+" ×"+m).join(", "):"aucun"}${b.rs.length?" · résiste : "+b.rs.map(([e,m])=>EL[e]+" ×"+m).join(", "):""}<br>Lâche : ${esc(b.dr)}`:""}</div>
        </div><p class="muted">💡 ${esc(c.extra)}</p></div>`;
      d.querySelector("input").onchange=e=>{e.target.checked?done.add(i):done.delete(i);store.set("ykw1_circles",[...done]);renderLimbes()};
      $("#circleList").append(d)});
  }

  /* ---------- 3. AUBERGE DES VOYAGEURS ---------- */
  const RANKPOOL=[["E",20,12],["D",50,16],["C",60,19],["B",70,28],["A",85,33],["S (début)",75,40],["S (milieu du chap. 11)",69,52],["S (fin du chap. 11)",57,65]];
  function renderAuberge(){
    $("#auberge").innerHTML=`<h2 class="title">L'Auberge des voyageurs</h2>
      <p class="muted">L'auberge que tu gères à partir du chapitre 4, au Coteau fleuri : des équipes de Yo-kai viennent y loger, et tu peux les affronter.</p>
      <div class="grid cards2">
        <div class="card"><h3>🏨 Les chambres</h3><p><b>9 chambres</b> (101 à 204) et une <b>chambre VIP</b>. Chaque client est une équipe de 3 Yo-kai du même niveau ; le client « officiel » est celui du milieu.</p><p>Il existe <b>486 équipes</b> différentes en tout.</p></div>
        <div class="card"><h3>📶 Comment viennent les clients (3DS)</h3><p>Par <b>StreetPass</b> : chaque joueur croisé envoie jusqu'à 3 Yo-kai de sa première équipe. Quand c'est plein, le plus ancien client s'en va.</p><p class="muted">Sur mobile et Switch, c'est le propriétaire qui appelle 1 à 3 clients par jour.</p></div>
        <div class="card"><h3>🎁 Les cadeaux</h3><p>À ta première visite, chaque client te fait un <b>cadeau</b>. Environ <b>1 client sur 10</b> est rare et offre un cadeau rare.</p><p>💎 Les Nyan précieux offrent leur <b>clochette</b> : c'est elle qui débloque leur combat quotidien (voir Mécaniques cachées).</p></div>
        <div class="card"><h3>⚔️ Combattre un client</h3><p>Ta montre doit avoir au moins le <b>rang le plus élevé</b> des 3 Yo-kai de l'équipe, sinon le client te dit quel rang il faut.</p><p>Chaque client ne se combat <b>qu'une fois</b>, puis il part.</p><p>⚠️ Les Yo-kai rares, légendaires et de rang S <b>refusent toujours</b> de devenir tes amis ici. Les autres ont leurs chances normales.</p></div>
        <div class="card"><h3>🐼 Pandanoko (chambre VIP)</h3><p>Niveau 10, il combat seul. Sur 3DS, il arrive grâce à une chaîne de StreetPass que le jeu déclenche (le déclencheur exact n'est pas encore bien compris). Sur mobile/Switch, chaque appel a 2 % de chances de l'amener si la chambre VIP est libre.</p></div>
      </div>
      <h2 class="title">Les clients selon le rang de ta montre</h2>
      <div class="table-wrap"><table><thead><tr><th>Rang de la montre</th><th>Équipes possibles</th><th>Niveau des clients</th></tr></thead>
      <tbody>${RANKPOOL.map(([r,n,l])=>`<tr><td><b>${r}</b></td><td>${n}</td><td>Niveau ${l}</td></tr>`).join("")}</tbody></table></div>`;
  }

  /* ---------- 4. BINGO-KAI EN CHIFFRES ---------- */
  const RAREST=[["🔴 Rouge","Cruncha"],["🟡 Jaune","Frostail"],["🟠 Orange","Goldenyan"],["🩷 Rose","Damona"],["🟢 Verte","Auntie Heart"],["🔵 Bleue","Count Cavity"],["🟣 Violette","Eterna"],["🩵 Bleu ciel","Shadow Venoct"]];
  const QR=[["🔴 Rouge",148],["🩷 Rose",120],["🩵 Bleu ciel",104],["🟣 Violette",103],["🟡 Jaune",100],["🟠 Orange",92],["🟢 Verte",88],["🔵 Bleue",87],["🌟 5 étoiles",56],["⭐ Spéciale",20],["⚡ Frisson",13],["💎 Chaque pièce précieuse",1]];
  function renderBingoChiffres(){
    const maxQ=QR[0][1];
    $("#bingochiffres").innerHTML=`<h2 class="title">Le Bingo-kai en chiffres</h2>
      <div class="grid cards2">
        <div class="card"><h3>🎰 Ce que contient chaque pièce</h3>
          <p><b>Pièces de couleur</b> : 25 lots possibles dont 8 Yo-kai. Le lot le plus rare de chaque couleur est un Yo-kai de rang S, avec <b>2 % de chances</b>.</p>
          <p><b>Pièce frisson</b> : 21 lots dont 7 Yo-kai (le plus rare : ${lk("Skelebella")}, 2 %).</p>
          <p><b>Pièce 5 étoiles</b> : 17 lots dont 12 Yo-kai (le plus rare : ${lk("Cruncha")}, 4 %).</p>
          <p><b>Pièce spéciale</b> : 17 lots, <b>tous des Yo-kai</b> (le plus rare : ${lk("Signibble")}, 4 %).</p>
          <p><b>Pièces précieuses</b> (saphir, émeraude…) : toujours la <b>clochette</b> du Nyan correspondant.</p></div>
        <div class="card"><h3>📅 Les tours gratuits</h3><p>Chaque jour, le Bingo-kai donne <b>un tour</b> contre des Pièces de jeu de la 3DS. Le premier passage du jour décide combien de tours au total la machine accepte ce jour-là (3 à 6).</p>
          <p>La machine disparaît après le dernier tour et revient à <b>6 h du matin</b> (heure de la console).</p>
          <p>⚠️ Les Pièces de jeu sont dépensées même si tu quittes sans sauvegarder.</p></div>
      </div>
      <h2 class="title">Le Yo-kai le plus rare de chaque couleur (2 %)</h2>
      <div class="table-wrap"><table><thead><tr><th>Pièce</th><th>Yo-kai le plus rare</th><th>Dans mon Médallium ?</th></tr></thead>
      <tbody>${RAREST.map(([c,en])=>{const y=byEn[en];return`<tr><td><b>${c}</b></td><td>${lk(en)} <span class="rank rank-S">S</span></td><td>${y&&owned.has(y.no)?"✔ Oui":"✘ Pas encore"}</td></tr>`}).join("")}</tbody></table></div>
      <h2 class="title">Les codes QR de la banque</h2>
      <div class="card"><p>À la <b>banque</b>, parle à l'employé au guichet, choisis <b>« Lire un code QR »</b> et scanne avec l'appareil photo de la 3DS. Chaque code valide donne <b>une pièce</b> du Bingo-kai et ne marche qu'une fois par sauvegarde. Si tu as déjà le maximum de cette pièce, le code est refusé (il reste utilisable plus tard).</p>
      <p class="muted">Il existe <b>936 codes</b> en tout (version 3DS uniquement). Voici combien en donnent chaque pièce :</p>
      ${QR.map(([c,n])=>`<div class="sline"><span>${c}</span><div class="bar"><div style="width:${Math.max(2,n/maxQ*100)}%;background:var(--gold)"></div></div><b>${n}</b></div>`).join("")}</div>`;
  }

  /* ---------- 5. CARACTÈRES & LIVRES ---------- */
  const ATT=[
    ["😠 Grognon","Pensez Karaté","Attaque surtout, en visant l'ennemi le plus faible en défense.","attaque"],["💪 Dur","Vivez Karaté","Version plus poussée de Grognon : encore plus porté sur l'attaque.","attaque"],
    ["🤓 Logique","Dico-tech","Préfère les techniques, surtout quand elles peuvent faire mal.","technique"],["🧠 Futé","Techni-clopédie","Version plus poussée de Logique.","technique"],
    ["🛡️ Prudent","La défense de A à Z","Se protège plus souvent, surtout quand l'ennemi prépare son Âmultime.","défense"],["😌 Calme","Tout sur la défense","Version plus poussée de Prudent.","défense"],
    ["😇 Gentil","Docteur Tit'ange","Pense à soigner les alliés en danger.","soin"],["💗 Tendre","Au revoir, Tit'ange","Version plus poussée de Gentil.","soin"],
    ["🤪 Bizarre","Petite teigne","Aime envoûter les ennemis (malus).","envoûtement"],["😈 Cruel","La teigne parfaite","Version plus poussée de Bizarre.","envoûtement"],
    ["🤝 Altruiste","Secours mag #7","Aime aider l'équipe avec des envoûtements positifs.","soutien"],["🙏 Dévoué","Secours hors-série","Version plus poussée d'Altruiste.","soutien"]];
  function renderCaracteres(){
    $("#caracteres").innerHTML=`<h2 class="title">Caractères & livres</h2>
      <p class="muted">Tes Yo-kai agissent seuls en combat, selon leur <b>caractère</b>. Les livres de la Librairie Plume (ou du Troc Safari) permettent de le changer pour adapter un Yo-kai à son rôle.</p>
      <div class="grid cards2">${ATT.map(([n,b,d,r])=>`<div class="card att"><h3>${n}</h3><p>${d}</p><p><span class="tag">📚 ${b}</span> <span class="tag">🎯 ${r}</span></p></div>`).join("")}</div>
      <h2 class="title">Quel caractère pour quel rôle ?</h2>
      <div class="grid cards2">
        <div class="card"><h3>⚔️ Attaquant</h3><p>Grognon ou Dur pour un Vaillant qui frappe fort, Logique ou Futé pour un Yo-kai dont la technique est puissante.</p></div>
        <div class="card"><h3>💚 Soigneur</h3><p>Gentil ou Tendre pour que ton Bienveillant soigne au bon moment au lieu d'attaquer.</p></div>
        <div class="card"><h3>🛡️ Tank</h3><p>Prudent ou Calme : il se protège quand l'ennemi charge son Âmultime.</p></div>
        <div class="card"><h3>🌀 Envoûteur</h3><p>Bizarre ou Cruel pour affaiblir les ennemis, Altruiste ou Dévoué pour renforcer tes alliés.</p></div>
      </div>
      <h2 class="title">Les Yo-kai qui flânent</h2>
      <div class="card"><p>Parfois, un Yo-kai « flâne » et ne fait rien pendant un tour. La plupart ont <b>5 à 10 %</b> de chances de flâner, et ce chiffre <b>baisse quand ils montent de niveau</b>.</p>
        <p>Le livre <b>La vie en tête</b> réduit ce risque. Certains Yo-kai ennemis aux pouvoirs apaisants l'augmentent, d'autres effets (comme l'intimidation) l'empêchent complètement.</p></div>
      <p class="note">Les descriptions des caractères sont simplifiées : le jeu suit des règles plus détaillées selon la situation du combat.</p>`;
  }

  /* =========== branchement =========== */
  const RENDER={bossfiches:renderBossFiches,limbes:renderLimbes,auberge:renderAuberge,bingochiffres:renderBingoChiffres,caracteres:renderCaracteres};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 9 : CALCULATEUR D'EXP, STATISTIQUES & CROISSANCE,
   ENCYCLOPÉDIE DES ATTAQUES, L'HISTOIRE RACONTÉE
   (à coller tout à la fin de script.js, APRÈS l'ajout 8)
================================================================= */
(function(){
  const NEW_TABS=[["calcexp","🧮 Calculateur d'EXP"],["statscachees","🧬 Stats & croissance"],["attaques","⚔️ Encyclopédie des attaques"],["histoire","📖 L'histoire racontée"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const fmt=n=>Math.round(n).toLocaleString("fr-FR");
  const lk=en=>{const y=byEn[en];return y?`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`:esc(en)};

  /* ---------- 1. CALCULATEUR D'EXP ---------- */
  const TYPES=[["Type 0 (normal)",1],["Type 1 (très rapide)",0.8],["Type 2 (rapide)",0.87],["Type 3 (un peu rapide)",0.94],["Type 4 (un peu lent)",1.06],["Type 5 (lent)",1.13],["Type 6 (très lent)",1.2]];
  const ORBS=[["Mini EXPorbe",10,null],["Petit EXPorbe",50,30],["EXPorbe moyen",500,150],["Grand EXPorbe",2000,540],["Méga EXPorbe",8000,null],["EXPorbe Sacré",20000,null]];
  function renderCalcExp(){
    const p=$("#calcexp");const s=store.get("ykw1_calc",{from:10,to:50,type:0,have:{}});
    p.innerHTML=`<h2 class="title">Calculateur d'EXP et d'EXPorbes</h2>
      <p class="muted">Combien d'EXP faut-il pour monter un Yo-kai, et combien d'EXPorbes ça représente ? Chaque Yo-kai a un « type » de croissance caché : si tu ne le connais pas, regarde la fourchette (du plus rapide au plus lent).</p>
      <div class="card"><div class="filters">
        <label>Niveau actuel<br><input id="cFrom" type="number" min="1" max="98" value="${s.from}" class="c-in c-lvl"></label>
        <label>Niveau visé<br><input id="cTo" type="number" min="2" max="99" value="${s.to}" class="c-in c-lvl"></label>
        <label>Type de croissance<br><select id="cType" class="c-in">${TYPES.map(([n],i)=>`<option value="${i}" ${+s.type===i?"selected":""}>${n}</option>`).join("")}</select></label></div></div>
      <div class="grid cards" id="cRes" style="margin-top:16px"></div>
      <h2 class="title">En EXPorbes</h2><div class="table-wrap"><table><thead><tr><th>EXPorbe</th><th>EXP donnée</th><th>Nombre nécessaire (seul)</th><th>Prix unitaire</th><th>Coût total</th></tr></thead><tbody id="cOrbs"></tbody></table></div>
      <div class="card" style="margin-top:16px"><h3>🎒 Avec les EXPorbes que j'ai déjà</h3><p class="muted">Indique combien tu en possèdes : le calculateur les utilise d'abord, puis te dit combien de Grands EXPorbes acheter pour le reste.</p>
        <div class="filters" id="cHave"></div><p id="cHaveRes"></p></div>
      <h2 class="title">Tableau rapide : EXP totale par niveau</h2>
      <div class="table-wrap"><table><thead><tr><th>Niveau</th>${TYPES.map(([n])=>`<th>${n.split(" (")[0]}</th>`).join("")}</tr></thead><tbody>
      ${[10,20,30,40,50,60,70,80,90,99].map(L=>`<tr><td><b>${L}</b></td>${TYPES.map(([,k])=>`<td>${fmt(k*(L**3-1))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="note">Formule : EXP totale du niveau 1 au niveau L = k × (L³ − 1), avec k selon le type (0,8 à 1,2). Niveau maximum : 99. Prix des EXPorbes à Bric-et-Broc (version 3DS).</p>`;
    const calc=()=>{
      let from=Math.max(1,Math.min(98,+$("#cFrom").value||1)),to=Math.max(from+1,Math.min(99,+$("#cTo").value||from+1));const t=+$("#cType").value;const k=TYPES[t][1];
      const have={};ORBS.forEach(([n])=>{const i=$(`#h-${ORBS.findIndex(o=>o[0]===n)}`);have[n]=i?Math.max(0,+i.value||0):0});
      store.set("ykw1_calc",{from,to,type:t,have});
      const need=k*(to**3-from**3);const lo=0.8*(to**3-from**3),hi=1.2*(to**3-from**3);
      $("#cRes").innerHTML=`<div class="card stat"><span>${fmt(need)}</span>EXP nécessaire (${TYPES[t][0].split(" (")[0]})</div>
        <div class="card stat"><span>${fmt(lo)}</span>si type très rapide</div><div class="card stat"><span>${fmt(hi)}</span>si type très lent</div>
        <div class="card stat"><span>${to-from}</span>niveaux à gagner</div>`;
      $("#cOrbs").innerHTML=ORBS.map(([n,x,pr])=>{const c=Math.ceil(need/x);return`<tr><td><b>${n}</b></td><td>${fmt(x)}</td><td>${fmt(c)}</td><td>${pr?pr.toFixed(2).replace(".",",")+" €":"<span class='muted'>pas en vente</span>"}</td><td>${pr?fmt(c*pr)+" €":"—"}</td></tr>`}).join("");
      let rest=need;const left={...have};const cnt={};
      [...ORBS].reverse().forEach(([n,x])=>{const t=Math.min(left[n]||0,Math.floor(rest/x));if(t>0){cnt[n]=(cnt[n]||0)+t;left[n]-=t;rest-=t*x}});
      if(rest>0){const o=ORBS.find(([n,x])=>(left[n]||0)>0&&x>=rest);if(o){cnt[o[0]]=(cnt[o[0]]||0)+1;rest-=o[1]}}
      const used=Object.entries(cnt).map(([n,c])=>`${c} ${n}`);
      rest=Math.max(0,rest);const g=Math.ceil(rest/2000);
      $("#cHaveRes").innerHTML=rest<=0?`✔ Tes EXPorbes suffisent ! Tu utiliseras : ${used.join(", ")}.`:`${used.length?`Tu utiliseras : ${used.join(", ")}. `:""}Il manque <b>${fmt(rest)} EXP</b>, soit <b>${g} Grand${g>1?"s":""} EXPorbe${g>1?"s":""}</b> à acheter (${fmt(g*540)} €), ou des combats !`;
    };
    $("#cHave").innerHTML=ORBS.map(([n],i)=>`<label>${n}<br><input id="h-${i}" type="number" min="0" value="${s.have?.[n]||0}" class="c-in c-lvl"></label>`).join("");
    ["#cFrom","#cTo","#cType"].forEach(x=>$(x).oninput=calc);$("#cHave").querySelectorAll("input").forEach(i=>i.oninput=calc);
    calc();
  }

  /* ---------- 2. STATS CACHÉES & CROISSANCE ---------- */
  const CURVES=[["Linéaire",50,"#3a86ff"],["Précoce",74.5,"#2ec27e"],["Un peu précoce",64.7,"#8ac926"],["Un peu tardive",35.3,"#f77f00"],["Tardive",25.5,"#e63946"]];
  function curveY(mid,L){ // passe par (1,1), (50,mid), (99,99) : interpolation quadratique
    const x0=1,x1=50,x2=99,y0=1,y1=mid,y2=99;
    return y0*((L-x1)*(L-x2))/((x0-x1)*(x0-x2))+y1*((L-x0)*(L-x2))/((x1-x0)*(x1-x2))+y2*((L-x0)*(L-x1))/((x2-x0)*(x2-x1));
  }
  function renderStatsCachees(){
    const W=640,H=300,P=40;const X=L=>P+(L-1)/98*(W-2*P),Y=v=>H-P-v/99*(H-2*P);
    const paths=CURVES.map(([n,m,c])=>{let d="";for(let L=1;L<=99;L+=2)d+=(L===1?"M":"L")+X(L).toFixed(1)+","+Y(curveY(m,L)).toFixed(1);return`<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5"><title>${n}</title></path>`}).join("");
    $("#statscachees").innerHTML=`<h2 class="title">Statistiques cachées & croissance</h2>
      <p class="muted">Deux Yo-kai identiques n'ont pas exactement les mêmes stats : le jeu cache des bonus aléatoires. Voici comment ça marche.</p>
      <div class="grid cards2">
        <div class="card"><h3>🎲 Les 10 points aléatoires</h3><p>Chaque Yo-kai reçoit <b>10 points</b> répartis au hasard entre PV, Force, Esprit, Défense et Vitesse (5 points maximum par stat). Chaque point augmente la base de la stat, donc aussi sa croissance.</p><p class="muted">Certains Yo-kai spéciaux ont simplement 2 points dans chaque stat.</p></div>
        <div class="card"><h3>🛡️ Le bonus de tribu caché</h3>
          <p>🔥 Vaillant : +2 à +8 en <b>Force</b><br>🌀 Mystérieux : +2 à +8 en <b>Esprit</b><br>🪨 Costaud : +2 à +8 en <b>Défense</b><br>💗 Mignon : +2 à +8 en <b>Vitesse</b><br>
          💚 Bienveillant : +1 à +4 en <b>Esprit et Défense</b><br>🌑 Sombre : +1 à +4 en <b>PV et Vitesse</b><br>👻 Étrange : +1 à +4 en <b>Force et Esprit</b><br>🐍 Insaisissable : +2 à +8 en <b>PV</b></p></div>
        <div class="card"><h3>🔼 Évolution et fusion</h3><p>À chaque évolution ou fusion, le Yo-kai gagne <b>+1 à +3</b> de bonus de croissance par stat, qui s'ajoute au précédent. Les 10 points aléatoires sont tirés à nouveau.</p>
          <p>Si la tribu ne change pas, le Yo-kai garde le meilleur bonus de tribu. Lors d'une fusion, on part du meilleur des deux Yo-kai, et leurs bonus de fusion s'additionnent (maximum 20 au total).</p>
          <p>⚠️ L'EXP accumulée vers le niveau suivant repart à zéro.</p></div>
        <div class="card"><h3>📈 Les stats au fil des niveaux</h3><p>Les stats sont recalculées à chaque niveau, jusqu'à <b>999</b> maximum. Niveau maximum : <b>99</b>.</p>
          <p>Chaque Yo-kai suit une <b>courbe de croissance</b> : certains sont forts tôt (précoces), d'autres deviennent puissants tard (tardifs). Tous se rejoignent au niveau 99.</p></div>
      </div>
      <h2 class="title">Les 5 courbes de croissance</h2>
      <div class="card"><svg viewBox="0 0 ${W} ${H}" class="chart">
        ${[0,25,50,75,99].map(v=>`<line x1="${P}" x2="${W-P}" y1="${Y(v)}" y2="${Y(v)}" class="grid-l"/><text x="${P-6}" y="${Y(v)+4}" class="ax" text-anchor="end">${v}</text>`).join("")}
        ${[1,25,50,75,99].map(L=>`<text x="${X(L)}" y="${H-14}" class="ax" text-anchor="middle">niv. ${L}</text>`).join("")}${paths}</svg>
        <div class="legend legend-row">${CURVES.map(([n,m,c])=>`<span><i style="background:${c}"></i>${n} (${m} au niv. 50)</span>`).join("")}</div>
        <p class="muted">Lecture : un Yo-kai « précoce » a déjà les trois quarts de sa progression au niveau 50, un Yo-kai « tardif » seulement un quart. Ne juge donc pas un Yo-kai tardif trop vite : il rattrape tout le monde au niveau 99 !</p></div>
      <h2 class="title">Ce qu'il faut en retenir</h2>
      <div class="grid cards2">
        <div class="card"><h3>💡 Plusieurs exemplaires</h3><p>Comme les points sont aléatoires, deux exemplaires d'un même Yo-kai peuvent avoir des stats un peu différentes. Compare-les au même niveau et garde le meilleur.</p></div>
        <div class="card"><h3>💡 Évoluer, c'est rentable</h3><p>Chaque évolution ou fusion ajoute un bonus de croissance permanent. Un Yo-kai obtenu par évolution est souvent un peu plus fort qu'un Yo-kai attrapé directement.</p></div>
      </div>`;
  }

  /* ---------- 3. ENCYCLOPÉDIE DES ATTAQUES ---------- */
  // nom VO | puissance | coups | note | nb utilisateurs | exemples (noms anglais)
  const ATK=`Batter|15|2||3|Slitheref,Copperled,Cynake
Beat|40|2||9|Eterna,Pookivil,Q'wit
Bite|15|1||7|Shmoopie,Nagatha,Chatalie
Body Bash|15|1||14|Gush,Mircle,Abodabat
Bone Crusher|100|3||2|Castelius Max,Castelius I
Chomp|45|2||11|Sir Berus,Neighfarious,Almi
Clobber|75|3||6|Gilgaros,Awevil,Greesel
Double Slice|18|2||9|Supyo,Tunatic,Slacka-slash
Earthsplitter|95|3||2|Rollen,Dubbles
Flip Kick|60|3||3|Nird,Chippa,Tengloom
Fullswing|80|3|précision ×0,5|8|Bananose,Bruff,Rhinoggin
Guns Blazing|15|2||2|Casanuva,Casanono
Headbuster|130|3|précision ×0,5|6|Hornaplenty,Kapunki,Bruff
Headbutt|55|2||4|Cuttincheez,Cheeksqueek,Helmsman
Headsmack|15|1||9|Elder Bloom,Grainpa,Espy
Hit|10|1||5|Alloo,Grumples,Illoo
Kick|15|1||3|Tengloom,Lodo,Ake
Lightning Slash|20|2||8|Shogunyan,Gleam
Maul|80|3||11|Azure Dragon,Shadow Venoct,Pandanoko
Meteor Punch|20|3||2|Cruncha,Beetall
Nasty Kick|100|3||3|Flengu,Tengu,Baddinyan
Ninja Star|60|3||2|Nul,Blandon
One-Two Punch|15|2||5|Statiking,Signiton,Beetler
Palm Strike|60|3||4|Lava Lord,Mad Mountain,Blowkade
Pesky Poke|15|1||12|Skreek,Flumpy,Duchoo
Pinpoint Pierce|30|2|coups critiques plus fréquents|5|Scritchy,Moskevil
Pointy Pokes|12|2||3|Tanbo,Skelebella,Undy
Power Punch|50|2||8|Agon,Komane,Darumacho
Practiced Punch|90|3||7|Komashura,Uncle Infinite,Siro
Punch|15|1||4|Walkappa,Komasan,Komajiro
Rocket Punch|100|3||2|Goldenyan,Robonyan
Sharp Claws|10|1||6|Dianyan,Sapphinyan,Emenyan
Shoot|10|1||1|Cupistol
Slap|10|1||15|Skranny,Frostina,Whapir
Smack Down|20|2||9|Damona,Peppillon,Auntie Heart
Squish|10|1|précision ×4|3|Rockabelly,Dismarelda,Peckpocket
Stab Storm|10|2||6|Corptain,Count Cavity,Beelzebold
Steamroll|60|3|précision ×4|2|
Stepping Slice|15|1||2|Cadin,Dimmy
Tackle|60|3||8|Dandoodle,Walldin,Reversette`;
  const ATKS=ATK.split("\n").map(l=>{const[n,p,h,note,c,u]=l.split("|");return{n,p:+p,h:+h,note,c:+c,u:u?u.split(","):[]}});
  function renderAttaques(){
    const p=$("#attaques");const sort=p.dataset.sort||"total";
    const list=[...ATKS].sort((a,b)=>sort==="name"?a.n.localeCompare(b.n):sort==="users"?b.c-a.c:(b.p*b.h)-(a.p*a.h));
    const max=Math.max(...ATKS.map(a=>a.p*a.h));
    p.innerHTML=`<h2 class="title">Encyclopédie des attaques</h2>
      <p class="muted">Les 40 attaques physiques du jeu (la commande « Attaque » de chaque Yo-kai) avec leur puissance. Une attaque à plusieurs coups frappe plusieurs fois : la <b>puissance totale</b> est puissance × nombre de coups.</p>
      <div class="chips" id="atkSort"></div>
      <div class="table-wrap"><table><thead><tr><th>Attaque (nom VO)</th><th>Puissance</th><th>Coups</th><th>Total</th><th>Particularité</th><th>Utilisée par</th></tr></thead><tbody>
      ${list.map(a=>`<tr><td><b>${esc(a.n)}</b></td><td>${a.p}</td><td>×${a.h}</td><td><div class="pw"><div style="width:${a.p*a.h/max*100}%"></div><span>${a.p*a.h}</span></div></td><td class="small-loc">${esc(a.note)}</td>
        <td class="small-loc">${a.c} Yo-kai${a.u.length?" dont "+a.u.map(lk).join(", "):""}</td></tr>`).join("")}</tbody></table></div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>💥 Les plus puissantes</h3><p>${[...ATKS].sort((a,b)=>b.p*b.h-a.p*a.h).slice(0,5).map(a=>`<b>${esc(a.n)}</b> (${a.p*a.h})`).join(" · ")}</p><p class="muted">Attention : Headbuster et Fullswing ont une précision divisée par 2 : elles ratent souvent.</p></div>
        <div class="card"><h3>📊 Le reste du jeu</h3><p>En plus de ces 40 attaques, Yo-kai Watch 1 compte 26 techniques, 186 envoûtements, 89 compétences et 227 Âmultimes, soit 570 capacités en tout.</p></div>
      </div>
      <p class="note">Noms d'attaques en anglais (noms français non vérifiés). La liste des utilisateurs n'est donnée qu'en partie.</p>`;
    [["total","Trier par puissance totale"],["users","Par nombre d'utilisateurs"],["name","Par nom"]].forEach(([k,l])=>{const c=el("button","chip"+(sort===k?" chip-on":""),l);c.onclick=()=>{p.dataset.sort=k;renderAttaques()};$("#atkSort").append(c)});
  }

  /* ---------- 4. L'HISTOIRE RACONTÉE ---------- */
  const STORY=[
    ["Le mystérieux été","C'est le début des vacances. Pour un devoir sur les insectes, tu montes au Mont Sylvestre et, près de l'Arbre sacré, tu tombes sur une vieille machine à capsules. En l'ouvrant, tu libères Whisper, un Yo-kai qui se présente comme ton majordome et t'offre la Yo-kai Watch. Ta vie ne sera plus jamais la même !"],
    ["Un chat sur la route","De retour en ville, tes parents se disputent pour un rien : un Yo-kai est en cause. En cherchant de l'aide, tu croises Jibanyan, un chat Yo-kai qui passe ses journées à défier les camions au carrefour. Après l'avoir aidé, il devient ton premier vrai coéquipier."],
    ["Les sceaux de Granval","Des disputes et des maladresses se multiplient en ville. Avec Whisper et Jibanyan, tu découvres que des Yo-kai s'attaquent à des sceaux qui protègent Granval, et tu dois les défendre un par un."],
    ["La montre s'améliore","Pour voir des Yo-kai plus rares, tu rends visite à l'horloger d'Au Phil du temps. Il lui faut des pièces : une aventure qui te mène au Vieux manoir, à l'Auberge des voyageurs et aux sources chaudes. Ta montre passe au rang D."],
    ["La bague perdue","Un ami a perdu un objet précieux dans l'eau. Avec l'aide d'un kappa, tu pars le récupérer jusqu'à l'étang du Mont Sylvestre… où quelque chose de gros t'attend."],
    ["Course contre la montre","Papa a oublié des documents importants ! À toi de les lui apporter à temps à son bureau du centre-ville, malgré les Yo-kai qui embrouillent les rues."],
    ["Kyubi","Un projet de centre commercial et un mystérieux incendie agitent le quartier. Tu croises Kyubi, un renard Yo-kai qui semble prendre plaisir à semer le trouble. La vérité est plus compliquée qu'elle n'en a l'air."],
    ["L'enquête de Matt","Ton ami Matt est persuadé qu'un trésor dort au musée. Une nuit, vous vous y aventurez ensemble et découvrez que les objets anciens ont leurs propres gardiens…"],
    ["Le grand défi","Un défi de courage dans l'école déserte, en pleine nuit. Tes amis disparaissent un à un, et les couloirs cachent un Yo-kai qui aime un peu trop les règles."],
    ["L'hôpital de la peur","Un indice te mène vers l'hôpital abandonné, que tout le monde évite. Ce qui s'y passe la nuit dépasse tout ce que tu as vu jusqu'ici."],
    ["Adieu les Yo-kai","L'Arbre sacré cache un passage vers le monde des Yo-kai. Là-bas, une menace pèse sur les deux mondes, et ce sera le combat le plus important de ton été."],
    ["Et après ?","L'aventure n'est pas finie : les Limbes éternelles, les Yo-kai légendaires et les Oni de la Terr'heure t'attendent. Et reste bien jusqu'à la fin du générique…"]
  ];
  function renderHistoire(){
    let seen=new Set(store.get("ykw1_story",[]));
    $("#histoire").innerHTML=`<h2 class="title">L'histoire racontée</h2>
      <p class="muted">Le résumé de l'histoire, chapitre par chapitre, sans tout dévoiler. Pour éviter les spoilers, chaque chapitre est caché : clique pour le lire.</p>
      <div class="story" id="storyList"></div>`;
    STORY.forEach(([t,txt],i)=>{const d=el("div","story-ch"+(seen.has(i)?" open":""),`<div class="story-n">${i<11?i+1:"★"}</div><div><h3>${i<11?"Chapitre "+(i+1)+" : ":""}${t}</h3><p class="story-txt">${txt}</p><button class="chip story-btn">${seen.has(i)?"🙈 Cacher":"👀 Lire ce chapitre"}</button></div>`);
      d.querySelector(".story-btn").onclick=()=>{seen.has(i)?seen.delete(i):seen.add(i);store.set("ykw1_story",[...seen]);renderHistoire()};
      $("#storyList").append(d)});
  }

  /* =========== branchement =========== */
  const RENDER={calcexp:renderCalcExp,statscachees:renderStatsCachees,attaques:renderAttaques,histoire:renderHistoire};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 10 : ASSISTANT DE PROGRESSION, COMPARER AVEC UN AMI,
   EXPORT DES DONNÉES, GALERIE DE CAPTURES
   (à coller tout à la fin de script.js, APRÈS l'ajout 9)
================================================================= */
(function(){
  const NEW_TABS=[["assistant","🤖 Mon assistant"],["amis","👫 Comparer avec un ami"],["export","📤 Exporter mes données"],["galerie","🖼️ Ma galerie"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const lk=y=>`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`;
  const today=()=>new Date().toLocaleDateString("sv-SE");

  /* ---------- 1. ASSISTANT DE PROGRESSION ---------- */
  function suggestions(){
    const out=[];const add=(prio,ic,title,txt,tab)=>out.push({prio,ic,title,txt,tab});
    const steps=new Set(store.get("ykw1_steps",[]));
    // histoire
    outer:for(let ci=0;ci<CHAPTERS.length;ci++){for(let si=0;si<CHAPTERS[ci].steps.length;si++){if(!steps.has(ci+"-"+si)){
      add(ci<11?10:4,"📖",ci<11?`Continue l'histoire (${CHAPTERS[ci].t.split(" :")[0]})`:"Attaque l'après-jeu",CHAPTERS[ci].steps[si],"soluce");break outer}}}
    // routine du jour
    const daily=store.get("ykw1_daily",{date:"",done:[]});
    if(daily.date!==today()||daily.done.length===0)add(8,"📅","Fais ta routine du jour","Pièce du Bingo-kai, offrande au sanctuaire… Ta routine n'est pas encore commencée aujourd'hui.","quotidien");
    // liste de chasse
    const wish=store.get("ykw1_wish",[]).map(n=>YOKAI.find(y=>y.no===n)).filter(y=>y&&!owned.has(y.no));
    if(wish.length)add(9,"⭐",`${wish.length} Yo-kai dans ta liste de chasse`,`Prochain : ${lk(wish[0])} — ${esc(wish[0].loc)}`,"chasse");
    // légendaire le plus proche
    const legs=LEGENDS.filter(L=>L.req&&!owned.has(byEn[L.en].no)).map(L=>({L,miss:L.req.filter(r=>!owned.has(byEn[r].no))})).sort((a,b)=>a.miss.length-b.miss.length);
    if(legs.length&&legs[0].miss.length<=4)add(legs[0].miss.length===0?11:7,"✨",legs[0].miss.length===0?`${byEn[legs[0].L.en].fr} est prêt !`:`Plus que ${legs[0].miss.length} Yo-kai pour ${byEn[legs[0].L.en].fr}`,
      legs[0].miss.length===0?"Tous les Yo-kai demandés sont dans ton Médallium : ouvre sa page dans le jeu !":"Il te manque : "+legs[0].miss.map(r=>lk(byEn[r])).join(", "),"legendaires");
    // Yo-kai faciles
    const easy=realYokai.filter(y=>(y.rank==="E"||y.rank==="D")&&!owned.has(y.no)&&!/fusion|evolution/i.test(norm(y.loc).slice(0,10)));
    if(easy.length)add(6,"🍀",`${easy.length} Yo-kai faciles te manquent`,"Par exemple "+easy.slice(0,3).map(y=>`${lk(y)} (${esc(y.loc.split(";")[0])})`).join(", "),"medallium");
    // évolutions possibles
    const evoReady=EVOS.filter(([a,,b])=>byEn[a]&&byEn[b]&&owned.has(byEn[a].no)&&!owned.has(byEn[b].no));
    if(evoReady.length)add(7,"🔼",`${evoReady.length} évolution(s) à portée de main`,evoReady.slice(0,3).map(([a,l,b])=>`${lk(byEn[a])} → niv. ${l} → ${lk(byEn[b])}`).join("<br>"),"fusions");
    // fusions possibles (2 Yo-kai possédés)
    const fusReady=FUSIONS.filter(([a,b2,r])=>byEn[a]&&byEn[r]&&owned.has(byEn[a].no)&&!owned.has(byEn[r].no)&&(byEn[b2]?owned.has(byEn[b2].no):false));
    if(fusReady.length)add(7,"🔮",`${fusReady.length} fusion(s) faisable(s) avec tes Yo-kai`,fusReady.slice(0,3).map(([a,b2,r])=>`${lk(byEn[a])} + ${lk(byEn[b2])} = ${lk(byEn[r])}`).join("<br>")+"<br><span class='muted'>⚠️ Les Yo-kai utilisés disparaissent.</span>","fusions");
    // quêtes
    const q=store.get("ykw1_quests",[]).length;if(q<111)add(5,"📜",`${111-q} quêtes restantes`,"Les quêtes donnent des objets rares et sont nécessaires pour le chapitre 11.","quetes");
    // limbes
    const storyDone=CHAPTERS.slice(0,11).every((c,ci)=>c.steps.every((_,si)=>steps.has(ci+"-"+si)));
    const circ=store.get("ykw1_circles",[]).length;if(storyDone&&circ<8)add(6,"🔥",`Limbes éternelles : cercle ${circ+1}`,`${circ}/8 cercles terminés. Regarde les faiblesses du prochain boss avant d'y aller.`,"limbes");
    // codes
    const codes=store.get("ykw1_codes",[]).length;if(codes<46)add(3,"🔑",`${46-codes} codes secrets pas encore tapés`,"Des pièces 5 étoiles et frisson gratuites au bureau de poste.","codes");
    // insectes & poissons
    const caught=store.get("ykw1_caught",[]).length;if(caught<30)add(2,"🐞",`${30-caught} insectes et poissons à attraper`,"Garde-les pour le Troc Safari : ils s'échangent contre des pièces et des objets.","bestioles");
    return out.sort((a,b)=>b.prio-a.prio);
  }
  function renderAssistant(){
    const s=suggestions();const steps=store.get("ykw1_steps",[]).length;
    const score=Math.round((owned.size/245*50)+(steps/TOTAL_STEPS*20)+(store.get("ykw1_quests",[]).length/111*15)+(store.get("ykw1_circles",[]).length/8*10)+(LEGENDS.filter(L=>owned.has(byEn[L.en].no)).length/5*5));
    $("#assistant").innerHTML=`<h2 class="title">Mon assistant de progression</h2>
      <p class="muted">L'assistant regarde tout ce que tu as coché dans le guide (Médallium, soluce, quêtes, Limbes, codes…) et te propose quoi faire ensuite, du plus important au moins urgent.</p>
      <div class="grid cards">
        <div class="card stat"><span>${score}%</span>progression globale estimée</div>
        <div class="card stat"><span>${owned.size}/245</span>Médallium</div>
        <div class="card stat"><span>${store.get("ykw1_quests",[]).length}/111</span>quêtes</div>
        <div class="card stat"><span>${s.length}</span>conseils pour toi</div>
      </div>
      <p class="muted" style="margin-top:10px">Progression globale = Médallium 50 % + histoire 20 % + quêtes 15 % + Limbes 10 % + légendaires 5 %.</p>
      <div id="sugList"></div>`;
    if(!s.length)$("#sugList").append(el("div","card","<h3>🏆 Incroyable !</h3><p>Tu as tout fait. Tu es un vrai maître des Yo-kai !</p>"));
    s.forEach((x,i)=>{const c=el("div","card sug",`<span class="sug-n">${i+1}</span><div class="sug-body"><h3>${x.ic} ${x.title}</h3><p>${x.txt}</p></div><button class="ghost small">Y aller →</button>`);
      c.querySelector("button").onclick=()=>openTab(x.tab);$("#sugList").append(c)});
  }

  /* ---------- 2. COMPARER AVEC UN AMI ---------- */
  const B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const encode=set=>{let s="";for(let i=0;i<246;i+=6){let v=0;for(let j=0;j<6;j++)if(set.has(i+j+1))v|=1<<j;s+=B64[v]}return s.replace(/A+$/,"")||"A"};
  const decode=str=>{const set=new Set();[...str].forEach((c,k)=>{const v=B64.indexOf(c);if(v<0)return;for(let j=0;j<6;j++)if(v&(1<<j))set.add(k*6+j+1)});return set};
  const fromHash=()=>{const m=location.hash.match(/ami=([A-Za-z0-9_-]+)(?:&nom=([^&]*))?/);return m?{code:m[1],name:decodeURIComponent(m[2]||"Mon ami")}:null};
  function renderAmis(){
    const p=$("#amis");const myCode=encode(owned);const pr=store.get("ykw1_profile",{name:""});
    let friend=store.get("ykw1_friend",null);const h=fromHash();if(h&&(!friend||friend.code!==h.code)){friend=h;store.set("ykw1_friend",friend)}
    const link=location.href.split("#")[0]+"#ami="+myCode+"&nom="+encodeURIComponent(pr.name||"Mon ami");
    p.innerHTML=`<h2 class="title">Comparer avec un ami</h2>
      <p class="muted">Envoie ton code à un ami qui utilise aussi ce guide, colle le sien, et découvre qui a quels Yo-kai !</p>
      <div class="grid cards2">
        <div class="card"><h3>📤 Mon code Médallium</h3><textarea class="note-area small-area" readonly id="myCode">${myCode}</textarea>
          <div class="chips"><button class="ghost" id="copyCode">📋 Copier mon code</button><button class="ghost" id="copyLink">🔗 Copier un lien</button></div><p class="muted" id="copyInfo">Ce code contient seulement la liste de tes ${owned.size} Yo-kai.</p></div>
        <div class="card"><h3>📥 Le code de mon ami</h3><input id="fName" class="c-in" placeholder="Prénom de ton ami" value="${esc(friend?.name||"")}"><br><br>
          <textarea class="note-area small-area" id="fCode" placeholder="Colle ici le code de ton ami">${esc(friend?.code||"")}</textarea><button class="ghost" id="fGo">Comparer</button></div>
      </div><div id="cmpRes"></div>`;
    $("#copyCode").onclick=()=>{navigator.clipboard?.writeText(myCode);$("#copyInfo").textContent="✔ Code copié !"};
    $("#copyLink").onclick=()=>{navigator.clipboard?.writeText(link);$("#copyInfo").textContent="✔ Lien copié ! (il marche si ton ami ouvre la même page du guide)"};
    $("#fGo").onclick=()=>{const code=$("#fCode").value.trim();if(!code)return;store.set("ykw1_friend",{code,name:$("#fName").value.trim()||"Mon ami"});renderAmis()};
    if(!friend)return;
    const fs=decode(friend.code);const both=realYokai.filter(y=>owned.has(y.no)&&fs.has(y.no)),me=realYokai.filter(y=>owned.has(y.no)&&!fs.has(y.no)),him=realYokai.filter(y=>!owned.has(y.no)&&fs.has(y.no)),none=realYokai.filter(y=>!owned.has(y.no)&&!fs.has(y.no));
    const block=(t,l,cls)=>`<details class="chapter" ${l.length&&l.length<60?"open":""}><summary><span class="num">${l.length}</span><span class="ch-title">${t}</span></summary><div class="ch-body"><div class="team">${l.map(y=>`<span class="mini lnk ${cls}" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${esc(y.fr)}</span>`).join("")||"<span class='muted'>Aucun</span>"}</div></div></details>`;
    $("#cmpRes").innerHTML=`<h2 class="title">Toi contre ${esc(friend.name)}</h2>
      <div class="grid cards"><div class="card stat"><span>${owned.size}</span>toi</div><div class="card stat"><span>${fs.size}</span>${esc(friend.name)}</div><div class="card stat"><span>${both.length}</span>en commun</div><div class="card stat"><span>${new Set([...owned,...fs]).size}</span>à vous deux</div></div>
      <div class="vs"><div class="vs-bar"><div style="width:${owned.size+fs.size?owned.size/(owned.size+fs.size)*100:50}%"></div></div><p class="muted">${owned.size>fs.size?"Tu es en tête ! 🏆":owned.size<fs.size?esc(friend.name)+" est en tête !":"Égalité parfaite !"}</p></div>
      ${block("🎁 "+esc(friend.name)+" les a, pas toi (demande-lui où il les a trouvés !)",him,"")}
      ${block("😎 Tu les as, pas "+esc(friend.name),me,"have")}
      ${block("🤝 Vous les avez tous les deux",both,"have")}
      ${block("❓ Aucun de vous deux",none,"")}`;
  }

  /* ---------- 3. EXPORTER MES DONNÉES ---------- */
  const csv=rows=>"﻿"+rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(";")).join("\n");
  const download=(name,text,type="text/csv;charset=utf-8")=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  function renderExport(){
    $("#export").innerHTML=`<h2 class="title">Exporter mes données</h2>
      <p class="muted">Télécharge tes listes en fichiers <b>CSV</b>, qui s'ouvrent dans Excel, LibreOffice ou Google Sheets. Pratique pour faire tes propres tableaux ou garder une copie.</p>
      <div class="grid cards2">
        <div class="card"><h3>📒 Médallium complet</h3><p>Les 245 Yo-kai avec tribu, rang, nourriture, lieu, et si tu les as (avec la date).</p><button class="ghost" data-x="med">⬇️ Télécharger</button></div>
        <div class="card"><h3>📇 Mon carnet</h3><p>Tes Yo-kai avec leur niveau, surnom, notes et chouchous.</p><button class="ghost" data-x="carnet">⬇️ Télécharger</button></div>
        <div class="card"><h3>⏱️ Mes sessions de jeu</h3><p>Toutes tes sessions notées, avec la durée.</p><button class="ghost" data-x="sessions">⬇️ Télécharger</button></div>
        <div class="card"><h3>🎯 Ce qui me manque</h3><p>Seulement les Yo-kai pas encore obtenus, triés par tribu.</p><button class="ghost" data-x="missing">⬇️ Télécharger</button></div>
        <div class="card"><h3>💾 Sauvegarde complète (JSON)</h3><p>Toute ta progression du guide dans un fichier, à garder en lieu sûr. Elle se recharge dans l'onglet « Mes notes & sauvegarde ».</p><button class="ghost" data-x="json">⬇️ Télécharger</button></div>
      </div><p class="muted" id="expInfo"></p>`;
    const dates=store.get("ykw1_dates",{}),carnet=store.get("ykw1_carnet",{});
    const fr=d=>d?new Date(d).toLocaleDateString("fr-FR"):"";
    const X={
      med:()=>download("medallium-yokai-watch-1.csv",csv([["N°","Nom","Nom anglais","Tribu","Rang","Nourriture","Où le trouver","Ami","Date"],...YOKAI.map(y=>[y.no,y.fr,y.en,TRIBES[y.t].name,y.rank,(FOODS[y.food]||"").replace(/^\S+ /,""),y.loc,owned.has(y.no)?"oui":"non",fr(dates[y.no])])])),
      carnet:()=>download("carnet-yokai.csv",csv([["N°","Nom","Niveau","Surnom","Notes","Chouchou"],...realYokai.filter(y=>owned.has(y.no)).map(y=>{const e=carnet[y.no]||{};return[y.no,y.fr,e.lvl||"",e.nick||"",e.note||"",e.fav?"oui":""]})])),
      sessions:()=>download("sessions-de-jeu.csv",csv([["Date","Minutes","Chapitre","Ce que j'ai fait"],...store.get("ykw1_sessions",[]).map(s=>[s.date,s.min,CHAPTERS[s.ch]?.t.split(" :")[0]||"",s.note])])),
      missing:()=>download("yokai-manquants.csv",csv([["Tribu","N°","Nom","Rang","Nourriture","Où le trouver"],...realYokai.filter(y=>!owned.has(y.no)).sort((a,b)=>a.t.localeCompare(b.t)).map(y=>[TRIBES[y.t].name,y.no,y.fr,y.rank,(FOODS[y.food]||"").replace(/^\S+ /,""),y.loc])])),
      json:()=>{const d={};Object.keys(localStorage).filter(k=>k.startsWith("ykw1_")&&k!=="ykw1_gallery").forEach(k=>d[k]=localStorage.getItem(k));download("sauvegarde-guide-yokai.json",JSON.stringify(d,null,1),"application/json")}
    };
    $("#export").querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{X[b.dataset.x]();$("#expInfo").textContent="✔ Fichier téléchargé !"});
  }

  /* ---------- 4. MA GALERIE DE CAPTURES ---------- */
  const shrink=file=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const m=520,sc=Math.min(1,m/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",0.72))};img.onerror=rej;img.src=r.result};r.onerror=rej;r.readAsDataURL(file)});
  function renderGalerie(){
    const p=$("#galerie");let gal=store.get("ykw1_gallery",[]);
    const used=(JSON.stringify(gal).length/1024/1024).toFixed(1);
    p.innerHTML=`<h2 class="title">Ma galerie de captures</h2>
      <p class="muted">Garde tes plus belles captures d'écran : un Yo-kai rare enfin obtenu, un boss battu, ton équipe… Les images sont réduites et rangées dans ton navigateur.</p>
      <div class="card"><h3>➕ Ajouter une capture</h3><div class="filters">
        <input type="file" id="galFile" accept="image/*" multiple>
        <select id="galYk"><option value="">Yo-kai lié (facultatif)</option>${realYokai.map(y=>`<option value="${y.no}">${esc(y.fr)}</option>`).join("")}</select>
        <input id="galCap" placeholder="Légende (ex : Enfin Kyubi !)"><button class="ghost" id="galAdd">Ajouter</button></div>
        <p class="muted" id="galInfo">${gal.length} image(s) · ${used} Mo utilisés sur environ 4 Mo disponibles.</p></div>
      <div class="gal-grid" id="galGrid"></div>`;
    $("#galAdd").onclick=async()=>{const files=[...$("#galFile").files];if(!files.length){$("#galInfo").textContent="Choisis d'abord une image.";return}
      try{for(const f of files){gal.unshift({id:Date.now()+Math.random(),img:await shrink(f),yk:$("#galYk").value,cap:$("#galCap").value,date:new Date().toISOString()})}
        localStorage.setItem("ykw1_gallery",JSON.stringify(gal));renderGalerie()}
      catch(e){gal=store.get("ykw1_gallery",[]);$("#galInfo").textContent="✘ Plus de place dans le navigateur : supprime quelques images avant d'en ajouter."}};
    if(!gal.length)$("#galGrid").append(el("p","muted","Ta galerie est vide pour l'instant."));
    gal.forEach(g=>{const y=g.yk?YOKAI.find(x=>x.no===+g.yk):null;
      const c=el("figure","gal-item",`<img src="${g.img}" alt=""><figcaption>${g.cap?`<b>${esc(g.cap)}</b><br>`:""}${y?lk(y)+" · ":""}<small class="muted">${new Date(g.date).toLocaleDateString("fr-FR")}</small><button class="del" title="Supprimer">✕</button></figcaption>`);
      c.querySelector("img").onclick=()=>{$("#modalContent").innerHTML=`<img src="${g.img}" style="width:100%;border-radius:12px"><p>${esc(g.cap||"")}</p>`;$(".modal-box").style.setProperty("--tc","var(--gold)");$("#modal").classList.add("open")};
      c.querySelector(".del").onclick=()=>{if(confirm("Supprimer cette image ?")){gal=gal.filter(x=>x.id!==g.id);localStorage.setItem("ykw1_gallery",JSON.stringify(gal));renderGalerie()}};
      $("#galGrid").append(c)});
  }

  /* =========== branchement =========== */
  const RENDER={assistant:renderAssistant,amis:renderAmis,export:renderExport,galerie:renderGalerie};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
  if(fromHash())setTimeout(()=>openTab("amis"),300);
})();


/* =================================================================
   AJOUT 11 : DOSSIERS PAR TRIBU, LISTE DE COURSES, CALENDRIER,
   ONGLETS ÉPINGLÉS, VUS RÉCEMMENT, LECTURE À VOIX HAUTE,
   PROCHAIN OBJECTIF DANS LE BANDEAU
   (à coller tout à la fin de script.js, APRÈS l'ajout 10)
================================================================= */
(function(){
  const NEW_TABS=[["dossiers","🗂️ Dossiers par tribu"],["courses","🛒 Ma liste de courses"],["calendrier","🗓️ Calendrier"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");const RANKS=["E","D","C","B","A","S"];
  const lk=y=>`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`;
  const pct=(a,b)=>b?Math.round(a/b*100):0;

  /* ---------- 1. DOSSIERS PAR TRIBU ---------- */
  const ZK=[["Les Hauts","les hauts"],["Coteau fleuri","coteau fleuri"],["Quartier des boutiques","quartier des boutiques"],["Centre-ville","centre-ville"],["La Corniche","la corniche"],["Mont Sylvestre","mont sylvestre"],["Égouts","egouts"],["Monde des Yo-kai","monde des yo-kai"],["Limbes éternelles","limbes"],["Bingo-kai","piece"]];
  function renderDossiers(){
    const p=$("#dossiers");const k=p.dataset.t||"V";const T=TRIBES[k];
    const list=realYokai.filter(y=>y.t===k);const mine=list.filter(y=>owned.has(y.no));
    const byRank=RANKS.map(r=>[r,list.filter(y=>y.rank===r)]);
    const foods={};list.forEach(y=>foods[y.food]=(foods[y.food]||0)+1);const topFoods=Object.entries(foods).sort((a,b)=>b[1]-a[1]);
    const zones=ZK.map(([n,key])=>[n,list.filter(y=>norm(y.loc).includes(key)).length]).filter(z=>z[1]).sort((a,b)=>b[1]-a[1]);
    const evos=EVOS.filter(e=>byEn[e[0]]?.t===k||byEn[e[2]]?.t===k),fus=FUSIONS.filter(f=>byEn[f[2]]?.t===k);
    const legs=LEGENDS.filter(L=>byEn[L.en].t===k);
    p.innerHTML=`<h2 class="title">Dossiers par tribu</h2><div class="chips" id="dosChips"></div>
      <div class="dossier" style="--tc:${T.color}">
        <div class="dos-head"><span class="dos-ic">${T.icon}</span><div><h2>Tribu ${T.name}</h2><p>${T.desc}</p><p><b>Bonus de tribu :</b> ${T.bonus}</p></div></div>
        <div class="grid cards"><div class="card stat"><span>${list.length}</span>Yo-kai</div><div class="card stat"><span>${mine.length}</span>dans mon Médallium</div><div class="card stat"><span>${pct(mine.length,list.length)}%</span>complété</div><div class="card stat"><span>${list.filter(y=>y.rank==="S").length}</span>de rang S</div></div>
        <div class="grid cards2" style="margin-top:16px">
          <div class="card"><h3>📊 Par rang</h3>${byRank.map(([r,l])=>`<div class="sline"><span><span class="rank rank-${r}">${r}</span></span><div class="bar"><div style="width:${pct(l.filter(y=>owned.has(y.no)).length,l.length||1)}%;background:${T.color}"></div></div><b>${l.filter(y=>owned.has(y.no)).length}/${l.length}</b></div>`).join("")}</div>
          <div class="card"><h3>🍙 Nourritures préférées</h3><p class="muted">Ce qu'il faut avoir sur soi pour recruter cette tribu :</p>${topFoods.map(([f,n])=>`<div class="sline"><span>${FOODS[f]}</span><div class="bar"><div style="width:${n/list.length*100}%;background:var(--gold)"></div></div><b>${n}</b></div>`).join("")}</div>
          <div class="card"><h3>🗺️ Où les chercher</h3>${zones.slice(0,6).map(([n,c])=>`<p>📍 <b>${n}</b> : ${c} Yo-kai</p>`).join("")}</div>
          <div class="card"><h3>🔮 Évolutions & fusions de la tribu</h3>${evos.map(e=>`<p>${lk(byEn[e[0]])} → niv. ${e[1]} → ${lk(byEn[e[2]])}</p>`).join("")}${fus.map(f=>`<p>${lk(byEn[f[0]])} + ${byEn[f[1]]?lk(byEn[f[1]]):esc(f[1])} = ${lk(byEn[f[2]])}</p>`).join("")||(!evos.length?"<p class='muted'>Aucune.</p>":"")}</div>
          ${legs.length?`<div class="card legend-card"><h3>✨ Légendaire de la tribu</h3>${legs.map(L=>`<p>${lk(byEn[L.en])} ${owned.has(byEn[L.en].no)?"✔":""}</p><p class="muted">${L.txt}</p>`).join("")}</div>`:""}
        </div>
        <h2 class="title">Les ${list.length} Yo-kai ${T.name}s</h2><div class="grid yokai" id="dosGrid"></div>
      </div>`;
    Object.entries(TRIBES).filter(([x])=>x!=="X").forEach(([x,t])=>{const c=el("button","chip"+(x===k?" chip-on":""),`${t.icon} ${t.name}`);c.onclick=()=>{p.dataset.t=x;renderDossiers()};$("#dosChips").append(c)});
    [...list].sort((a,b)=>RANKS.indexOf(a.rank)-RANKS.indexOf(b.rank)).forEach(y=>$("#dosGrid").append(yokaiCard(y)));
  }

  /* ---------- 2. MA LISTE DE COURSES ---------- */
  const SHOP_FOOD={riz:[["Riz à la crevette","6,00 €","Tout pour tous de La Corniche (dès le chap. 8)"],["Riz œufs saumon","3,00 €","Tout pour tous (dès le chap. 7)"]],
    pain:[["Blablagel","6,00 €","La Malice / Mont Sylvestre"],["Baguette","3,80 €","La Malice / Mont Sylvestre"]],
    bonbons:[["Pomme d'amour","3,50 €","Bonbonnière (dès le chap. 10)"],["Bonbons aux fruits","1,20 €","Bonbonnière / Mont Sylvestre"]],
    lait:[["Lait merveilleux","15,00 €","Sources chaudes"],["Lait aux fruits","2,80 €","Sources chaudes"]],
    jus:[["Y-Cola, Thé de l'âme ou Spiritizer Y","1,20 €","Tout pour tous / distributeurs"],["Y-Cola","1,20 €","Tout pour tous / distributeurs"]],
    hamb:[["Burger Miam","8,80 €","Miam Burger (dès le chap. 8)"],["Double burger","5,00 €","Miam Burger"]],
    ramen:[["Ramen complet","12,00 €","Ramen Bise du Nord"],["Ramen deluxe","6,50 €","Ramen Bise du Nord"]],
    chinois:[["Crevette piment","5,50 €","Pavillon du Soleil"],["Omelette crabe","3,80 €","Pavillon du Soleil"]],
    legumes:[["Matsutake","80,00 €","Rue Marchande / Mont Sylvestre"],["Pousse de bambou","5,00 €","Rue Marchande / Mont Sylvestre"]],
    viande:[["Bœuf persillé","180,00 €","Rue Marchande / Mont Sylvestre"],["Langue de bœuf","5,50 €","Rue Marchande / Mont Sylvestre"]],
    mer:[["Thon premier choix","150,00 €","La petite criée (dès le chap. 9)"],["Oursin cru","13,00 €","La petite criée (dès le chap. 6)"]]};
  const money=s=>parseFloat(s.replace(/[^\d,]/g,"").replace(",","."))||0;
  function renderCourses(){
    const p=$("#courses");const st=store.get("ykw1_shop",{src:"wish",rank:"",mode:"top",tries:3});
    let targets=st.src==="wish"?store.get("ykw1_wish",[]).map(n=>YOKAI.find(y=>y.no===n)).filter(y=>y&&!owned.has(y.no)):realYokai.filter(y=>!owned.has(y.no)&&(!st.rank||y.rank===st.rank));
    targets=targets.filter(y=>y.food);
    const groups={};targets.forEach(y=>(groups[y.food]??=[]).push(y));
    let total=0;
    const rows=Object.entries(groups).sort((a,b)=>b[1].length-a[1].length).map(([f,ys])=>{const it=SHOP_FOOD[f][st.mode==="top"?0:1];const q=ys.length*st.tries;const c=money(it[1])*q;total+=c;
      return`<div class="card shop-row"><h3>${FOODS[f]} <span class="muted">· ${ys.length} Yo-kai</span></h3><p>🛒 Acheter <b>${q} × ${esc(it[0])}</b> (${it[1]} pièce) → <b>${c.toFixed(2).replace(".",",")} €</b></p><p>📍 ${esc(it[2])}</p><p class="muted">Pour : ${ys.slice(0,12).map(lk).join(", ")}${ys.length>12?"…":""}</p></div>`});
    p.innerHTML=`<h2 class="title">Ma liste de courses</h2>
      <p class="muted">Le guide regarde les Yo-kai que tu veux recruter et te dit quelles nourritures acheter, en quelle quantité et où. Rappel : <b>seule la première nourriture lancée compte</b> à chaque combat, alors prévois une nourriture par tentative.</p>
      <div class="card"><div class="filters">
        <label>Pour quels Yo-kai ?<br><select id="shSrc" class="c-in"><option value="wish" ${st.src==="wish"?"selected":""}>Ma liste de chasse ⭐</option><option value="missing" ${st.src==="missing"?"selected":""}>Tous ceux qui me manquent</option></select></label>
        <label>Rang<br><select id="shRank" class="c-in" ${st.src==="wish"?"disabled":""}><option value="">Tous</option>${RANKS.map(r=>`<option ${st.rank===r?"selected":""}>${r}</option>`).join("")}</select></label>
        <label>Qualité<br><select id="shMode" class="c-in"><option value="top" ${st.mode==="top"?"selected":""}>La meilleure (plus efficace)</option><option value="eco" ${st.mode==="eco"?"selected":""}>Économique</option></select></label>
        <label>Tentatives par Yo-kai<br><input id="shTries" type="number" min="1" max="10" value="${st.tries}" class="c-in c-lvl"></label></div></div>
      <div class="grid cards" style="margin-top:16px"><div class="card stat"><span>${targets.length}</span>Yo-kai visés</div><div class="card stat"><span>${Object.keys(groups).length}</span>types de nourriture</div><div class="card stat"><span>${total.toFixed(2).replace(".",",")} €</span>budget total</div></div>
      <div class="grid cards2" style="margin-top:16px">${rows.join("")||`<div class="card"><p>${st.src==="wish"?"Ta liste de chasse est vide : ajoute des Yo-kai depuis leur fiche (☆), ou choisis « Tous ceux qui me manquent ».":"Rien à acheter : tu as tout !"}</p></div>`}</div>
      <p class="note">Les meilleures nourritures sont les plus chères de chaque catégorie, d'après les prix 3DS. Les Yo-kai obtenus par fusion ou évolution comptent aussi : tu peux les ignorer.</p>`;
    const save=()=>{store.set("ykw1_shop",{src:$("#shSrc").value,rank:$("#shRank").value,mode:$("#shMode").value,tries:Math.max(1,Math.min(10,+$("#shTries").value||1))});renderCourses()};
    ["#shSrc","#shRank","#shMode","#shTries"].forEach(s=>$(s).onchange=save);
  }

  /* ---------- 3. CALENDRIER ---------- */
  const CRIM=[["Nogo","asc"],["Fullgramps","Ank"],["Doppelnyan","ojXr"],["Tattletwin","HhZ7"],["Bogusus","cTvth"],["Blazioff","z4jy3"],["Falsina","ERGddj"],["Grimples","8RMtS9a"],["Shin","YKz58zb"],["Papa Dolt","cXBmoYmv"],["Zerogu","fkcKmC9o"],["Cadout","tjG"],["Mochisless","NaIx"],["Buher","TwG"],["Sushinoma","rQYqwf"],["Chaninverse","mJBJK"],["Castelilose","C3j5rBs"],["Zeroberker","rAzkFDUV"],["Roughraffony","HzK"],["Enofly","hNcD"],["Fi-knight","srsvv"],["Lodon't","2rBkYbb"],["Daizn't","uSF"],["Ol' Slap Stick","cJxR"],["Neverfore","enyQKc"],["Manjimitate","kHfynh5Y"],["Negatibuzz-kill","WdF"],["Watkappa","dqu"],["Komasham","zDCJ"],["Whoopie","Eqyf"],["Illow","FPKZj"],["Copyled","F3FAcW9G"],["Pakka","AkLdjF3"],["Koshame","cjUwfYN"],["Fussky","xDRt9n84"],["Recap","Afx"],["Fouwl","JSGpG"],["Dullabel","MkE"],["Cheatler","h4QRad"],["Impistol","sPFE"],["Blamedian","Fxw4SnF"],["Rhinopposite","LWjsEP"],["Geezel","WakHxN5X"],["Pandull","xyg"],["Conger","KsBP"],["Bummer","HtXLA"],["Mimicevil","T6hQXwz"],["Trippa","gkH"],["Shaggie","KwPS"],["Sdend","trzSf"],["Falspy","rFFP8m"],["Apni","zbMk2Cph"]];
  function renderCalendrier(){
    const start=new Date(2015,10,9);const now=new Date();const wk=Math.floor((now-start)/(7*864e5));
    const d=n=>{const x=new Date(start.getTime()+n*7*864e5);return x.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})};
    const next6=new Date(now);next6.setHours(6,0,0,0);if(now>=next6)next6.setDate(next6.getDate()+1);
    const h=Math.floor((next6-now)/36e5),m=Math.floor((next6-now)%36e5/6e4);
    const monday=new Date(start.getTime()+(wk+1)*7*864e5);const dd=Math.ceil((monday-now)/864e5);
    $("#calendrier").innerHTML=`<h2 class="title">Le calendrier du jeu</h2>
      <p class="muted">Ce qui change chaque jour et chaque semaine dans Yo-kai Watch 1, calculé avec la date de ton appareil.</p>
      <div class="grid cards">
        <div class="card stat"><span>${h} h ${String(m).padStart(2,"0")}</span>avant 6 h : nouveau jour (Bingo-kai, météo)</div>
        <div class="card stat"><span>minuit</span>combats quotidiens (changement de date)</div>
        <div class="card stat"><span>${dd} j</span>avant le prochain Yo-criminel</div>
        <div class="card stat"><span>1 / 7</span>chance de pluie chaque jour</div>
      </div>
      <h2 class="title">Les Yo-criminels des prochaines semaines</h2>
      <p class="muted">Calcul pour la version 3DS (la liste recommence toutes les 52 semaines, chaque semaine commence le lundi). Le code ne marche que pendant sa semaine.</p>
      <div class="cal-list">${Array.from({length:10},(_,i)=>{const n=wk+i,c=CRIM[n%52];return`<div class="cal-week ${i===0?"now":""}"><div class="cal-date">${i===0?"Cette semaine":"Lundi "+d(n)}</div><b>${esc(c[0])}</b><code>${esc(c[1])}</code><small>Semaine ${n%52+1}/52</small></div>`}).join("")}</div>
      <h2 class="title">Rythme d'une journée</h2>
      <div class="grid cards2">
        <div class="card"><h3>🌅 À 6 h du matin</h3><p>Un nouveau jour de jeu commence : la météo du jour est fixée et le Bingo-kai revient.</p></div>
        <div class="card"><h3>🕛 À minuit</h3><p>La date de la console change : les combats quotidiens (Corptain, Skreek, Nyan précieux…) sont à nouveau disponibles.</p></div>
        <div class="card"><h3>🌙 La nuit</h3><p>Dors dans ton lit pour passer à la nuit : d'autres Yo-kai, d'autres insectes, et l'école de Granval ouverte. Les Nyan précieux n'apparaissent jamais la nuit.</p></div>
        <div class="card"><h3>☔ Les jours de pluie</h3><p>Prévus 3 jours à l'avance dans l'appli Météo du jeu. Tout change : Yo-kai, insectes, poissons… et la Terr'heure arrive 4 fois plus vite.</p></div>
      </div>`;
  }

  /* ---------- 4. ONGLETS ÉPINGLÉS ---------- */
  const pinBar=el("div","pin-bar");document.querySelector(".toolbar").after(pinBar);
  function renderPins(){
    const pins=store.get("ykw1_pins",["soluce","medallium","assistant"]);
    pinBar.innerHTML=`<span class="pin-title">📌 Mes onglets :</span>`+pins.filter(id=>$("#"+id)).map(id=>{const b=document.querySelector(`.tabs button[data-tab="${id}"]`);return`<button class="chip pin" data-go="${id}">${b?b.textContent:id}</button>`}).join("")+`<button class="chip pin-edit">✏️ Modifier</button>`;
    pinBar.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>openTab(b.dataset.go));
    pinBar.querySelector(".pin-edit").onclick=()=>{
      const all=[...document.querySelectorAll(".tabs button")].map(b=>[b.dataset.tab,b.textContent]);
      $("#modalContent").innerHTML=`<h2>📌 Choisis tes onglets favoris</h2><p class="muted">Ils apparaîtront juste sous la barre d'outils.</p><div class="pin-pick">${all.map(([id,l])=>`<label><input type="checkbox" value="${id}" ${pins.includes(id)?"checked":""}> ${esc(l)}</label>`).join("")}</div><button class="ghost" id="pinSave">Enregistrer</button>`;
      $(".modal-box").style.setProperty("--tc","var(--gold)");$("#modal").classList.add("open");
      $("#pinSave").onclick=()=>{store.set("ykw1_pins",[...document.querySelectorAll(".pin-pick input:checked")].map(i=>i.value));$("#modal").classList.remove("open");renderPins()};
    };
  }

  /* ---------- 5. VUS RÉCEMMENT + LECTURE À VOIX HAUTE ---------- */
  const speak=txt=>{if(!("speechSynthesis" in window))return false;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="fr-FR";u.rate=1;speechSynthesis.speak(u);return true};
  const recentBox=el("div","card recent",`<h3>👀 Vus récemment</h3><div class="team" id="recentList"></div>`);
  const yod=document.querySelector("#accueil .yod");(yod||$("#accueil").firstChild).after(recentBox);
  const renderRecent=()=>{const r=store.get("ykw1_recent",[]).map(n=>YOKAI.find(y=>y.no===n)).filter(Boolean);
    recentBox.style.display=r.length?"":"none";$("#recentList").innerHTML=r.map(y=>`<span class="mini lnk ${owned.has(y.no)?"have":""}" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${TRIBES[y.t].icon} ${esc(y.fr)}</span>`).join("")};
  const oldOpenYokai=openYokai;
  openYokai=function(y){
    oldOpenYokai(y);
    let r=store.get("ykw1_recent",[]).filter(n=>n!==y.no);r.unshift(y.no);store.set("ykw1_recent",r.slice(0,12));renderRecent();
    const b=el("button","ghost","🔊 Écouter");b.style.margin="8px 8px 0 0";
    b.onclick=()=>{if(!speak(`${y.fr}. ${y.t!=="X"?"Tribu "+TRIBES[y.t].name+". Rang "+y.rank+". Nourriture préférée : "+(FOODS[y.food]||"").replace(/^\S+ /,"")+".":""} Où le trouver : ${y.loc.replace(/;/g,",")}.`))b.textContent="🔇 Lecture non disponible"};
    $("#modalContent").append(b);
  };
  renderRecent();
  // lecture des chapitres de la soluce
  const addSpeakChapters=()=>document.querySelectorAll("#chapters .chapter").forEach((d,i)=>{if(d.querySelector(".speak-ch")||!CHAPTERS[i])return;
    const b=el("button","chip speak-ch","🔊 Lire ce chapitre à voix haute");b.onclick=()=>speak(CHAPTERS[i].t+". "+CHAPTERS[i].steps.join(". "));d.querySelector(".ch-body")?.append(b)});
  addSpeakChapters();new MutationObserver(addSpeakChapters).observe($("#chapters"),{childList:true});
  $("#modalClose").addEventListener("click",()=>{if("speechSynthesis" in window)speechSynthesis.cancel()});

  /* ---------- 6. PROCHAIN OBJECTIF DANS LE BANDEAU ---------- */
  const nextBox=el("div","next-goal");document.querySelector(".progress-box").append(nextBox);
  const renderNext=()=>{const steps=new Set(store.get("ykw1_steps",[]));let txt="";
    outer:for(let ci=0;ci<CHAPTERS.length;ci++)for(let si=0;si<CHAPTERS[ci].steps.length;si++)if(!steps.has(ci+"-"+si)){txt=`<b>${CHAPTERS[ci].t.split(" :")[0]}</b> : ${esc(CHAPTERS[ci].steps[si])}`;break outer}
    nextBox.innerHTML=txt?`🎯 Prochain objectif<br><span>${txt.length>140?txt.slice(0,140)+"…":txt}</span>`:"🏆 Histoire terminée !";nextBox.onclick=()=>openTab("soluce")};
  const oldUpd=updateProgress;updateProgress=function(){oldUpd();renderNext()};renderNext();

  /* =========== branchement =========== */
  const RENDER={dossiers:renderDossiers,courses:renderCourses,calendrier:renderCalendrier};
  Object.values(RENDER).forEach(f=>f());renderPins();
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]();renderNext()};
})();


/* =================================================================
   AJOUT 12 : MÉGA-SÉRIE (12 onglets + 2 options d'affichage)
   (à coller tout à la fin de script.js, APRÈS l'ajout 11)
================================================================= */
(function(){
  const NEW_TABS=[["obtention","🏷️ Par mode d'obtention"],["chiffres","🔢 Le Médallium en chiffres"],["noms","🔤 Noms FR / EN"],["savais","💡 Le savais-tu ?"],["rangs","⌚ Rangs de la montre"],
    ["avancee","🔎 Recherche avancée"],["calcami","🎯 Calculateur d'amitié"],["listes","📋 Mes listes perso"],["rappels","⏰ Mes rappels"],["cartes","🃏 Cartes à imprimer"],["classement","🏆 Mon classement perso"],["estim","⏳ Estimations"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");const RANKS=["E","D","C","B","A","S"];const TK=Object.keys(TRIBES).filter(k=>k!=="X");
  const lk=y=>`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`;
  const pct=(a,b)=>b?Math.round(a/b*100):0;
  const grid=(id,list)=>{const g=$(id);g.innerHTML="";const f=document.createDocumentFragment();list.forEach(y=>f.append(yokaiCard(y)));g.append(f)};
  const todayS=()=>new Date().toLocaleDateString("sv-SE");

  /* ---------- outils : catégories d'obtention ---------- */
  const OBT={histoire:"📖 Histoire",fusion:"🔮 Fusion",evolution:"🔼 Évolution",bingo:"🎰 Bingo-kai",limbes:"🔥 Limbes éternelles",monde:"🌫️ Monde des Yo-kai",sauvage:"🌳 Dans la nature (Granval)",special:"🎁 Méthode spéciale",legend:"✨ Légendaire",qr:"💎 Code QR / clochette",boss:"👹 Boss"};
  const ZONEK=["les hauts","coteau fleuri","quartier des boutiques","centre-ville","la corniche","mont sylvestre","egouts","ecole","residence","musee","hopital","chantier","etang","tunnel","route de","ocean","terrain vague","vieux manoir","temple","arbres","buissons","poteaux","poubelles"];
  const tags=y=>{if(y.t==="X")return["boss"];const n=norm(y.loc);const t=new Set();
    if(n.startsWith("legendaire"))t.add("legend");if(n.includes("qr code"))t.add("qr");if(n.includes("histoire"))t.add("histoire");if(/(^|; )fusion/.test(n))t.add("fusion");if(/(^|; )evolution/.test(n))t.add("evolution");
    if(n.includes("piece")||n.includes("bingo"))t.add("bingo");if(n.includes("limbes"))t.add("limbes");if(/monde des yo-kai|montagne des menteurs|col de la faim/.test(n))t.add("monde");
    if(/streetpass|offrande|leviers|librairie|quete|defi du rang|toit de l'ecole|sanctuaire du mont|maison de m\. byrd/.test(n))t.add("special");
    if(n.split(";").some(part=>ZONEK.some(z=>part.includes(z))&&!/limbes|monde des yo-kai|fusion|evolution|histoire|piece|qr code/.test(part)))t.add("sauvage");
    if(!t.size)t.add("special");return[...t]};
  const TAGS=Object.fromEntries(YOKAI.map(y=>[y.no,tags(y)]));

  /* ---------- 1. PAR MODE D'OBTENTION ---------- */
  function renderObtention(){
    const p=$("#obtention");const f=p.dataset.f||"bingo";const only=p.dataset.only==="1";
    const list=YOKAI.filter(y=>TAGS[y.no].includes(f)&&(!only||TAGS[y.no].length===1));
    p.innerHTML=`<h2 class="title">Les Yo-kai par mode d'obtention</h2>
      <p class="muted">Comment on obtient chaque Yo-kai : dans la nature, par l'histoire, par fusion, au Bingo-kai… Coche « uniquement » pour voir ceux qu'on ne peut avoir <b>que</b> de cette façon.</p>
      <div class="chips" id="obChips"></div>
      <label class="chip" style="margin-top:8px"><input type="checkbox" id="obOnly" ${only?"checked":""}> Uniquement de cette façon</label>
      <p class="muted">${list.length} Yo-kai · ${list.filter(y=>owned.has(y.no)).length} dans ton Médallium</p><div class="grid yokai" id="obGrid"></div>
      <p class="note">Classement automatique d'après les lieux du Médallium : un Yo-kai peut apparaître dans plusieurs catégories.</p>`;
    Object.entries(OBT).forEach(([k,l])=>{const n=YOKAI.filter(y=>TAGS[y.no].includes(k)).length;const c=el("button","chip"+(k===f?" chip-on":""),`${l} (${n})`);c.onclick=()=>{p.dataset.f=k;renderObtention()};$("#obChips").append(c)});
    $("#obOnly").onchange=e=>{p.dataset.only=e.target.checked?"1":"";renderObtention()};grid("#obGrid",list);
  }

  /* ---------- 2. LE MÉDALLIUM EN CHIFFRES ---------- */
  function renderChiffres(){
    const max=Math.max(...TK.flatMap(t=>RANKS.map(r=>realYokai.filter(y=>y.t===t&&y.rank===r).length)));
    const foodCount=Object.keys(FOODS).filter(k=>k).map(k=>[k,realYokai.filter(y=>y.food===k).length]).sort((a,b)=>b[1]-a[1]);
    $("#chiffres").innerHTML=`<h2 class="title">Le Médallium en chiffres</h2>
      <p class="muted">Tableau croisé tribu × rang : plus la case est foncée, plus il y a de Yo-kai. Le chiffre en petit indique combien tu en as.</p>
      <div class="table-wrap"><table class="heat"><thead><tr><th>Tribu</th>${RANKS.map(r=>`<th>Rang ${r}</th>`).join("")}<th>Total</th></tr></thead><tbody>
      ${TK.map(t=>`<tr><td><b>${TRIBES[t].icon} ${TRIBES[t].name}</b></td>${RANKS.map(r=>{const l=realYokai.filter(y=>y.t===t&&y.rank===r);const o=l.filter(y=>owned.has(y.no)).length;
        return`<td class="hc" style="--a:${l.length/max};--tc:${TRIBES[t].color}"><b>${l.length}</b><small>${o}/${l.length}</small></td>`}).join("")}<td><b>${realYokai.filter(y=>y.t===t).length}</b></td></tr>`).join("")}
      <tr><td><b>Total</b></td>${RANKS.map(r=>`<td><b>${realYokai.filter(y=>y.rank===r).length}</b></td>`).join("")}<td><b>${realYokai.length}</b></td></tr></tbody></table></div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>🍙 Nourritures les plus aimées</h3>${foodCount.map(([k,n])=>`<div class="sline"><span>${FOODS[k]}</span><div class="bar"><div style="width:${n/foodCount[0][1]*100}%;background:var(--gold)"></div></div><b>${n}</b></div>`).join("")}</div>
        <div class="card"><h3>🏷️ Modes d'obtention</h3>${Object.entries(OBT).map(([k,l])=>{const n=YOKAI.filter(y=>TAGS[y.no].includes(k)).length;return`<div class="sline"><span>${l}</span><div class="bar"><div style="width:${n/245*100}%;background:var(--red)"></div></div><b>${n}</b></div>`}).join("")}</div>
      </div>
      <div class="grid cards" style="margin-top:16px">
        <div class="card stat"><span>${EVOS.length}</span>évolutions par niveau</div><div class="card stat"><span>${FUSIONS.length}</span>fusions</div>
        <div class="card stat"><span>${YOKAI.filter(y=>y.t==="X").length}</span>boss dans le Médallium</div><div class="card stat"><span>${realYokai.filter(y=>norm(y.loc).includes("pluie")).length}</span>Yo-kai liés à la pluie</div>
        <div class="card stat"><span>${realYokai.filter(y=>norm(y.loc).includes("nuit")).length}</span>Yo-kai liés à la nuit</div><div class="card stat"><span>${realYokai.filter(y=>/nyan/i.test(y.en)).length}</span>chats « -nyan »</div>
      </div>`;
  }

  /* ---------- 3. NOMS FR / EN ---------- */
  function renderNoms(){
    const p=$("#noms");const q=norm(p.dataset.q||"");
    const list=YOKAI.filter(y=>!q||norm(y.fr+" "+y.en+" "+y.no).includes(q));
    p.innerHTML=`<h2 class="title">Noms français / anglais</h2>
      <p class="muted">Pour retrouver un Yo-kai dans une vidéo ou un guide en anglais. ${YOKAI.filter(y=>y.fr!==y.en).length} Yo-kai ont un nom différent dans les deux langues.</p>
      <input id="nomQ" type="search" class="lex-search" placeholder="Cherche en français ou en anglais (ex : Blazion)" value="${esc(p.dataset.q||"")}">
      <div class="table-wrap"><table><thead><tr><th>N°</th><th>🇫🇷 Français</th><th>🇬🇧 Anglais</th><th>Tribu</th></tr></thead><tbody>
      ${list.map(y=>`<tr><td>${y.no}</td><td><span class="lnk" data-no="${y.no}"><b>${esc(y.fr)}</b></span>${y.unsure?" *":""}</td><td>${esc(y.en)}</td><td>${TRIBES[y.t].icon} ${TRIBES[y.t].name}</td></tr>`).join("")}</tbody></table></div>
      <p class="note">* Nom français non vérifié.</p>`;
    const i=$("#nomQ");i.oninput=()=>{p.dataset.q=i.value;const pos=i.selectionStart;renderNoms();const n=$("#nomQ");n.focus();n.setSelectionRange(pos,pos)};
  }

  /* ---------- 4. LE SAVAIS-TU ? ---------- */
  function renderSavais(){
    const longest=[...realYokai].sort((a,b)=>b.fr.length-a.fr.length)[0],shortest=[...realYokai].sort((a,b)=>a.fr.length-b.fr.length)[0];
    const tribeS=TK.map(t=>[t,realYokai.filter(y=>y.t===t&&y.rank==="S").length]).sort((a,b)=>b[1]-a[1])[0];
    const bigTribe=TK.map(t=>[t,realYokai.filter(y=>y.t===t).length]).sort((a,b)=>b[1]-a[1])[0];
    const onlyBingo=YOKAI.filter(y=>TAGS[y.no].length===1&&TAGS[y.no][0]==="bingo");
    const sameName=realYokai.filter(y=>y.fr===y.en).length;
    const facts=[
      ["🗓️","Yo-kai Watch est sorti au Japon en <b>2013</b>, puis en Europe en <b>2016</b> sur Nintendo 3DS. Il a été créé par le studio <b>LEVEL-5</b>, connu aussi pour Professeur Layton et Inazuma Eleven."],
      ["📒",`Le Médallium compte <b>245 entrées</b> : ${realYokai.length} Yo-kai et ${YOKAI.length-realYokai.length} boss.`],
      ["🏆",`La tribu la plus nombreuse est la tribu <b>${TRIBES[bigTribe[0]].name}</b>, avec ${bigTribe[1]} Yo-kai.`],
      ["⭐",`La tribu <b>${TRIBES[tribeS[0]].name}</b> est celle qui a le plus de Yo-kai de rang S (${tribeS[1]}).`],
      ["🔤",`Le nom le plus long du Médallium est ${lk(longest)} (${longest.fr.length} caractères), le plus court ${lk(shortest)} (${shortest.fr.length}).`],
      ["🎰",`${onlyBingo.length} Yo-kai ne s'obtiennent <b>que</b> par le Bingo-kai, dont ${onlyBingo.slice(0,4).map(lk).join(", ")}.`],
      ["🌍",`${sameName} Yo-kai gardent exactement le même nom en français et en anglais, comme ${lk(byEn.Jibanyan)} ou ${lk(byEn.Komasan)}.`],
      ["🐱","Jibanyan est un chat qui « défie » les camions au carrefour de la petite criée depuis qu'il est devenu un Yo-kai. C'est la mascotte de toute la série."],
      ["👻","Whisper n'apparaît pas dans le Médallium alors qu'il est avec toi pendant toute l'aventure !"],
      ["🔁",`Il existe ${EVOS.length} évolutions par niveau et ${FUSIONS.length} fusions dans ce guide. Certaines fusions utilisent un objet au lieu d'un deuxième Yo-kai.`],
      ["🎲","Il pleut 1 jour sur 7 en moyenne, et la météo est fixée 3 jours à l'avance."],
      ["👹","Orcanos, l'Oni noir de la Terr'heure, a 9 900 PV et il est niveau 99 : c'est l'un des ennemis les plus forts du jeu."],
      ["💎","Les 5 Nyan précieux ne sortent jamais la nuit, et il faut porter leur clochette pour les rencontrer."],
      ["📈","Au niveau 99, un Yo-kai a besoin de presque 1 million d'EXP (970 298 pour le type normal)."]];
    const pick=store.get("ykw1_fact",0)%facts.length;
    $("#savais").innerHTML=`<h2 class="title">Le savais-tu ?</h2>
      <div class="card fact-big"><span>${facts[pick][0]}</span><p>${facts[pick][1]}</p><button class="ghost" id="factNext">Une autre anecdote →</button></div>
      <h2 class="title">Toutes les anecdotes</h2><div class="grid cards2">${facts.map(([i,t])=>`<div class="card"><p>${i} ${t}</p></div>`).join("")}</div>`;
    $("#factNext").onclick=()=>{store.set("ykw1_fact",pick+1);renderSavais()};
  }

  /* ---------- 5. RANGS DE LA MONTRE ---------- */
  const RINFO=[["E","Dès le début","—","20 équipes, niveau 12"],["D","Chapitre 4 (horloger d'Au Phil du temps)","—","50 équipes, niveau 16"],["C","Chapitre 7","Quête 34 « Rank C Challenge! » (dès le chap. 6)","60 équipes, niveau 19"],
    ["B","Chapitre 8","Quête 50 « Rank B Challenge! » (dès le chap. 7)","70 équipes, niveau 28"],["A","Chapitre 10","Quête 56 « Rank A Challenge! » (dès le chap. 8)","85 équipes, niveau 33"],["S","Après-jeu","Quête 100 « Rank S Challenge! » (chap. 11) → Aura Octorgone","57 à 75 équipes, niveau 40 à 65"]];
  function renderRangs(){
    const st=store.get("ykw1_stage",0);
    $("#rangs").innerHTML=`<h2 class="title">Les rangs de la montre</h2>
      <p class="muted">Chaque rang permet de voir des Yo-kai plus rares et d'ouvrir de nouveaux cadenas de couleur.</p>
      <div class="rank-steps">${RINFO.map(([r,ch,q,aub],i)=>{const l=realYokai.filter(y=>y.rank===r);const o=l.filter(y=>owned.has(y.no)).length;
        return`<div class="rank-step"><span class="rank rank-${r} big">${r}</span><div><h3>Rang ${r}</h3><p>⏱️ <b>${ch}</b></p>${q!=="—"?`<p>📜 ${q}</p>`:""}<p>👾 <b>${l.length}</b> Yo-kai de rang ${r} · tu en as <b>${o}</b></p><p>🛏️ Auberge : ${aub}</p>
        <div class="bar"><div style="width:${pct(o,l.length)}%"></div></div></div></div>`}).join("")}</div>
      <div class="card" style="margin-top:16px"><h3>🔒 Les cadenas de couleur</h3><p>Des cadenas bloquent certains passages, coffres et cachettes. Ils s'ouvrent quand ta montre atteint le rang demandé. Note ceux que tu croises (dans ton journal, par exemple) pour y revenir plus tard !</p></div>`;
  }

  /* ---------- 6. RECHERCHE AVANCÉE ---------- */
  function renderAvancee(){
    const p=$("#avancee");const s=store.get("ykw1_adv",{tribes:[],ranks:[],food:"",moment:"",obt:"",own:"",zone:"",sort:"no"});
    const ZONES=[["","Tous les lieux"],["les hauts","Les Hauts de Granval"],["coteau fleuri","Coteau fleuri"],["quartier des boutiques","Quartier des boutiques"],["centre-ville","Centre-ville"],["la corniche","La Corniche"],["mont sylvestre","Mont Sylvestre"],["egouts","Égouts"],["monde des yo-kai","Monde des Yo-kai"],["limbes","Limbes éternelles"]];
    let list=realYokai.filter(y=>(!s.tribes.length||s.tribes.includes(y.t))&&(!s.ranks.length||s.ranks.includes(y.rank))&&(!s.food||y.food===s.food)&&(!s.moment||norm(y.loc).includes(s.moment))&&(!s.obt||TAGS[y.no].includes(s.obt))&&(!s.zone||norm(y.loc).includes(s.zone))
      &&(!s.own||(s.own==="yes"?owned.has(y.no):s.own==="no"?!owned.has(y.no):store.get("ykw1_wish",[]).includes(y.no))));
    list.sort((a,b)=>s.sort==="name"?norm(a.fr).localeCompare(norm(b.fr)):s.sort==="rank"?RANKS.indexOf(b.rank)-RANKS.indexOf(a.rank):a.no-b.no);
    p.innerHTML=`<h2 class="title">Recherche avancée</h2><p class="muted">Combine autant de critères que tu veux. Exemple : « Mignons de rang C ou B, la nuit, au Coteau fleuri, que je n'ai pas ».</p>
      <div class="card adv"><p><b>Tribus :</b> ${TK.map(t=>`<label class="chip"><input type="checkbox" data-tr="${t}" ${s.tribes.includes(t)?"checked":""}> ${TRIBES[t].icon} ${TRIBES[t].name}</label>`).join("")}</p>
        <p><b>Rangs :</b> ${RANKS.map(r=>`<label class="chip"><input type="checkbox" data-rk="${r}" ${s.ranks.includes(r)?"checked":""}> ${r}</label>`).join("")}</p>
        <div class="filters">
          <select data-k="food"><option value="">Toutes les nourritures</option>${Object.entries(FOODS).filter(([k])=>k).map(([k,v])=>`<option value="${k}" ${s.food===k?"selected":""}>${v}</option>`).join("")}</select>
          <select data-k="moment"><option value="">N'importe quand</option>${[["jour","☀️ Jour"],["nuit","🌙 Nuit"],["pluie","🌧️ Pluie"]].map(([k,v])=>`<option value="${k}" ${s.moment===k?"selected":""}>${v}</option>`).join("")}</select>
          <select data-k="zone">${ZONES.map(([k,v])=>`<option value="${k}" ${s.zone===k?"selected":""}>${v}</option>`).join("")}</select>
          <select data-k="obt"><option value="">Tous les modes d'obtention</option>${Object.entries(OBT).filter(([k])=>k!=="boss").map(([k,v])=>`<option value="${k}" ${s.obt===k?"selected":""}>${v}</option>`).join("")}</select>
          <select data-k="own"><option value="">Tous</option><option value="yes" ${s.own==="yes"?"selected":""}>Déjà amis</option><option value="no" ${s.own==="no"?"selected":""}>Pas encore amis</option><option value="wish" ${s.own==="wish"?"selected":""}>Dans ma liste de chasse</option></select>
          <select data-k="sort"><option value="no">Tri par numéro</option><option value="name" ${s.sort==="name"?"selected":""}>Tri par nom</option><option value="rank" ${s.sort==="rank"?"selected":""}>Tri par rang (S d'abord)</option></select>
          <button class="ghost" id="advReset">Tout effacer</button></div></div>
      <p class="muted"><b>${list.length}</b> Yo-kai trouvés</p><div class="grid yokai" id="advGrid"></div>`;
    const save=()=>{s.tribes=[...p.querySelectorAll("[data-tr]:checked")].map(i=>i.dataset.tr);s.ranks=[...p.querySelectorAll("[data-rk]:checked")].map(i=>i.dataset.rk);p.querySelectorAll("select[data-k]").forEach(x=>s[x.dataset.k]=x.value);store.set("ykw1_adv",s);renderAvancee()};
    p.querySelectorAll("input,select").forEach(i=>i.onchange=save);
    $("#advReset").onclick=()=>{store.set("ykw1_adv",{tribes:[],ranks:[],food:"",moment:"",obt:"",own:"",zone:"",sort:"no"});renderAvancee()};
    grid("#advGrid",list);
  }

  /* ---------- 7. CALCULATEUR D'AMITIÉ ---------- */
  const FB={1:[10,15,20,25],4:[4,5,6,7],8:[1,1,2,3]};const POP={1:10,4:4,8:1};
  const interp=(c,tab)=>{if(tab[c]!=null)return tab[c];const [a,b]=c<4?[1,4]:[4,8];const t=(c-a)/(b-a);return Array.isArray(tab[a])?tab[a].map((v,i)=>v+(tab[b][i]-v)*t):tab[a]+(tab[b]-tab[a])*t};
  function renderCalcAmi(){
    const p=$("#calcami");const s=store.get("ykw1_ami",{cls:4,food:4,like:"fav",pop:false,wisp:"0"});
    const base=100/2**(+s.cls+2);
    const fb=+s.food?interp(+s.cls,FB)[+s.food-1]*({fav:1.5,neutral:1,hate:0.4}[s.like]):0;
    const pop=s.pop?interp(+s.cls,POP):0;const wisp=+s.wisp;
    const total=Math.min(100,base+fb+pop+wisp);const fights=total>0?Math.ceil(Math.log(0.5)/Math.log(1-total/100)):0;
    const exact=[1,4,8].includes(+s.cls);
    p.innerHTML=`<h2 class="title">Calculateur de chances d'amitié</h2>
      <p class="muted">Estime tes chances qu'un Yo-kai devienne ton ami à la fin d'un combat, avec les règles du jeu. Le jeu ne montre pas la « classe » d'un Yo-kai : utilise les exemples ci-dessous pour t'en faire une idée.</p>
      <div class="grid cards2"><div class="card">
        <p><label><b>Classe du Yo-kai</b> (1 = très facile, 8 = très rare)<br><input type="range" id="aCls" min="1" max="8" value="${s.cls}"> <b>${s.cls}</b> → chance de base ${(100/2**(+s.cls+2)).toFixed(2).replace(".",",")} %</label></p>
        <p class="muted">Pour le 1er exemplaire. Les suivants sont plus durs : Woko passe par exemple de 1/8 à 1/32 pour le 2e.</p>
        <p><label><b>Nourriture lancée</b><br><select id="aFood" class="c-in"><option value="0" ${+s.food===0?"selected":""}>Aucune</option>${[1,2,3,4].map(n=>`<option value="${n}" ${+s.food===n?"selected":""}>Qualité ${n}${n===4?" (la plus chère)":n===1?" (la moins chère)":""}</option>`).join("")}</select></label></p>
        <p><label><b>Ce Yo-kai et cette nourriture</b><br><select id="aLike" class="c-in"><option value="fav" ${s.like==="fav"?"selected":""}>C'est sa nourriture préférée (×1,5)</option><option value="neutral" ${s.like==="neutral"?"selected":""}>Nourriture neutre (×1)</option><option value="hate" ${s.like==="hate"?"selected":""}>Il la déteste (×0,4)</option></select></label></p>
        <p><label class="chip"><input type="checkbox" id="aPop" ${s.pop?"checked":""}> Un Yo-kai populaire dans mon équipe</label></p>
        <p><label><b>Yo-kai qui aide à se faire des amis</b><br><select id="aWisp" class="c-in"><option value="0">Aucun</option><option value="10" ${s.wisp==="10"?"selected":""}>Version normale (+10 %)</option><option value="100" ${s.wisp==="100"?"selected":""}>Version forte (+100 %)</option></select></label></p>
      </div><div class="card ami-res">
        <div class="ami-big">${total.toFixed(1).replace(".",",")} %</div><p>de chances par combat gagné</p>
        <div class="bar big-bar"><div style="width:${total}%"></div></div>
        <p>Base <b>${base.toFixed(2).replace(".",",")} %</b> + nourriture <b>${fb.toFixed(1).replace(".",",")} %</b> + popularité <b>${pop.toFixed(1).replace(".",",")} %</b>${wisp?` + aide <b>${wisp} %</b>`:""}</p>
        <p>🎯 Il faut environ <b>${fights}</b> combat(s) pour avoir 1 chance sur 2 de réussir.</p>
        ${exact?"":`<p class="muted">⚠️ Pour la classe ${s.cls}, le bonus de nourriture et de popularité est estimé (seules les classes 1, 4 et 8 sont connues précisément).</p>`}
      </div></div>
      <h2 class="title">Exemples de classes</h2>
      <div class="table-wrap"><table><thead><tr><th>Yo-kai</th><th>Chance de base (1er exemplaire)</th><th>Classe</th></tr></thead><tbody>
        ${[["Pandle","1/8 (12,5 %)",1],["Jibanyan","1/64 (1,56 %)",4],["Skreek","1/128 (0,78 %)",5],["Grainpa","1/128 (0,78 %)",5],["Awevil","1/256 (0,39 %)",6],["Corptain","1/512 (0,2 %)",7]].map(([e,c,k])=>`<tr><td>${lk(byEn[e])}</td><td>${c}</td><td>${k}</td></tr>`).join("")}</tbody></table></div>
      <p class="note">Rappel : seule la première nourriture lancée compte. Si plusieurs Yo-kai réussissent, c'est le plus rare qui te rejoint (un seul par combat).</p>`;
    const save=()=>{store.set("ykw1_ami",{cls:+$("#aCls").value,food:+$("#aFood").value,like:$("#aLike").value,pop:$("#aPop").checked,wisp:$("#aWisp").value});renderCalcAmi()};
    ["#aCls","#aFood","#aLike","#aPop","#aWisp"].forEach(x=>$(x).onchange=save);
  }

  /* ---------- 8. MES LISTES PERSO ---------- */
  function renderListes(){
    const p=$("#listes");let L=store.get("ykw1_lists",[]);const save=()=>store.set("ykw1_lists",L);
    p.innerHTML=`<h2 class="title">Mes listes perso</h2><p class="muted">Crée autant de listes que tu veux : « équipe anti-boss », « à montrer à Léo », « mes préférés de la tribu Sombre »… Tu peux aussi ajouter un Yo-kai depuis sa fiche.</p>
      <div class="card"><div class="filters"><input id="lsName" placeholder="Nom de la nouvelle liste"><input id="lsEmoji" placeholder="Emoji" style="max-width:80px" value="📋"><button class="ghost" id="lsNew">➕ Créer</button></div></div>
      <div id="lsAll"></div>`;
    $("#lsNew").onclick=()=>{const n=$("#lsName").value.trim();if(!n)return;L.push({id:Date.now(),name:n,ic:$("#lsEmoji").value||"📋",items:[]});save();renderListes()};
    if(!L.length)$("#lsAll").append(el("p","muted","Aucune liste pour l'instant."));
    L.forEach(l=>{const ys=l.items.map(n=>YOKAI.find(y=>y.no===n)).filter(Boolean);
      const d=el("details","chapter");d.open=true;
      d.innerHTML=`<summary><span class="num">${ys.length}</span><span class="ch-title">${esc(l.ic)} ${esc(l.name)}</span><span class="ch-prog">${ys.filter(y=>owned.has(y.no)).length}/${ys.length} obtenus</span></summary>
        <div class="ch-body"><div class="filters"><select class="ls-add"><option value="">➕ Ajouter un Yo-kai…</option>${realYokai.map(y=>`<option value="${y.no}">${esc(y.fr)}</option>`).join("")}</select><button class="chip ls-del">🗑️ Supprimer la liste</button></div>
        <div class="team">${ys.map(y=>`<span class="mini ${owned.has(y.no)?"have":""}" style="--tc:${TRIBES[y.t].color}"><span class="lnk" data-no="${y.no}">${esc(y.fr)}</span> <b class="ls-rm" data-no="${y.no}" title="Retirer">✕</b></span>`).join("")||"<span class='muted'>Liste vide.</span>"}</div></div>`;
      d.querySelector(".ls-add").onchange=e=>{const n=+e.target.value;if(n&&!l.items.includes(n)){l.items.push(n);save();renderListes()}};
      d.querySelector(".ls-del").onclick=()=>{if(confirm(`Supprimer la liste « ${l.name} » ?`)){L=L.filter(x=>x.id!==l.id);save();renderListes()}};
      d.querySelectorAll(".ls-rm").forEach(b=>b.onclick=e=>{e.stopPropagation();l.items=l.items.filter(n=>n!==+b.dataset.no);save();renderListes()});
      $("#lsAll").append(d)});
  }
  const oldOpenYokai=openYokai;
  openYokai=function(y){oldOpenYokai(y);const L=store.get("ykw1_lists",[]);if(!L.length||y.t==="X")return;
    const s=el("select","c-in ls-modal",`<option value="">📋 Ajouter à une liste…</option>${L.map(l=>`<option value="${l.id}">${esc(l.ic)} ${esc(l.name)}${l.items.includes(y.no)?" ✔":""}</option>`).join("")}`);
    s.style.marginTop="8px";s.onchange=()=>{const all=store.get("ykw1_lists",[]);const l=all.find(x=>x.id==s.value);if(l&&!l.items.includes(y.no)){l.items.push(y.no);store.set("ykw1_lists",all)}openYokai(y)};
    $("#modalContent").append(s)};

  /* ---------- 9. MES RAPPELS ---------- */
  const dueReminders=()=>store.get("ykw1_remind",[]).filter(r=>!r.done&&r.date<=todayS());
  const banner=el("div","remind-banner");document.querySelector(".hero").after(banner);
  function renderBanner(){const d=dueReminders();banner.style.display=d.length?"":"none";banner.innerHTML=`⏰ <b>${d.length} rappel${d.length>1?"s":""}</b> : ${d.slice(0,3).map(r=>esc(r.txt)).join(" · ")} <button class="chip">Voir</button>`;
    const b=banner.querySelector("button");if(b)b.onclick=()=>openTab("rappels")}
  function renderRappels(){
    const p=$("#rappels");let R=store.get("ykw1_remind",[]);const save=()=>{store.set("ykw1_remind",R);renderBanner()};
    p.innerHTML=`<h2 class="title">Mes rappels</h2><p class="muted">Note ce que tu ne veux pas oublier : un Yo-criminel à attraper, revenir quand il pleut, un objet à acheter… Le jour venu, un bandeau s'affiche en haut du guide.</p>
      <div class="card"><div class="filters"><input id="rmTxt" placeholder="Ex : retourner à l'école la nuit pour Siro"><input id="rmDate" type="date" value="${todayS()}">
        <select id="rmRep" class="c-in"><option value="">Une seule fois</option><option value="7">Toutes les semaines</option><option value="1">Tous les jours</option></select><button class="ghost" id="rmAdd">➕ Ajouter</button></div></div>
      <div class="grid cards2" id="rmList" style="margin-top:16px"></div>`;
    $("#rmAdd").onclick=()=>{const t=$("#rmTxt").value.trim();if(!t)return;R.push({id:Date.now(),txt:t,date:$("#rmDate").value||todayS(),rep:+$("#rmRep").value||0,done:false});save();renderRappels()};
    if(!R.length)$("#rmList").append(el("p","muted","Aucun rappel."));
    [...R].sort((a,b)=>a.date.localeCompare(b.date)).forEach(r=>{const due=!r.done&&r.date<=todayS();
      const c=el("div","card"+(due?" rm-due":r.done?" goal-done":""),`<h3>${due?"🔔":r.done?"✔":"🗓️"} ${esc(r.txt)}</h3><p class="muted">${new Date(r.date+"T12:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}${r.rep?` · se répète ${r.rep===7?"chaque semaine":"chaque jour"}`:""}</p>
        <div class="chips">${r.done?"":`<button class="chip rm-ok">✔ Fait</button>`}<button class="chip rm-del">🗑️</button></div>`);
      const ok=c.querySelector(".rm-ok");if(ok)ok.onclick=()=>{if(r.rep){const d=new Date(r.date+"T12:00");do{d.setDate(d.getDate()+r.rep)}while(d.toLocaleDateString("sv-SE")<=todayS());r.date=d.toLocaleDateString("sv-SE")}else r.done=true;save();renderRappels()};
      c.querySelector(".rm-del").onclick=()=>{R=R.filter(x=>x.id!==r.id);save();renderRappels()};$("#rmList").append(c)});
  }

  /* ---------- 10. CARTES À IMPRIMER ---------- */
  function renderCartes(){
    const p=$("#cartes");const src=p.dataset.src||"owned";
    const list=src==="owned"?realYokai.filter(y=>owned.has(y.no)):src==="wish"?store.get("ykw1_wish",[]).map(n=>YOKAI.find(y=>y.no===n)).filter(Boolean):src==="all"?realYokai:realYokai.filter(y=>y.t===src);
    const card=y=>`<div class="ycard" style="--tc:${TRIBES[y.t].color}"><div class="yc-top"><span>N°${y.no}</span><span class="rank rank-${y.rank}">${y.rank}</span></div><div class="yc-ic">${TRIBES[y.t].icon}</div><b>${esc(y.fr)}</b><small>${TRIBES[y.t].name} · ${(FOODS[y.food]||"").replace(/^\S+ /,"")}</small><p>${esc(y.loc.split(";")[0])}</p></div>`;
    p.innerHTML=`<h2 class="title">Cartes Yo-kai à imprimer</h2><p class="muted">Des petites cartes à imprimer et à découper pour ta collection (9 par page A4).</p>
      <div class="chips" id="cardSrc"></div><p><button class="ghost" id="cardPrint">🖨️ Imprimer ces ${list.length} cartes</button></p>
      <div class="ycards">${list.slice(0,30).map(card).join("")}</div>${list.length>30?`<p class="muted">Aperçu des 30 premières cartes. Toutes seront imprimées.</p>`:""}`;
    [["owned","Mes amis"],["wish","Ma liste de chasse"],["all","Les 223 Yo-kai"],...TK.map(t=>[t,TRIBES[t].icon+" "+TRIBES[t].name])].forEach(([k,l])=>{const c=el("button","chip"+(k===src?" chip-on":""),l);c.onclick=()=>{p.dataset.src=k;renderCartes()};$("#cardSrc").append(c)});
    $("#cardPrint").onclick=()=>{let a=$("#printArea");if(!a){a=el("div","");a.id="printArea";document.body.append(a)}a.innerHTML=`<div class="ycards print-cards">${list.map(card).join("")}</div>`;document.body.classList.add("printing");setTimeout(()=>{window.print();document.body.classList.remove("printing")},150)};
  }

  /* ---------- 11. MON CLASSEMENT PERSO ---------- */
  const TIERS=[["S","#e63946"],["A","#f77f00"],["B","#ffc93c"],["C","#2ec27e"],["D","#3a86ff"]];
  function renderClassement(){
    const p=$("#classement");let T=store.get("ykw1_tier",{});const mine=realYokai.filter(y=>owned.has(y.no));
    p.innerHTML=`<h2 class="title">Mon classement perso</h2><p class="muted">Classe tes Yo-kai selon <b>ton</b> avis : tes préférés, les plus utiles pour toi… Choisis un niveau pour chacun dans la liste du bas.</p>
      <div id="tierRows"></div><h2 class="title">À classer</h2><div class="table-wrap"><table><thead><tr><th>Yo-kai</th><th>Mon classement</th></tr></thead><tbody id="tierBody"></tbody></table></div>`;
    TIERS.forEach(([t,c])=>{const ys=mine.filter(y=>T[y.no]===t);$("#tierRows").insertAdjacentHTML("beforeend",`<div class="tier-row"><span class="tier-lbl" style="background:${c}">${t}</span><div class="team">${ys.map(y=>`<span class="mini lnk have" data-no="${y.no}" style="--tc:${TRIBES[y.t].color}">${esc(y.fr)}</span>`).join("")||"<span class='muted'>—</span>"}</div></div>`)});
    if(!mine.length)$("#tierBody").innerHTML=`<tr><td colspan="2">Coche des Yo-kai dans le Médallium pour les classer.</td></tr>`;
    [...mine].sort((a,b)=>(T[a.no]?1:0)-(T[b.no]?1:0)).forEach(y=>{const tr=el("tr","",`<td>${lk(y)}</td><td><select class="c-in"><option value="">— pas classé —</option>${TIERS.map(([t])=>`<option ${T[y.no]===t?"selected":""}>${t}</option>`).join("")}</select></td>`);
      tr.querySelector("select").onchange=e=>{e.target.value?T[y.no]=e.target.value:delete T[y.no];store.set("ykw1_tier",T);renderClassement()};$("#tierBody").append(tr)});
  }

  /* ---------- 12. ESTIMATIONS ---------- */
  function renderEstim(){
    const dates=Object.values(store.get("ykw1_dates",{}));const days=new Set(dates.map(d=>new Date(d).toLocaleDateString("sv-SE"))).size;
    const ss=store.get("ykw1_sessions",[]);const mins=ss.reduce((n,s)=>n+(+s.min||0),0);
    const perDay=days?dates.length/days:0;const perHour=mins?dates.length/(mins/60):0;const left=245-owned.size;
    const steps=store.get("ykw1_steps",[]).length;const quests=store.get("ykw1_quests",[]).length;
    $("#estim").innerHTML=`<h2 class="title">Estimations</h2><p class="muted">À ton rythme actuel, combien de temps pour tout finir ? Les calculs utilisent les dates de tes amis (chronologie) et tes sessions de jeu notées.</p>
      <div class="grid cards">
        <div class="card stat"><span>${perDay?perDay.toFixed(1).replace(".",","):"—"}</span>nouveaux amis par jour de chasse</div>
        <div class="card stat"><span>${perDay?Math.ceil(left/perDay):"—"}</span>jours de chasse pour finir le Médallium</div>
        <div class="card stat"><span>${perHour?perHour.toFixed(1).replace(".",","):"—"}</span>amis par heure de jeu notée</div>
        <div class="card stat"><span>${perHour?Math.ceil(left/perHour)+" h":"—"}</span>de jeu restantes (estimation)</div>
      </div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>📖 Histoire</h3><p>${steps}/${TOTAL_STEPS} étapes cochées (${pct(steps,TOTAL_STEPS)} %).</p><div class="bar big-bar"><div style="width:${pct(steps,TOTAL_STEPS)}%"></div></div></div>
        <div class="card"><h3>📜 Quêtes</h3><p>${quests}/111 quêtes (${pct(quests,111)} %).</p><div class="bar big-bar"><div style="width:${pct(quests,111)}%"></div></div></div>
        <div class="card"><h3>📒 Médallium</h3><p>${owned.size}/245 (${pct(owned.size,245)} %) · il en reste ${left}.</p><div class="bar big-bar"><div style="width:${pct(owned.size,245)}%"></div></div></div>
        <div class="card"><h3>💡 Pour aller plus vite</h3><p>Utilise la liste de courses (bonne nourriture), le calculateur d'amitié pour viser les Yo-kai faciles, et l'assistant pour ne rien oublier.</p></div>
      </div>
      ${!days&&!mins?`<p class="note">Pas encore assez de données : coche des Yo-kai au fil de ta partie et note tes sessions de jeu.</p>`:""}`;
  }

  /* ---------- OPTIONS D'AFFICHAGE : lecture facile & mode compact ---------- */
  const tb=document.querySelector(".toolbar");
  const easy=el("button","tool-btn","🔠 Lecture facile");const comp=el("button","tool-btn","🔳 Mode compact");tb.append(easy,comp);
  const applyOpts=()=>{document.body.classList.toggle("easyread",store.get("ykw1_easy",false));document.body.classList.toggle("compact",store.get("ykw1_compact",false));
    easy.classList.toggle("on",store.get("ykw1_easy",false));comp.classList.toggle("on",store.get("ykw1_compact",false))};
  easy.onclick=()=>{store.set("ykw1_easy",!store.get("ykw1_easy",false));applyOpts()};comp.onclick=()=>{store.set("ykw1_compact",!store.get("ykw1_compact",false));applyOpts()};applyOpts();

  /* =========== branchement =========== */
  const RENDER={obtention:renderObtention,chiffres:renderChiffres,noms:renderNoms,savais:renderSavais,rangs:renderRangs,avancee:renderAvancee,calcami:renderCalcAmi,listes:renderListes,rappels:renderRappels,cartes:renderCartes,classement:renderClassement,estim:renderEstim};
  Object.values(RENDER).forEach(f=>f());renderBanner();
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 13 : CONFORT & SUIVI (mode débutant, annuler, célébrations,
   bouton Retour du navigateur, liens vers les fiches, raccourcis,
   activité, notes par chapitre, cocher en masse, recherche vocale,
   « depuis ta dernière visite »)
   (à coller tout à la fin de script.js, APRÈS l'ajout 12)
================================================================= */
(function(){
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  const s=el("section","panel");s.id="activite";mainEl.append(s);const tb0=el("button","","📆 Mon activité");tb0.dataset.tab="activite";tabsBar.append(tb0);
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const day=d=>new Date(d).toLocaleDateString("sv-SE");

  /* ---------- petites bulles de notification (toasts) ---------- */
  const toastBox=el("div","toasts");document.body.append(toastBox);
  function toast(html,opts={}){const t=el("div","toast"+(opts.party?" party":""),html);toastBox.append(t);
    if(opts.action){const b=el("button","chip",opts.action[0]);b.onclick=()=>{opts.action[1]();t.remove()};t.append(b)}
    setTimeout(()=>t.classList.add("out"),opts.ms||4500);setTimeout(()=>t.remove(),(opts.ms||4500)+400)}

  /* ---------- 1. ANNULER + CÉLÉBRATIONS ---------- */
  const MILESTONES=[10,25,50,75,100,150,200,223,245];
  let silent=false;
  const before=()=>({n:owned.size,legReady:LEGENDS.filter(L=>L.req&&L.req.every(r=>owned.has(byEn[r].no))).map(L=>L.en),
    tribes:Object.keys(TRIBES).filter(k=>k!=="X"&&realYokai.filter(y=>y.t===k).every(y=>owned.has(y.no)))});
  const oldToggle=toggleOwned;
  toggleOwned=function(no){
    const b=before();const had=owned.has(no);oldToggle(no);if(silent)return;
    const y=YOKAI.find(x=>x.no===no);
    toast(`${had?"✘":"✔"} <b>${esc(y.fr)}</b> ${had?"retiré de":"ajouté à"} ton Médallium`,{action:["↩ Annuler",()=>{silent=true;toggleOwned(no);silent=false}]});
    if(had)return;const a=before();
    MILESTONES.forEach(m=>{if(b.n<m&&a.n>=m)toast(`🎉 <b>${m} Yo-kai</b> dans ton Médallium ! ${m===245?"Tu as TOUT complété, bravo !!!":"Continue comme ça !"}`,{party:true,ms:6500})});
    a.legReady.filter(e=>!b.legReady.includes(e)).forEach(e=>toast(`✨ Tous les Yo-kai demandés pour <b>${esc(byEn[e].fr)}</b> sont réunis ! Ouvre sa page dans le Médallium du jeu.`,{party:true,ms:8000}));
    a.tribes.filter(t=>!b.tribes.includes(t)).forEach(t=>toast(`${TRIBES[t].icon} Tribu <b>${TRIBES[t].name}</b> complète ! 🏆`,{party:true,ms:7000}));
  };

  /* ---------- 2. MODE DÉBUTANT ---------- */
  const ESSENTIAL=["accueil","bases","soluce","medallium","tribus","boss","fusions","legendaires","astuces","assistant","lieux","chasse","faq","guides","activite"];
  const tbar=document.querySelector(".toolbar");
  const beg=el("button","tool-btn","🐣 Mode débutant");tbar.append(beg);
  const applyBeg=()=>{const on=store.get("ykw1_beginner",false);beg.classList.toggle("on",on);
    document.querySelectorAll(".tabs button").forEach(b=>b.style.display=on&&!ESSENTIAL.includes(b.dataset.tab)?"none":"")};
  beg.onclick=()=>{store.set("ykw1_beginner",!store.get("ykw1_beginner",false));applyBeg();toast(store.get("ykw1_beginner",false)?"🐣 Mode débutant : seuls les onglets essentiels sont affichés.":"Tous les onglets sont de retour.")};

  /* ---------- 3. BOUTON RETOUR DU NAVIGATEUR + LIENS DIRECTS ---------- */
  let fromPop=false;
  const prevOpen=openTab;
  openTab=function(id){prevOpen(id);if(!fromPop){try{history.pushState({tab:id},"","#t="+id)}catch(e){}}};
  window.addEventListener("popstate",e=>{const id=e.state?.tab||(location.hash.match(/t=([\w-]+)/)||[])[1]||"accueil";if($("#"+id)){fromPop=true;openTab(id);fromPop=false}});
  const prevOpenY=openYokai;
  openYokai=function(y){prevOpenY(y);
    const b=el("button","ghost","🔗 Copier le lien de cette fiche");b.style.margin="8px 8px 0 0";
    b.onclick=()=>{navigator.clipboard?.writeText(location.href.split("#")[0]+"#yokai="+y.no);b.textContent="✔ Lien copié !"};$("#modalContent").append(b)};
  setTimeout(()=>{const h=location.hash;const t=(h.match(/t=([\w-]+)/)||[])[1],yk=(h.match(/yokai=(\d+)/)||[])[1];
    if(t&&$("#"+t)){fromPop=true;openTab(t);fromPop=false}if(yk){const y=YOKAI.find(x=>x.no===+yk);if(y)openYokai(y)}},400);

  /* ---------- 4. RACCOURCIS CLAVIER + AIDE ---------- */
  const KEYS=[["/","Aller dans la recherche"],["?","Afficher cette aide"],["Échap","Fermer une fiche"],["← →","Fiche précédente / suivante"],["a","Accueil"],["s","Soluce"],["m","Médallium"],["b","Boss"],["l","Légendaires"],["c","Ma liste de chasse"],["i","Mon assistant"],["Alt + ←","Onglet précédent (bouton Retour)"]];
  const GO={a:"accueil",s:"soluce",m:"medallium",b:"boss",l:"legendaires",c:"chasse",i:"assistant"};
  document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==="?"){$("#modalContent").innerHTML=`<h2>⌨️ Raccourcis clavier</h2><div class="table-wrap"><table>${KEYS.map(([k,d])=>`<tr><td><kbd>${k}</kbd></td><td>${d}</td></tr>`).join("")}</table></div>`;$(".modal-box").style.setProperty("--tc","var(--ink)");$("#modal").classList.add("open")}
    else if(GO[e.key]&&!$("#modal").classList.contains("open")){openTab(GO[e.key])}});
  const helpBtn=el("button","tool-btn","⌨️ ?");helpBtn.title="Raccourcis clavier";helpBtn.onclick=()=>document.dispatchEvent(new KeyboardEvent("keydown",{key:"?"}));tbar.append(helpBtn);

  /* ---------- 5. RECHERCHE VOCALE ---------- */
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){const mic=el("button","tool-btn mic","🎤");mic.title="Rechercher à la voix";document.querySelector(".gsearch").after(mic);
    mic.onclick=()=>{try{const r=new SR();r.lang="fr-FR";mic.classList.add("on");r.onresult=ev=>{const t=ev.results[0][0].transcript;const i=$("#gSearch");i.value=t;i.dispatchEvent(new Event("input"));i.focus()};r.onend=()=>mic.classList.remove("on");r.start()}catch(e){mic.classList.remove("on")}}}

  /* ---------- 6. COCHER EN MASSE DANS LE MÉDALLIUM ---------- */
  const shown=()=>{const q=norm($("#search").value.trim()),ft=$("#fTribe").value,fr=$("#fRank").value,ff=$("#fFood").value,fo=$("#fOwned").value;
    return YOKAI.filter(y=>(!q||norm(y.fr+" "+y.en+" "+y.loc+" "+y.no).includes(q))&&(!ft||y.t===ft)&&(!fr||y.rank===fr)&&(!ff||y.food===ff)&&(!fo||(fo==="yes"?owned.has(y.no):!owned.has(y.no))))};
  const bulk=el("div","bulk",`<button class="ghost small" id="bulkOn">✔ Cocher tous les affichés</button><button class="ghost small" id="bulkOff">✘ Décocher tous les affichés</button>`);
  $("#resultCount").after(bulk);
  const doBulk=on=>{const l=shown().filter(y=>owned.has(y.no)!==on);if(!l.length)return;
    if(!confirm(`${on?"Cocher":"Décocher"} ${l.length} Yo-kai ?`))return;
    const rY=renderYokai,uP=updateProgress;renderYokai=()=>{};updateProgress=()=>{};silent=true;
    try{l.forEach(y=>toggleOwned(y.no))}finally{silent=false;renderYokai=rY;updateProgress=uP}
    renderYokai();updateProgress();toast(`${on?"✔":"✘"} ${l.length} Yo-kai ${on?"cochés":"décochés"}.`)};
  $("#bulkOn").onclick=()=>doBulk(true);$("#bulkOff").onclick=()=>doBulk(false);

  /* ---------- 7. NOTES PAR CHAPITRE DANS LA SOLUCE ---------- */
  const addNotes=()=>document.querySelectorAll("#chapters .chapter").forEach((d,i)=>{if(d.querySelector(".ch-note"))return;const body=d.querySelector(".ch-body");if(!body)return;
    const n=store.get("ykw1_chnotes",{});const t=el("textarea","note-area small-area ch-note");t.placeholder="📝 Mes notes sur ce chapitre…";t.value=n[i]||"";
    t.oninput=()=>{const all=store.get("ykw1_chnotes",{});all[i]=t.value;store.set("ykw1_chnotes",all)};body.append(t)});
  addNotes();new MutationObserver(addNotes).observe($("#chapters"),{childList:true});

  /* ---------- 8. DEPUIS TA DERNIÈRE VISITE ---------- */
  const last=store.get("ykw1_lastvisit",null);
  const snap={date:new Date().toISOString(),n:owned.size,steps:store.get("ykw1_steps",[]).length,quests:store.get("ykw1_quests",[]).length};
  if(last){const days=Math.round((Date.now()-new Date(last.date))/864e5);
    if(days>=1){const box=el("div","card welcome",`<h3>👋 Bon retour !</h3><p>Ta dernière visite remonte à <b>${days} jour${days>1?"s":""}</b>. Tu en es à <b>${owned.size}</b> Yo-kai, <b>${snap.steps}</b> étapes de soluce et <b>${snap.quests}</b> quêtes.</p>
      <p>Pour reprendre : <button class="chip" data-go="assistant">🤖 Que faire maintenant ?</button> <button class="chip" data-go="soluce">📖 La soluce</button></p>`);
      box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>openTab(b.dataset.go));$("#accueil").prepend(box)}}
  store.set("ykw1_lastvisit",snap);

  /* ---------- 9. MON ACTIVITÉ ---------- */
  function renderActivite(){
    const dates=Object.values(store.get("ykw1_dates",{}));const ss=store.get("ykw1_sessions",[]);
    const perDay={},minDay={};dates.forEach(d=>{const k=day(d);perDay[k]=(perDay[k]||0)+1});ss.forEach(x=>{minDay[x.date]=(minDay[x.date]||0)+(+x.min||0)});
    const weeks=26;const end=new Date();const start=new Date(end);start.setDate(start.getDate()-(weeks*7-1)-((end.getDay()+6)%7));
    let cells="";const maxN=Math.max(1,...Object.values(perDay));
    for(let w=0;w<weeks+1;w++){cells+=`<div class="hm-col">`;for(let d=0;d<7;d++){const dt=new Date(start);dt.setDate(start.getDate()+w*7+d);if(dt>end){cells+=`<div class="hm-c empty"></div>`;continue}
      const k=dt.toLocaleDateString("sv-SE");const n=perDay[k]||0,m=minDay[k]||0;const lvl=n?Math.min(4,Math.ceil(n/maxN*4)):(m?1:0);
      cells+=`<div class="hm-c l${lvl}" title="${dt.toLocaleDateString("fr-FR")} : ${n} ami(s)${m?`, ${m} min de jeu`:""}"></div>`}cells+=`</div>`}
    const months={};dates.forEach(d=>{const k=d.slice(0,7);(months[k]??={n:0,m:0,s:0}).n++});ss.forEach(x=>{const k=x.date.slice(0,7);(months[k]??={n:0,m:0,s:0});months[k].m+=(+x.min||0);months[k].s++});
    const best=Object.entries(perDay).sort((a,b)=>b[1]-a[1])[0];
    let streak=0,cur=new Date();while(perDay[cur.toLocaleDateString("sv-SE")]||minDay[cur.toLocaleDateString("sv-SE")]){streak++;cur.setDate(cur.getDate()-1)}
    $("#activite").innerHTML=`<h2 class="title">Mon activité</h2><p class="muted">Tes 6 derniers mois de chasse : chaque case est un jour. Plus elle est foncée, plus tu as eu de nouveaux amis ce jour-là (les jours avec une session de jeu notée sont aussi colorés).</p>
      <div class="grid cards"><div class="card stat"><span>${Object.keys(perDay).length}</span>jours de chasse</div><div class="card stat"><span>${best?best[1]:0}</span>record en un jour${best?`<br><small>${new Date(best[0]+"T12:00").toLocaleDateString("fr-FR")}</small>`:""}</div><div class="card stat"><span>${streak}</span>jour(s) d'affilée en ce moment</div><div class="card stat"><span>${Math.round(ss.reduce((n,x)=>n+(+x.min||0),0)/60)} h</span>de jeu notées</div></div>
      <div class="card hm-card"><div class="hm">${cells}</div><div class="hm-legend">Moins <span class="hm-c l0"></span><span class="hm-c l1"></span><span class="hm-c l2"></span><span class="hm-c l3"></span><span class="hm-c l4"></span> Plus</div></div>
      <h2 class="title">Mois par mois</h2><div class="table-wrap"><table><thead><tr><th>Mois</th><th>Nouveaux amis</th><th>Sessions</th><th>Temps de jeu</th></tr></thead><tbody>
      ${Object.entries(months).sort((a,b)=>b[0].localeCompare(a[0])).map(([k,v])=>`<tr><td><b>${new Date(k+"-15T12:00").toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</b></td><td>${v.n}</td><td>${v.s}</td><td>${Math.floor(v.m/60)} h ${String(v.m%60).padStart(2,"0")}</td></tr>`).join("")||`<tr><td colspan="4" class="muted">Pas encore de données : coche des Yo-kai et note tes sessions.</td></tr>`}</tbody></table></div>`;
  }

  /* =========== branchement =========== */
  renderActivite();applyBeg();
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(id==="activite")renderActivite()};
})();


/* =================================================================
   AJOUT 14 : PROFILS DE JOUEURS, VISITE GUIDÉE, PLANIFICATEUR
   DE FUSIONS & LÉGENDAIRES, PERSONNAGES & DONNEURS DE QUÊTES
   (à coller tout à la fin de script.js, APRÈS l'ajout 13)
================================================================= */
(function(){
  const NEW_TABS=[["profils","👨‍👩‍👧 Profils de joueurs"],["planif","🧩 Planificateur de fusions"],["persos","🧑‍🤝‍🧑 Personnages"]];
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  NEW_TABS.forEach(([id,label])=>{const b=el("button","",label);b.dataset.tab=id;tabsBar.append(b);const s=el("section","panel");s.id=id;mainEl.append(s)});
  const realYokai=YOKAI.filter(y=>y.t!=="X");
  const lk=y=>`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`;

  /* ---------- 1. PROFILS DE JOUEURS ---------- */
  const PL="ykw1prof_list",PC="ykw1prof_current",PD="ykw1prof_data_";
  const getList=()=>{try{return JSON.parse(localStorage.getItem(PL))||[]}catch(e){return[]}};
  const current=()=>localStorage.getItem(PC)||"Joueur 1";
  const myKeys=()=>Object.keys(localStorage).filter(k=>k.startsWith("ykw1_"));
  const bundle=()=>{const d={};myKeys().forEach(k=>d[k]=localStorage.getItem(k));return d};
  function switchTo(name,isNew){
    try{const list=getList();const cur=current();if(!list.includes(cur))list.push(cur);
      localStorage.setItem(PD+cur,JSON.stringify(bundle()));myKeys().forEach(k=>localStorage.removeItem(k));
      if(!isNew){const d=JSON.parse(localStorage.getItem(PD+name)||"{}");Object.entries(d).forEach(([k,v])=>localStorage.setItem(k,v));localStorage.removeItem(PD+name)}
      if(!list.includes(name))list.push(name);localStorage.setItem(PL,JSON.stringify(list));localStorage.setItem(PC,name);location.hash="";location.reload()}
    catch(e){alert("Impossible de changer de profil : plus assez de place dans le navigateur (supprime des images de la galerie).")}}
  const chip=el("button","tool-btn prof-chip",`👤 ${esc(current())}`);chip.title="Changer de joueur";chip.onclick=()=>openTab("profils");document.querySelector(".toolbar").prepend(chip);
  function renderProfils(){
    const list=getList().includes(current())?getList():[current(),...getList()];
    $("#profils").innerHTML=`<h2 class="title">Profils de joueurs</h2>
      <p class="muted">Vous êtes plusieurs à jouer à Yo-kai Watch sur le même ordinateur (frère, sœur, copain…) ? Chacun peut avoir <b>son propre profil</b> : son Médallium, sa soluce, ses quêtes, ses notes… Rien n'est mélangé.</p>
      <div class="grid cards2" id="profCards"></div>
      <div class="card" style="margin-top:16px"><h3>➕ Nouveau joueur</h3><div class="filters"><input id="profName" placeholder="Prénom du joueur"><button class="ghost" id="profAdd">Créer et passer sur ce profil</button></div>
        <p class="muted">Le profil actuel est mis de côté et le nouveau commence à zéro. La page se recharge.</p></div>`;
    list.forEach(n=>{const isCur=n===current();let count="?";
      if(isCur)count=owned.size;else{try{const d=JSON.parse(localStorage.getItem(PD+n)||"{}");count=JSON.parse(d.ykw1_owned||"[]").length}catch(e){}}
      const c=el("div","card prof"+(isCur?" prof-cur":""),`<div class="prof-av">${esc(n.slice(0,1).toUpperCase())}</div><div><h3>${esc(n)} ${isCur?"<span class='tag'>actuel</span>":""}</h3><p>📒 ${count} / 245 Yo-kai</p>
        <div class="chips">${isCur?"":`<button class="chip p-go">▶ Passer sur ce profil</button><button class="chip p-del">🗑️</button>`}</div></div>`);
      const go=c.querySelector(".p-go");if(go)go.onclick=()=>switchTo(n,false);
      const del=c.querySelector(".p-del");if(del)del.onclick=()=>{if(confirm(`Supprimer définitivement le profil « ${n} » ?`)){localStorage.removeItem(PD+n);localStorage.setItem(PL,JSON.stringify(getList().filter(x=>x!==n)));renderProfils()}};
      $("#profCards").append(c)});
    $("#profAdd").onclick=()=>{const n=$("#profName").value.trim();if(!n)return;if(list.includes(n)){alert("Ce nom existe déjà.");return}switchTo(n,true)};
  }

  /* ---------- 2. VISITE GUIDÉE ---------- */
  const TOUR=[
    [".hero","Bienvenue ! 👋 Le bandeau rouge montre ta progression : Yo-kai obtenus, étapes de la soluce, et ton prochain objectif (clique dessus pour y aller)."],
    [".tabs","Voici tous les onglets du guide. Fais glisser la barre pour tous les voir, ou utilise le bouton ☰ Sections."],
    [".menu-wrap","☰ Sections : toutes les parties du guide rangées par thème. Le plus simple pour s'y retrouver !"],
    [".gsearch","La recherche globale : tape un Yo-kai, un boss, un objet… (raccourci : la touche /)."],
    [".prof-chip","Ton profil de joueur. Si vous êtes plusieurs à jouer, chacun peut avoir le sien."],
    [".pin-bar","Tes onglets favoris. Clique sur ✏️ Modifier pour choisir les tiens."],
    ["[data-tab=medallium]","Le Médallium : les 245 Yo-kai. Clique sur le rond en haut à droite d'une fiche pour dire que tu l'as. Tout le guide s'adapte à ce que tu coches !",true],
    ["[data-tab=assistant]","Mon assistant : il regarde ta progression et te dit quoi faire ensuite. Parfait quand tu ne sais pas quoi faire !"],
    ["[data-tab=soluce]","La soluce : les 11 chapitres étape par étape, à cocher au fur et à mesure."],
    [".tool-btn.on, .toolbar","Dans la barre d'outils : mode sombre, anti-spoiler, taille du texte, couleurs, mode débutant… Amuse-toi à personnaliser ! Bonne chasse aux Yo-kai ! 🎉"]
  ];
  const ov=el("div","tour-ov",`<div class="tour-hole"></div><div class="tour-box"><p class="tour-txt"></p><div class="tour-nav"><span class="tour-n"></span><button class="chip tour-skip">Passer</button><button class="chip tour-prev">◀</button><button class="ghost tour-next">Suivant ▶</button></div></div>`);
  document.body.append(ov);let ti=0;
  function showStep(){const [sel,txt]=TOUR[ti];const t=document.querySelector(sel);if(!t||t.offsetParent===null&&!sel.startsWith(".tool")){if(ti<TOUR.length-1){ti++;return showStep()}}
    if(t)t.scrollIntoView({block:"center",behavior:"instant"});
    setTimeout(()=>{const r=(t||document.body).getBoundingClientRect();const h=ov.querySelector(".tour-hole"),b=ov.querySelector(".tour-box");
      Object.assign(h.style,{left:r.left-8+"px",top:r.top-8+"px",width:r.width+16+"px",height:Math.min(r.height,window.innerHeight*0.6)+16+"px"});
      ov.querySelector(".tour-txt").innerHTML=txt;ov.querySelector(".tour-n").textContent=`${ti+1}/${TOUR.length}`;ov.querySelector(".tour-next").textContent=ti===TOUR.length-1?"Terminer ✔":"Suivant ▶";
      const below=r.bottom+180<window.innerHeight;b.style.top=(below?Math.min(r.bottom+16,window.innerHeight-170):Math.max(10,r.top-170))+"px";b.style.left=Math.max(10,Math.min(r.left,window.innerWidth-370))+"px"},60)}
  const startTour=()=>{ti=0;ov.classList.add("open");showStep()};const endTour=()=>{ov.classList.remove("open");store.set("ykw1_tour",true)};
  ov.querySelector(".tour-next").onclick=()=>{if(ti<TOUR.length-1){ti++;showStep()}else endTour()};ov.querySelector(".tour-prev").onclick=()=>{if(ti>0){ti--;showStep()}};ov.querySelector(".tour-skip").onclick=endTour;
  window.addEventListener("resize",()=>{if(ov.classList.contains("open"))showStep()});
  const tourBtn=el("button","tool-btn","🧭 Visite guidée");tourBtn.onclick=startTour;document.querySelector(".toolbar").append(tourBtn);
  if(!store.get("ykw1_tour",false)){const t=el("div","card tour-invite",`<h3>🧭 Première visite ?</h3><p>Ce guide est très complet ! Fais la visite guidée en 1 minute pour découvrir comment t'en servir.</p><div class="chips"><button class="ghost" id="tourYes">▶ Lancer la visite</button><button class="chip" id="tourNo">Non merci</button></div>`);
    $("#accueil").prepend(t);$("#tourYes").onclick=()=>{t.remove();startTour()};$("#tourNo").onclick=()=>{t.remove();store.set("ykw1_tour",true)}}

  /* ---------- 3. PLANIFICATEUR DE FUSIONS & LÉGENDAIRES ---------- */
  const isItem=s=>!byEn[s];
  const RECIPE={};FUSIONS.forEach(([a,b,r])=>{(RECIPE[r]??=[]).push({type:"fus",a,b})});EVOS.forEach(([a,l,b])=>{(RECIPE[b]??=[]).push({type:"evo",a,l})});
  const LEG=Object.fromEntries(LEGENDS.filter(L=>L.req).map(L=>[L.en,L.req]));
  function tree(en,depth,need,used={}){
    const y=byEn[en];if(!y)return`<li class="pl-item">🎒 <b>${esc(en)}</b> <span class="muted">(objet)</span></li>`;
    const have=owned.has(y.no)&&!used[y.no];const extra=owned.has(y.no)&&!have;if(have)used[y.no]=1;
    if(have||depth>6)return`<li class="${have?"pl-ok":""}">${have?"✔":"○"} ${lk(y)} ${have?"<span class='muted'>déjà obtenu</span>":""}</li>`;
    need.push(y);
    if(LEG[en])return`<li>✨ ${lk(y)} <span class="muted">— légendaire : réunir ces Yo-kai</span><ul>${LEG[en].map(r=>tree(r,depth+1,need,used)).join("")}</ul></li>`;
    const rs=RECIPE[en];
    if(rs){const r=rs[0];need.pop();if(extra){}
      if(r.type==="evo")return`<li>🔼 ${lk(y)} <span class="muted">— faire évoluer au niveau ${r.l} :</span><ul>${tree(r.a,depth+1,need,used)}</ul></li>`;
      return`<li>🔮 ${lk(y)} <span class="muted">— fusion au temple :</span><ul>${tree(r.a,depth+1,need,used)}${isItem(r.b)?`<li class="pl-item">${esc(r.b)} <span class="muted">(objet)</span></li>`:tree(r.b,depth+1,need,used)}</ul></li>`}
    return`<li>○ ${lk(y)}${extra?" <b>(un exemplaire de plus)</b>":""} <span class="muted">— à trouver : ${esc(y.loc.split(";").slice(0,2).join(" ;"))}</span></li>`;
  }
  function renderPlanif(){
    const p=$("#planif");const targets=[...LEGENDS.map(L=>byEn[L.en]),...Object.keys(RECIPE).map(e=>byEn[e])].filter((y,i,a)=>y&&a.indexOf(y)===i);
    const sel=p.dataset.t||targets.find(y=>!owned.has(y.no))?.en||"Castelius Max";
    const need=[];const html=tree(sel,0,need);const leaves=need.filter(y=>!RECIPE[y.en]&&!LEG[y.en]);
    const count={};leaves.forEach(y=>count[y.no]=(count[y.no]||0)+1);
    p.innerHTML=`<h2 class="title">Planificateur de fusions & légendaires</h2>
      <p class="muted">Choisis le Yo-kai que tu veux obtenir : le guide déroule tout ce qu'il faut, étape par étape, jusqu'aux Yo-kai à aller chercher dans la nature. Ce que tu as déjà est coché ✔ (le guide compte un seul exemplaire de chaque Yo-kai : s'il en faut deux, il t'en demande un de plus).</p>
      <div class="card"><label><b>Je veux obtenir :</b><br><select id="plTarget" class="c-in">${targets.map(y=>`<option value="${esc(y.en)}" ${y.en===sel?"selected":""}>${LEG[y.en]?"✨ ":""}${esc(y.fr)} (rang ${y.rank})${owned.has(y.no)?" ✔":""}</option>`).join("")}</select></label></div>
      <div class="grid cards2" style="margin-top:16px">
        <div class="card"><h3>🌳 Le plan complet</h3><ul class="pl-tree">${html}</ul></div>
        <div class="card"><h3>🎯 Ta liste de chasse pour ce plan</h3>${Object.keys(count).length?Object.entries(count).map(([no,n])=>{const y=YOKAI.find(x=>x.no===+no);return`<p>${n>1?`<b>${n}×</b> `:""}${lk(y)} <span class="muted">— ${esc(y.loc.split(";")[0])}</span></p>`}).join("")+`<button class="ghost" id="plWish">⭐ Tout ajouter à ma liste de chasse</button>`:"<p>✔ Tu as tout ce qu'il faut !</p>"}
          <p class="muted" style="margin-top:10px">⚠️ Une fusion fait disparaître les deux Yo-kai utilisés : si tu as besoin de plusieurs exemplaires (par exemple 4 Castelius III), il faut tous les recruter.</p></div>
      </div>`;
    $("#plTarget").onchange=e=>{p.dataset.t=e.target.value;renderPlanif()};
    const w=$("#plWish");if(w)w.onclick=()=>{const l=store.get("ykw1_wish",[]);Object.keys(count).forEach(n=>{if(!l.includes(+n))l.push(+n)});store.set("ykw1_wish",l);w.textContent="✔ Ajoutés à ta liste de chasse !"};
  }

  /* ---------- 4. PERSONNAGES & DONNEURS DE QUÊTES ---------- */
  const MAIN=[["🧒","Nathan Adams","Le héros (si tu choisis le garçon). Un écolier tout à fait normal… jusqu'à ce qu'il reçoive la Yo-kai Watch."],["👧","Katie Forester","L'héroïne (si tu choisis la fille). Le personnage que tu ne choisis pas apparaît aussi dans l'histoire."],
    ["👻","Whisper","Le « majordome » Yo-kai libéré au chapitre 1. Il prétend tout savoir sur les Yo-kai… mais consulte souvent son appareil en cachette !"],["🐱","Jibanyan","Le chat Yo-kai du carrefour de la petite criée. Ton premier vrai coéquipier, au chapitre 2."],
    ["💪","Bear","Un camarade de classe costaud. Sa maison apparaît dans plusieurs quêtes (Maison de Bear)."],["🎩","Matt","Ton ami de La Corniche, fils de bonne famille, persuadé qu'un trésor se cache au musée (chapitre 8)."],
    ["⌚","L'horloger","Le patron d'Au Phil du temps, au Coteau fleuri. C'est lui qui améliore ta montre et propose les défis de rang C, B, A et S."],["🧘","Le moine du temple","Au Temple de la Voie : il t'apprend les fusions (quête « Fusion Time! »)."]];
  const NPCQ=[["🕵️ Andy","Les Hauts de Granval","Le petit détective du quartier.",["17 Detective Quest ①","28 Detective Quest ②","52 Detective Quest ③","53 Detective Quest ④","66 Detective Quest ⑤","93 Ultra Hide-and-Seek"]],
    ["👧 Lina","Les Hauts de Granval / centre communautaire","Une fille curieuse qui croise souvent des Yo-kai.",["23 Sneaking Suspicion","67 Fishy Business","73 The Floating Helmet","82 Voice in the Darkness"]],
    ["👻 Zoey","Les Hauts de Granval","Passionnée d'histoires effrayantes.",["90 The Terrifying Kashima","91 Head Juggling","98 No Escape"]],
    ["🛍️ Eric","Quartier des boutiques","Il adore le cache-cache et le shopping.",["54 Mega Hide-and-Seek","58 Shopping Spree"]],
    ["♨️ Alex","Sources chaudes","Un enfant qu'on croise aux sources chaudes.",["13 Nat's Pop-Star Mania","26 Hide-and-Seek"]],
    ["🎩 Matt","La Corniche / salle d'arcade","Ton ami du chapitre 8.",["40 Hyper Hide-and-Seek","78 Super Hide-and-Seek","79 Yo-kai Aren't Real!"]],
    ["⌚ L'horloger","Au Phil du temps","Les défis de rang de la montre.",["34 Rank C Challenge!","50 Rank B Challenge!","56 Rank A Challenge!","100 Rank S Challenge!"]],
    ["🐦 M. Byrd","Maison de M. Byrd","Collectionneur d'oiseaux. Sa maison cache un passage secret (Skreek).",["99 Bird Collection 2","Requête : Nyunger!"]],
    ["🍸 Mme Frost","Son bar, en ville","",["38 Song Sung Long (dans son bar)","64 Ms. Frost's Favor"]],
    ["🪨 M. Stone","Coteau fleuri","",["Requête : Miss Blossom Heights"]],
    ["🧑 Stephen","Académie","",["46 No More Mr. Nice Kid"]],["🫥 Shelly","Les Hauts de Granval","",["3 The Invisible Girl"]],["🍔 Lulu","Les Hauts de Granval","",["7 Hungry Lulu"]],["💪 Bear","Maison de Bear","",["77 Re-Mom-Bear Me"]]];
  function renderPersos(){
    $("#persos").innerHTML=`<h2 class="title">Les personnages principaux</h2><div class="grid cards2">${MAIN.map(([i,n,d])=>`<div class="card perso"><span class="perso-ic">${i}</span><div><h3>${n}</h3><p>${d}</p></div></div>`).join("")}</div>
      <h2 class="title">Les donneurs de quêtes</h2><p class="muted">Les habitants qui te confient plusieurs quêtes, avec où les trouver. Les numéros renvoient à l'onglet « Les 111 quêtes » (titres en anglais).</p>
      <div class="grid cards2">${NPCQ.map(([n,w,d,q])=>`<div class="card"><h3>${n}</h3><p class="muted">📍 ${w}${d?" · "+d:""}</p><ul>${q.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
      <p><button class="ghost" id="goQuests">📜 Voir toutes les quêtes</button></p>
      <p class="note">Quelques noms de personnages viennent de la version anglaise : le jeu français peut utiliser d'autres prénoms.</p>`;
    $("#goQuests").onclick=()=>openTab("quetes");
  }

  /* =========== branchement =========== */
  const RENDER={profils:renderProfils,planif:renderPlanif,persos:renderPersos};
  Object.values(RENDER).forEach(f=>f());
  const oldOpen=openTab;openTab=function(id){oldOpen(id);if(RENDER[id])RENDER[id]()};
})();


/* =================================================================
   AJOUT 15 : IMAGES DES YO-KAI
   Les images viennent du wiki fan « Mt. Wildwood » (mtwildwood.net).
   Si une image ne charge pas, l'icône de la tribu s'affiche à la place.
   (à coller tout à la fin de script.js, APRÈS l'ajout 14)
================================================================= */
(function(){
  const slug=y=>y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const MEDAL=y=>`https://files.mtwildwood.net/icons/medals/yw1/${slug(y)}.webp`;
  const ART=y=>`https://files.mtwildwood.net/img/art/128/yww_${slug(y)}.png`;
  const on=()=>store.get("ykw1_imgs",true);
  const img=(src,cls,y)=>{const i=document.createElement("img");i.src=src;i.className=cls;i.alt=y.fr;i.loading="lazy";i.decoding="async";
    i.onerror=()=>{const f=el("span",cls+" img-fallback",TRIBES[y.t].icon);i.replaceWith(f)};return i};

  /* fiches du Médallium (et de tous les onglets qui les utilisent) */
  const oldCard=yokaiCard;
  yokaiCard=function(y){const c=oldCard(y);if(on())c.querySelector("h4").before(img(ART(y),"yk-img",y));return c};

  /* grande image dans la fiche détaillée */
  const oldOpen=openYokai;
  openYokai=function(y){oldOpen(y);if(!on())return;const h=$("#modalContent h2");if(h){const w=el("div","modal-art");w.append(img(ART(y),"modal-img",y));h.before(w)}};

  /* petites médailles dans les listes (équipes, collections, listes…) */
  const decorate=root=>{if(!on())return;root.querySelectorAll?.(".mini.lnk[data-no]:not([data-img]),.lnk[data-no].mini:not([data-img])").forEach(m=>{const y=YOKAI.find(x=>x.no==m.dataset.no);if(!y)return;m.dataset.img="1";m.prepend(img(MEDAL(y),"mini-img",y))})};
  new MutationObserver(ms=>ms.forEach(mu=>mu.addedNodes.forEach(n=>{if(n.nodeType===1){decorate(n);if(n.matches?.(".mini.lnk[data-no]"))decorate(n.parentNode||n)}}))).observe(document.body,{childList:true,subtree:true});

  /* bouton pour activer / désactiver les images */
  const b=el("button","tool-btn","🖼️ Images : oui");const upd=()=>{b.textContent=on()?"🖼️ Images : oui":"🖼️ Images : non";b.classList.toggle("on",on())};
  b.onclick=()=>{store.set("ykw1_imgs",!on());upd();renderYokai();document.querySelectorAll(".panel.active").forEach(p=>{const id=p.id;openTab(id)})};
  document.querySelector(".toolbar").append(b);upd();

  /* crédit en bas de page */
  document.querySelector("footer").insertAdjacentHTML("afterbegin",`<p class="img-credit">Images des Yo-kai : <a href="https://mtwildwood.net/yw1" target="_blank" rel="noopener">Mt. Wildwood</a> · Yo-kai Watch © LEVEL-5</p>`);

  renderYokai();decorate(document.body);
})();


/* =================================================================
   AJOUT 16 : CORRECTION DES IMAGES MANQUANTES
   - corrige les adresses spéciales de certains Yo-kai
   - si le dessin n'existe pas, essaie la médaille, puis l'icône de tribu
   (à coller tout à la fin de script.js, APRÈS l'ajout 15)
================================================================= */
(function(){
  const BASE="https://files.mtwildwood.net/";
  // Yo-kai dont l'adresse d'image ne suit pas la règle habituelle
  const FIXSLUG={"nul":"nul_","shadow-venoct":"shad-venoct","mckraken-final-form":"mckraken"};
  const slugOf=src=>{const m=src.match(/yww_([^/]+)\.png$/)||src.match(/medals\/yw1\/([^/]+)\.webp$/);return m?m[1]:null};
  const art=s=>`${BASE}img/art/128/yww_${s}.png`,medal=s=>`${BASE}icons/medals/yw1/${s}.webp`;
  function nextTry(img){
    const s0=slugOf(img.src);if(!s0)return null;const s=FIXSLUG[s0]||s0;
    const isArt=/\/img\/art\//.test(img.src);
    const tried=(img.dataset.tried||"").split(",").filter(Boolean);
    const cands=isArt||img.classList.contains("yk-img")||img.classList.contains("modal-img")?[art(s),medal(s)]:[medal(s),art(s)];
    return cands.find(u=>u!==img.src&&!tried.includes(u))||null;
  }
  // écoute les erreurs AVANT la gestion de l'ajout 15 : tant qu'il reste une autre adresse à essayer, on la tente
  document.addEventListener("error",e=>{const img=e.target;
    if(!(img instanceof HTMLImageElement)||!/(yk-img|modal-img|mini-img)/.test(img.className))return;
    const n=nextTry(img);if(!n)return; // plus rien à essayer : l'icône de tribu s'affiche (ajout 15)
    e.stopImmediatePropagation();e.stopPropagation();
    img.dataset.tried=[...(img.dataset.tried||"").split(",").filter(Boolean),img.src].join(",");img.src=n;
  },true);
  // corrige tout de suite les adresses connues comme spéciales
  const fixNow=root=>root.querySelectorAll?.("img.yk-img,img.modal-img,img.mini-img").forEach(i=>{const s=slugOf(i.src);if(s&&FIXSLUG[s])i.src=i.src.replace(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(\\.png|\\.webp)$"),FIXSLUG[s]+"$1")});
  fixNow(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fixNow(n.matches?.("img")?n.parentNode:n)}))).observe(document.body,{childList:true,subtree:true});
})();


/* =================================================================
   AJOUT 17 : LE VRAI MÉDALLIUM + YO-KAI QUI BOUGENT
   - plus de médailles : uniquement les dessins des Yo-kai
   - un livre-Médallium comme dans le jeu (silhouettes noires tant
     que le Yo-kai n'est pas ton ami)
   - quand tu deviens ami avec un Yo-kai, il apparaît devant l'écran
   - les Yo-kai bougent (flottent, sautillent au survol)
   (à coller tout à la fin de script.js, APRÈS l'ajout 16)
================================================================= */
(function(){
  const FIXSLUG={"nul":"nul_","shadow-venoct":"shad-venoct","mckraken-final-form":"mckraken"};
  const slug=y=>{const s=y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");return FIXSLUG[s]||s};
  const ART=y=>`https://files.mtwildwood.net/img/art/128/yww_${slug(y)}.png`;
  const anim=()=>store.get("ykw1_anim",true);

  /* ---------- 1. PLUS DE MÉDAILLES : dessins seulement ---------- */
  // les petites images des listes passent en dessin
  const toArt=root=>root.querySelectorAll?.("img.mini-img").forEach(i=>{if(/medals/.test(i.src)){const no=i.closest("[data-no]")?.dataset.no;const y=YOKAI.find(x=>x.no==no);if(y)i.src=ART(y)}});
  toArt(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)toArt(n.matches?.("img")?n.parentNode:n)}))).observe(document.body,{childList:true,subtree:true});
  // si un dessin ne charge pas : on n'essaie PAS la médaille, on affiche l'icône de la tribu
  window.addEventListener("error",e=>{const i=e.target;if(!(i instanceof HTMLImageElement)||!/(yk-img|modal-img|mini-img|med-img|pop-img)/.test(i.className))return;
    e.stopImmediatePropagation();const no=i.closest("[data-no]")?.dataset.no||i.dataset.no;const y=YOKAI.find(x=>x.no==no);
    const f=el("span",i.className.replace(/\b(yk-img|modal-img|mini-img|med-img|pop-img)\b/,"$1")+" img-fallback",y?TRIBES[y.t].icon:"❔");i.replaceWith(f)},true);
  // les images des fiches gardent la trace de leur Yo-kai (pour l'icône de secours)
  const oldCard=yokaiCard;yokaiCard=function(y){const c=oldCard(y);c.dataset.no=y.no;const im=c.querySelector("img.yk-img");if(im){im.dataset.no=y.no;if(/medals/.test(im.src))im.src=ART(y)}return c};
  const oldOpen=openYokai;openYokai=function(y){oldOpen(y);const im=$("#modalContent img.modal-img");if(im){im.dataset.no=y.no;if(/medals/.test(im.src))im.src=ART(y)}};

  /* ---------- 2. LE VRAI MÉDALLIUM (livre) ---------- */
  const tabsBar=$("#tabs"),mainEl=document.querySelector("main");
  const sec=el("section","panel");sec.id="vraimed";mainEl.append(sec);
  const tb=el("button","","📖 Le vrai Médallium");tb.dataset.tab="vraimed";tabsBar.insertBefore(tb,tabsBar.children[4]||null);
  const PER=8;
  const ORDER=[...YOKAI].sort((a,b)=>a.no-b.no);
  const PAGES=[];for(let i=0;i<ORDER.length;i+=PER)PAGES.push(ORDER.slice(i,i+PER));
  const firstPageOf=t=>PAGES.findIndex(p=>p.some(y=>y.t===t));
  let spread=store.get("ykw1_medspread",0);
  function slot(y){
    const have=owned.has(y.no);
    const s=el("div","med-slot"+(have?" have":" locked"));s.dataset.no=y.no;s.style.setProperty("--tc",TRIBES[y.t].color);s.style.setProperty("--d",(y.no%7)*0.37+"s");
    const im=document.createElement("img");im.className="med-img";im.loading="lazy";im.alt=have?y.fr:"???";im.src=ART(y);im.dataset.no=y.no;
    s.innerHTML=`<span class="med-no">${String(y.no).padStart(3,"0")}</span>`;const w=el("div","med-pic");w.append(im);s.append(w);
    s.append(el("span","med-name",have?esc(y.fr):"? ? ?"));
    s.onclick=()=>{if(have)openYokai(y);else{s.classList.remove("shake");void s.offsetWidth;s.classList.add("shake")}};
    return s;
  }
  function page(i,side){
    const p=PAGES[i];const pg=el("div","med-page "+side);if(!p){pg.classList.add("empty");return pg}
    const tribes=[...new Set(p.map(y=>y.t))];
    pg.innerHTML=`<div class="med-page-head" style="--tc:${TRIBES[tribes[0]].color}">${tribes.map(t=>`${TRIBES[t].icon} ${TRIBES[t].name}`).join(" · ")}<span>p. ${i+1}</span></div>`;
    const g=el("div","med-grid");p.forEach(y=>g.append(slot(y)));pg.append(g);return pg;
  }
  function renderVraiMed(dir){
    const max=Math.ceil(PAGES.length/2)-1;spread=Math.max(0,Math.min(max,spread));store.set("ykw1_medspread",spread);
    const real=YOKAI.filter(y=>y.t!=="X");
    sec.innerHTML=`<h2 class="title">Le vrai Médallium</h2>
      <p class="muted">Comme dans le jeu : chaque Yo-kai a sa place dans le livre. Tant que tu n'es pas son ami, on ne voit que sa <b>silhouette</b>. Dès que tu le coches, il apparaît en couleur… et il bouge !</p>
      <div class="med-top"><span class="med-count">📒 <b>${owned.size}</b> / 245 Yo-kai</span>
        <label class="chip"><input type="checkbox" id="medAnim" ${anim()?"checked":""}> Yo-kai animés</label></div>
      <div class="med-book-wrap">
        <div class="med-tabs">${Object.keys(TRIBES).map(t=>`<button class="med-tab" data-t="${t}" style="--tc:${TRIBES[t].color}" title="${TRIBES[t].name}">${TRIBES[t].icon}</button>`).join("")}</div>
        <div class="med-book ${dir?"flip-"+dir:""}" id="medBook"></div>
      </div>
      <div class="med-nav"><button class="ghost" id="medPrev">◀ Pages précédentes</button><span>Pages ${spread*2+1}–${Math.min(PAGES.length,spread*2+2)} / ${PAGES.length}</span><button class="ghost" id="medNext">Pages suivantes ▶</button></div>
      <p class="note">Astuce : utilise les flèches ← → du clavier pour tourner les pages. Clique sur un Yo-kai en couleur pour ouvrir sa fiche.</p>`;
    const book=$("#medBook");book.append(page(spread*2,"left"),page(spread*2+1,"right"));
    $("#medPrev").onclick=()=>{if(spread>0){spread--;renderVraiMed("back")}};$("#medNext").onclick=()=>{if(spread<max){spread++;renderVraiMed("fwd")}};
    $("#medPrev").disabled=spread===0;$("#medNext").disabled=spread===max;
    sec.querySelectorAll(".med-tab").forEach(b=>b.onclick=()=>{const p=firstPageOf(b.dataset.t);if(p>=0){const ns=Math.floor(p/2);const d=ns>spread?"fwd":"back";spread=ns;renderVraiMed(d)}});
    $("#medAnim").onchange=e=>{store.set("ykw1_anim",e.target.checked);applyAnim()};
  }
  document.addEventListener("keydown",e=>{if(!sec.classList.contains("active")||$("#modal").classList.contains("open")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
    if(e.key==="ArrowRight")$("#medNext")?.click();if(e.key==="ArrowLeft")$("#medPrev")?.click()});

  /* ---------- 3. LE YO-KAI APPARAÎT DEVANT L'ÉCRAN ---------- */
  const pop=el("div","yk-pop");document.body.append(pop);let popTimer;
  function showPop(y){
    clearTimeout(popTimer);
    pop.innerHTML=`<div class="pop-rays" style="--tc:${TRIBES[y.t].color}"></div><div class="pop-card" style="--tc:${TRIBES[y.t].color}">
      <p class="pop-title">✨ Nouveau Yo-kai dans ton Médallium ! ✨</p><div class="pop-pic"><img class="pop-img" data-no="${y.no}" src="${ART(y)}" alt=""></div>
      <h2>${esc(y.fr)}</h2><p>${TRIBES[y.t].icon} ${TRIBES[y.t].name} · rang ${y.rank} · N°${y.no}</p><p class="muted">Clique pour continuer</p></div>`;
    pop.classList.remove("open");void pop.offsetWidth;pop.classList.add("open");
    popTimer=setTimeout(()=>pop.classList.remove("open"),4200);
  }
  pop.onclick=()=>pop.classList.remove("open");
  const oldToggle=toggleOwned;let pending=[];
  toggleOwned=function(no){const had=owned.has(no);oldToggle(no);
    if(!had&&owned.has(no)){pending.push(no);if(pending.length===1)setTimeout(()=>{if(pending.length===1){const y=YOKAI.find(x=>x.no===pending[0]);if(y&&y.t!=="X")showPop(y)}pending=[]},0)}
    if(sec.classList.contains("active"))renderVraiMed()};

  /* ---------- 4. LES YO-KAI BOUGENT PARTOUT ---------- */
  const applyAnim=()=>document.body.classList.toggle("yk-anim",anim());applyAnim();
  const animBtn=el("button","tool-btn","🕺 Animations");const upd=()=>animBtn.classList.toggle("on",anim());
  animBtn.onclick=()=>{store.set("ykw1_anim",!anim());applyAnim();upd();const c=$("#medAnim");if(c)c.checked=anim()};
  document.querySelector(".toolbar").append(animBtn);upd();

  /* =========== branchement =========== */
  renderVraiMed();
  const prev=openTab;openTab=function(id){prev(id);if(id==="vraimed")renderVraiMed()};
})();

store.set("ykw1_anim",false);
document.body.classList.remove("yk-anim");
document.querySelectorAll(".toolbar .tool-btn").forEach(b=>{if(b.textContent.includes("Animations"))b.remove()});


/* =================================================================
   AJOUT 19 : YO-KAI ANIMÉS « STYLE POKÉDEX »
   - utilise les modèles 3D du jeu (rendus) au lieu des dessins
   - animation de respiration / rebond comme les Pokémon animés
   - remplace l'ajout 18 (qui arrêtait les animations)
   (à coller tout à la fin de script.js, APRÈS l'ajout 18)
================================================================= */
(function(){
  store.set("ykw1_anim",true);document.body.classList.add("yk-anim","yk-sprite");
  const FIXSLUG={"nul":"nul_","shadow-venoct":"shad-venoct","mckraken-final-form":"mckraken"};
  const slug=y=>{const s=y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");return FIXSLUG[s]||s};
  const RENDER=y=>`https://files.mtwildwood.net/img/renders/yokai/${slug(y)}_yw1.webp`;
  const ok={};// cache : slug -> true / false / Promise
  const test=y=>{const k=slug(y);if(k in ok)return Promise.resolve(ok[k]);
    return ok[k]=new Promise(res=>{const t=new Image();t.onload=()=>{ok[k]=true;res(true)};t.onerror=()=>{ok[k]=false;res(false)};t.src=RENDER(y)})};
  const SEL="img.yk-img,img.med-img,img.modal-img,img.pop-img,img.mini-img";
  const swap=img=>{if(img.dataset.sprite)return;img.dataset.sprite="1";
    const no=img.dataset.no||img.closest("[data-no]")?.dataset.no;const y=YOKAI.find(x=>x.no==no);if(!y)return;
    img.style.setProperty("--d",((y.no*0.53)%1.4).toFixed(2)+"s");
    Promise.resolve(test(y)).then(good=>{if(good&&img.isConnected){img.src=RENDER(y);img.classList.add("is-render")}})};
  const scan=root=>{if(root.matches?.(SEL))swap(root);root.querySelectorAll?.(SEL).forEach(swap)};
  scan(document);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n)}))).observe(document.body,{childList:true,subtree:true});
})();





/* =================================================================
   AJOUT 20 : LE DESSIN DE CHAQUE YO-KAI, SANS EN OUBLIER
   Essaie plusieurs images dans l'ordre (dessin, autre nom de dessin,
   modèle 3D seulement si aucun dessin, médaille) et garde la première qui existe.
   Répare aussi les « ? » déjà affichés (boss, Frérosse, Komistigri,
   Nihilo, Octorgombre, Limbes éternelles…).
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const F="https://files.mtwildwood.net/";
  const base=y=>y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const EXTRA={"shadow-venoct":["shad-venoct"],"mckraken-final-form":["mckraken"],"nul":["nul_"],"styx-mk-vi":["styx-mkvi","styx"]};
  const camel=y=>y.en.replace(/\(.*?\)/g,"").replace(/[^A-Za-z0-9]/g,"");
  /* ordre : DESSINS d'abord (comme avant), puis modèle 3D seulement s'il n'y a aucun dessin */
  const urls=y=>{const s=[base(y),...(EXTRA[base(y)]||[])];const L=[];
    s.forEach(k=>L.push(F+"img/art/128/yww_"+k+".png",F+"img/art/320/yww_"+k+".png","https://mtwildwood.net/img/art/320/yww_"+k+".png"));
    L.push(F+"img/art/320/yokaiArt_"+camel(y)+".png",F+"img/art/128/yokaiArt_"+camel(y)+".png");
    s.forEach(k=>L.push(F+"img/renders/yokai/"+k+"_yw1.webp",F+"img/renders/yokai/"+k+"_yw2.webp"));
    s.forEach(k=>L.push(F+"icons/medals/yw1/"+k+".webp"));
    return L};
  const cache={};
  const load=u=>new Promise(r=>{const t=new Image();t.onload=()=>r(true);t.onerror=()=>r(false);t.src=u});
  const best=y=>cache[y.no]||(cache[y.no]=(async()=>{for(const u of urls(y)){if(await load(u))return u}return null})());
  const byFr=t=>t&&YOKAI.find(x=>x.fr===t.trim()||x.fr===t.trim().replace(/\*$/,""));
  const yOf=n=>{const no=n.dataset?.no||n.closest?.("[data-no]")?.dataset.no;if(no)return YOKAI.find(x=>x.no==no);
    if(n.closest?.("#modalContent"))return window.__ykModalY;
    return byFr(n.alt)||byFr(n.closest?.(".yk,.card,.pop,.yk-pop")?.querySelector("h4,h3,strong")?.textContent)};
  const IMGCLS=/\b(yk-img|modal-img|mini-img|med-img|pop-img)\b/;
  const put=(node,y)=>best(y).then(u=>{if(!u||!node.isConnected)return;
    if(node.tagName==="IMG"){if(node.src!==u)node.src=u;node.classList.toggle("is-render",/renders/.test(u));return}
    const i=document.createElement("img");i.className=node.className.replace(/\s*img-fallback\b/,"");i.alt=y.fr;i.dataset.no=y.no;i.dataset.sprite="1";
    i.style.setProperty("--d",((y.no*0.53)%1.4).toFixed(2)+"s");i.src=u;if(/renders/.test(u))i.classList.add("is-render");
    if(node.closest(".med-slot.locked"))i.alt="???";node.replaceWith(i)});
  const fix=n=>{if(n.nodeType!==1)return;
    const list=[...(n.matches(".img-fallback,img.yk-img,img.modal-img,img.mini-img,img.med-img,img.pop-img")?[n]:[]),...n.querySelectorAll(".img-fallback,img.yk-img,img.modal-img,img.mini-img,img.med-img,img.pop-img")];
    list.forEach(x=>{if(x.classList.contains("img-fallback")&&!IMGCLS.test(x.className))return;const y=yOf(x);if(y)put(x,y)})};
  /* mémorise le Yo-kai de la fiche ouverte (la fiche n'a pas de numéro) */
  const oldOpen=openYokai;openYokai=function(y){window.__ykModalY=y;oldOpen.apply(this,arguments);fix($("#modalContent"))};
  fix(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==="attributes"){const i=m.target;if(i.tagName==="IMG"&&IMGCLS.test(i.className)){const y=yOf(i);if(y)best(y).then(u=>{if(u&&i.src!==u){i.src=u;i.classList.toggle("is-render",/renders/.test(u))}})}return}
    m.addedNodes.forEach(fix)})).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
})();

/* =================================================================
   AJOUT 21 : BOSS EN GRAND
   Les images 3D du wiki sont des bandes de 5-6 vues côte à côte :
   on ne garde que la première vue (de face), en grand.
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const OVB=CSS.supports("object-view-box","inset(0 50% 0 0)");
  const crop=i=>{if(!/renders\//.test(i.src))return;
    const go=()=>{const w=i.naturalWidth,h=i.naturalHeight;if(!w||!h)return;const n=Math.round(w/h);
      if(n<2){i.style.objectViewBox="";i.style.objectFit="";return}
      i.style.objectFit=OVB?"contain":"cover";i.style.objectPosition="0% 50%";
      if(OVB)i.style.objectViewBox=`inset(0 ${((1-1/n)*100).toFixed(2)}% 0 0)`};
    if(i.complete)go();else i.addEventListener("load",go,{once:true})};
  const SEL="img.yk-img,img.modal-img,img.mini-img,img.med-img,img.pop-img";
  const scan=n=>{if(n.nodeType!==1)return;if(n.matches(SEL))crop(n);n.querySelectorAll(SEL).forEach(crop)};
  scan(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{if(m.type==="attributes")crop(m.target);else m.addedNodes.forEach(scan)}))
    .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
})();

/* =================================================================
   AJOUT 22 : 9 NOUVEAUX ONGLETS (sans jeux)
   🧳 Préparer ma sortie · 🧱 Le mur des Yo-kai · 📽️ Diaporama de mes amis
   🔁 Mes exemplaires · 🔒 Pas dans la nature · 🌱 Les plus faciles qu'il me manque
   🎓 Mon diplôme · 📋 Résumé à partager · 🔗 Liens utiles
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const TABS=[["sortie","🧳 Préparer ma sortie"],["mur","🧱 Le mur des Yo-kai"],["diapo","📽️ Diaporama de mes amis"],["exemplaires","🔁 Mes exemplaires"],
    ["pasnature","🔒 Pas dans la nature"],["faciles","🌱 Les plus faciles"],["diplome","🎓 Mon diplôme"],["resume","📋 Résumé à partager"],["liens","🔗 Liens utiles"]];
  const bar=$("#tabs"),main=document.querySelector("main");
  TABS.forEach(([id,label])=>{if($("#"+id))return;const b=el("button","",label);b.dataset.tab=id;bar.append(b);const s=el("section","panel z22");s.id=id;main.append(s)});

  const REAL=YOKAI.filter(y=>y.t!=="X");
  const have=y=>owned.has(y.no);
  const ART=y=>"https://files.mtwildwood.net/img/art/128/yww_"+y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".png";
  const pic=(y,cls="")=>`<span class="z-pic lnk ${cls}" data-no="${y.no}" title="${esc(y.fr)}"><img class="yk-img" data-no="${y.no}" alt="${esc(y.fr)}" loading="lazy" src="${ART(y)}"></span>`;
  const tr=y=>TRIBES[y.t]||TRIBES.X;
  const RANK_ORDER={E:0,D:1,C:2,B:3,A:4,S:5};
  const parts=y=>y.loc.split(";").map(s=>s.trim()).filter(Boolean);
  const NOT_WILD=/limbes|monde des yo-kai|fusion|evolution|histoire|piece|qr code|legendaire|bingo|defi du rang|quete|streetpass|offrande|librairie/;
  const ZONES=[["Les Hauts","les hauts"],["Coteau fleuri","coteau fleuri"],["Quartier des boutiques","quartier des boutiques"],["Centre-ville","centre-ville"],["La Corniche","la corniche"],
    ["Mont Sylvestre","mont sylvestre"],["Égouts de Granval","egouts"],["École","ecole"],["Résidence","residence"],["Musée","musee"],["Hôpital abandonné","hopital"],
    ["Tunnel abandonné","tunnel"],["Vieux manoir","vieux manoir"],["Monde des Yo-kai","monde des yo-kai"],["Limbes éternelles","limbes"]];
  const wildPart=p=>!NOT_WILD.test(norm(p));
  const isWild=y=>parts(y).some(p=>wildPart(p)&&ZONES.some(([,k])=>norm(p).includes(k)));
  const refreshIfOpen=()=>{const a=document.querySelector(".panel.active.z22");if(a&&R[a.id])R[a.id]()};

  /* ---------- 1. PRÉPARER MA SORTIE ---------- */
  const R={};
  R.sortie=()=>{const p=$("#sortie");const st=store.get("ykw1_sortie",{z:"centre-ville",m:"tous",miss:true});
    p.innerHTML=`<h2>🧳 Préparer ma sortie</h2><p class="z-lead">Choisis où tu vas et à quel moment : le guide te dit quels Yo-kai tu peux y croiser et quelle nourriture emporter.</p>
      <div class="z-bar"><label>Lieu <select id="zsZ" class="c-in">${ZONES.map(([n,k])=>`<option value="${k}" ${k===st.z?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Moment <select id="zsM" class="c-in"><option value="tous">Jour et nuit</option><option value="jour" ${st.m==="jour"?"selected":""}>☀️ Le jour</option><option value="nuit" ${st.m==="nuit"?"selected":""}>🌙 La nuit</option></select></label>
      <label class="z-chk"><input type="checkbox" id="zsMiss" ${st.miss?"checked":""}> Seulement ceux qu'il me manque</label></div><div id="zsOut"></div>`;
    const draw=()=>{const z=$("#zsZ").value,m=$("#zsM").value,miss=$("#zsMiss").checked;store.set("ykw1_sortie",{z,m,miss});
      const list=REAL.filter(y=>(!miss||!have(y))&&parts(y).some(pt=>{const n=norm(pt);if(!n.includes(z))return false;
        if(m==="jour"&&n.includes("(nuit)"))return false;if(m==="nuit"&&n.includes("(jour)"))return false;return true}));
      const foods={};list.forEach(y=>{if(y.food)foods[y.food]=(foods[y.food]||0)+1});
      const fl=Object.entries(foods).sort((a,b)=>b[1]-a[1]);
      $("#zsOut").innerHTML=!list.length?`<div class="z-empty">Aucun Yo-kai ${miss?"qu'il te manque ":""}pour ce lieu et ce moment. 🎉</div>`:
        `<div class="z-sum"><b>${list.length}</b> Yo-kai possibles ici.</div>
        <div class="z-box"><h3>🍱 À emporter</h3><p class="z-small">Donne-leur leur plat préféré pendant le combat : ils deviennent amis plus facilement.</p>
        <div class="z-foods">${fl.map(([f,n])=>`<span class="z-food">${FOODS[f]||f} <b>×${n}</b></span>`).join("")}</div></div>
        <div class="z-list">${list.map(y=>`<div class="z-row">${pic(y)}<div><b class="lnk" data-no="${y.no}">${esc(y.fr)}</b> <span class="z-small">${tr(y).icon} ${tr(y).name} · rang ${y.rank} · ${FOODS[y.food]||"—"}</span>
          <div class="z-small">📍 ${esc(parts(y).filter(pt=>norm(pt).includes(z)).join(" ; "))}</div></div>${have(y)?'<span class="z-ok">✓ ami</span>':""}</div>`).join("")}</div>
        <button class="chip" id="zsCopy">📋 Copier la liste</button>`;
      $("#zsCopy")?.addEventListener("click",()=>{const t=ZONES.find(([,k])=>k===z)[0]+" ("+(m==="tous"?"jour et nuit":m)+")\n"+list.map(y=>"- "+y.fr+" ("+(FOODS[y.food]||"—")+")").join("\n")+"\n\nÀ emporter : "+fl.map(([f,n])=>(FOODS[f]||f)+" ×"+n).join(", ");
        navigator.clipboard?.writeText(t).then(()=>{$("#zsCopy").textContent="✅ Copié !"})})};
    ["zsZ","zsM","zsMiss"].forEach(i=>$("#"+i).addEventListener("change",draw));draw()};

  /* ---------- 2. LE MUR DES YO-KAI ---------- */
  R.mur=()=>{const p=$("#mur");const st=store.get("ykw1_mur",{t:"all",size:90,reveal:false,boss:false});
    p.innerHTML=`<h2>🧱 Le mur des Yo-kai</h2><p class="z-lead">Tous les Yo-kai d'un coup d'œil : en couleur ceux qui sont tes amis, en ombre ceux qu'il te manque. Clique sur un Yo-kai pour ouvrir sa fiche.</p>
      <div class="z-bar"><div class="z-chips"><button class="chip" data-t="all">Tous</button>${Object.entries(TRIBES).filter(([k])=>k!=="X").map(([k,t])=>`<button class="chip" data-t="${k}">${t.icon} ${t.name}</button>`).join("")}</div>
      <label>Taille <input type="range" id="zmS" min="54" max="160" value="${st.size}"></label>
      <label class="z-chk"><input type="checkbox" id="zmR" ${st.reveal?"checked":""}> Montrer aussi ceux qu'il me manque</label>
      <label class="z-chk"><input type="checkbox" id="zmB" ${st.boss?"checked":""}> Ajouter les boss</label></div><div id="zmC" class="z-sum"></div><div id="zmW" class="z-wall"></div>`;
    const draw=()=>{p.querySelectorAll("[data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===st.t));
      const list=(st.boss?YOKAI:REAL).filter(y=>st.t==="all"||y.t===st.t);
      $("#zmW").style.setProperty("--zs",st.size+"px");$("#zmW").classList.toggle("reveal",st.reveal);
      $("#zmC").innerHTML=`<b>${list.filter(have).length}</b> / ${list.length} amis dans cette sélection`;
      $("#zmW").innerHTML=list.map(y=>`<div class="z-cell ${have(y)?"have":"miss"}">${pic(y)}<small>${have(y)||st.reveal?esc(y.fr):"N°"+String(y.no).padStart(3,"0")}</small></div>`).join("");
      store.set("ykw1_mur",st)};
    p.querySelectorAll("[data-t]").forEach(b=>b.addEventListener("click",()=>{st.t=b.dataset.t;draw()}));
    $("#zmS").addEventListener("input",e=>{st.size=+e.target.value;$("#zmW").style.setProperty("--zs",st.size+"px");store.set("ykw1_mur",st)});
    $("#zmR").addEventListener("change",e=>{st.reveal=e.target.checked;draw()});$("#zmB").addEventListener("change",e=>{st.boss=e.target.checked;draw()});draw()};

  /* ---------- 3. DIAPORAMA DE MES AMIS ---------- */
  let dTimer=null,dIdx=0;
  R.diapo=()=>{const p=$("#diapo");clearInterval(dTimer);dTimer=null;
    const st=store.get("ykw1_diapo",{order:"no",speed:4});
    const dates=store.get("ykw1_dates",{});
    let list=YOKAI.filter(have);
    if(st.order==="date")list.sort((a,b)=>(dates[a.no]||"").localeCompare(dates[b.no]||""));
    if(st.order==="hasard")list=list.map(y=>[Math.random(),y]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    if(st.order==="rang")list.sort((a,b)=>(RANK_ORDER[b.rank]??-1)-(RANK_ORDER[a.rank]??-1));
    p.innerHTML=`<h2>📽️ Diaporama de mes amis</h2><p class="z-lead">Fais défiler tous les Yo-kai que tu as rencontrés, en grand. Parfait pour les montrer à quelqu'un !</p>
      ${!list.length?`<div class="z-empty">Tu n'as encore coché aucun Yo-kai comme ami. Coche-les dans le 📒 Médallium et reviens ici.</div>`:`
      <div class="z-bar"><button class="chip" id="zdP">◀</button><button class="chip" id="zdPlay">▶️ Lecture</button><button class="chip" id="zdN">▶</button>
      <label>Ordre <select id="zdO" class="c-in"><option value="no">Par numéro</option><option value="date" ${st.order==="date"?"selected":""}>Dans l'ordre où je les ai eus</option><option value="rang" ${st.order==="rang"?"selected":""}>Les plus forts d'abord</option><option value="hasard" ${st.order==="hasard"?"selected":""}>Au hasard</option></select></label>
      <label>Vitesse <select id="zdV" class="c-in">${[2,4,6,10].map(s=>`<option value="${s}" ${st.speed==s?"selected":""}>${s} s</option>`).join("")}</select></label>
      <button class="chip" id="zdF">⛶ Plein écran</button></div><div id="zdStage" class="z-stage"></div>`}`;
    if(!list.length)return;
    dIdx=Math.min(dIdx,list.length-1);
    const show=()=>{const y=list[dIdx];const d=dates[y.no];
      $("#zdStage").innerHTML=`<div class="z-st-in" style="--tc:${tr(y).color}"><div class="z-st-pic">${pic(y,"big")}</div>
        <div class="z-st-txt"><div class="z-small">N°${String(y.no).padStart(3,"0")} · ${dIdx+1} / ${list.length}</div><h3>${esc(y.fr)}</h3><div class="z-small">VO : ${esc(y.en)}</div>
        <p>${tr(y).icon} ${tr(y).name}${y.rank&&y.rank!=="-"?" · rang "+y.rank:""}${y.food?" · "+FOODS[y.food]:""}</p>
        ${d?`<p class="z-small">🤝 Ami depuis le ${new Date(d).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}</p>`:""}</div></div>`};
    const go=n=>{dIdx=(dIdx+n+list.length)%list.length;show()};
    const play=()=>{if(dTimer){clearInterval(dTimer);dTimer=null;$("#zdPlay").textContent="▶️ Lecture"}else{dTimer=setInterval(()=>go(1),st.speed*1000);$("#zdPlay").textContent="⏸️ Pause"}};
    $("#zdP").onclick=()=>go(-1);$("#zdN").onclick=()=>go(1);$("#zdPlay").onclick=play;
    $("#zdO").onchange=e=>{st.order=e.target.value;store.set("ykw1_diapo",st);dIdx=0;R.diapo()};
    $("#zdV").onchange=e=>{st.speed=+e.target.value;store.set("ykw1_diapo",st);if(dTimer){play();play()}};
    $("#zdF").onclick=()=>{const s=$("#zdStage");document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.()};
    show()};
  document.addEventListener("keydown",e=>{if(!$("#diapo")?.classList.contains("active")||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
    if(e.key==="ArrowRight")$("#zdN")?.click();if(e.key==="ArrowLeft")$("#zdP")?.click()});

  /* ---------- 4. MES EXEMPLAIRES ---------- */
  R.exemplaires=()=>{const p=$("#exemplaires");const cp=store.get("ykw1_copies",{});
    p.innerHTML=`<h2>🔁 Mes exemplaires</h2><p class="z-lead">Tu peux avoir plusieurs fois le même Yo-kai. Compte-les ici : pratique pour savoir lesquels tu peux faire évoluer, fusionner ou garder en réserve.</p>
      <div class="z-bar"><input id="zeQ" class="c-in" placeholder="🔎 Chercher un Yo-kai…"><label class="z-chk"><input type="checkbox" id="zeD"> Seulement ceux que j'ai en plusieurs exemplaires</label></div>
      <div id="zeSum" class="z-sum"></div><div id="zeL" class="z-list"></div>`;
    const draw=()=>{const q=norm($("#zeQ").value),dup=$("#zeD").checked;
      const mine=YOKAI.filter(have);const list=mine.filter(y=>(!q||norm(y.fr+" "+y.en).includes(q))&&(!dup||(cp[y.no]||1)>1));
      const total=mine.reduce((s,y)=>s+(cp[y.no]||1),0);
      $("#zeSum").innerHTML=mine.length?`<b>${total}</b> Yo-kai au total dans ta montre, dont <b>${mine.filter(y=>(cp[y.no]||1)>1).length}</b> en plusieurs exemplaires.`:"Coche d'abord tes amis dans le 📒 Médallium.";
      $("#zeL").innerHTML=list.map(y=>`<div class="z-row">${pic(y)}<div><b class="lnk" data-no="${y.no}">${esc(y.fr)}</b> <span class="z-small">${tr(y).icon} ${tr(y).name}</span></div>
        <div class="z-cnt"><button class="chip" data-m="${y.no}">−</button><b>${cp[y.no]||1}</b><button class="chip" data-p="${y.no}">+</button></div></div>`).join("")};
    p.addEventListener("click",e=>{const b=e.target.closest("[data-m],[data-p]");if(!b)return;const no=b.dataset.m||b.dataset.p;
      cp[no]=Math.max(1,Math.min(99,(cp[no]||1)+(b.dataset.p?1:-1)));if(cp[no]===1)delete cp[no];store.set("ykw1_copies",cp);draw()});
    $("#zeQ").addEventListener("input",draw);$("#zeD").addEventListener("change",draw);draw()};

  /* ---------- 5. PAS DANS LA NATURE ---------- */
  const WHY=[["⭐ Légendaires","legendaire"],["🔼 Par évolution","evolution"],["🔮 Par fusion","fusion"],["📖 Donnés par l'histoire","histoire"],["💎 Codes QR","qr code"],
    ["🎰 Bingo-kai (pièces)","piece|bingo"],["🔥 Limbes éternelles","limbes"],["🌫️ Monde des Yo-kai","monde des yo-kai"],["🎁 Méthode spéciale",".*"]];
  R.pasnature=()=>{const p=$("#pasnature");const miss=p.dataset.miss!=="0";
    const list=REAL.filter(y=>!isWild(y)&&(!miss||!have(y)));
    const groups=WHY.map(([n,re])=>[n,[]]);
    list.forEach(y=>{const n=norm(y.loc);const i=WHY.findIndex(([,re])=>new RegExp(re).test(n));groups[i][1].push(y)});
    p.innerHTML=`<h2>🔒 Pas dans la nature</h2><p class="z-lead">Ces Yo-kai ne se promènent pas dans les rues de Granval : il faut les obtenir autrement (évolution, fusion, histoire, pièces…). Ce sont souvent ceux qu'on oublie !</p>
      <div class="z-bar"><label class="z-chk"><input type="checkbox" id="zpM" ${miss?"checked":""}> Seulement ceux qu'il me manque</label></div>
      <div class="z-sum"><b>${list.length}</b> Yo-kai ${miss?"qu'il te manque ":""}dans cette liste.</div>
      ${groups.filter(g=>g[1].length).map(([n,l])=>`<details class="z-box" open><summary><b>${n}</b> <span class="z-small">(${l.length})</span></summary>
        <div class="z-list">${l.map(y=>`<div class="z-row">${pic(y)}<div><b class="lnk" data-no="${y.no}">${esc(y.fr)}</b> <span class="z-small">${tr(y).icon} rang ${y.rank}</span><div class="z-small">${esc(y.loc)}</div></div>${have(y)?'<span class="z-ok">✓ ami</span>':""}</div>`).join("")}</div></details>`).join("")}`;
    $("#zpM").addEventListener("change",e=>{p.dataset.miss=e.target.checked?"1":"0";R.pasnature()})};

  /* ---------- 6. LES PLUS FACILES QU'IL ME MANQUE ---------- */
  R.faciles=()=>{const p=$("#faciles");
    const list=REAL.filter(y=>!have(y)&&isWild(y)).sort((a,b)=>(RANK_ORDER[a.rank]??9)-(RANK_ORDER[b.rank]??9)||a.no-b.no);
    const byRank={};list.forEach(y=>(byRank[y.rank]=byRank[y.rank]||[]).push(y));
    p.innerHTML=`<h2>🌱 Les plus faciles qu'il me manque</h2><p class="z-lead">Les Yo-kai qu'on trouve dans la nature, en commençant par les rangs les plus bas : ce sont les plus simples à se faire comme amis. Idéal pour faire grimper ton Médallium vite !</p>
      ${!list.length?`<div class="z-empty">Bravo, tu as tous les Yo-kai qu'on trouve dans la nature ! 🎉 Va voir l'onglet 🔒 Pas dans la nature pour les autres.</div>`:
      Object.keys(byRank).map(r=>`<details class="z-box" ${"EDC".includes(r)?"open":""}><summary><b>Rang ${r}</b> <span class="z-small">(${byRank[r].length})</span></summary>
        <div class="z-list">${byRank[r].map(y=>`<div class="z-row">${pic(y)}<div><b class="lnk" data-no="${y.no}">${esc(y.fr)}</b> <span class="z-small">${tr(y).icon} ${tr(y).name} · ${FOODS[y.food]||"—"}</span>
        <div class="z-small">📍 ${esc(parts(y).filter(wildPart).join(" ; "))}</div></div></div>`).join("")}</div></details>`).join("")}`};

  /* ---------- 7. MON DIPLÔME ---------- */
  const TITLES=[[100,"Légende du Médallium"],[75,"Grand maître Yo-kai"],[50,"Expert Yo-kai"],[25,"Chasseur de Yo-kai"],[0,"Apprenti Yo-kai"]];
  R.diplome=()=>{const p=$("#diplome");const prof=store.get("ykw1_profile",{name:""});
    p.innerHTML=`<h2>🎓 Mon diplôme</h2><p class="z-lead">Un vrai diplôme avec ton nom et ta progression, à télécharger en image pour l'imprimer ou le garder.</p>
      <div class="z-bar"><label>Ton nom <input id="zgN" class="c-in" value="${esc(store.get("ykw1_dipname",prof.name||""))}" placeholder="Ton prénom ou pseudo"></label>
      <label>Couleur <select id="zgC" class="c-in"><option value="#c8102e">Rouge Yo-kai</option><option value="#1f6fd1">Bleu</option><option value="#7b3fc4">Violet</option><option value="#1e9e5a">Vert</option><option value="#d48a00">Or</option></select></label>
      <button class="chip" id="zgD">⬇️ Télécharger l'image</button></div><canvas id="zgCv" width="1400" height="990" class="z-canvas"></canvas>`;
    const cv=$("#zgCv"),c=cv.getContext("2d");
    const draw=()=>{const name=$("#zgN").value.trim()||"Ton nom ici";store.set("ykw1_dipname",$("#zgN").value);const col=$("#zgC").value;
      const n=REAL.filter(have).length,pc=Math.round(n/REAL.length*100),title=TITLES.find(t=>pc>=t[0])[1];
      c.fillStyle="#fffaf0";c.fillRect(0,0,1400,990);
      c.strokeStyle=col;c.lineWidth=18;c.strokeRect(30,30,1340,930);c.lineWidth=3;c.strokeRect(62,62,1276,866);
      c.fillStyle=col;[[62,62],[1338,62],[62,928],[1338,928]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,22,0,7);c.fill()});
      c.textAlign="center";c.fillStyle="#1f2140";
      c.font="bold 30px sans-serif";c.fillText("GRANVAL · YO-KAI WATCH",700,150);
      c.fillStyle=col;c.font="bold 84px serif";c.fillText("Diplôme",700,250);
      c.fillStyle="#1f2140";c.font="32px serif";c.fillText("est fièrement décerné à",700,320);
      c.font="bold 76px serif";c.fillText(name.slice(0,28),700,420);
      c.fillStyle=col;c.fillRect(400,445,600,4);
      c.fillStyle="#1f2140";c.font="32px serif";c.fillText("pour avoir obtenu le titre de",700,510);
      c.fillStyle=col;c.font="bold 60px serif";c.fillText("« "+title+" »",700,590);
      c.fillStyle="#1f2140";c.font="30px sans-serif";c.fillText(`${n} Yo-kai amis sur ${REAL.length} dans le Médallium (${pc} %)`,700,660);
      const tk=Object.keys(TRIBES).filter(k=>k!=="X");const w=1100/tk.length;
      tk.forEach((k,i)=>{const all=REAL.filter(y=>y.t===k),h=all.filter(have).length;const x=150+i*w+w/2;
        c.font="40px sans-serif";c.fillText(TRIBES[k].icon,x,740);c.font="bold 24px sans-serif";c.fillText(h+"/"+all.length,x,780);c.font="18px sans-serif";c.fillText(TRIBES[k].name,x,806)});
      c.font="italic 26px serif";c.fillText("Fait le "+new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}),400,890);
      c.fillText("Signé : Whisper, majordome Yo-kai",1000,890)};
    $("#zgN").addEventListener("input",draw);$("#zgC").addEventListener("change",draw);
    $("#zgD").addEventListener("click",()=>{const a=document.createElement("a");a.download="diplome-yokai.png";a.href=cv.toDataURL("image/png");a.click()});
    draw()};

  /* ---------- 8. RÉSUMÉ À PARTAGER ---------- */
  R.resume=()=>{const p=$("#resume");const prof=store.get("ykw1_profile",{name:""});
    const n=REAL.filter(have).length,pc=Math.round(n/REAL.length*100);
    const tk=Object.keys(TRIBES).filter(k=>k!=="X");
    const rk=["S","A","B","C","D","E"].map(r=>{const a=REAL.filter(y=>y.rank===r);return`Rang ${r} : ${a.filter(have).length}/${a.length}`});
    const legends=REAL.filter(y=>norm(y.loc).startsWith("legendaire"));
    const last=Object.entries(store.get("ykw1_dates",{})).sort((a,b)=>b[1].localeCompare(a[1])).slice(0,5).map(([no])=>YOKAI.find(y=>y.no==no)).filter(Boolean);
    const txt=`📒 Mon Médallium Yo-kai Watch 1${prof.name?" — "+prof.name:""}
✅ ${n} / ${REAL.length} Yo-kai amis (${pc} %)
✨ Légendaires : ${legends.filter(have).length} / ${legends.length}

${tk.map(k=>{const a=REAL.filter(y=>y.t===k);return`${TRIBES[k].icon} ${TRIBES[k].name} : ${a.filter(have).length}/${a.length}`}).join("\n")}

${rk.join(" · ")}
${last.length?"\n🆕 Mes derniers amis : "+last.map(y=>y.fr).join(", "):""}`;
    p.innerHTML=`<h2>📋 Résumé à partager</h2><p class="z-lead">Un petit texte tout prêt avec ta progression, à copier et envoyer à tes amis.</p>
      <textarea id="zrT" class="c-in z-ta" rows="16" readonly>${esc(txt)}</textarea><div class="z-bar"><button class="chip" id="zrC">📋 Copier le texte</button></div>`;
    $("#zrC").addEventListener("click",()=>{const t=$("#zrT");t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(()=>document.execCommand("copy")).finally(()=>{$("#zrC").textContent="✅ Copié !"})})};

  /* ---------- 9. LIENS UTILES ---------- */
  R.liens=()=>{$("#liens").innerHTML=`<h2>🔗 Liens utiles</h2><p class="z-lead">D'autres sites pour aller plus loin (ils s'ouvrent dans un nouvel onglet).</p>
    <div class="z-links">
      <a class="z-box" href="https://mtwildwood.net/yw1" target="_blank" rel="noopener"><b>🌲 Mt. Wildwood (anglais)</b><span class="z-small">Le wiki le plus complet : chaque Yo-kai, boss, objet et quête en détail. C'est de là que viennent les images de ce guide.</span></a>
      <a class="z-box" href="https://yokaiwatch.fandom.com/wiki/Yo-kai_Watch_(video_game)" target="_blank" rel="noopener"><b>📚 Yo-kai Watch Wiki (anglais)</b><span class="z-small">Le wiki collaboratif de la série : personnages, épisodes, jeux.</span></a>
      <a class="z-box" href="https://www.yo-net-watch.com/" target="_blank" rel="noopener"><b>🇫🇷 Yo-net Watch (français)</b><span class="z-small">Un site de fans français, pratique pour les noms français des objets et de la nourriture.</span></a>
    </div>`};

  /* ---------- branchement ---------- */
  const oldOpenTab=openTab;openTab=function(id){oldOpenTab.apply(this,arguments);if(R[id])R[id]();if(id!=="diapo"&&dTimer){clearInterval(dTimer);dTimer=null}};
  const oldToggle=toggleOwned;toggleOwned=function(){oldToggle.apply(this,arguments);if(!document.querySelector(".modal.open,.modal.show"))refreshIfOpen()};
  const act=document.querySelector(".panel.active.z22");if(act)R[act.id]();
})();

/* =================================================================
   AJOUT 23 : LE MÉDALLIUM COMME DANS LE JEU
   - un livre de médailles, classé par tribu avec des onglets sur le côté
   - pages de 8 cases ; les Yo-kai que tu n'as pas = case vide numérotée
   - les médailles du jeu dans les cases
   - pages des légendaires avec leurs 8 sceaux : chaque sceau s'ouvre quand
     tu deviens ami avec son Yo-kai, et le légendaire se libère quand les 8
     sont ouverts
   - utilisé dans 📒 Médallium (bouton Vue jeu / Vue cartes) ET dans 📖 Le vrai Médallium
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const F="https://files.mtwildwood.net/";
  const base=y=>y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const EXTRA={"shadow-venoct":["shad-venoct"],"nul":["nul_"],"mckraken-final-form":["mckraken"]};
  const camel=y=>y.en.replace(/\(.*?\)/g,"").replace(/[^A-Za-z0-9]/g,"");
  const slugs=y=>[base(y),...(EXTRA[base(y)]||[])];
  const MEDALS=y=>slugs(y).map(k=>F+"icons/medals/yw1/"+k+".webp").concat(slugs(y).map(k=>F+"icons/medals/yw2/"+k+".webp"));
  const ARTS=y=>slugs(y).flatMap(k=>[F+"img/art/128/yww_"+k+".png",F+"img/art/320/yww_"+k+".png"]).concat([F+"img/art/320/yokaiArt_"+camel(y)+".png"]);
  /* image qui essaie une liste d'adresses, puis l'icône de la tribu */
  const chain=(list,cls,y)=>{const i=document.createElement("img");i.className=cls;i.alt=y.fr;i.draggable=false;let k=0;
    i.onerror=()=>{k++;if(k<list.length)i.src=list[k];else{const s=el("span",cls+" gm-fb",(TRIBES[y.t]||TRIBES.X).icon);i.replaceWith(s)}};
    i.src=list[0];return i};

  const isLegend=y=>norm(y.loc).startsWith("legendaire");
  const byEnName=n=>YOKAI.find(y=>y.en===n);
  const LEG_REQ={"Shogunyan":["Mochismo","Tattletell","Castelius III","Jibanyan","Happierre","Leadoni","Dismarelda","Draggie"]};
  LEGENDS.forEach(l=>{if(l.req)LEG_REQ[l.en]=l.req});
  const LEGS=YOKAI.filter(isLegend).filter(y=>LEG_REQ[y.en]);
  const TK=["V","M","C","G","B","S","E","I"];
  const PER=8;
  const book={};// id du livre -> état
  const pagesOf=tab=>{if(tab==="L")return LEGS.map(y=>({leg:y}));
    const list=YOKAI.filter(y=>y.t===tab&&!isLegend(y));const pages=[];for(let i=0;i<list.length;i+=PER)pages.push({list:list.slice(i,i+PER)});return pages};
  const ownedCount=list=>list.filter(y=>owned.has(y.no)).length;
  const REAL=YOKAI.filter(y=>y.t!=="X");

  function slot(y,sel){const have=owned.has(y.no);const s=el("button","gm-slot"+(have?" have":" empty")+(sel?" sel":""));s.dataset.gm=y.no;s.title=have?y.fr:"N°"+String(y.no).padStart(3,"0");
    const hole=el("span","gm-hole");if(have)hole.append(chain(MEDALS(y).concat(ARTS(y)),"gm-medal",y));else hole.append(el("span","gm-num",String(y.no).padStart(3,"0")));
    s.append(hole);s.append(el("span","gm-cap",have?esc(y.fr):"???"));return s}

  function pageEl(pg,st){const p=el("div","gm-page");
    if(pg.leg){const L=pg.leg;const req=LEG_REQ[L.en].map(byEnName).filter(Boolean);const done=req.filter(y=>owned.has(y.no)).length;const free=done===req.length;
      p.classList.add("gm-legpage");if(free)p.classList.add("free");
      p.innerHTML=`<div class="gm-ptitle">✨ Page légendaire</div>`;
      const ring=el("div","gm-ring");
      req.forEach((y,i)=>{const w=el("div","gm-seal-slot");w.style.setProperty("--a",(i*45-90)+"deg");const s=slot(y,st.sel==y.no);
        if(!owned.has(y.no))s.append(el("span","gm-seal","🔒"));w.append(s);ring.append(w)});
      const mid=el("button","gm-legmid"+(free?" open":""));mid.dataset.gm=L.no;
      if(free){mid.append(chain(MEDALS(L).concat(ARTS(L)),"gm-medal",L));mid.append(el("span","gm-cap",esc(L.fr)))}
      else{mid.innerHTML=`<span class="gm-wax">印</span><span class="gm-cap">${done} / ${req.length} sceaux</span>`}
      ring.append(mid);p.append(ring);
      p.append(el("div","gm-legtxt",free?(owned.has(L.no)?`🎉 ${esc(L.fr)} est dans ton Médallium !`:`🔓 Tous les sceaux sont ouverts ! Va voir ${esc(L.fr)} : il veut devenir ton ami.`):`Deviens ami avec ces 8 Yo-kai pour briser le sceau.`));
      return p}
    p.append(el("div","gm-ptitle",`${TRIBES[st.tab].icon} ${TRIBES[st.tab].name}`));
    const g=el("div","gm-grid");pg.list.forEach(y=>g.append(slot(y,st.sel==y.no)));for(let i=pg.list.length;i<PER;i++)g.append(el("span","gm-slot blank"));p.append(g);return p}

  function info(st){const box=el("div","gm-info");const y=YOKAI.find(x=>x.no==st.sel);
    if(!y){box.innerHTML=`<div class="gm-hint">👆 Touche une case pour voir le Yo-kai.</div>`;return box}
    const have=owned.has(y.no);const t=TRIBES[y.t]||TRIBES.X;
    if(isLegend(y)){const req=LEG_REQ[y.en].map(byEnName).filter(Boolean);const free=req.every(r=>owned.has(r.no));
      if(!free&&!have){box.innerHTML=`<div class="gm-big gm-q">❔</div><div><div class="gm-no">Légendaire</div><h3>???</h3><p>Ce Yo-kai légendaire est scellé. Ouvre les 8 sceaux de la page en devenant ami avec :</p>
        <p>${req.map(r=>`<span class="lnk ${owned.has(r.no)?"gm-okname":""}" data-no="${r.no}">${owned.has(r.no)?"✅":"🔒"} ${esc(r.fr)}</span>`).join(" · ")}</p></div>`;return box}}
    if(!have){box.innerHTML=`<div class="gm-big gm-q">?</div><div><div class="gm-no">N°${String(y.no).padStart(3,"0")}</div><h3>???</h3>
      <p class="gm-small">Tu n'es pas encore ami avec ce Yo-kai.</p>
      <details><summary>💡 Voir l'indice</summary><p><b>${esc(y.fr)}</b> · ${t.icon} ${t.name} · rang ${y.rank}<br>📍 ${esc(y.loc)}<br>${FOODS[y.food]?"Plat préféré : "+FOODS[y.food]:""}</p></details>
      <button class="gm-btn" data-gmown="${y.no}">🤝 Je suis devenu ami !</button></div>`;return box}
    const pic=el("div","gm-big");pic.append(chain(ARTS(y).concat(MEDALS(y)),"gm-art",y));box.append(pic);
    const d=el("div","");d.innerHTML=`<div class="gm-no">N°${String(y.no).padStart(3,"0")}</div><h3>${esc(y.fr)}</h3><div class="gm-small">VO : ${esc(y.en)}</div>
      <p><span class="gm-tag" style="background:${t.color}">${t.icon} ${t.name}</span> <span class="gm-tag gm-rank">Rang ${y.rank}</span> ${y.food?`<span class="gm-tag gm-food">${FOODS[y.food]}</span>`:""}</p>
      <p class="gm-small">📍 ${esc(y.loc)}</p>
      <button class="gm-btn" data-gmopen="${y.no}">📄 Ouvrir la fiche</button> <button class="gm-btn ghost" data-gmown="${y.no}">Retirer de mes amis</button>`;
    box.append(d);return box}

  function render(host,id){const st=book[id]||(book[id]=store.get("ykw1_gm_"+id,{tab:"V",page:0,sel:null}));
    const pages=pagesOf(st.tab);if(st.page>=pages.length)st.page=Math.max(0,pages.length-(pages.length%2?1:2));if(st.page%2)st.page--;
    store.set("ykw1_gm_"+id,st);host.innerHTML="";
    const n=REAL.filter(y=>owned.has(y.no)).length;
    const top=el("div","gm-top",`<b>📒 Médallium</b><span>Médailles : <b>${n}</b> / ${REAL.length}</span>`);host.append(top);
    const wrap=el("div","gm-book");
    const tabs=el("div","gm-tabs");
    TK.forEach(k=>{const all=YOKAI.filter(y=>y.t===k&&!isLegend(y));const b=el("button","gm-tab"+(st.tab===k?" on":""),`<span>${TRIBES[k].icon}</span><small>${TRIBES[k].name}</small><i>${ownedCount(all)}/${all.length}</i>`);
      b.style.setProperty("--tc",TRIBES[k].color);b.onclick=()=>{st.tab=k;st.page=0;render(host,id)};tabs.append(b)});
    const lb=el("button","gm-tab gm-tabL"+(st.tab==="L"?" on":""),`<span>✨</span><small>Légendaires</small><i>${LEGS.filter(y=>owned.has(y.no)).length}/${LEGS.length}</i>`);lb.onclick=()=>{st.tab="L";st.page=0;render(host,id)};tabs.append(lb);
    const spread=el("div","gm-spread");
    [pages[st.page],pages[st.page+1]].forEach((pg,i)=>{if(pg)spread.append(pageEl(pg,st));else spread.append(el("div","gm-page gm-pblank","<span>Fin de la tribu</span>"))});
    const nav=el("div","gm-nav");const total=pages.length;
    nav.innerHTML=`<button class="gm-btn" data-gmnav="-1" ${st.page<=0?"disabled":""}>◀</button><span>Pages ${st.page+1}${pages[st.page+1]?"-"+(st.page+2):""} / ${total}</span><button class="gm-btn" data-gmnav="1" ${st.page+2>=total?"disabled":""}>▶</button>`;
    wrap.append(spread,tabs);host.append(wrap,nav,info(st));
    host.onclick=e=>{const s=e.target.closest("[data-gm]");if(s){st.sel=+s.dataset.gm;render(host,id);return}
      const nv=e.target.closest("[data-gmnav]");if(nv){turn(host,id,+nv.dataset.gmnav);return}
      const o=e.target.closest("[data-gmopen]");if(o){openYokai(YOKAI.find(y=>y.no==o.dataset.gmopen));return}
      const w=e.target.closest("[data-gmown]");if(w){toggleOwned(+w.dataset.gmown);render(host,id)}};
  }
  function turn(host,id,d){const st=book[id];const pages=pagesOf(st.tab);const np=st.page+d*2;
    if(np<0){const i=TK.indexOf(st.tab);if(i>0){st.tab=TK[i-1];const p=pagesOf(st.tab);st.page=p.length-(p.length%2?1:2)}else if(st.tab==="L"){st.tab="I";const p=pagesOf("I");st.page=p.length-(p.length%2?1:2)}else return}
    else if(np>=pages.length){const i=TK.indexOf(st.tab);if(i>=0&&i<TK.length-1){st.tab=TK[i+1];st.page=0}else if(st.tab==="I"){st.tab="L";st.page=0}else return}
    else st.page=np;
    host.classList.remove("gm-flip-1","gm-flip1");void host.offsetWidth;host.classList.add(d>0?"gm-flip1":"gm-flip-1");render(host,id)}

  /* ---------- dans 📖 Le vrai Médallium ---------- */
  const vm=$("#vraimed");
  const mountVM=()=>{if(!vm)return;vm.innerHTML="";const h=el("div","gm-host");vm.append(h);render(h,"vm")};
  /* ---------- dans 📒 Médallium : bouton Vue jeu / Vue cartes ---------- */
  const md=$("#medallium");const mh=el("div","gm-host");const sw=el("div","gm-switch",`<button class="gm-btn" data-v="jeu">📖 Vue jeu</button><button class="gm-btn" data-v="cartes">🃏 Vue cartes</button>`);
  md.querySelector("h2")?.after(sw);sw.after(mh);
  const setView=v=>{store.set("ykw1_medview",v);md.classList.toggle("gm-jeu",v==="jeu");sw.querySelectorAll("[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));if(v==="jeu")render(mh,"md")};
  sw.onclick=e=>{const b=e.target.closest("[data-v]");if(b)setView(b.dataset.v)};
  setView(store.get("ykw1_medview","jeu"));

  const prevOpen=openTab;openTab=function(id){prevOpen.apply(this,arguments);if(id==="vraimed")mountVM();if(id==="medallium"&&md.classList.contains("gm-jeu"))render(mh,"md")};
  const prevToggle=toggleOwned;toggleOwned=function(){prevToggle.apply(this,arguments);
    if(vm?.classList.contains("active"))mountVM();if(md.classList.contains("active")&&md.classList.contains("gm-jeu"))render(mh,"md")};
  /* flèches du clavier pour tourner les pages (passe avant l'ancien livre) */
  window.addEventListener("keydown",e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;if($("#modal")?.classList.contains("open")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
    const d=e.key==="ArrowRight"?1:-1;
    if(vm?.classList.contains("active")){e.stopImmediatePropagation();e.preventDefault();turn(vm.querySelector(".gm-host"),"vm",d)}
    else if(md.classList.contains("active")&&md.classList.contains("gm-jeu")){e.stopImmediatePropagation();e.preventDefault();turn(mh,"md",d)}},true);
  if(vm?.classList.contains("active"))mountVM();
})();

/* =================================================================
   AJOUT 24 : DE VRAIS MÉDAILLONS DANS LE MÉDALLIUM
   Chaque Yo-kai devient une vraie médaille ronde : bord en métal de la
   couleur de sa tribu, le Yo-kai au centre, son rang en haut, le symbole
   de sa tribu en bas, et un reflet qui brille.
   (à coller tout à la fin de script.js, APRÈS l'ajout 23)
================================================================= */
(function(){
  const F="https://files.mtwildwood.net/";
  const base=y=>y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const EXTRA={"shadow-venoct":["shad-venoct"],"nul":["nul_"],"mckraken-final-form":["mckraken"]};
  const camel=y=>y.en.replace(/\(.*?\)/g,"").replace(/[^A-Za-z0-9]/g,"");
  const urls=y=>{const s=[base(y),...(EXTRA[base(y)]||[])];
    return s.flatMap(k=>[F+"img/art/128/yww_"+k+".png",F+"img/art/320/yww_"+k+".png"]).concat([F+"img/art/320/yokaiArt_"+camel(y)+".png"],s.map(k=>F+"img/renders/yokai/"+k+"_yw1.webp"))};
  const coin=y=>{const t=TRIBES[y.t]||TRIBES.X;const c=el("span","coin");c.style.setProperty("--tc",t.color);c.style.setProperty("--sd",((y.no*0.37)%3).toFixed(2)+"s");
    c.innerHTML=`<span class="coin-face"></span><span class="coin-rank">${y.rank&&y.rank!=="-"?y.rank:"★"}</span><span class="coin-tribe">${t.icon}</span><span class="coin-shine"></span>`;
    const list=urls(y);let k=0;const i=document.createElement("img");i.className="coin-img";i.alt=y.fr;i.draggable=false;
    i.onerror=()=>{k++;if(k<list.length)i.src=list[k];else i.replaceWith(el("span","coin-fb",t.icon))};i.src=list[0];
    c.querySelector(".coin-face").append(i);return c};
  const deco=root=>{root.querySelectorAll?.(".gm-slot.have .gm-hole:not(.coined), .gm-legmid.open:not(.coined)").forEach(h=>{
    const no=h.closest("[data-gm]")?.dataset.gm;const y=YOKAI.find(x=>x.no==no);if(!y)return;h.classList.add("coined");
    if(h.classList.contains("gm-legmid")){const old=h.querySelector(".gm-medal,.gm-fb");const c=coin(y);old?old.replaceWith(c):h.prepend(c)}
    else{h.innerHTML="";h.append(coin(y))}})};
  deco(document);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)deco(n.parentNode||n)}))).observe(document.body,{childList:true,subtree:true});
})();


/* =================================================================
   AJOUT 25 : 🎮 LE COMPAGNON DE JEU
   À garder ouvert à côté de ta console pendant que tu joues.
   1. Où j'en suis : ton chapitre, la prochaine étape, le boss à venir
   2. Je suis ici : les Yo-kai qu'il te manque là où tu es, maintenant
   3. Je combats… : tape le nom du Yo-kai en face de toi, tout s'affiche
   4. Quelle pièce Bingo-kai utiliser
   5. Presque fini : les sceaux légendaires qui sont proches de s'ouvrir
   + un bouton 🎮 flottant pour l'ouvrir de partout
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  if($("#compagnon"))return;
  const bar=$("#tabs"),main=document.querySelector("main");
  const tb=el("button","","🎮 Compagnon de jeu");tb.dataset.tab="compagnon";bar.insertBefore(tb,bar.children[1]||null);
  const sec=el("section","panel cg");sec.id="compagnon";main.append(sec);
  const fab=el("button","cg-fab","🎮");fab.title="Compagnon de jeu";fab.onclick=()=>openTab("compagnon");document.body.append(fab);

  const REAL=YOKAI.filter(y=>y.t!=="X");
  const have=y=>owned.has(y.no);
  const tr=y=>TRIBES[y.t]||TRIBES.X;
  const parts=y=>y.loc.split(";").map(s=>s.trim()).filter(Boolean);
  const lk=y=>`<span class="lnk" data-no="${y.no}">${esc(y.fr)}</span>`;
  const ART=y=>"https://files.mtwildwood.net/img/art/128/yww_"+y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".png";
  const pic=y=>`<span class="cg-pic lnk" data-no="${y.no}"><img class="yk-img" data-no="${y.no}" alt="${esc(y.fr)}" src="${ART(y)}" loading="lazy"></span>`;
  const st=store.get("ykw1_cg",{z:"centre-ville",m:"jour",q:""});
  const save=()=>store.set("ykw1_cg",st);
  const ZONES=[["Les Hauts","les hauts"],["Coteau fleuri","coteau fleuri"],["Quartier des boutiques","quartier des boutiques"],["Centre-ville","centre-ville"],["La Corniche","la corniche"],
    ["Mont Sylvestre","mont sylvestre"],["Égouts de Granval","egouts"],["École","ecole"],["Résidence","residence"],["Musée","musee"],["Hôpital abandonné","hopital"],
    ["Tunnel abandonné","tunnel"],["Vieux manoir","vieux manoir"],["Monde des Yo-kai","monde des yo-kai"],["Limbes éternelles","limbes"]];
  const LEG_REQ={"Shogunyan":["Mochismo","Tattletell","Castelius III","Jibanyan","Happierre","Leadoni","Dismarelda","Draggie"]};
  LEGENDS.forEach(l=>{if(l.req)LEG_REQ[l.en]=l.req});

  /* ---------- 1. où j'en suis ---------- */
  function whereAmI(){
    let ci=CHAPTERS.findIndex((c,i)=>c.steps.some((_,si)=>!steps.has(i+"-"+si)));
    if(ci<0)return`<div class="cg-card"><h3>📖 Où j'en suis</h3><p>🎉 Tu as fini toute l'histoire ! Place aux Limbes éternelles, aux légendaires et au 100 % du Médallium.</p></div>`;
    const c=CHAPTERS[ci];const si=c.steps.findIndex((_,i)=>!steps.has(ci+"-"+i));const done=c.steps.filter((_,i)=>steps.has(ci+"-"+i)).length;
    const nb=ci+1;const boss=BOSSES.find(b=>new RegExp("Chapitre "+nb+"\\b").test(b[1]));
    const story=REAL.filter(y=>new RegExp("chap\\. "+nb+"\\)").test(y.loc));
    return`<div class="cg-card cg-where"><h3>📖 Où j'en suis</h3>
      <div class="cg-chap">${esc(c.t)}</div>
      <div class="cg-bar"><i style="width:${Math.round(done/c.steps.length*100)}%"></i></div><div class="cg-small">${done} / ${c.steps.length} étapes de ce chapitre</div>
      <div class="cg-next"><b>👉 Prochaine étape :</b> ${esc(c.steps[si])}<button class="cg-btn" data-step="${ci}-${si}">✓ C'est fait</button></div>
      ${boss?`<details class="cg-det"><summary>👹 Boss du chapitre : <b>${esc(boss[0])}</b></summary><p>${esc(boss[2])}</p></details>`:""}
      ${c.tip?`<details class="cg-det"><summary>💡 Astuce du chapitre</summary><p>${esc(c.tip)}</p></details>`:""}
      ${story.length?`<p class="cg-small">📖 Yo-kai donnés par l'histoire dans ce chapitre : ${story.map(y=>(have(y)?"✅ ":"")+lk(y)).join(", ")}</p>`:""}</div>`}

  /* ---------- 2. je suis ici ---------- */
  function hereNow(){
    const list=REAL.filter(y=>!have(y)&&parts(y).some(p=>{const n=norm(p);if(!n.includes(st.z))return false;if(st.m==="jour"&&n.includes("(nuit)"))return false;if(st.m==="nuit"&&n.includes("(jour)"))return false;return true}));
    const foods={};list.forEach(y=>{if(y.food)foods[y.food]=(foods[y.food]||0)+1});
    return`<div class="cg-card"><h3>📍 Je suis ici</h3>
      <div class="cg-row"><select id="cgZ" class="c-in">${ZONES.map(([n,k])=>`<option value="${k}" ${k===st.z?"selected":""}>${n}</option>`).join("")}</select>
      <div class="cg-seg"><button class="cg-btn ${st.m==="jour"?"on":""}" data-m="jour">☀️ Jour</button><button class="cg-btn ${st.m==="nuit"?"on":""}" data-m="nuit">🌙 Nuit</button></div></div>
      ${!list.length?`<p>🎉 Il ne te manque aucun Yo-kai ici ${st.m==="nuit"?"la nuit":"le jour"} !</p>`:`
      <p><b>${list.length}</b> Yo-kai qu'il te manque peuvent apparaître ici ${st.m==="nuit"?"la nuit":"le jour"}. Utilise la loupe de ta montre près des arbres, buissons, distributeurs et voitures.</p>
      <div class="cg-foods">🍱 Emporte : ${Object.entries(foods).sort((a,b)=>b[1]-a[1]).map(([f,n])=>`<span>${FOODS[f]} ×${n}</span>`).join("")}</div>
      <div class="cg-grid">${list.map(y=>`<div class="cg-mini">${pic(y)}<b>${lk(y)}</b><small>${tr(y).icon} rang ${y.rank} · ${FOODS[y.food]||"—"}</small><small class="cg-where-txt">${esc(parts(y).filter(p=>norm(p).includes(st.z)).join(" ; "))}</small><button class="cg-btn cg-sm" data-own="${y.no}">🤝 Ami !</button></div>`).join("")}</div>`}</div>`}

  /* ---------- 3. je combats ---------- */
  function fight(){
    const q=norm(st.q.trim());
    let res=[];if(q.length>=2)res=YOKAI.filter(y=>norm(y.fr).includes(q)||norm(y.en).includes(q)).sort((a,b)=>(norm(a.fr).startsWith(q)?0:1)-(norm(b.fr).startsWith(q)?0:1)).slice(0,6);
    const bossHit=q.length>=2?BOSSES.filter(b=>norm(b[0]).includes(q)):[];
    const one=res.length===1||(res[0]&&norm(res[0].fr)===q)?res[0]:null;
    let body="";
    if(one){const y=one,t=tr(y);
      const evoFrom=EVOS.filter(e=>e[2]===y.en).map(e=>`${lk(byEn[e[0]]||{no:0,fr:e[0]})} au niveau ${e[1]}`);
      const evoTo=EVOS.filter(e=>e[0]===y.en).map(e=>`${lk(byEn[e[2]]||{no:0,fr:e[2]})} au niveau ${e[1]}`);
      const fus=FUSIONS.filter(f=>f.includes(y.en)).map(f=>`${frOf(f[0])} + ${frOf(f[1])} → <b>${frOf(f[2])}</b>`);
      const legs=Object.entries(LEG_REQ).filter(([,r])=>r.includes(y.en)).map(([l])=>frOf(l));
      const bt=BOSSES.find(b=>norm(b[0]).includes(norm(y.fr))||norm(b[0]).includes(norm(y.en)));
      body=`<div class="cg-fight" style="--tc:${t.color}"><div class="cg-fpic">${pic(y)}</div><div>
        <div class="cg-small">N°${String(y.no).padStart(3,"0")} · VO : ${esc(y.en)}</div><h3>${esc(y.fr)} ${have(y)?'<span class="cg-ok">✓ déjà ami</span>':""}</h3>
        ${y.t==="X"?"":`<div class="cg-food-big">🍱 Donne-lui : <b>${FOODS[y.food]||"—"}</b></div>`}
        <p>${t.icon} <b>${t.name}</b>${t.bonus?" — "+esc(t.bonus):""}${y.rank&&y.rank!=="-"?" · rang <b>"+y.rank+"</b>":""}</p>
        ${bt?`<p class="cg-boss">👹 <b>Comment le battre :</b> ${esc(bt[2])}</p>`:""}
        ${evoTo.length?`<p>🔼 Évolue en ${evoTo.join(", ")}</p>`:""}${evoFrom.length?`<p>🔽 Vient de ${evoFrom.join(", ")}</p>`:""}
        ${fus.length?`<p>🔮 Fusions : ${fus.join(" · ")}</p>`:""}
        ${legs.length?`<p>✨ Il ouvre un sceau du légendaire <b>${legs.join(", ")}</b> : ne le rate pas !</p>`:""}
        <p class="cg-small">📍 ${esc(y.loc)}</p>
        ${y.t!=="X"?`<button class="cg-btn ${have(y)?"":"on"}" data-own="${y.no}">${have(y)?"Retirer de mes amis":"🤝 Il est devenu mon ami !"}</button>`:""}</div></div>`}
    else if(res.length)body=`<div class="cg-choices">${res.map(y=>`<button class="cg-btn" data-pick="${esc(y.fr)}">${esc(y.fr)} <small>(${esc(y.en)})</small></button>`).join("")}</div>`;
    else if(bossHit.length)body=bossHit.map(b=>`<p class="cg-boss">👹 <b>${esc(b[0])}</b> (${esc(b[1])}) : ${esc(b[2])}</p>`).join("");
    else if(q.length>=2)body=`<p class="cg-small">Aucun Yo-kai trouvé. Essaie avec le début du nom.</p>`;
    return`<div class="cg-card cg-fightcard"><h3>⚔️ Je combats…</h3><p class="cg-small">Tape le nom du Yo-kai qui est en face de toi (en français ou en anglais) : tu vois tout de suite quoi lui donner pour qu'il devienne ton ami.</p>
      <input id="cgQ" class="c-in cg-q" placeholder="Ex. : Jibanyan, Woko, Komasan…" value="${esc(st.q)}" autocomplete="off"><div id="cgFightOut">${body}</div></div>`}

  /* ---------- 4. quelle pièce bingo-kai ---------- */
  function coins(){
    const C=[["rouge","🔴"],["jaune","🟡"],["orange","🟠"],["rose","🩷"],["verte","🟢"],["bleue","🔵"],["violette","🟣"],["bleu ciel","🩵"],["speciale","⭐"],["frisson","⚡"],["5 etoiles","🌟"]];
    const rows=C.map(([c,i])=>{const l=REAL.filter(y=>!have(y)&&norm(y.loc).includes("piece "+c)||(!have(y)&&c==="5 etoiles"&&norm(y.loc).includes("5 etoiles")));return[c,i,[...new Set(l)]]}).filter(r=>r[2].length).sort((a,b)=>b[2].length-a[2].length);
    const nice={speciale:"spéciale","5 etoiles":"5 étoiles"};
    return`<div class="cg-card"><h3>🎰 Quelle pièce Bingo-kai utiliser ?</h3>
      ${!rows.length?"<p>Plus aucun Yo-kai à gagner au Bingo-kai pour toi. 🎉</p>":`<p class="cg-small">Les pièces qui peuvent te donner le plus de Yo-kai qu'il te manque :</p>
      ${rows.slice(0,5).map(([c,i,l],k)=>`<details class="cg-det" ${k===0?"open":""}><summary>${i} Pièce <b>${nice[c]||c}</b> : ${l.length} Yo-kai qu'il te manque</summary><p>${l.map(lk).join(", ")}</p></details>`).join("")}`}</div>`}

  /* ---------- 5. presque fini ---------- */
  function almost(){
    const L=Object.entries(LEG_REQ).map(([l,r])=>{const ys=r.map(n=>byEn[n]).filter(Boolean);return[byEn[l],ys,ys.filter(have).length]}).filter(x=>x[0]&&!have(x[0])).sort((a,b)=>(b[2]/b[1].length)-(a[2]/a[1].length));
    return`<div class="cg-card"><h3>✨ Sceaux légendaires</h3>
      ${!L.length?"<p>Tu as tous les légendaires ! 🎉</p>":L.map(([lg,ys,n])=>`<div class="cg-leg"><b>${n===ys.length?"🔓":"🔒"} ${esc(lg.fr)}</b> <span class="cg-small">${n} / ${ys.length} sceaux</span>
      <div class="cg-bar"><i style="width:${Math.round(n/ys.length*100)}%"></i></div>
      ${n===ys.length?`<p>Tous les sceaux sont ouverts : va le voir, il t'attend ! (${esc(lg.loc)})</p>`:`<p class="cg-small">Il te manque : ${ys.filter(y=>!have(y)).map(lk).join(", ")}</p>`}</div>`).join("")}</div>`}

  function render(){
    sec.innerHTML=`<div class="cg-head"><h2>🎮 Compagnon de jeu</h2><p>Garde cette page ouverte à côté de ta console : elle te dit quoi faire, où chercher et comment devenir ami avec le Yo-kai en face de toi.</p></div>
      <div class="cg-cols"><div>${fight()}${hereNow()}</div><div>${whereAmI()}${coins()}${almost()}</div></div>`;
    const q=$("#cgQ");q.addEventListener("input",()=>{st.q=q.value;save();$("#cgFightOut").outerHTML=new DOMParser().parseFromString(fight(),"text/html").querySelector("#cgFightOut").outerHTML});
    $("#cgZ").addEventListener("change",e=>{st.z=e.target.value;save();render()});
  }
  sec.addEventListener("click",e=>{
    const m=e.target.closest("[data-m]");if(m){st.m=m.dataset.m;save();render();return}
    const p=e.target.closest("[data-pick]");if(p){st.q=p.dataset.pick;save();render();$("#cgQ")?.focus();return}
    const o=e.target.closest("[data-own]");if(o){toggleOwned(+o.dataset.own);render();return}
    const s=e.target.closest("[data-step]");if(s){steps.add(s.dataset.step);saveSteps();updateProgress();try{renderChapters()}catch(_){}render()}});
  const prevOpen=openTab;openTab=function(id){prevOpen.apply(this,arguments);if(id==="compagnon"){render();setTimeout(()=>$("#cgQ")?.focus({preventScroll:true}),50)}};
  const prevToggle=toggleOwned;toggleOwned=function(){prevToggle.apply(this,arguments);if(sec.classList.contains("active"))render()};
})();

/* =================================================================
   AJOUT 26 : LE TALENT DE CHAQUE YO-KAI
   - le talent (et ce qu'il fait) dans chaque fiche, chaque carte du
     Médallium, le livre du Médallium et le Compagnon de jeu
   - un nouvel onglet ⭐ Talents : les 90 talents et tous leurs Yo-kai
   Source : Mt. Wildwood (noms anglais officiels). Les noms français
   sont traduits de l'anglais.
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const TALENTS={"Adrenaline": ["Adrénaline", "Sa puissance augmente chaque fois qu'il met un ennemi K.O."], "Alpha": ["Alpha", "Si un Yo-kai « Oméga » est à côté de lui, son Esprit augmente."], "Annoyance": ["Agacement", "Il peut attaquer un allié."], "Bladed Body": ["Corps tranchant", "Blesse les ennemis qui l'attaquent."], "Blazing Spirit": ["Esprit ardent", "Sa puissance augmente quand un allié est mis K.O."], "Blessed Body": ["Corps béni", "Quand il est mis K.O., le Yo-kai devant lui récupère des PV."], "Blocker": ["Bloqueur", "Se met en garde quand il passe à l'avant."], "Bronze Guard": ["Garde de bronze", "Réduit les dégâts de Terre et de Vent."], "Brother's Vow": ["Serment fraternel", "Bonus de stats pour les Yo-kai voisins qui ont le même talent."], "Careless": ["Négligence", "Rend un ennemi négligent et baisse sa Défense."], "Caring": ["Bienveillance", "Soigne peu à peu les PV des Yo-kai voisins."], "Courageous Spirit": ["Esprit courageux", "Sa puissance augmente quand un allié est mis K.O."], "Cursed Skin": ["Peau maudite", "Toutes ses stats augmentent quand un ennemi l'envoûte."], "Death Sphere": ["Sphère de mort", "Les techniques de soin sont moins efficaces."], "Dodge": ["Esquive", "Ne subit aucun dégât des Âmultimes."], "Dragon Force": ["Force du dragon", "Sa puissance augmente quand il est en danger."], "Endurance": ["Endurance", "Survit une fois à un coup fatal avec 1 PV."], "Equipment Forbidden!": ["Équipement interdit !", "Annule les effets des équipements de tous les Yo-kai."], "Extreme Critical": ["Critique extrême", "Ses coups critiques font de très gros dégâts."], "Eyesight A": ["Vue perçante", "Ne rate jamais ses attaques."], "Fire Play": ["Jeu de feu", "Augmente les dégâts de ses attaques de Feu."], "Fire Watchout": ["Gare au feu", "Réduit les dégâts de Feu."], "Forgot to Guard": ["Garde oubliée", "Aucun Yo-kai ne se met en garde pendant le combat."], "Gambler": ["Joueur", "Donne et reçoit souvent des coups critiques."], "Gassy Sphere": ["Sphère gazeuse", "Baisse la précision des ennemis."], "Glossy Skin": ["Peau lisse", "Ne subit jamais de coups critiques."], "Gold Guard": ["Garde d'or", "Réduit les dégâts de Foudre et d'Eau."], "Good Fortune": ["Bonne fortune", "Rapporte plus d'argent à la fin du combat."], "Greed": ["Avidité", "Les ennemis laissent plus souvent tomber des objets."], "Grip on You": ["Bonne prise", "Absorbe plus de PV."], "Guard Break": ["Brise-garde", "Ignore la garde de l'ennemi quand il attaque."], "Hanging In": ["Tenace", "Insensible aux mauvais envoûtements des ennemis."], "Hard Worker": ["Travailleur", "Gagne plus de points d'expérience."], "Insecure": ["Anxieux", "Donne et reçoit souvent des coups critiques."], "Insulator": ["Isolant", "Réduit les dégâts de Foudre."], "Intimidation": ["Intimidation", "Aucun Yo-kai ne paresse."], "Jar Guard": ["Garde-jarre", "A énormément de chances de se mettre en garde."], "Light Speed": ["Vitesse lumière", "A beaucoup de chances de faire des coups critiques."], "Lightning Play": ["Jeu de foudre", "Augmente les dégâts de ses attaques de Foudre."], "Linked Together": ["Liens précieux", "Bonus de stats pour les Yo-kai voisins qui ont le même talent."], "Loiterer": ["Flâneur", "Récupère des PV quand il paresse."], "Long Lasting": ["Longue durée", "Les bons envoûtements durent plus longtemps."], "Matchless Shell": ["Coquille sans égale", "Ne peut pas être envoûté par les ennemis."], "Mine": ["C'est à moi", "Prend pour lui les bons envoûtements de ses alliés."], "Miraculous Scales": ["Écailles miracle", "Ne peut pas être envoûté par les ennemis."], "Mirror Body": ["Corps miroir", "Renvoie à l'ennemi la moitié des dégâts des techniques."], "Modest": ["Modeste", "Les ennemis l'attaquent rarement."], "Moist Skin": ["Peau humide", "Réduit les dégâts d'Eau."], "Mutt's Paradise": ["Paradis des toutous", "Bonus de stats pour les Yo-kai voisins qui ont le même talent."], "Oldness Zone": ["Zone de vieillesse", "Aucun Yo-kai ne peut esquiver."], "Omega": ["Oméga", "Si un Yo-kai « Alpha » est à côté de lui, sa Force augmente."], "Optimism Power": ["Force de l'optimisme", "Soigne peu à peu les PV des Yo-kai voisins."], "Penetrate": ["Pénétration", "Inflige toujours des dégâts élémentaires."], "Pompadour": ["Banane", "Esquive les attaques de coup de tête des ennemis."], "Popularity": ["Popularité", "Plus d'ennemis veulent devenir tes amis."], "Prayer": ["Prière", "Soigne peu à peu les PV des Yo-kai voisins."], "Prediction": ["Prédiction", "Baisse la précision des ennemis."], "Revenge": ["Vengeance", "Renvoie une partie des dégâts à l'ennemi."], "Secrecy": ["Discrétion", "N'est jamais pris pour cible par les attaques."], "Sense of Smell": ["Flair", "Ne rate jamais ses attaques."], "Shark Skin": ["Peau de requin", "Blesse les ennemis qui l'attaquent."], "Shining Spirit": ["Esprit brillant", "Sa puissance augmente quand un allié est mis K.O."], "Silver Guard": ["Garde d'argent", "Réduit les dégâts de Feu et de Glace."], "Skilled Loafer": ["Pro de la flemme", "Récupère des PV quand il paresse."], "Snitch": ["Chapardeur", "Absorbe les PV de l'ennemi avec ses attaques normales."], "Snow Play": ["Jeu de neige", "Augmente les dégâts de ses attaques de Glace."], "Soft Skin": ["Peau douce", "Sa Défense augmente quand il subit un coup critique."], "Soothing Rhythm": ["Rythme apaisant", "Tous les ennemis ont tendance à paresser."], "Spiky Guard": ["Garde piquante", "Blesse l'ennemi pendant qu'il se met en garde."], "Spirit Guard": ["Garde spirituelle", "Aucun dégât de point faible élémentaire quand il se met en garde."], "Starver": ["Affameur", "Double l'effet de la nourriture sur les alliés."], "Stealing": ["Vol", "Rapporte plus d'argent à la fin du combat."], "Stiff Skin": ["Peau dure", "Réduit les dégâts de Glace."], "Strict": ["Strict", "Tous les alliés paressent moins."], "Summon": ["Appel", "Fait apparaître les feux follets plus souvent."], "Suspicion": ["Méfiance", "Il peut attaquer un allié."], "Sword Hunting": ["Chasse au sabre", "Sa puissance augmente chaque fois qu'il met un ennemi K.O."], "The Stand": ["Résistance", "Garde 1 PV après un coup fatal, une seule fois."], "Too Afraid": ["Trop peureux", "Paresse très souvent."], "Too Serious": ["Trop sérieux", "Ne paresse jamais."], "Ultimate Dark": ["Ténèbres ultimes", "Ses envoûtements réussissent toujours."], "Unpopularity": ["Impopularité", "Les ennemis deviennent moins facilement tes amis."], "Vampiric": ["Vampirisme", "Absorbe les PV de l'ennemi avec ses attaques normales."], "Venocharge": ["Venocharge", "Sa jauge d'âme se remplit plus vite."], "Water Play": ["Jeu d'eau", "Augmente les dégâts de ses attaques d'Eau."], "Waterproof": ["Imperméable", "Réduit les dégâts d'Eau."], "Wavy Body": ["Corps ondulant", "Esquive très bien les attaques."], "Wind Play": ["Jeu de vent", "Augmente les dégâts de ses attaques de Vent."], "Windshield": ["Pare-vent", "Réduit les dégâts de Vent."], "Platinum Guard": ["Garde de platine", "Réduit les dégâts d'Eau, de Glace et de Vent."]};
  const TALENT_OF={"Jibanyan": "Adrenaline", "Komane": "Alpha", "Komasan": "Alpha", "Zerberker": "Annoyance", "Slacka-slash": "Bladed Body", "Cutta-nah-nah": "Bladed Body", "Cutta-nah": "Bladed Body", "Komashura": "Blazing Spirit", "Blazion": "Blazing Spirit", "Swosh": "Blessed Body", "Grainpa": "Blessed Body", "Walldin": "Blocker", "Robonyan": "Blocker", "Impass": "Blocker", "Noway": "Blocker", "Castelius III": "Bronze Guard", "Alloo": "Brother's Vow", "Illoo": "Brother's Vow", "Elloo": "Brother's Vow", "Sir Berus": "Mutt's Paradise", "Tanbo": "Careless", "Undy": "Careless", "Pandle": "Careless", "Elder Bloom": "Caring", "Skranny": "Caring", "Tattlecast": "Caring", "Ol' Saint Trick": "Caring", "Happierre": "Caring", "Tattletell": "Caring", "Quaken": "Courageous Spirit", "Damona": "Cursed Skin", "Neighfarious": "Cursed Skin", "Snee": "Cursed Skin", "Dismarelda": "Cursed Skin", "Nird": "Death Sphere", "Confuze": "Dodge", "Daiz": "Dodge", "Azure Dragon": "Dragon Force", "Dragon Lord": "Dragon Force", "Fidgephant": "Endurance", "Touphant": "Endurance", "Slitheref": "Equipment Forbidden!", "Shogunyan": "Extreme Critical", "Gilgaros": "Extreme Critical", "Count Cavity": "Extreme Critical", "Agon": "Extreme Critical", "Payn": "Extreme Critical", "Ake": "Extreme Critical", "Gargaros": "Extreme Critical", "Ogralus": "Extreme Critical", "Orcanos": "Extreme Critical", "Singcada": "Eyesight A", "Flengu": "Fire Play", "Tunatic": "Fire Play", "Swelterrier": "Fire Watchout", "Copperled": "Fire Watchout", "Wazzat": "Forgot to Guard", "Rollen": "Gambler", "Dubbles": "Gambler", "Chansin": "Gambler", "Cheeksqueek": "Gassy Sphere", "Darumacho": "Glossy Skin", "Goruma": "Glossy Skin", "Rockabelly": "Glossy Skin", "Dulluma": "Glossy Skin", "Peckpocket": "Glossy Skin", "Goldenyan": "Gold Guard", "Castelius I": "Gold Guard", "Gush": "Good Fortune", "Bloominoko": "Good Fortune", "Whapir": "Good Fortune", "Noko": "Good Fortune", "Cynake": "Greed", "Wantston": "Greed", "Sandi": "Grip on You", "Baku": "Grip on You", "Hornaplenty": "Guard Break", "Rhinormous": "Guard Break", "Sushiyama": "Guard Break", "Rhinoggin": "Guard Break", "Skelebella": "Hanging In", "Negasus": "Hanging In", "Compunzer": "Hanging In", "Lamedian": "Hanging In", "Espy": "Hanging In", "Infour": "Hanging In", "Blips": "Hanging In", "Rattelle": "Hanging In", "Lafalotta": "Hanging In", "Dazzabel": "Hanging In", "Draggie": "Hard Worker", "Reversette": "Insecure", "Insomni": "Insecure", "Reversa": "Insecure", "Dromp": "Insulator", "Cruncha": "Intimidation", "Uncle Infinite": "Intimidation", "Beetall": "Intimidation", "Beelzebold": "Intimidation", "Croonger": "Jar Guard", "Urnaconda": "Jar Guard", "Heheheel": "Jar Guard", "Gleam": "Light Speed", "Sheen": "Light Speed", "Signiton": "Lightning Play", "Signibble": "Lightning Play", "Dianyan": "Linked Together", "Sapphinyan": "Linked Together", "Emenyan": "Linked Together", "Rubinyan": "Linked Together", "Topanyan": "Linked Together", "Chummer": "Loiterer", "Statiking": "Long Lasting", "Almi": "Matchless Shell", "Spenp": "Matchless Shell", "Greesel": "Mine", "Peppillon": "Miraculous Scales", "Betterfly": "Miraculous Scales", "Enerfly": "Miraculous Scales", "Enefly": "Miraculous Scales", "Mircle": "Mirror Body", "Mirapo": "Mirror Body", "Cadable": "Modest", "Cadin": "Modest", "Drizzle": "Moist Skin", "Droplette": "Moist Skin", "Multimutt": "Mutt's Paradise", "Manjimutt": "Mutt's Paradise", "Eterna": "Oldness Zone", "Everfore": "Oldness Zone", "Grumples": "Oldness Zone", "Komiger": "Omega", "Komajiro": "Omega", "Chippa": "Optimism Power", "Skreek": "Penetrate", "Supyo": "Penetrate", "Chilhuahua": "Penetrate", "Appak": "Penetrate", "Ol' Fortune": "Penetrate", "Pupsicle": "Penetrate", "Baddinyan": "Pompadour", "Dandoodle": "Popularity", "Casanuva": "Popularity", "Pinkipoo": "Popularity", "Shmoopie": "Popularity", "Cupistol": "Popularity", "Auntie Heart": "Prayer", "Mama Aura": "Prayer", "Dummkap": "Prediction", "Bruff": "Revenge", "Badude": "Revenge", "Roughraff": "Revenge", "Shadow Venoct": "Secrecy", "Nul": "Secrecy", "Blandon": "Secrecy", "Dimmy": "Secrecy", "Frostail": "Sense of Smell", "Kyubi": "Sense of Smell", "Cuttincheez": "Sense of Smell", "Shrook": "Shark Skin", "Siro": "Shining Spirit", "Castelius II": "Silver Guard", "Bananose": "Skilled Loafer", "Nagatha": "Skilled Loafer", "Babblong": "Skilled Loafer", "Walkappa": "Skilled Loafer", "Chatalie": "Skilled Loafer", "Grubsnitch": "Snitch", "Blizzaria": "Snow Play", "Frostina": "Snow Play", "Duchoo": "Snow Play", "Mochismo": "Soft Skin", "Minochi": "Soft Skin", "Q'wit": "Soothing Rhythm", "N'more": "Soothing Rhythm", "D'wanna": "Soothing Rhythm", "Thornyan": "Spiky Guard", "Hurchin": "Spiky Guard", "Coughkoff": "Spiky Guard", "Corptain": "Spirit Guard", "Reuknight": "Spirit Guard", "Helmsman": "Spirit Guard", "Armsman": "Spirit Guard", "Hungorge": "Starver", "Hungramps": "Starver", "Lodo": "Stealing", "Alhail": "Stiff Skin", "Slush": "Stiff Skin", "Papa Bolt": "Strict", "Pandanoko": "Summon", "Contrarioni": "Suspicion", "Suspicioni": "Suspicion", "Tantroni": "Suspicion", "Snartle": "Sword Hunting", "Benkei": "Sword Hunting", "B3-NK1": "Sword Hunting", "Kapunki": "The Stand", "Lava Lord": "The Stand", "Mad Mountain": "The Stand", "Blowkade": "The Stand", "Ledballoon": "The Stand", "Timidevil": "Too Afraid", "Beetler": "Too Serious", "Awevil": "Ultimate Dark", "Pookivil": "Unpopularity", "Casanono": "Unpopularity", "Scritchy": "Vampiric", "Belfree": "Vampiric", "Abodabat": "Vampiric", "Moskevil": "Vampiric", "Hidabat": "Vampiric", "Negatibuzz": "Vampiric", "Venoct": "Venocharge", "Snotsolong": "Water Play", "Rageon": "Waterproof", "Fishpicable": "Waterproof", "Rhyth": "Wavy Body", "Wiglin": "Wavy Body", "Steppa": "Wavy Body", "Tengu": "Wind Play", "Flumpy": "Wind Play", "Buhu": "Wind Play", "Tengloom": "Windshield", "Mynimo": "Windshield", "Leadoni": "Windshield", "Castelius Max": "Platinum Guard"};
  const tal=y=>y&&TALENT_OF[y.en]?[TALENT_OF[y.en],...TALENTS[TALENT_OF[y.en]]]:null;
  const box=y=>{const t=tal(y);if(!t)return null;const b=el("div","tal-box");b.dataset.tal="1";
    b.innerHTML=`<span class="tal-ic">⭐</span><div><div class="tal-lbl">Talent</div><b>${esc(t[1])}</b> <span class="tal-vo">(VO : ${esc(t[0])})</span><div class="tal-d">${esc(t[2])}</div></div>`;return b};
  window.talentOf=tal;

  /* fiche du Yo-kai */
  const oldOpen=openYokai;openYokai=function(y){oldOpen.apply(this,arguments);const mc=$("#modalContent");if(!mc||mc.querySelector("[data-tal]"))return;const b=box(y);if(!b)return;
    const h=mc.querySelector("h2,h3");(h?.parentNode===mc?h:mc.firstElementChild||mc).after?.(b)||mc.append(b)};
  /* cartes du Médallium */
  const oldCard=yokaiCard;yokaiCard=function(y){const c=oldCard.apply(this,arguments);const t=tal(y);
    if(t&&!c.querySelector(".tal-chip")){const s=el("div","tal-chip",`⭐ ${esc(t[1])}`);s.title=t[2];(c.querySelector(".tags")||c.querySelector("h4"))?.after(s)}return c};
  /* livre du Médallium et Compagnon de jeu : on ajoute le talent dans l'encadré du Yo-kai */
  const numIn=n=>{const m=(n.querySelector(".gm-no,.cg-small")?.textContent||"").match(/N°(\d+)/);return m?YOKAI.find(y=>y.no==+m[1]):null};
  const inject=root=>{root.querySelectorAll?.(".gm-info,.cg-fight").forEach(n=>{if(n.querySelector("[data-tal]"))return;
    if(n.classList.contains("gm-info")&&n.querySelector(".gm-q"))return;// Yo-kai pas encore ami : on garde la surprise
    const y=numIn(n);const b=y&&box(y);if(!b)return;const h=n.querySelector("h3");h?h.after(b):n.append(b)})};
  new MutationObserver(ms=>{let go=false;ms.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1)go=true}));if(go)inject(document)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- onglet ⭐ Talents ---------- */
  const bar=$("#tabs"),main=document.querySelector("main");
  if(!$("#talents")){const b=el("button","","⭐ Talents");b.dataset.tab="talents";bar.append(b);const s=el("section","panel");s.id="talents";main.append(s)}
  const CATS=[["Tous",null],["💚 Soins",/recover|hp of adjacent|absorb/i],["🛡️ Défense",/reduces|guard|never takes|survives|keeps 1 hp|does not get|immune|dodges|no damage|not become the target|defense/i],
    ["⚔️ Attaque",/power rises|critical|increases .* attack|never misses|ignores|always deals|stat boost|all stats rise|str rises|spr rises|damages/i],["🌀 Envoûtements",/inspirit/i],["🎁 Bonus",/money|experience|drop items|befriend|wisps|food|soul meter/i],["😴 Flemme",/loaf/i]];
  const ART=y=>"https://files.mtwildwood.net/img/art/128/yww_"+y.en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".png";
  function render(){const p=$("#talents");const st=store.get("ykw1_tal",{q:"",c:0,mine:false});
    p.innerHTML=`<h2>⭐ Les talents des Yo-kai</h2><p class="tal-lead">Chaque Yo-kai a un talent : un pouvoir qui marche tout seul pendant les combats. Choisis bien tes Yo-kai pour que leurs talents s'aident entre eux !</p>
      <div class="tal-bar"><input id="talQ" class="c-in" placeholder="🔎 Chercher un talent ou un Yo-kai…" value="${esc(st.q)}">
      <div class="tal-cats">${CATS.map(([n],i)=>`<button class="chip ${i===st.c?"on":""}" data-c="${i}">${n}</button>`).join("")}</div>
      <label class="tal-chk"><input type="checkbox" id="talMine" ${st.mine?"checked":""}> Seulement les talents de mes amis</label></div>
      <p class="tal-note">ℹ️ Les noms anglais (VO) sont les noms officiels. Les noms français sont traduits de l'anglais : ils peuvent être un peu différents dans ton jeu.</p><div id="talList" class="tal-list"></div>`;
    const draw=()=>{const q=norm(st.q.trim());const re=CATS[st.c][1];
      const groups=Object.entries(TALENTS).map(([en,[fr,d]])=>[en,fr,d,YOKAI.filter(y=>TALENT_OF[y.en]===en)]).filter(([en,fr,d,ys])=>ys.length&&(!re||re.test(en+" "+translateBack(d)))&&(!st.mine||ys.some(y=>owned.has(y.no)))
        &&(!q||norm(fr+" "+en+" "+d).includes(q)||ys.some(y=>norm(y.fr+" "+y.en).includes(q)))).sort((a,b)=>a[1].localeCompare(b[1],"fr"));
      $("#talList").innerHTML=groups.length?groups.map(([en,fr,d,ys])=>`<div class="tal-card"><h3>⭐ ${esc(fr)} <span class="tal-vo">VO : ${esc(en)}</span></h3><p>${esc(d)}</p>
        <div class="tal-yks">${ys.map(y=>`<span class="tal-yk lnk ${owned.has(y.no)?"have":""}" data-no="${y.no}"><span class="tal-pic"><img class="yk-img" data-no="${y.no}" src="${ART(y)}" alt="" loading="lazy"></span>${esc(y.fr)}${owned.has(y.no)?" ✓":""}</span>`).join("")}</div></div>`).join("")
        :`<p class="tal-empty">Aucun talent ne correspond.</p>`};
    $("#talQ").addEventListener("input",e=>{st.q=e.target.value;store.set("ykw1_tal",st);draw()});
    p.querySelectorAll("[data-c]").forEach(b=>b.addEventListener("click",()=>{st.c=+b.dataset.c;store.set("ykw1_tal",st);render()}));
    $("#talMine").addEventListener("change",e=>{st.mine=e.target.checked;store.set("ykw1_tal",st);draw()});draw()}
  /* pour classer, on se sert aussi des mots de la description française */
  const translateBack=d=>d.replace(/récupère|soigne|absorbe/gi,"recover hp of adjacent absorb").replace(/réduit|garde|jamais de coups critiques|survit|garde 1 PV|ne peut pas être envoûté|insensible|esquive|aucun dégât|jamais pris pour cible|défense/gi,"reduces guard defense")
    .replace(/puissance augmente|critique|augmente les dégâts|ne rate jamais|ignore|toujours des dégâts|bonus de stats|stats augmentent|blesse/gi,"power rises critical").replace(/envoûte/gi,"inspirit").replace(/argent|expérience|objets|amis|feux follets|nourriture|jauge/gi,"money").replace(/paresse/gi,"loaf");
  const prevOpen=openTab;openTab=function(id){prevOpen.apply(this,arguments);if(id==="talents")render()};
  if($("#talents").classList.contains("active"))render();
  try{renderYokai()}catch(_){}
})();

/* =================================================================
   AJOUT 27 : ON RETIRE L'ONGLET « 📖 Le vrai Médallium »
   (le livre reste disponible dans 📒 Médallium → bouton 📖 Vue jeu)
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  document.querySelectorAll('[data-tab="vraimed"]').forEach(b=>b.remove());
  const sec=$("#vraimed");if(sec){sec.classList.remove("active");sec.style.display="none"}
  const prev=openTab;openTab=function(id){if(id==="vraimed")id="medallium";return prev.call(this,id)};
  if(/vraimed/.test(location.hash)||!document.querySelector(".panel.active")||sec?.classList.contains("active"))openTab(/vraimed/.test(location.hash)?"medallium":(document.querySelector(".panel.active")?.id||"accueil"));
})();

/* =================================================================
   AJOUT 28 : LE SITE RÉORGANISÉ
   - les ~90 onglets sont rangés dans 8 grandes rubriques
   - une barre de rubriques en haut, et en dessous seulement les onglets
     de la rubrique choisie
   - les boutons d'options (mode sombre, taille du texte…) sont rangés
     dans un bouton ⚙️ Options
   (à coller tout à la fin de script.js)
================================================================= */
(function(){
  const CATS=[
    ["home","🏠 Accueil",["accueil","compagnon","planning","assistant","plan","liens"]],
    ["jeu","📖 Histoire",["bases","soluce","histoire","astuces","guides","lexique","faq","persos","mecaniques","rangs"]],
    ["yokai","📒 Yo-kai",["medallium","talents","tribus","familles","fusions","planif","legendaires","index","noms","avancee","compare","obtention","pasnature","faciles","mur","attaques","statscachees","calcexp","calcami","caracteres","chiffres","savais"]],
    ["combat","⚔️ Combats",["boss","bossfiches","limbes","equipes","monequipe"]],
    ["monde","🗺️ Explorer",["lieux","carte","sortie","bingo","bingochiffres","quetes","requetes","quotidien","auberge","bestioles","codes","calendrier"]],
    ["objets","🎒 Objets",["objets","tousobjets","magasins","courses"]],
    ["collec","⭐ Collection",["chasse","checklist","stats","exemplaires","chrono","carnet","medailles","collections","dossiers","graphiques","objectifs","sessions","activite","galerie","listes","classement","estim","diapo","rappels"]],
    ["moi","🪪 Moi",["profil","profils","diplome","resume","amis","export","donnees","imprimer","cartes"]]];
  const tabs=$("#tabs");if(!tabs||$("#catBar"))return;
  const catOf=id=>(CATS.find(c=>c[2].includes(id))||["autres"])[0];
  /* les onglets qui ne sont dans aucune rubrique vont dans « Autres » */
  const extra=[...tabs.querySelectorAll("button[data-tab]")].map(b=>b.dataset.tab).filter(id=>catOf(id)==="autres");
  if(extra.length)CATS.push(["autres","🧰 Autres",extra]);
  /* range les boutons dans l'ordre des rubriques */
  CATS.forEach(([k,,ids])=>ids.forEach(id=>{const b=tabs.querySelector(`button[data-tab="${id}"]`);if(b){b.dataset.cat=k;tabs.append(b)}}));

  const wrap=el("div","nav-wrap");tabs.before(wrap);
  const bar=el("div","cat-bar");bar.id="catBar";
  CATS.forEach(([k,label,ids])=>{if(!ids.some(id=>tabs.querySelector(`button[data-tab="${id}"]`)))return;
    const b=el("button","cat-btn",`${label}<i>${ids.filter(id=>tabs.querySelector(`button[data-tab="${id}"]`)).length}</i>`);b.dataset.cat=k;bar.append(b)});
  const opt=el("button","cat-btn cat-opt","⚙️");opt.title="Options (mode sombre, taille du texte, profil…)";
  const row=el("div","cat-row");row.append(bar,opt);wrap.append(row,tabs);

  const last=store.get("ykw1_catlast",{});
  let cur=null;
  const showCat=k=>{cur=k;bar.querySelectorAll(".cat-btn[data-cat]").forEach(b=>b.classList.toggle("on",b.dataset.cat===k));
    tabs.querySelectorAll("button[data-tab]").forEach(b=>b.classList.toggle("cat-hide",b.dataset.cat!==k));tabs.scrollLeft=0;bar.querySelector(".cat-btn.on")?.scrollIntoView({block:"nearest",inline:"nearest"})};
  bar.addEventListener("click",e=>{const b=e.target.closest(".cat-btn[data-cat]");if(!b)return;const k=b.dataset.cat;
    const ids=CATS.find(c=>c[0]===k)[2].filter(id=>$("#"+id));const go=ids.includes(last[k])?last[k]:ids[0];showCat(k);if(go)openTab(go)});

  /* options rangées dans un panneau qu'on ouvre/ferme */
  const tb=document.querySelector(".toolbar");
  const setOpt=v=>{tb?.classList.toggle("opt-closed",!v);opt.classList.toggle("on",v);store.set("ykw1_optopen",v)};
  opt.onclick=()=>setOpt(tb?.classList.contains("opt-closed"));
  setOpt(store.get("ykw1_optopen",false));
  /* la recherche générale reste toujours visible */
  const gs=document.querySelector(".gsearch");if(gs){gs.classList.add("cat-search");row.append(gs)}

  const prev=openTab;openTab=function(id){const r=prev.apply(this,arguments);const k=catOf(id);if(k!=="autres"||extra.includes(id)){showCat(k==="autres"?"autres":k);last[k]=id;store.set("ykw1_catlast",last)}return r};
  const act=document.querySelector(".panel.active")?.id||"accueil";showCat(catOf(act));
})();

/* =================================================================
   AJOUT 29 : COMPTES DU SITE (GOOGLE / GMAIL OU E-MAIL + MOT DE PASSE)
   - bouton « Se connecter » en haut du site
   - se connecter avec Google, ou créer un compte avec un pseudo, un e-mail
     et un mot de passe (+ « mot de passe oublié »)
   - ta progression (Yo-kai amis, soluce, notes, listes…) est sauvegardée
     en ligne : tu la retrouves sur n'importe quel ordinateur ou téléphone
   ⚠️ Il faut d'abord remplir FIREBASE_CONFIG juste en dessous
      (les étapes sont expliquées dans le guide, bouton 🔐 → « Comment l'activer »)
   (à coller tout à la fin de script.js)
================================================================= */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCDu999VdsmX4RLH4aYPe7EyqqZdBjzGGQ",
  authDomain: "guide-yo-kai-watch.firebaseapp.com",
  projectId: "guide-yo-kai-watch",
  storageBucket: "guide-yo-kai-watch.firebasestorage.app",
  messagingSenderId: "1042705765460",
  appId: "1:1042705765460:web:eed91520a0df1ffeb809c1"
};
(function(){
  const READY=!/COLLE-ICI/.test(JSON.stringify(FIREBASE_CONFIG));
  const V="10.12.2",CDN=`https://www.gstatic.com/firebasejs/${V}/`;
  const SKIP=["ykw1_gallery","ykw1_cloud_last"];// la galerie de photos est trop lourde pour être envoyée
  const row=document.querySelector(".cat-row")||document.querySelector(".toolbar")||document.body;
  const btn=el("button","acc-btn","🔐 Se connecter");btn.title="Se connecter ou créer un compte pour sauvegarder ta progression en ligne";
  const search=row.querySelector(".cat-search");search?row.insertBefore(btn,search):row.append(btn);
  const menu=el("div","acc-menu");document.body.append(menu);
  let user=null,db=null,timer=null,lastSent="",state="off";

  /* ---------- petite fenêtre ---------- */
  const dlg=(html,buttons)=>new Promise(res=>{const ov=el("div","acc-ov");const b=el("div","acc-dlg",html);const f=el("div","acc-dlg-btns");
    buttons.forEach(([t,v,cls])=>{const x=el("button","acc-dbtn "+(cls||""),t);x.onclick=()=>{ov.remove();res(v)};f.append(x)});b.append(f);ov.append(b);
    ov.onclick=e=>{if(e.target===ov){ov.remove();res(null)}};document.body.append(ov)});
  const HELP=`<h3>🔐 Activer la connexion Google</h3>
    <p>Pour que la connexion marche, ton site a besoin d'un projet <b>Firebase</b> (gratuit, de Google). C'est à faire une seule fois :</p>
    <ol>
      <li>Va sur <b>console.firebase.google.com</b> et connecte-toi avec ton compte Gmail. Crée un projet (ou réutilise celui que tu as déjà).</li>
      <li>Menu <b>Authentication</b> → <b>Commencer</b> → onglet <b>Sign-in method</b> → active <b>Google</b>, puis active aussi <b>Adresse e-mail/Mot de passe</b> (pour les comptes créés sur le site).</li>
      <li>Toujours dans Authentication → <b>Settings</b> → <b>Domaines autorisés</b> : ajoute l'adresse où tu ouvres ton guide (par exemple <code>produ7.github.io</code>).</li>
      <li>Menu <b>Firestore Database</b> → <b>Créer une base de données</b>. Puis onglet <b>Règles</b>, remplace tout par :<pre>rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /yokai_guide/{uid} {
      allow read, write: if request.auth != null
        && request.auth.uid == uid;
    }
  }
}</pre>et clique sur <b>Publier</b>.</li>
      <li>Roue ⚙️ → <b>Paramètres du projet</b> → en bas, ajoute une <b>application Web</b> (&lt;/&gt;). Firebase te montre un bloc <code>firebaseConfig</code>.</li>
      <li>Copie ses 6 valeurs dans <code>FIREBASE_CONFIG</code>, au début de l'ajout 29 dans <code>script.js</code>, à la place des <code>COLLE-ICI</code>. Clique sur <b>Save</b>.</li>
    </ol>
    <p class="acc-small">💡 L'aperçu de CodePen change souvent d'adresse, donc Google peut y refuser la connexion. Ça marche à coup sûr quand le site est en ligne sur GitHub Pages.</p>`;

  /* ---------- données locales ---------- */
  const collect=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ykw1/.test(k)&&!SKIP.includes(k))o[k]=localStorage.getItem(k)}return o};
  const apply=o=>{Object.keys(collect()).forEach(k=>localStorage.removeItem(k));Object.entries(o).forEach(([k,v])=>localStorage.setItem(k,v))};
  const count=o=>{try{return JSON.parse(o["ykw1_owned"]||"[]").length}catch(e){return 0}};

  /* ---------- état du bouton ---------- */
  const paint=()=>{if(!user){btn.innerHTML="🔐 Se connecter";btn.classList.remove("on");return}
    const ic={ok:"☁️✓",send:"⏳",err:"⚠️",off:"☁️"}[state]||"☁️";
    btn.innerHTML=`${user.photoURL?`<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`:"👤"}<span>${esc((user.displayName||user.email||"").split(" ")[0])}</span><b>${ic}</b>`;btn.classList.add("on")};

  /* ---------- envoi en ligne ---------- */
  const send=async(force)=>{if(!user||!db)return;const data=collect();const s=JSON.stringify(data);if(!force&&s===lastSent)return;
    if(s.length>900000){state="err";paint();return}
    state="send";paint();
    try{await db.collection("yokai_guide").doc(user.uid).set({data,updated:firebase.firestore.FieldValue.serverTimestamp(),device:navigator.userAgent.slice(0,120)});lastSent=s;state="ok";localStorage.setItem("ykw1_cloud_last",JSON.stringify(Date.now()))}
    catch(e){console.warn("Sauvegarde en ligne impossible :",e);state="err"}paint()};
  const later=()=>{if(!user)return;clearTimeout(timer);timer=setTimeout(()=>send(),2500)};
  const oldSet=store.set;store.set=function(k){oldSet.apply(this,arguments);if(/^ykw1/.test(k)&&!SKIP.includes(k))later()};
  setInterval(()=>{if(user)send()},30000);
  window.addEventListener("beforeunload",()=>{if(user&&JSON.stringify(collect())!==lastSent)send()});

  /* ---------- après la connexion : quelle sauvegarde garder ? ---------- */
  const afterLogin=async()=>{state="send";paint();
    let cloud=null;try{const d=await db.collection("yokai_guide").doc(user.uid).get();cloud=d.exists?d.data():null}catch(e){console.warn(e);state="err";paint();
      await dlg(`<h3>⚠️ Connecté, mais la sauvegarde en ligne ne répond pas</h3><p>Vérifie que tu as bien créé la <b>Firestore Database</b> et collé les <b>règles</b> (étape 4).</p>`,[["OK",1]]);return}
    const local=collect();
    if(cloud&&cloud.data&&JSON.stringify(cloud.data)!==JSON.stringify(local)){
      const when=cloud.updated?.toDate?cloud.updated.toDate().toLocaleString("fr-FR",{dateStyle:"long",timeStyle:"short"}):"?";
      const r=await dlg(`<h3>☁️ Une sauvegarde existe déjà en ligne</h3>
        <p>En ligne : <b>${count(cloud.data)}</b> Yo-kai amis (sauvegardé le ${when}).<br>Sur cet appareil : <b>${count(local)}</b> Yo-kai amis.</p><p>Laquelle veux-tu garder ?</p>`,
        [["☁️ Celle en ligne",1,"main"],["💻 Celle de cet appareil",2]]);
      if(r===1){apply(cloud.data);lastSent=JSON.stringify(collect());location.reload();return}
    }
    await send(true);
    toast(`☁️ Bienvenue ${esc((user.displayName||"").split(" ")[0])} ! Ta progression est sauvegardée en ligne.`)};
  const toast=t=>{const d=el("div","acc-toast",t);document.body.append(d);setTimeout(()=>d.classList.add("show"),20);setTimeout(()=>{d.classList.remove("show");setTimeout(()=>d.remove(),400)},3500)};

  /* ---------- chargement de Firebase ---------- */
  const load=src=>new Promise((ok,ko)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.append(s)});
  let boot=null;
  const start=()=>{if(!READY)return Promise.reject({code:"not-ready"});return boot||(boot=(async()=>{if(!window.firebase){await load(CDN+"firebase-app-compat.js");await load(CDN+"firebase-auth-compat.js");await load(CDN+"firebase-firestore-compat.js")}
    if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore();
    firebase.auth().getRedirectResult().catch(()=>{});
    let first=true;
    firebase.auth().onAuthStateChanged(u=>{const was=user;user=u;paint();if(u&&(!was||was.uid!==u.uid)){if(first&&store.get("ykw1_cloud_last",0)){first=false;send();state="ok";paint()}else{first=false;afterLogin()}}first=false})})())};
  const login=async()=>{try{await start();const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
      try{await firebase.auth().signInWithPopup(p)}catch(e){if(/popup/.test(e.code||""))await firebase.auth().signInWithRedirect(p);else throw e}}
    catch(e){console.warn(e);if(e.code==="not-ready"){dlg(`<h3>🔐 Pas encore activé</h3><p>${ERR("not-ready")}</p>`,[["OK",0],["Comment l'activer",2,"main"]]).then(r=>{if(r===2)dlg(HELP,[["Compris !",1,"main"]])});return}const msg=/unauthorized-domain/.test(e.code||"")?`Cette adresse (<b>${esc(location.hostname)}</b>) n'est pas autorisée. Ajoute-la dans Firebase → Authentication → Settings → <b>Domaines autorisés</b>.`
      :/operation-not-allowed/.test(e.code||"")?"La connexion Google n'est pas activée. Va dans Firebase → Authentication → Sign-in method → active <b>Google</b>."
      :/popup-closed|cancelled-popup/.test(e.code||"")?"Tu as fermé la fenêtre de connexion avant la fin.":"La connexion n'a pas marché ("+esc(e.code||e.message||"erreur")+").";
      dlg(`<h3>😕 Connexion impossible</h3><p>${msg}</p>`,[["OK",1],["Comment l'activer",2]]).then(r=>{if(r===2)dlg(HELP,[["Compris !",1,"main"]])})}};


  /* ---------- fenêtre de connexion / création de compte ---------- */
  const ERR=c=>({"auth/email-already-in-use":"Cette adresse e-mail a déjà un compte. Clique sur « J'ai déjà un compte ».","auth/invalid-email":"Cette adresse e-mail n'est pas valide.",
    "auth/weak-password":"Le mot de passe est trop court : il faut au moins 6 caractères.","auth/wrong-password":"Mot de passe incorrect.","auth/user-not-found":"Aucun compte avec cette adresse e-mail.",
    "auth/invalid-credential":"E-mail ou mot de passe incorrect.","auth/invalid-login-credentials":"E-mail ou mot de passe incorrect.","auth/too-many-requests":"Trop d'essais : attends quelques minutes.",
    "auth/operation-not-allowed":"Ce type de compte n'est pas activé : dans Firebase → Authentication → Sign-in method, active « Adresse e-mail/Mot de passe ».",
    "auth/unauthorized-domain":`Cette adresse (${location.hostname}) n'est pas autorisée : ajoute-la dans Firebase → Authentication → Settings → Domaines autorisés.`,
    "auth/network-request-failed":"Pas de connexion Internet.","auth/api-key-not-valid.-please-pass-a-valid-api-key.":"Les codes Firebase ne sont pas bons : vérifie FIREBASE_CONFIG.","auth/configuration-not-found":"Les comptes ne sont pas encore activés : dans Firebase → Authentication, clique sur « Commencer » puis active les méthodes de connexion.","not-ready":"Les comptes ne sont pas encore activés sur ce site : il manque les codes Firebase (bouton « Comment l'activer » ci-dessous)."}[c]||"Ça n'a pas marché ("+c+").");
  const openAuth=(mode="login")=>{const ov=el("div","acc-ov");const box=el("div","acc-dlg acc-auth");ov.append(box);document.body.append(ov);
    const close=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)close()};
    const draw=()=>{const sign=mode==="signup",forgot=mode==="forgot";
      box.innerHTML=`<button class="acc-x" title="Fermer">✕</button>
        <h3>${sign?"✨ Créer mon compte":forgot?"🔑 Mot de passe oublié":"🔐 Se connecter"}</h3>
        <p class="acc-small">${forgot?"Tape l'adresse e-mail de ton compte : tu vas recevoir un lien pour choisir un nouveau mot de passe.":"Ton compte sauvegarde ta progression en ligne : tu la retrouves sur tous tes appareils."}</p>
        ${forgot?"":`<button class="acc-google" data-g>${GLOGO} Continuer avec Google</button><div class="acc-or"><span>ou avec ton e-mail</span></div>`}
        <form class="acc-form" novalidate>
          ${sign?`<label>Pseudo<input name="pseudo" maxlength="24" placeholder="Ton pseudo" autocomplete="nickname" required></label>`:""}
          <label>Adresse e-mail<input name="email" type="email" placeholder="toi@gmail.com" autocomplete="email" required></label>
          ${forgot?"":`<label>Mot de passe<span class="acc-pw"><input name="pw" type="password" placeholder="${sign?"Au moins 6 caractères":"Ton mot de passe"}" autocomplete="${sign?"new-password":"current-password"}" required><button type="button" class="acc-eye" title="Afficher">👁️</button></span></label>`}
          ${sign?`<label>Confirme le mot de passe<input name="pw2" type="password" placeholder="Retape ton mot de passe" autocomplete="new-password" required></label>`:""}
          <div class="acc-msg"></div>
          <button class="acc-dbtn main acc-submit" type="submit">${sign?"Créer mon compte":forgot?"Envoyer le lien":"Se connecter"}</button>
        </form>
        <div class="acc-links">${sign?`<a data-m="login">J'ai déjà un compte</a>`:forgot?`<a data-m="login">← Retour</a>`:`<a data-m="signup">✨ Créer un compte</a><a data-m="forgot">Mot de passe oublié ?</a>`}</div>`;
      box.querySelector(".acc-x").onclick=close;
      box.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>{mode=a.dataset.m;draw()});
      box.querySelector(".acc-eye")?.addEventListener("click",()=>{box.querySelectorAll("input[name^=pw]").forEach(i=>i.type=i.type==="password"?"text":"password")});
      box.querySelector("[data-g]")?.addEventListener("click",()=>{close();login()});
      const f=box.querySelector("form"),msg=box.querySelector(".acc-msg"),sub=box.querySelector(".acc-submit");
      const say=(t,ok)=>{msg.textContent=t;msg.className="acc-msg "+(ok?"ok":"bad")};
      f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));const email=(v.email||"").trim();
        if(!email)return say("Tape ton adresse e-mail.");
        if(sign){if(!(v.pseudo||"").trim())return say("Choisis un pseudo.");if((v.pw||"").length<6)return say("Le mot de passe doit faire au moins 6 caractères.");if(v.pw!==v.pw2)return say("Les deux mots de passe ne sont pas pareils.")}
        else if(!forgot&&!v.pw)return say("Tape ton mot de passe.");
        sub.disabled=true;say("⏳ Un instant…",true);
        try{await start();const A=firebase.auth();
          if(forgot){await A.sendPasswordResetEmail(email);say("📧 C'est envoyé ! Regarde ta boîte mail (et les spams).",true);sub.disabled=false;return}
          if(sign){const c=await A.createUserWithEmailAndPassword(email,v.pw);await c.user.updateProfile({displayName:v.pseudo.trim()});user=A.currentUser;paint();
            try{await c.user.sendEmailVerification()}catch(_){}
            const pr=store.get("ykw1_profile",null);if(pr&&!pr.name){pr.name=v.pseudo.trim();store.set("ykw1_profile",pr)}}
          else await A.signInWithEmailAndPassword(email,v.pw);
          close()}
        catch(err){console.warn(err);say(ERR(err.code||err.message));sub.disabled=false;if(err.code==="not-ready"&&!box.querySelector(".acc-help")){const h=el("button","acc-dbtn acc-help","Comment l'activer");h.type="button";h.onclick=()=>dlg(HELP,[["Compris !",1,"main"]]);msg.after(h)}}};
      setTimeout(()=>box.querySelector("input")?.focus(),30)};
    draw()};
  const GLOGO=`<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;

  btn.onclick=async e=>{e.stopPropagation();
    if(!user){openAuth();return}
    const r=btn.getBoundingClientRect();menu.style.top=(r.bottom+6)+"px";menu.style.left=Math.max(8,Math.min(innerWidth-270,r.left))+"px";
    const last=store.get("ykw1_cloud_last",0);
    menu.innerHTML=`<div class="acc-who">${user.photoURL?`<img src="${esc(user.photoURL)}" referrerpolicy="no-referrer">`:"👤"}<div><b>${esc(user.displayName||"")}</b><small>${esc(user.email||"")}</small></div></div>
      <div class="acc-state">${state==="err"?"⚠️ La dernière sauvegarde a échoué.":last?"☁️ Sauvegardé en ligne "+new Date(last).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):"☁️ Sauvegarde en ligne active"}</div>
      <button data-a="sync">🔄 Sauvegarder maintenant</button><button data-a="pull">⬇️ Récupérer ma sauvegarde en ligne</button><button data-a="out">🚪 Se déconnecter</button>`;
    menu.classList.toggle("open")};
  menu.onclick=async e=>{const a=e.target.closest("[data-a]")?.dataset.a;if(!a)return;menu.classList.remove("open");
    if(a==="sync"){await send(true);toast(state==="ok"?"☁️ Sauvegardé !":"⚠️ La sauvegarde n'a pas marché.")}
    if(a==="pull"){const d=await db.collection("yokai_guide").doc(user.uid).get();if(!d.exists){toast("Aucune sauvegarde en ligne pour l'instant.");return}
      const ok=await dlg(`<h3>⬇️ Récupérer ta sauvegarde en ligne ?</h3><p>Ce qu'il y a sur cet appareil sera remplacé par ta sauvegarde en ligne (<b>${count(d.data().data)}</b> Yo-kai amis).</p>`,[["Oui, récupérer",1,"main"],["Annuler",0]]);
      if(ok){apply(d.data().data);lastSent=JSON.stringify(collect());location.reload()}}
    if(a==="out"){await send();await firebase.auth().signOut();localStorage.removeItem("ykw1_cloud_last");toast("👋 Déconnecté. Ta progression reste sur cet appareil.")}};
  document.addEventListener("click",e=>{if(!menu.contains(e.target)&&e.target!==btn)menu.classList.remove("open")});
  if(READY)start().catch(e=>console.warn("Firebase n'a pas pu se charger :",e));
  paint();
})();(function(){const i="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmY1YTZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTYzOTQ2Ii8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImxlbnMiIGN4PSIwLjQiIGN5PSIwLjM1IiByPSIwLjciPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzhmZDNmZiIvPjxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iIzJkOGNmMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE0NTBhOCIvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaW5nIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZlMDY2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZjJhOTAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMTIiIGZpbGw9InVybCgjYmcpIi8+PHJlY3QgeD0iMTk2IiB5PSIyOCIgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMTAiIHJ4PSIyNiIgZmlsbD0iIzFmMjE0MCIvPjxyZWN0IHg9IjE5NiIgeT0iMzc0IiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjExMCIgcng9IjI2IiBmaWxsPSIjMWYyMTQwIi8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIxNzIiIGZpbGw9IiMxZjIxNDAiLz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjE1MCIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMTE4IiBmaWxsPSJ1cmwoI3JpbmcpIi8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSI5NCIgZmlsbD0idXJsKCNsZW5zKSIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMzQiIGZpbGw9IiMxZjIxNDAiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIyMTgiIHI9IjIyIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIuODUiLz48cmVjdCB4PSI0MTYiIHk9IjIzMiIgd2lkdGg9IjM0IiBoZWlnaHQ9IjQ4IiByeD0iMTAiIGZpbGw9IiMxZjIxNDAiLz48Y2lyY2xlIGN4PSI0MDQiIGN5PSI0MDQiIHI9IjYyIiBmaWxsPSIjZmZjZjJlIiBzdHJva2U9IiMxZjIxNDAiIHN0cm9rZS13aWR0aD0iMTIiLz48dGV4dCB4PSI0MDQiIHk9IjQzMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIEJsYWNrLEFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiIGZvbnQtc2l6ZT0iODIiIGZpbGw9IiMxZjIxNDAiPjE8L3RleHQ+PC9zdmc+";document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.remove());["icon","apple-touch-icon"].forEach(r=>{const l=document.createElement("link");l.rel=r;l.href=i;document.head.append(l)});document.title="Guide Yo-kai Watch 1"})();
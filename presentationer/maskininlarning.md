---
titel: Maskininlärning
kurs: Artificiell Intelligens 1
tema: natt
---

[bildregi]
etikett: Presentation av David Hedengren
rubrik: Maskininlärning
bild: bilder/maskininlarning/ny-titel.webp
alt: Fotografier av katter och hundar strömmar in i en lysande glaskub.
bildläge: hero
fokuspunkt: 70 50
startutsnitt: 50 50 1
slututsnitt: 50 50 1
säker-yta: 4 30 40 50
mörkning: 0 0 40 100 0.4
hastighet: slow
övergång: svep

---

[text-bild]
rubrik: Vad är maskininlärning?
text: Maskininlärning är en del av AI där datorn lär sig av data, i stället för att någon programmerar exakt vad den ska göra.
bild: bilder/maskininlarning/ny-vad-ar-ml.webp
alt: Två händer av ljus sorterar fotografier av katter och hundar i två högar.
övergång: tona
bakgrund: fokusljus
- Många modeller behöver **mycket data** för att lära sig känna igen mönster. Sedan kan de använda mönstren för att göra förutsägelser om nya exempel.

---

[kort]
rubrik: De tre typerna av maskininlärning
bild: bilder/maskininlarning/ny-tre-typer.webp
alt: Märkta bilder, omärkta punkter som bildar grupper och en kula som hittar vägen genom en labyrint.
band: ja
övergång: tona
bakgrund: fokusljus
- Övervakad inlärning | Algoritmen tränas på märkt data, alltså data där rätt svar redan finns.\\n• Varje exempel har ett känt svar (en etikett)\\nEx. Klassificering, regression
- Oövervakad inlärning | Algoritmen letar själv efter mönster i data som saknar etiketter (det finns inga rätta svar)\\nEx. Klustring
- Förstärknings­inlärning | Algoritmen lär sig genom att pröva sig fram i en miljö.\\n• Den får belöning när det går bra och straff när det går dåligt\\nEx. Spel och robotik

---

[avsnitt]
etikett: Del 1
rubrik: Övervakad inlärning
bild: bilder/maskininlarning/ny-del-1.webp
alt: En ström av märkta bildkort flyter in i den glödande lådan.
övergång: svep
bakgrund: nätverk

---

[egen: bild-och-forklaring]
rubrik: Övervakad inlärning (Supervised learning)
text: Övervakad inlärning används till två sorters problem: **klassificering** och **regression**
bild: bilder/maskininlarning/ny-overvakad.webp
alt: En person håller upp ett märkt fotografi av en hund medan märkta bilder strömmar in i en lysande kub.
övergång: tona
bakgrund: fokusljus
- Klassificeringsproblem | Modellen avgör vilken **kategori** något hör till, t.ex. om ett mejl är skräppost, vad en bild föreställer eller om en recension är positiv eller negativ
- Regressionsproblem | Modellen förutsäger ett **värde** (ett tal), t.ex. vad en bostad kostar, hur många som klickar på en annons eller hur stor en försäkringsersättning blir

---

[egen: bild-och-forklaring]
rubrik: Övervakad inlärning (Supervised learning)
bild: bilder/maskininlarning/ny-overvakad.webp
alt: En person håller upp ett märkt fotografi av en hund medan märkta bilder strömmar in i en lysande kub.
övergång: tona
bakgrund: fokusljus
- Träning | Algoritmen tränas på många exempel där vi redan vet rätt svar. Den letar efter mönster och lär sig hur indata och utdata hänger ihop.
- Testning och utvärdering | Modellen testas på ny data som den inte har sett förut, för att se hur bra den är på att göra förutsägelser.
- Tillämpning | Nu kan modellen användas på riktigt. Den får ny data och gör förutsägelser eller fattar beslut utifrån den.

---

[egen: inmatning]
etikett: Träningsdata med etiketter (input)
rubrik: Träning
text: Först delas datan slumpmässigt upp i träningsdata och testdata. Ofta blir 80% träningsdata och 20% testdata.
Under träningen får algoritmen se varje exempel tillsammans med rätt svar (etiketten). Så lär den sig mönster och blir en modell.
svar: Algoritm
bild: bilder/maskininlarning/ny-lada.webp
alt: En kub med kretsar som symboliserar algoritmen.
övergång: svep
bakgrund: fokusljus
- Katt | bilder/maskininlarning/ny-trana-1-katt.webp
- Hund | bilder/maskininlarning/ny-trana-2-hund.webp
- Katt | bilder/maskininlarning/ny-trana-3-katt.webp
- Hund | bilder/maskininlarning/ny-trana-4-hund.webp
- Katt | bilder/maskininlarning/ny-trana-5-katt.webp
- Hund | bilder/maskininlarning/ny-trana-6-hund.webp
- Katt | bilder/maskininlarning/ny-trana-7-katt.webp
> Varje klick matar in ett exempel. Bilden och etiketten åker in i lådan tillsammans.

---

[egen: inmatning]
etikett: Testdata
rubrik: Testning och utvärdering
text: Nu får den färdigtränade modellen göra förutsägelser på testdatan, som den aldrig har sett. Vi jämför med rätt svar för att se hur bra modellen är.
svar: Tränad modell
bild: bilder/maskininlarning/ny-lada.webp
alt: En kub med kretsar som symboliserar den tränade modellen.
övergång: tona
bakgrund: fokusljus
- rätt | bilder/maskininlarning/ny-test-1.webp | Hund
- rätt | bilder/maskininlarning/ny-test-2.webp | Katt
- rätt | bilder/maskininlarning/ny-test-3.webp | Katt
- fel | bilder/maskininlarning/ny-test-4.webp | Katt
> Varje klick skickar en testbild genom modellen. Den sista hunden klassificeras felaktigt som katt.

---

[egen: begrepp-i-bild]
rubrik: Klassificeringsmatris (confusion matrix)
text: En klassificeringsmatris visar hur bra en modell är på att klassificera. Den visar **vad modellen har gjort rätt** och **vad den har gjort fel**, uppdelat i fyra rutor:
bild: bilder/maskininlarning/matris-alla.svg
alt: En matris med riktiga värden i raderna och förutsagda värden i kolumnerna: sant positiva, falskt negativa, falskt positiva och sant negativa.
övergång: tona
bakgrund: fokusljus
- Sant positiva, SP (true positive, TP) | bilder/maskininlarning/matris-tp.svg | Modellen säger **positiv, och det stämmer**. Exempel: modellen säger att patienten har sjukdomen, och det har patienten.
- Sant negativa, SN (true negative, TN) | bilder/maskininlarning/matris-tn.svg | Modellen säger **negativ, och det stämmer**. Exempel: modellen säger att patienten inte har sjukdomen, och det har patienten inte.
- Falskt positiva, FP (false positive) | bilder/maskininlarning/matris-fp.svg | Modellen säger **positiv, men det stämmer inte**. Exempel: modellen säger att patienten har sjukdomen, men patienten är frisk. Kallas också ”falskt larm”.
- Falskt negativa, FN (false negative) | bilder/maskininlarning/matris-fn.svg | Modellen säger **negativ, men det stämmer inte**. Exempel: modellen säger att patienten är frisk, men patienten har sjukdomen. Kallas också ”missat fall”.
> De engelska begreppen står inom parentes första gången. Därefter används de svenska förkortningarna SP, SN, FP och FN.

---

[egen: begrepp-i-bild]
rubrik: Klassificeringsmatris (confusion matrix)
text: Nu gör vi en klassificeringsmatris för vår modell som skiljer på hundar och katter. Vi vill veta hur bra den är på att känna igen katter, så katt får vara den ”positiva” klassen.
bild: bilder/maskininlarning/kattmatris-svar-alla.svg
alt: Modellens svar på de fyra testbilderna (hund, katt, katt, och en chihuahua som felaktigt blev katt) ovanför kattmodellens matris: 2 sant positiva, 0 falskt negativa, 1 falskt positiv och 1 sant negativ.
övergång: tona
bakgrund: fokusljus
- Sant positiva (SP) | bilder/maskininlarning/kattmatris-svar-tp.svg | Hur många katter modellen kallade katt.
- Sant negativa (SN) | bilder/maskininlarning/kattmatris-svar-tn.svg | Hur många hundar modellen kallade hund.
- Falskt positiva (FP) | bilder/maskininlarning/kattmatris-svar-fp.svg | Hur många hundar modellen kallade katt.
- Falskt negativa (FN) | bilder/maskininlarning/kattmatris-svar-fn.svg | Hur många katter modellen kallade hund.

---

[egen: begrepp-i-bild]
rubrik: Utvärderingsmått
text: Det finns olika mått på hur bra en modell är. Vi går igenom tre:
övergång: tona
bakgrund: fokusljus
- Accuracy | bilder/maskininlarning/matt-accuracy.svg | Accuracy mäter hur stor andel av alla förutsägelser som är rätt.
- Precision | bilder/maskininlarning/matt-precision.svg | Precision mäter hur ofta modellen har rätt när den säger positiv. Den visar hur bra modellen är på att **undvika falskt positiva**.
- Recall | bilder/maskininlarning/matt-recall.svg | Recall mäter hur stor andel av alla positiva fall som modellen hittar. Den visar hur bra modellen är på att **undvika falskt negativa**.

---

[egen: resonemang-i-bild]
rubrik: Utvärderingsmått
bild: bilder/maskininlarning/utrakning-0.svg
alt: Kattmodellens klassificeringsmatris med 2 och 0 i översta raden och 1 och 1 i nedersta.
övergång: tona
bakgrund: fokusljus
- Accuracy | bilder/maskininlarning/utrakning-1.svg | 75% av förutsägelserna var korrekta
- Precision | bilder/maskininlarning/utrakning-2.svg | 67% av djuren som modellen kallade katt var katter
- Recall | bilder/maskininlarning/utrakning-3.svg | Modellen hittade 100% av katterna
> Precision är 2/3 ≈ 0,67. Recall har falskt negativa i nämnaren: 2 / (2 + 0) = 1.

---

[egen: inmatning]
rubrik: Tillämpning
text: När modellen är testad kan den användas på ny data. Den får en indata och ger ett svar utifrån mönstren den lärde sig under träningen.
svar: Tränad modell
bild: bilder/maskininlarning/ny-lada.webp
alt: En kub med kretsar som symboliserar den tränade modellen.
övergång: tona
bakgrund: fokusljus
- ??? | bilder/maskininlarning/ny-nakenkatt.webp | Katt

---

[fri]
övergång: morph
bakgrund: fokusljus
@bild 690 150 540 600 passning=hela | bilder/maskininlarning/ny-lada.webp
@text 560 790 800 120 storlek=72 typsnitt=rubrik justering=center fet | Algoritm?

---

[egen: bild-och-forklaring]
rubrik: Algoritmer inom övervakad inlärning
text: En **algoritm** är en tydlig instruktion, steg för steg, för hur man löser ett problem eller gör en uppgift.
Några algoritmer som används vid övervakad inlärning:
bild: bilder/maskininlarning/ny-algoritmer.webp
alt: Lådan öppnas och fem symboler för algoritmer stiger upp ur den.
övergång: tona
bakgrund: fokusljus
- Beslutsträd
- Linjär regression
- k närmaste grannar (kNN)
- Naive Bayes-klassificerare
- Logistisk regression

---

[avsnitt]
etikett: Del 2
rubrik: Linjär regression
bild: bilder/maskininlarning/ny-del-2.webp
alt: En rak ljusstråle går från lådan genom ett moln av lysande punkter.
övergång: svep
bakgrund: nätverk

---

[text-bild]
rubrik: Linjär regression
text: Linjär regression är en matematisk modell som förutsäger ett **värde** (ett tal, t.ex. ett pris) utifrån en eller flera **indata**.
bild: bilder/maskininlarning/ny-linjar-regression.webp
alt: En rak ljusstråle genom lysande punkter, med tunna trådar som visar avståndet från varje punkt till linjen.
övergång: tona
bakgrund: fokusljus
- I maskininlärning används den när många saker påverkar resultatet, till exempel när man vill förutsäga vad ett hus kostar.

---

[egen: linjar-modell]
rubrik: Linjär regression med en indata
text: y = **w** · **x** + **b**
övergång: tona
bakgrund: fokusljus
- x | Det vi vet, till exempel husets storlek i m².
- w | Vikten anger hur mycket priset ändras per extra m². Den motsvarar k i y = kx + m.
- b | Bias är det tal vi lägger till. Det motsvarar m i y = kx + m.

---

[egen: linjar-modell]
rubrik: Linjär regression med flera indata
text: y = **w₁** · **x₁** + **w₂** · **x₂** + **w₃** · **x₃** + ⋯ + **wₙ** · **xₙ** + **b**
övergång: tona
bakgrund: fokusljus
- x₁, x₂, … | Vi kan använda flera uppgifter om huset för att förutsäga priset.
- w₁, w₂, … | Varje indata har en egen vikt. Vi multiplicerar varje värde med sin vikt och lägger ihop resultaten.
- b | Till sist lägger vi till bias. Under träningen justerar vi både vikterna och bias.

---

[egen: bild-och-forklaring]
rubrik: Gradientnedstigning
text: **Gradientnedstigning** (gradient descent) är ett sätt att göra en AI-modell lite bättre i taget.
Det är en av de viktigaste metoderna för att träna modeller i maskininlärning, inte bara vid regression.
bild: bilder/maskininlarning/ny-gradient.webp
alt: En vandrare med lykta går nedför en dimmig sluttning mot dalens lysande botten.
övergång: tona
bakgrund: fokusljus
- Startar slumpmässigt | Modellen börjar med slumpmässiga värden på vikterna (w) och bias (b).
- Justerar vikterna | Modellen jämför sin förutsägelse med det verkliga värdet för en datapunkt. Sedan räknar den ut hur vikterna ska ändras för att felet ska bli mindre.
- Upprepar | Varje gång vi uppdaterar vikterna och bias gör vi en **iteration**. När vi har gått igenom alla träningsexempel en gång har vi gjort en **epok**.
> När vikterna justeras efter en datapunkt i taget kallas metoden stokastisk gradientnedstigning.

---

[egen: resonemang-i-bild]
rubrik: Gradientnedstigning: Linjer efter olika iterationer
bild: bilder/maskininlarning/gradient-0.svg
alt: Ett spridningsdiagram med indata på x-axeln och utdata på y-axeln.
övergång: tona
bakgrund: fokusljus
- Efter 0 iterationer | bilder/maskininlarning/gradient-1.svg |
- Efter 2 iterationer | bilder/maskininlarning/gradient-2.svg |
- Efter 4 iterationer | bilder/maskininlarning/gradient-3.svg |
- Slutlig linje | bilder/maskininlarning/gradient-4.svg |

---

[egen: bild-och-forklaring]
rubrik: Vad kostar ett hus?
text: Vi tränar en enkel modell på fyra hus. Målet är att förutsäga priset på ett nytt hus med hjälp av tre indata.
bild: bilder/maskininlarning/hustabell.svg
alt: Fyra hus med kända försäljningspriser i tusentals kronor.
övergång: tona
bakgrund: fokusljus
- x₁ · Storlek | Husets storlek i kvadratmeter.
- x₂ · Antal rum | Antalet rum i huset.
- x₃ · Pool | Om huset har pool skriver vi 1, annars 0.

---

[egen: regression]
rubrik: Hus 1 av 4 – förutsäg priset
text: y = **10** · **x₁** + **50** · **x₂** + **500** · **x₃** + **100**
bild: bilder/maskininlarning/hustabell-fel-1-0.svg
alt: 100 m², 4 rum, pool, 2500 tkr.
övergång: tona
bakgrund: fokusljus
- Beräkna priset | bilder/maskininlarning/hustabell-fel-1-pris.svg | y = **10** · **100** + **50** · **4** + **500** · **1** + **100**\\ny = 1000 + 200 + 500 + 100\\ny = 1800 tkr
- Beräkna felet | bilder/maskininlarning/hustabell-fel-1.svg | Verkligt pris − förutsagt pris\\n2500 − 1800 = 700 tkr\\nModellen ligger 700 tkr för lågt.
- Justera vikter och bias | bilder/maskininlarning/hustabell-fel-1.svg | Vi höjer vikterna och bias. Här använder vi enkla tal för att visa hur det går till.\\nw₁ = 12     w₂ = 80     w₃ = 600     b = 150
> Vi startar med slumpmässiga värden. Justeringarna är avrundade räkneexempel som visar riktningen, inte exakta gradientsteg.

---

[egen: regression]
rubrik: Hus 2 av 4 – förutsäg priset
text: y = **12** · **x₁** + **80** · **x₂** + **600** · **x₃** + **150**
bild: bilder/maskininlarning/hustabell-fel-2-0.svg
alt: 80 m², 3 rum, ingen pool, 1800 tkr.
övergång: tona
bakgrund: fokusljus
- Beräkna priset | bilder/maskininlarning/hustabell-fel-2-pris.svg | y = **12** · **80** + **80** · **3** + **600** · **0** + **150**\\ny = 960 + 240 + 0 + 150\\ny = 1350 tkr
- Beräkna felet | bilder/maskininlarning/hustabell-fel-2.svg | Verkligt pris − förutsagt pris\\n1800 − 1350 = 450 tkr\\nModellen ligger 450 tkr för lågt.
- Justera vikter och bias | bilder/maskininlarning/hustabell-fel-2.svg | Ingen pool. Poolvikten ändras därför inte.\\nw₁ = 14     w₂ = 90     w₃ = 600     b = 180

---

[egen: regression]
rubrik: Hus 3 av 4 – förutsäg priset
text: y = **14** · **x₁** + **90** · **x₂** + **600** · **x₃** + **180**
bild: bilder/maskininlarning/hustabell-fel-3-0.svg
alt: 120 m², 5 rum, pool, 3200 tkr.
övergång: tona
bakgrund: fokusljus
- Beräkna priset | bilder/maskininlarning/hustabell-fel-3-pris.svg | y = **14** · **120** + **90** · **5** + **600** · **1** + **180**\\ny = 1680 + 450 + 600 + 180\\ny = 2910 tkr
- Beräkna felet | bilder/maskininlarning/hustabell-fel-3.svg | Verkligt pris − förutsagt pris\\n3200 − 2910 = 290 tkr\\nModellen ligger 290 tkr för lågt.
- Justera vikter och bias | bilder/maskininlarning/hustabell-fel-3.svg | Huset har pool. Även poolvikten höjs.\\nw₁ = 16     w₂ = 110     w₃ = 650     b = 220

---

[egen: regression]
rubrik: Hus 4 av 4 – förutsäg priset
text: y = **16** · **x₁** + **110** · **x₂** + **650** · **x₃** + **220**
bild: bilder/maskininlarning/hustabell-fel-4-0.svg
alt: 90 m², 4 rum, ingen pool, 2000 tkr.
övergång: tona
bakgrund: fokusljus
- Beräkna priset | bilder/maskininlarning/hustabell-fel-4-pris.svg | y = **16** · **90** + **110** · **4** + **650** · **0** + **220**\\ny = 1440 + 440 + 0 + 220\\ny = 2100 tkr
- Beräkna felet | bilder/maskininlarning/hustabell-fel-4.svg | Verkligt pris − förutsagt pris\\n2000 − 2100 = −100 tkr\\nModellen ligger 100 tkr för högt.
- Justera vikter och bias | bilder/maskininlarning/hustabell-fel-4.svg | Priset blev för högt. Vi sänker w₁, w₂ och b.\\nw₁ = 15     w₂ = 100     w₃ = 650     b = 200

---

[egen: regression]
rubrik: Vår modell efter fyra hus
text: y = **15** · **x₁** + **100** · **x₂** + **650** · **x₃** + **200**
etikett: Vi stannar efter ett varv. En riktig modell går ofta igenom alla hus om och om igen. Under träningen justeras vikterna och bias för att minska felen.
bild: bilder/maskininlarning/hustabell-modell.svg
alt: Verkliga och förutsagda priser för de fyra husen samt felet för varje hus i tusentals kronor.
övergång: tona
bakgrund: fokusljus

---

[egen: regression]
rubrik: Testa modellen på ett nytt hus
text: y = **15** · **x₁** + **100** · **x₂** + **650** · **x₃** + **200**
bild: bilder/maskininlarning/hustabell-fel-5-0.svg
alt: 110 m², 4 rum, pool.
övergång: tona
bakgrund: fokusljus
- Beräkna priset | bilder/maskininlarning/hustabell-fel-5-pris.svg | y = **15** · **110** + **100** · **4** + **650** · **1** + **200**\\ny = 1650 + 400 + 650 + 200\\ny = 2900 tkr
- Beräkna felet | bilder/maskininlarning/hustabell-fel-5.svg | Verkligt pris − förutsagt pris\\n2800 − 2900 = −100 tkr\\nModellen ligger 100 tkr för högt.
- Vad säger testet? | bilder/maskininlarning/hustabell-fel-5.svg | Vi behåller vikterna. Ett enda testhus räcker inte för att avgöra hur bra modellen fungerar på nya hus.

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – Linjär regression i Orange
text: Diabetes dataset
bild: bilder/maskininlarning/orange.webp
alt: Orange-symbolen, en glad apelsin med glasögon.
övergång: svep
bakgrund: nätverk
- Följ instruktionen ”Aktivitet – Linjär regression med diabetes dataset” på Teams

---

[avsnitt]
etikett: Del 3
rubrik: Klassificering
bild: bilder/maskininlarning/ny-del-3.webp
alt: Kulor faller ner i lådan och sorteras i två skålar, en turkos och en bärnstensfärgad.
övergång: svep
bakgrund: nätverk

---

[text-bild]
rubrik: Närmaste granne-klassificerare
text: En annan vanlig algoritm i övervakad inlärning är **närmaste granne-klassificeraren**. Den används mest för klassificering, men ibland också för regression.
bild: bilder/maskininlarning/ny-granne.webp
alt: Ett villaområde ovanifrån där ett nytt hus är förbundet med sina tre närmaste grannar.
bild-vänster: ja
övergång: svep
bakgrund: fokusljus
- En ny datapunkt får samma klass som den datapunkt som ligger närmast.
- Modellen sparar träningsexemplen. När en ny punkt dyker upp jämför den punkten med de sparade exemplen.

---

[egen: resonemang-i-bild]
rubrik: Närmaste granne-klassificerare
text: Den nya punkten får samma färg som sin närmaste granne.
bild: bilder/maskininlarning/granne-data.svg
alt: Röda och blå träningspunkter. Den nya datapunkten visas i nästa steg.
övergång: tona
bakgrund: fokusljus
- Den nya punkten | bilder/maskininlarning/granne-0.svg |
- Blå | bilder/maskininlarning/granne-1.svg | eftersom den närmaste grannen är blå

---

[egen: resonemang-i-bild]
rubrik: k närmaste grannar (kNN)
text: k närmaste grannar (k-nearest neighbors, kNN) tittar på **de k närmaste** datapunkterna och väljer den klass som är vanligast bland dem.
bild: bilder/maskininlarning/knn-0.svg
alt: Röda och blå träningspunkter och en ny vit datapunkt nära gränsen mellan dem.
övergång: tona
bakgrund: fokusljus
- k = 1 | bilder/maskininlarning/knn-1.svg | Med k = 1 klassificeras den nya testpunkten som röd.
- k = 3 | bilder/maskininlarning/knn-3.svg | Om vi i stället väljer k = 3 klassificeras den nya testpunkten som blå.

---

[egen: avstandsformel]
rubrik: Avstånd till tre grannar
text: Vi räknar ut avståndet från P (2, 2) till varje granne med avståndsformeln från Ma 2.
etikett: d = √**(x₂ − x₁)² + (y₂ − y₁)²**
bild: bilder/maskininlarning/knn-avstand.svg
alt: P har en röd granne A och två blå grannar B och C.
- A | √**(3 − 2)² + (2 − 2)²** = √**1** = 1
- B | √**(2 − 2)² + (4 − 2)²** = √**4** = 2
- C | √**(4 − 2)² + (3 − 2)²** = √**5** ≈ 2,24
- Tips | När vi bara jämför avstånden räcker det att jämföra de kvadrerade avstånden 1, 4 och 5. Då slipper vi dra roten ur.

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – kNN i Orange
text: Breast Cancer Wisconsin dataset
bild: bilder/maskininlarning/orange.webp
alt: Orange-symbolen, en glad apelsin med glasögon.
övergång: svep
bakgrund: nätverk
- Du ska arbeta med datasetet **”Breast Cancer Wisconsin”**, som finns inbyggt i Orange.
- Datasetet innehåller uppgifter om tumörer hos patienter. Utifrån hur cellerna i ett vävnadsprov ser ut ska modellen avgöra om en tumör är **godartad (benign)** eller **elakartad (malignant)**.

---

[egen: bild-och-forklaring]
rubrik: Klassificeringsmatris för Breast Cancer-datasetet
text: Beräkna accuracy, precision och recall utifrån klassificeringsmatrisen
bild: bilder/maskininlarning/orange-matris.svg
alt: Klassificeringsmatris från Orange. Benign: 435 rätt och 9 som malign. Malign: 16 som benign och 223 rätt. Totalt 683.
övergång: tona
bakgrund: fokusljus
- Sant positiva (SP) | Modellen säger elakartad (positiv), och tumören är elakartad
- Sant negativa (SN) | Modellen säger godartad (negativ), och tumören är godartad
- Falskt positiva (FP) | Modellen säger elakartad, men tumören är godartad
- Falskt negativa (FN) | Modellen säger godartad, men tumören är elakartad
> Elakartad (malign) är positiv klass: SP = 223, SN = 435, FP = 9, FN = 16. I originalet satt SP och SN omkastade.
> Facit: Accuracy = (223 + 435) / 683 = 658/683 ≈ 0,963. Precision = 223 / (223 + 9) = 223/232 ≈ 0,961. Recall = 223 / (223 + 16) = 223/239 ≈ 0,933.

---

[egen: resonemang-i-bild]
rubrik: Facit – Breast Cancer-datasetet
bild: bilder/maskininlarning/orange-utrakning-0.svg
alt: Breast Cancer-matrisen i miniatyr och uträkningen av accuracy, precision och recall.
övergång: tona
bakgrund: fokusljus
- Accuracy | bilder/maskininlarning/orange-utrakning-1.svg | 96% av förutsägelserna var korrekta
- Precision | bilder/maskininlarning/orange-utrakning-2.svg | 96% av tumörerna som modellen kallade elakartade var elakartade
- Recall | bilder/maskininlarning/orange-utrakning-3.svg | 93% av de elakartade tumörerna hittades
> Rutorna som formeln använder tänds i matrisen: accuracy SP och SN, precision SP och FP, recall SP och FN.

---

[egen: tal-med-inledning]
rubrik: Kan accuracy lura?
text: Tänk dig 1 000 tumörer där 900 är godartade och 100 är elakartade. Vår modell svarar alltid ”godartad”.
övergång: tona
bakgrund: fokusljus
- 90 % | Accuracy – 900 av 1 000 svar är rätt.
- 0 % | Recall – modellen missar alla 100 elakartade tumörer.
> Ett tänkt exempel. Accuracy = 900/1000 = 0,90. Recall = 0/(0 + 100) = 0, eftersom alla 100 elakartade blir FN. Precision går inte att räkna ut, eftersom modellen aldrig svarar ”elakartad”. Ju ovanligare den ena klassen är, desto mer missvisande blir accuracy. I Breast Cancer-datasetet är 444 av 683 tumörer godartade, så samma knep ger där 65 %. Därför behövs precision och recall.

---

[jämförelse]
rubrik: Precision eller recall – vilket är viktigast?
övergång: tona
bakgrund: fokusljus
vänster: Recall viktigast
- Exempel: cancerscreening
- En missad tumör (FN) är värre än ett falskt larm (FP)
- Hellre några extra undersökningar än en missad sjukdom
höger: Precision viktigast
- Exempel: spamfilter
- Ett viktigt mejl i skräpposten (FP) är värre än lite spam i inkorgen (FN)
- Hellre släppa igenom lite spam än att tappa ett viktigt mejl
> Ofta finns en avvägning: en modell som säger ”positiv” oftare får högre recall men lägre precision, och tvärtom.

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – Rekommendationssystem med kNN
övergång: svep
bakgrund: nätverk
- Följ instruktionen ”Aktivitet – Rekommendationssystem med KNN” på Teams

---

[egen: bild-och-forklaring]
rubrik: Klassificering med logistisk regression
bild: bilder/maskininlarning/sannolikhetskurva.svg
alt: En S-formad kurva som visar sannolikheter mellan 0 och 1.
övergång: svep
bakgrund: fokusljus
- Logistisk regression används ofta när något ska delas in i två klasser (binär klassificering), till exempel om en tumör är elakartad eller godartad.
- Modellen räknar ut **sannolikheten** att en datapunkt tillhör en viss klass. Kurvan visar hur modellen omvandlar en viktad summa med bias till ett tal mellan 0 och 1.
- I vårt exempel väljer vi gränsen 50 %. Är sannolikheten högre blir svaret ”elakartad” (1), annars ”godartad” (0).

---

[egen: resonemang-i-bild]
rubrik: Logistisk regression
bild: bilder/maskininlarning/logistisk-0.svg
alt: Sigmoidkurva med tumörstorlek på x-axeln och elakartad ja eller nej på y-axeln.
övergång: tona
bakgrund: fokusljus
- y ≈ 0,4 | bilder/maskininlarning/logistisk-1.svg | Modellen uppskattar sannolikheten för elakartad till 40 %. Det är under gränsen på 50 %, så modellen väljer godartad.

---

[avsnitt]
etikett: Del 4
rubrik: Oövervakad inlärning
bild: bilder/maskininlarning/ny-del-4.webp
alt: Stenar, snäckor och glaskulor har samlats i tre grupper runt lådan.
övergång: svep
bakgrund: nätverk

---

[egen: bild-och-forklaring]
rubrik: Oövervakad inlärning (Unsupervised learning)
bild: bilder/maskininlarning/ny-oovervakad.webp
alt: Stenar, snäckor och glaspärlor som har grupperat sig i tre högar, och en orange pärla för sig själv.
övergång: svep
bakgrund: nätverk
- Träning | Datan har inga etiketter, alltså inga rätta svar.\\nAlgoritmen letar själv efter mönster i datan.
- Klustring | Algoritmen delar in datan i grupper (kluster) där det som liknar varandra hamnar tillsammans. Då kan man upptäcka samband man inte kände till.

---

[egen: resonemang-i-bild]
rubrik: K-means-klustring
text: K-means är en algoritm för **klustring**. Den delar in data i grupper där punkterna liknar varandra.
bild: bilder/maskininlarning/kluster-k3-0.svg
alt: Ett punktmoln med vita datapunkter utan etiketter.
övergång: tona
bakgrund: fokusljus
- k är antalet grupper (kluster) som datan ska delas in i | bilder/maskininlarning/kluster-k3-0.svg |
- | bilder/maskininlarning/kluster-k3-c1.svg |
- | bilder/maskininlarning/kluster-k3-c2.svg |
- | bilder/maskininlarning/kluster-k3-1.svg |
- | bilder/maskininlarning/kluster-k3-1.svg | Här är k = 3 eftersom datan delas in i 3 kluster

---

[egen: bild-och-forklaring]
rubrik: K-means-algoritmen
text: Först väljer man k, alltså hur många kluster datan ska delas in i. Sedan placerar algoritmen ut k **centroider** på slumpmässiga platser och upprepar två steg:
– En centroid är medelpunkten för alla punkter i ett kluster.
bild: bilder/maskininlarning/kmeans-0.svg
alt: Trettio vita datapunkter. Centroiderna sätts ut på nästa bild.
övergång: tona
bakgrund: fokusljus
- 1. Tilldela | varje datapunkt till klustret med den närmaste centroiden
- 2. Flytta | varje centroid till mitten (medelpunkten) av datapunkterna i sitt kluster
- (Här verkar k = 2 passa bra, så vi sätter ut 2 centroider)

---

[egen: bild-och-forklaring]
rubrik: Så flyttar vi en centroid
text: Tre punkter hör till samma kluster. Vi räknar ut deras medelpunkt M.
bild: bilder/maskininlarning/kluster-mitt.svg
alt: Punkterna (1, 1), (3, 5) och (5, 3) har medelpunkten (3, 3).
- x-värdet | (1 + 3 + 5) / 3 = 3
- y-värdet | (1 + 5 + 3) / 3 = 3
- Ny position | Vi flyttar centroiden till (3, 3). Sedan jämför vi avstånden till alla centroider igen.

---

[egen: resonemang-i-bild]
rubrik: K-means-algoritmen
text: Upprepa: 1. Tilldela, 2. Flytta
bild: bilder/maskininlarning/kmeans-1.svg
alt: Trettio vita datapunkter och två centroider, ett rött och ett blått kryss.
övergång: tona
bakgrund: fokusljus
- 1. Tilldela | bilder/maskininlarning/kmeans-2-1.svg | För varje datapunkt räknar vi ut avståndet till alla centroider.
- 1. Tilldela | bilder/maskininlarning/kmeans-2-2.svg | Den kortaste sträckan avgör vilket kluster punkten tillhör.
- | bilder/maskininlarning/kmeans-2-3.svg |
- | bilder/maskininlarning/kmeans-2-4.svg |
- | bilder/maskininlarning/kmeans-2-5.svg |
- | bilder/maskininlarning/kmeans-2-6.svg |
- | bilder/maskininlarning/kmeans-2-7.svg |
- | bilder/maskininlarning/kmeans-2-8.svg |
- | bilder/maskininlarning/kmeans-2-9.svg |
- | bilder/maskininlarning/kmeans-2-10.svg |
- | bilder/maskininlarning/kmeans-2-11.svg |
- | bilder/maskininlarning/kmeans-2-12.svg |
- | bilder/maskininlarning/kmeans-2.svg |
- 2. Flytta | bilder/maskininlarning/kmeans-3.svg | Vi tar medelvärdet av x-värdena och av y-värdena i varje kluster. Dit flyttar vi centroiden.
- 1. Tilldela | bilder/maskininlarning/kmeans-4-1.svg | Den markerade punkten ligger nu närmare den röda centroiden än den blå. Den byter därför kluster.
- | bilder/maskininlarning/kmeans-4-2.svg |
- 1. Tilldela | bilder/maskininlarning/kmeans-4.svg | När alla punkter har fått sin närmaste centroid igen ser det ut så här:
- 2. Flytta | bilder/maskininlarning/kmeans-5.svg | Centroiderna flyttas igen till mitten av sitt kluster
- 1. Tilldela | bilder/maskininlarning/kmeans-6.svg | Några punkter ligger nu närmare den andra centroiden och byter kluster.
- 2. Flytta | bilder/maskininlarning/kmeans-7.svg | Centroiderna flyttas igen till mitten av sitt kluster
- 1. Tilldela | bilder/maskininlarning/kmeans-8.svg | Några punkter ligger nu närmare den andra centroiden och byter kluster.
- 2. Flytta | bilder/maskininlarning/kmeans-9.svg | Centroiderna flyttas igen till mitten av sitt kluster
- 1. Tilldela | bilder/maskininlarning/kmeans-10.svg | Vi räknar ut avstånden igen. Nu byter ingen punkt kluster, och centroiderna står still. Då är algoritmen klar.
> Punkterna och startcentroiderna är originalets. Klustringen är exakt uträknad med euklidiskt avstånd: 2, 8 och 4 punkter byter kluster i de tre första omtilldelningarna, i den fjärde inga. Ringarna markerar punkter som bytt kluster sedan förra tilldelningen. Den första tilldelningen visas som i originalet: tre exempelpunkter får en linje till varje centroid och sedan sin färg, därefter färgas resten.

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – k-means-klustring i Orange
text: Iris Dataset
bild: bilder/maskininlarning/orange.webp
alt: Orange-symbolen, en glad apelsin med glasögon.
övergång: svep
bakgrund: nätverk

---

[tabell]
rubrik: Fyra sätt att lära av data
| Metod | Vad får vi ut? | Hur går det till? |
| Linjär regression | Ett tal, till exempel ett pris | Vikta indata, summera och lägg till bias. |
| kNN | En klass | Låt de k närmaste grannarna rösta. |
| Logistisk regression | En sannolikhet | Jämför sannolikheten med en gräns för att välja klass. |
| K-means | Kluster | Tilldela punkter och flytta centroider. |

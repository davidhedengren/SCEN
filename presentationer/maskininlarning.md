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
text: Maskininlärning är en gren av AI som skapar system som kan lära och förbättra sig baserat på data, utan uttrycklig programmering.
bild: bilder/maskininlarning/ny-vad-ar-ml.webp
alt: Två händer av ljus sorterar fotografier av katter och hundar i två högar.
övergång: tona
bakgrund: fokusljus
- Dessa system använder sig av **mycket data** och avancerade algoritmer som kan identifiera mönster, göra förutsägelser och fatta beslut, utan mänsklig inblandning.

---

[kort]
rubrik: De tre typerna av maskininlärning
bild: bilder/maskininlarning/ny-tre-typer.webp
alt: Märkta bilder, omärkta punkter som bildar grupper och en kula som hittar vägen genom en labyrint.
band: ja
övergång: tona
bakgrund: fokusljus
- Övervakad inlärning | Algoritmer tränas på märkt data, där rätt svar redan är känt.\\n• Använder indata och känd utdata (etiketter)\\nEx. Klassificering, regression
- Oövervakad inlärning | Algoritmer söker efter dolda mönster och strukturer i omärkt data (inga fördefinierade etiketter)\\nEx. Klustring
- Förstärknings­inlärning | Algoritmer lär sig genom interaktion med en dynamisk miljö.\\n• Baseras på belöningar och straff\\nEx. Spel och robotik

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
text: Övervakad inlärning används i problem som **klassificering** eller **regression**
bild: bilder/maskininlarning/ny-overvakad.webp
alt: En person håller upp ett märkt fotografi av en hund medan märkta bilder strömmar in i en lysande kub.
övergång: tona
bakgrund: fokusljus
- Klassificeringsproblem | Modellen förutsäger vilken **kategori** en given datapunkt tillhör, t.ex. e-postfiltrering, bildigenkänning, sentimentanalys
- Regressionsproblem | Modellen förutsäger ett kontinuerligt **värde** baserat på indata, t.ex. att förutspå bostadspriser, antal klick i webbreklam, försäkringsersättningar osv

---

[egen: bild-och-forklaring]
rubrik: Övervakad inlärning (Supervised learning)
bild: bilder/maskininlarning/ny-overvakad.webp
alt: En person håller upp ett märkt fotografi av en hund medan märkta bilder strömmar in i en lysande kub.
övergång: tona
bakgrund: fokusljus
- Träning | Algoritmen tränas på en stor mängd data där både in- och utdata är kända så att den kan lära sig att identifiera mönster och förstå sambandet mellan in- och utdata
- Testning och utvärdering | Den tränade modellen testas på nya, okända data för att utvärdera dess prestanda och förmåga att göra korrekta förutsägelser.
- Tillämpning | Den optimerade modellen kan sedan tillämpas på ny, osedd data för att lösa problem och fatta beslut baserade på nya inputdata.

---

[egen: inmatning]
etikett: Träningsdata med etiketter (input)
rubrik: Träning
text: Datan delas slumpmässigt upp i träningsdata och testdata. (en vanlig fördelning är 80/20, alltså 80% av datan blir träningsdata och 20% testdata)
Under träningsfasen matas algoritmen med input (data) och dess motsvarande output (etiketter) för att lära sig mönster och skapa en modell.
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
text: Under testfasen används den färdigtränade modellen för att göra förutsägelser på ny data (testdata), där modellens prestanda utvärderas.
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
text: En klassificeringsmatris används för att utvärdera hur bra en klassificeringsmodell presterar genom att **visa vad modellen har gjort rätt** och **vad den har gjort fel**. Den visar resultaten av en klassificeringsmodell i en matris med fyra delar:
bild: bilder/maskininlarning/matris-alla.svg
alt: En matris med riktiga värden i raderna och förutsagda värden i kolumnerna: sant positiva, falskt negativa, falskt positiva och sant negativa.
övergång: tona
bakgrund: fokusljus
- Sant positiva, SP (true positive, TP) | bilder/maskininlarning/matris-tp.svg | Detta är när modellen **korrekt förutspår en positiv klass**. Till exempel, om modellen förutspår att en patient har en sjukdom och patienten faktiskt har sjukdomen.
- Sant negativa, SN (true negative, TN) | bilder/maskininlarning/matris-tn.svg | Detta är när modellen **korrekt förutspår en negativ klass**. Till exempel, om modellen förutspår att en patient inte har en sjukdom och patienten faktiskt inte har sjukdomen.
- Falskt positiva, FP (false positive) | bilder/maskininlarning/matris-fp.svg | Detta är när modellen **felaktigt förutspår en positiv klass**. Till exempel, om modellen förutspår att en patient har en sjukdom men patienten faktiskt inte har sjukdomen. Detta kallas också för ett ”falskt larm”.
- Falskt negativa, FN (false negative) | bilder/maskininlarning/matris-fn.svg | Detta är när modellen **felaktigt förutspår en negativ klass**. Till exempel, om modellen förutspår att en patient inte har en sjukdom men patienten faktiskt har sjukdomen. Detta kallas också för ett ”missat fall”.
> De engelska begreppen står inom parentes första gången. Därefter används de svenska förkortningarna SP, SN, FP och FN.

---

[egen: begrepp-i-bild]
rubrik: Klassificeringsmatris (confusion matrix)
text: Vi tittar på en klassificeringsmatris för vår modell som klassificerar hundar och katter. Vi vill se hur bra modellen klassificerar katter, så vi kallar katter för den ”positiva” klassen.
bild: bilder/maskininlarning/kattmatris-svar-alla.svg
alt: Modellens svar på de fyra testbilderna (hund, katt, katt, och en chihuahua som felaktigt blev katt) ovanför kattmodellens matris: 2 sant positiva, 0 falskt negativa, 1 falskt positiv och 1 sant negativ.
övergång: tona
bakgrund: fokusljus
- Sant positiva (SP) | bilder/maskininlarning/kattmatris-svar-tp.svg | Antalet gånger modellen klassificerade en katt (positiv klass) som en katt.
- Sant negativa (SN) | bilder/maskininlarning/kattmatris-svar-tn.svg | Antalet gånger modellen klassificerade en hund (negativ klass) som en hund.
- Falskt positiva (FP) | bilder/maskininlarning/kattmatris-svar-fp.svg | Antalet gånger modellen klassificerade en hund (negativ klass) som en katt (positiv klass)
- Falskt negativa (FN) | bilder/maskininlarning/kattmatris-svar-fn.svg | Antalet gånger modellen klassificerade en katt (positiv klass) som en hund (negativ klass)

---

[egen: begrepp-i-bild]
rubrik: Utvärderingsmått
text: För att mäta hur bra en modell presterar används olika utvärderingsmått. Vi kommer behandla:
övergång: tona
bakgrund: fokusljus
- Accuracy | bilder/maskininlarning/matt-accuracy.svg | Accuracy mäter hur stor andel av modellens förutsägelser som är korrekta.
- Precision | bilder/maskininlarning/matt-precision.svg | Precision mäter andelen av de förutspådda positiva fallen som faktiskt är korrekta. Med andra ord, det visar modellens **förmåga att undvika falska positiva**.
- Recall | bilder/maskininlarning/matt-recall.svg | Recall mäter andelen av de faktiska positiva fallen som modellen korrekt identifierar. Alltså hur bra modellen är på att **undvika falska negativa**

---

[egen: resonemang-i-bild]
rubrik: Utvärderingsmått
bild: bilder/maskininlarning/utrakning-0.svg
alt: Kattmodellens klassificeringsmatris med 2 och 0 i översta raden och 1 och 1 i nedersta.
övergång: tona
bakgrund: fokusljus
- Accuracy | bilder/maskininlarning/utrakning-1.svg | 75% av förutsägelserna var korrekta
- Precision | bilder/maskininlarning/utrakning-2.svg | 67% av de som klassificerades som katter var faktiskt katter
- Recall | bilder/maskininlarning/utrakning-3.svg | 100% av alla katter klassificerades rätt
> Precision är 2/3 ≈ 0,67. Recall har falskt negativa i nämnaren: 2 / (2 + 0) = 1.

---

[egen: inmatning]
rubrik: Tillämpning
text: När en tränad modell har utvärderats kan den användas för att göra förutsägelser på ny data. Modellen analyserar inskickad input och genererar en output baserad på de mönster den har lärt sig under träningen.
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
text: En **algoritm** är en tydlig och systematisk uppsättning av instruktioner eller regler som används för att lösa ett problem eller utföra en specifik uppgift.
Inom övervakad inlärning används algoritmer som exempelvis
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
text: Linjär regression är en matematisk modell som används för att förutsäga ett **kontinuerligt värde** (output) baserat på en eller flera **indata** (input-variabler).
bild: bilder/maskininlarning/ny-linjar-regression.webp
alt: En rak ljusstråle genom lysande punkter, med tunna trådar som visar avståndet från varje punkt till linjen.
övergång: tona
bakgrund: fokusljus
- Inom maskininlärning används regression för att förutsäga värden där många variabler påverkar resultatet (exempelvis om vi ska förutsäga fastighetspriser)

---

[formel]
rubrik: Linjär regression
formel: y = w · x + b
slutsats: (Jämför med y = kx + m)
övergång: tona
bakgrund: fokusljus
- w | vikt
- b | bias

---

[formel]
rubrik: Linjär regression
formel: y = w₁ · x₁ + w₂ · x₂ + w₃ · x₃ + ⋯ + wₙ · xₙ + b
slutsats: Under träningen justerar modellen vikterna (w) och bias (b) för att minimera felet mellan förutsägelser och de verkliga värdena i träningsdatan.
övergång: tona
bakgrund: fokusljus
- w₁ · x₁ + w₂ · x₂ + w₃ · x₃ + ⋯ + wₙ · xₙ | När vi har fler variabler i input, får varje variabel en tillhörande **vikt**, (w), som beskriver hur mycket den påverkar resultatet.
- b | bias

---

[egen: bild-och-forklaring]
rubrik: Gradientnedstigning
text: **Gradientnedstigning** (gradient descent) är en metod för att iterativt (gradvist) förbättra en AI-modell.
Det är en av de mest grundläggande och effektiva optimeringsmetoderna som används för att träna modeller inom maskininlärning (inte bara vid regression)
bild: bilder/maskininlarning/ny-gradient.webp
alt: En vandrare med lykta går nedför en dimmig sluttning mot dalens lysande botten.
övergång: tona
bakgrund: fokusljus
- Startar slumpmässigt | Modellen börjar med att sätta vikterna (w) och bias (b) till slumpmässiga värden.
- Justerar vikterna | Modellen beräknar åt vilket håll och hur mycket vikterna ska justeras baserat på den aktuella datapunkten för att minska felet mellan förutsägelsen och det verkliga värdet.
- Itererar | När modellen behandlar nya datapunkter förbättras vikterna hela tiden och linjen anpassas gradvis bättre till datan.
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

[formel]
rubrik: Exempel – Förutsäga huspriser
formel: y = w₁x₁ + w₂x₂ + w₃x₃ + b
slutsats: Formeln för linjär regression är: y = w₁x₁ + w₂x₂ + w₃x₃ + b
övergång: tona
bakgrund: fokusljus
- y | Du vill bygga en modell för att förutsäga priset på ett hus (y) baserat på tre faktorer (x₁, x₂, x₃)
- x₁ | Storlek i m²
- x₂ | Antal rum
- x₃ | Om det finns pool (1 = ja, 0 = nej)

---

[egen: begrepp-i-bild]
rubrik: Exempel – Förutsäga huspriser
bild: bilder/maskininlarning/hustabell.svg
alt: Tabell med fyra hus: storlek, antal rum, pool och pris i tusentals kronor.
övergång: tona
bakgrund: fokusljus
- Efter träning skulle formeln kunna se ut såhär: | bilder/maskininlarning/hustabell-modell.svg | y = 15x₁ + 120x₂ + 800x₃ + 200
- Vilken faktor verkar påverka priset mest? | bilder/maskininlarning/hustabell-modell.svg |
> Tabellen visar vad formeln förutsäger för de fyra husen: 2980, 1760, 3400 och 2030 tkr. Modellen ligger nära men träffar inte exakt.
> Poolen har störst vikt (800), men storleken bidrar mest till priset: 15 · 100 = 1500 för ett hus på 100 m². En vikt måste jämföras med storleken på indatan.

---

[egen: begrepp-i-bild]
rubrik: Exempel – Förutsäga huspriser
text: y = w₁x₁ + w₂x₂ + w₃x₃ + b
bild: bilder/maskininlarning/hustabell-fel-1-0.svg
alt: Hustabellen med första huset markerat: 100 m², 4 rum, pool, 2500 tkr. Under tabellen visas det verkliga priset; det förutsagda priset och felet visas när felet beräknas.
övergång: tona
bakgrund: fokusljus
- Startar slumpmässigt | bilder/maskininlarning/hustabell-fel-1-0.svg | Modellen sätter först vikterna och bias till slumpmässiga värden, t.ex.\\nw₁ = 10     w₂ = 50     w₃ = 500     b = 100
- Beräknar felet | bilder/maskininlarning/hustabell-fel-1.svg | Modellen beräknar skillnaden mellan det verkliga priset och det förutsagda priset för det första huset:\\nVerkligt pris: 2500 tkr\\nFörutsagt pris: y = 10 · 100 + 50 · 4 + 500 · 1 + 100 = 1800 tkr\\nFel: 2500 − 1800 = 700
- Justerar vikterna | bilder/maskininlarning/hustabell-fel-1.svg | Felet är positivt, vilket betyder att modellen underskattar. Vikterna ökas något till nästa iteration för att bättre anpassa sig till datan. Exempelvis:\\nw₁ = 12     w₂ = 80     w₃ = 600     b = 150
- ↻ | bilder/maskininlarning/hustabell-fel-1.svg | Modellen går tillbaka till steg två och beräknar felet med de nya vikterna för nästa datapunkt (hus)

---

[egen: begrepp-i-bild]
rubrik: Exempel – Förutsäga huspriser
text: y = w₁x₁ + w₂x₂ + w₃x₃ + b
bild: bilder/maskininlarning/hustabell-fel-2-0.svg
alt: Hustabellen med andra huset markerat: 80 m², 3 rum, ingen pool, 1800 tkr. Under tabellen visas det verkliga priset; det förutsagda priset och felet visas när felet beräknas.
övergång: tona
bakgrund: fokusljus
- Nya vikter | bilder/maskininlarning/hustabell-fel-2-0.svg | w₁ = 12     w₂ = 80     w₃ = 600     b = 150
- Beräknar felet | bilder/maskininlarning/hustabell-fel-2.svg | Skillnaden mellan verkligt pris och förutsagt pris för andra huset:\\nVerkligt pris: 1800 tkr\\nFörutsagt pris: y = 12 · 80 + 80 · 3 + 600 · 0 + 150 = 1350 tkr\\nFel: 1800 − 1350 = 450
- Justerar vikterna | bilder/maskininlarning/hustabell-fel-2.svg | Modellen underskattar fortfarande och vikterna ökas ytterligare till nästa datapunkt. Exempelvis:\\nw₁ = 14     w₂ = 90     w₃ = 600     b = 180
- ↻ | bilder/maskininlarning/hustabell-fel-2.svg | Denna process fortsätter tills alla datapunkter är analyserade och modellen har lärt sig att minimera felet
> w₃ står kvar på 600 eftersom det andra huset saknar pool (x₃ = 0). Vid gradientnedstigning ändras en vikt bara när dess indata inte är 0.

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
text: En annan vanlig algoritm inom övervakad inlärning är **närmaste granne-klassificerare** och används oftast vid klassificeringsproblem (ibland även vid regression)
bild: bilder/maskininlarning/ny-granne.webp
alt: Ett villaområde ovanifrån där ett nytt hus är förbundet med sina tre närmaste grannar.
bild-vänster: ja
övergång: svep
bakgrund: fokusljus
- Algoritmen, givet en input, väljer den klass som den närmaste datapunkten tillhör.
- En av de enklaste klassificerarna eftersom den inte kräver någon träning.

---

[egen: resonemang-i-bild]
rubrik: Närmaste granne-klassificerare
text: Vi tittar på följande dataset:
bild: bilder/maskininlarning/granne-data.svg
alt: Röda och blå träningspunkter. Den nya datapunkten visas i nästa steg.
övergång: tona
bakgrund: fokusljus
- Vilken klass skulle algoritmen ge denna datapunkt? | bilder/maskininlarning/granne-0.svg |
- Blå | bilder/maskininlarning/granne-1.svg | eftersom den närmaste grannen är blå

---

[egen: resonemang-i-bild]
rubrik: k närmaste grannar (kNN)
text: k närmaste grannar (k-nearest neighbors, kNN) väljer den vanligaste klassen av **de k närmaste** datapunkterna.
bild: bilder/maskininlarning/knn-0.svg
alt: Röda och blå träningspunkter och en ny vit datapunkt nära gränsen mellan dem.
övergång: tona
bakgrund: fokusljus
- k = 1 | bilder/maskininlarning/knn-1.svg | Om vi väljer k = 1 klassificeras testdatan som röd
- k = 3 | bilder/maskininlarning/knn-3.svg | Om vi väljer k = 3 klassificeras testdatan som blå

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – kNN i Orange
text: Breast Cancer Wisconsin dataset
bild: bilder/maskininlarning/orange.webp
alt: Orange-symbolen, en glad apelsin med glasögon.
övergång: svep
bakgrund: nätverk
- Du kommer att arbeta med datasetet **”Breast Cancer Wisconsin”**, som är inbyggt i Orange.
- Datasetet innehåller medicinsk information om tumörer från patienter och används för att förutsäga om en tumör är **godartad (benign)** eller **elakartad (malignant)** baserat på egenskaper hos cellerna i ett vävnadsprov.

---

[egen: bild-och-forklaring]
rubrik: Klassificeringsmatris för Breast Cancer-datasetet
text: Beräkna accuracy, precision och recall utifrån klassificeringsmatrisen
bild: bilder/maskininlarning/orange-matris.svg
alt: Klassificeringsmatris från Orange. Benign: 435 rätt och 9 som malign. Malign: 16 som benign och 223 rätt. Totalt 683.
övergång: tona
bakgrund: fokusljus
- Sant positiva (SP) | Modellen klassificerar korrekt en tumör som elakartad (positiv)
- Sant negativa (SN) | Modellen klassificerar korrekt en tumör som godartad (negativ)
- Falskt positiva (FP) | Modellen klassificerar felaktigt en godartad tumör som elakartad
- Falskt negativa (FN) | Modellen klassificerar felaktigt en elakartad tumör som godartad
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
- Precision | bilder/maskininlarning/orange-utrakning-2.svg | 96% av tumörerna som klassificerades som elakartade var elakartade
- Recall | bilder/maskininlarning/orange-utrakning-3.svg | 93% av de elakartade tumörerna hittades
> Rutorna som formeln använder tänds i matrisen: accuracy SP och SN, precision SP och FP, recall SP och FN.

---

[två-tal]
rubrik: Kan accuracy lura?
text: Tänk dig 1 000 tumörer där 900 är godartade och 100 är elakartade. En modell som alltid svarar ”godartad” har rätt i nio fall av tio utan att ha lärt sig något.
övergång: tona
bakgrund: fokusljus
- 90% | accuracy: 900 av 1 000 svar är rätt
- 0% | recall: modellen hittar ingen av de 100 elakartade tumörerna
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
bild: bilder/maskininlarning/sigmoid-formel.svg
alt: En S-formad sigmoidkurva och formeln f(x) = 1 / (1 + e^(−x)).
övergång: svep
bakgrund: fokusljus
- Logistisk regression används ofta för att dela in data i två klasser (binär klassificering). T.ex. om en tumör är elakartad eller godartad.
- Den tar inputdata och använder en matematisk funktion som kallas sigmoid-funktion, eller logistisk funktion, för att beräkna **sannolikheten** att en datapunkt tillhör en viss klass.
- I fallet med tumörerna klassificerar modellen en datapunkt som ”elakartad” (1) om sannolikheten är större än 50%, annars klassificeras den som ”godartad” (0).

---

[egen: resonemang-i-bild]
rubrik: Logistisk regression
bild: bilder/maskininlarning/logistisk-0.svg
alt: Sigmoidkurva med tumörstorlek på x-axeln och elakartad ja eller nej på y-axeln.
övergång: tona
bakgrund: fokusljus
- y ≈ 0,4 | bilder/maskininlarning/logistisk-1.svg | 0,4 < 0,5 så den klassificeras som ”Nej” med 60% säkerhet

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
- Träning | Datan har inga fördefinierade etiketter eller kategorier.\\nAlgoritmen identifierar mönster och strukturer i datan.
- Klustring | Algoritmer kan gruppera data i kluster baserat på likheter, vilket kan avslöja intressanta insikter och samband.

---

[egen: resonemang-i-bild]
rubrik: K-means-klustring
text: K-means är en algoritm för **klustring**, en form av oövervakad inlärning som används för att dela in data i grupper baserat på likheter
bild: bilder/maskininlarning/kluster-k3-0.svg
alt: Ett punktmoln med vita datapunkter utan etiketter.
övergång: tona
bakgrund: fokusljus
- k representerar antalet grupper (kluster) datan ska delas in i | bilder/maskininlarning/kluster-k3-0.svg |
- | bilder/maskininlarning/kluster-k3-c1.svg |
- | bilder/maskininlarning/kluster-k3-c2.svg |
- | bilder/maskininlarning/kluster-k3-1.svg |
- | bilder/maskininlarning/kluster-k3-1.svg | Här är k = 3 eftersom datan delas in i 3 kluster

---

[egen: bild-och-forklaring]
rubrik: K-means-algoritmen
text: Först bestäms värdet på k (hur många kluster datan ska delas in i). Algoritmen placerar sedan k **centroider** slumpmässigt och upprepar följande steg:
– En centroid är ett klusters mittpunkt (dvs. medelpunkten av alla datapunkter i klustret)
bild: bilder/maskininlarning/kmeans-0.svg
alt: Trettio vita datapunkter. Centroiderna sätts ut på nästa bild.
övergång: tona
bakgrund: fokusljus
- 1. Tilldela | varje datapunkt det kluster vars centroid är närmast
- 2. Flytta | varje centroid till medelpunkten (genomsnittet) av alla datapunkter som tillhör det klustret
- (För den här datamängden kanske 2 är ett bra värde på k, så vi sätter ut 2 centroider)

---

[egen: resonemang-med-logg]
rubrik: K-means-algoritmen
text: Upprepa: 1. Tilldela, 2. Flytta
bild: bilder/maskininlarning/kmeans-1.svg
alt: Trettio vita datapunkter och två centroider, ett rött och ett blått kryss.
övergång: tona
bakgrund: fokusljus
- 1. Tilldela | bilder/maskininlarning/kmeans-2-1.svg | För varje datapunkt beräknas avståndet till samtliga centroider.
- 1. Tilldela | bilder/maskininlarning/kmeans-2-2.svg | Ofta används det euklidiska avståndet: d = √((xᵢ − x꜀)² + (yᵢ − y꜀)²), där (xᵢ, yᵢ) är datapunktens koordinater och (x꜀, y꜀) centroidens koordinater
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
- 2. Flytta | bilder/maskininlarning/kmeans-3.svg | Medelpunkten för de röda och blå datapunkterna beräknas och centroiderna flyttas till medelpunkten
- 1. Tilldela | bilder/maskininlarning/kmeans-4-1.svg | Nu kan flera datapunkter vara närmare en annan centroid och byter därför kluster. Vi ser t.ex. att denna datapunkt nu tillhör det röda klustret
- | bilder/maskininlarning/kmeans-4-2.svg |
- 1. Tilldela | bilder/maskininlarning/kmeans-4.svg | Efter att ha beräknat den närmsta centroiden för alla datapunkter igen kan det se ut såhär:
- 2. Flytta | bilder/maskininlarning/kmeans-5.svg | Centroiderna flyttas återigen till medelpunkten av datapunkterna som tillhör det klustret
- 1. Tilldela | bilder/maskininlarning/kmeans-6.svg | Nu kan flera datapunkter vara närmare en annan centroid och byter därför kluster.
- 2. Flytta | bilder/maskininlarning/kmeans-7.svg | Centroiderna flyttas återigen till medelpunkten av datapunkterna som tillhör det klustret
- 1. Tilldela | bilder/maskininlarning/kmeans-8.svg | Nu kan flera datapunkter vara närmare en annan centroid och byter därför kluster.
- 2. Flytta | bilder/maskininlarning/kmeans-9.svg | Centroiderna flyttas återigen till medelpunkten av datapunkterna som tillhör det klustret
- 1. Tilldela | bilder/maskininlarning/kmeans-10.svg | Återigen beräknas avståndet för varje datapunkt till samtliga centroider. Algoritmen är klar när inga datapunkter byter kluster och centroiderna slutar flytta på sig
> Punkterna och startcentroiderna är originalets. Klustringen är exakt uträknad med euklidiskt avstånd: 2, 8 och 4 punkter byter kluster i de tre första omtilldelningarna, i den fjärde inga. Ringarna markerar punkter som bytt kluster sedan förra tilldelningen. Den första tilldelningen visas som i originalet: tre exempelpunkter får en linje till varje centroid och sedan sin färg, därefter färgas resten.

---

[egen: bild-och-forklaring]
rubrik: Aktivitet – k-means-klustring i Orange
text: Iris Dataset
bild: bilder/maskininlarning/orange.webp
alt: Orange-symbolen, en glad apelsin med glasögon.
övergång: svep
bakgrund: nätverk

# Maskininlärning – regi och bildprompter

Manuset bygger på David Hedengrens *Maskininlärning.pptx* och följer originalet bild för bild. Rubriker och brödtext är originalets. Rubriker och begrepp har det svenska namnet först och det engelska inom parentes första gången, till exempel *Sant positiva, SP (true positive, TP)* och *Gradientnedstigning (gradient descent)*. Accuracy, precision och recall står på engelska. Därefter används bokens förkortningar: SP, SN, FP och FN.

## Klickregi

- **Scen 7 · Träning.** Sju märkta bilder ligger i en hög. Varje klick skickar nästa bild med etikett längs pilen, upp över *Algoritm*-lådan och ner i den. Lådan lyser starkare för varje exempel.
- **Scen 8 · Testning.** Fyra bilder utan etikett passerar den tränade modellen och landar i en svarslista. Etiketten blir grön (✓) när svaret är rätt och röd (✗) när det är fel. Stanna vid den sista: chihuahuan klassas som *Katt*. Låt klassen se felet innan matrisen visas.
- **Scen 9–11 · Matris och mått.** Ett begrepp per klick. Rutan i matrisen tänds, förklaringen fälls ut och tidigare begrepp tonas ned. På scen 10 visar en miniatyr av testsvaren varifrån siffrorna kommer.
- **Scen 12 · Uträkning.** Accuracy, precision och recall räknas ut en rad i taget. Minimatrisen i hörnet tänder rutorna som formeln använder.
- **Scen 13 · Tillämpning.** Nakenkatten passerar modellen.
- **Scen 14 · Algoritm?** Lådan med frågan leder in i algoritmerna på scen 15.
- **Scen 20–21 · Gradientnedstigning.** Linjen flyttas iteration för iteration. En felmätare visar hur medelkvadratfelet minskar: 48,7 → 19,8 → 5,6 → 1,2. Värdena är uträknade från diagrammets punkter och linjer.
- **Scen 23–25 · Huspriser.** Först formeln efter träning och vad den förutsäger för alla fyra husen. Sedan markeras ett hus i taget. Det verkliga priset syns direkt; det förutsagda priset och felet, skillnaden mellan staplarna, visas först när felet beräknas, som i originalet.
- **Scen 29–30 · Närmaste granne och kNN.** Först bara träningsdatan, sedan frågepunkten, sedan svaret. På kNN-bilden k = 1 och k = 3.
- **Scen 41 · K-means-klustring.** Klustren ringas in ett i taget, som i originalet, innan k = 3 förklaras.
- **Scen 42 · K-means-algoritmen.** Bara datapunkterna syns. Centroiderna sätts ut när scen 43 börjar, efter texten om att vi sätter ut två centroider.
- **Scen 33 · Facit.** Accuracy, precision och recall för Breast Cancer-matrisen, en i taget, med de använda rutorna tända.
- **Scen 43 · K-means.** Den första tilldelningen visas som i originalet: tre exempelpunkter markeras en i taget, linjen till den röda och sedan den blå centroiden ritas, och punkten får sin färg. Därefter färgas resten. I nästa tilldelning pekar en pil först på en punkt som byter kluster. Sedan växlar tilldela och flytta tills inga punkter byter kluster. Klustringen är exakt uträknad.

## Från PowerPoint till SCEN

| SCEN | Mall | Innehåll |
|---|---|---|
| 1–3 | bildregi, text-bild, kort | Titel, *Vad är maskininlärning?*, de tre typerna |
| 4 | avsnitt | Del 1 · Övervakad inlärning |
| 5–6 | bild-och-forklaring | Övervakad inlärning: klassificering och regression, sedan träning, testning och tillämpning |
| 7–8 | inmatning (ny mall) | Träningsdata matas in i lådan; testbilder klassificeras rätt eller fel |
| 9–11 | begrepp-i-bild (ny mall) | Klassificeringsmatris, kattmatris, utvärderingsmått |
| 12 | resonemang-i-bild | Uträkning av accuracy, precision och recall |
| 13–15 | inmatning, fri, bild-och-forklaring | Tillämpning med nakenkatten; *Algoritm?*; algoritmerna |
| 16 | avsnitt | Del 2 · Linjär regression |
| 17–25 | text-bild, formel, bild-och-forklaring, resonemang-i-bild, begrepp-i-bild | Linjär regression, gradientnedstigning, huspriser |
| 26 | bild-och-forklaring | Aktivitet: linjär regression i Orange |
| 27 | avsnitt | Del 3 · Klassificering |
| 28–31 | text-bild, resonemang-i-bild, bild-och-forklaring | Närmaste granne, kNN, Orange-aktivitet |
| 32–35 | bild-och-forklaring, resonemang-i-bild, två-tal, jämförelse | Breast Cancer-matrisen, facit, *Kan accuracy lura?*, *Precision eller recall* |
| 36 | bild-och-forklaring | Aktivitet: rekommendationssystem med kNN |
| 37–38 | bild-och-forklaring, resonemang-i-bild | Logistisk regression |
| 39 | avsnitt | Del 4 · Oövervakad inlärning |
| 40–44 | bild-och-forklaring, resonemang-med-logg | Oövervakad inlärning, k-means, Iris-aktiviteten |

## Beslut

1. **Orange-matrisen (scen 32).** Rättad: med elakartad som positiv klass pekar SP på 223 och SN på 435. I originalet var de omkastade.
2. **Precision och recall (scen 11–12).** Recall har falskt negativa i nämnaren och precision är 2/3 ≈ 0,67.
3. **K-means (scen 43).** Klustringen är exakt uträknad från originalets 30 punkter och två startcentroider. Det krävs fyra flyttar innan inga punkter byter kluster (2, 8 och 4 byten), så scenen har nio klicksteg i stället för fem. De extra stegen återanvänder originalets formuleringar.
4. **Nya faktabilder (scen 33–35).** Facit till Breast Cancer-matrisen, *Kan accuracy lura?* och *Precision eller recall – vilket är viktigast?*. Facit räknas från matrisen. *Kan accuracy lura?* använder ett tänkt exempel med 900 godartade och 100 elakartade tumörer: en modell som alltid svarar ”godartad” får 90 % accuracy och recall 0. I Breast Cancer-datasetet (444 av 683 godartade) ger samma knep bara 65 %, vilket inte känns som hög accuracy. Det står i talaranteckningen.
5. **Avsnittsbilder (scen 4, 16, 27, 39)** markerar de fyra delarna. Kapitelbilderna visar samma låda i fyra situationer.
6. **Originalbilder som inte används:** bandbilden som kapitelmarkör, ljusbanorna bakom husexemplet, nätverksbilden på logistisk regression och kNN, originalets röda pilar (ersatta av mallarnas pilar). Nätverksbilden på scen 15 och 17 är ersatt av L och M nedan. Filen ligger kvar i mappen.

## Nya bilder

De genererade bilderna ligger i `bilder/maskininlarning/` med prefixet `ny-`. Originalbilderna ligger kvar.

| Bild | Fil |
|---|---|
| 1 Titel (bildregi, hero) | ny-titel |
| 2 Vad är maskininlärning? | ny-vad-ar-ml |
| 3 De tre typerna (band) | ny-tre-typer |
| 5–6 Övervakad inlärning | ny-overvakad |
| 7, 8, 13, 14 Lådan | ny-lada |
| 7, 8, 13 Djurkort | ny-trana-1 … 7, ny-test-1 … 4, ny-nakenkatt (uppdelade ur ett rutnät) |
| 20 Gradientnedstigning | ny-gradient |
| 28 Närmaste granne | ny-granne |
| 40 Oövervakad inlärning | ny-oovervakad |
| 4, 16, 27, 39 Kapitelbilder | ny-del-1 … 4 |
| 15 Algoritmer | ny-algoritmer (beskuren till kvadrat, den tomma högra halvan borttagen) |
| 17 Linjär regression | ny-linjar-regression |

Mallen *Bild och förklaring* ger nu breda fotografier en bildkolumn på upp till 740 px. Diagram (SVG) och bilder under 560 px behåller den gamla bredden, så andra presentationer påverkas inte.

## Bildprompter

Alla bilder utom den valfria J är genererade. Prompterna ger en sammanhållen serie som passar temat *natt* (mörk marinblå bakgrund, turkos accent, varm bärnstensfärgad detalj). Prompterna är på engelska eftersom de flesta bildgeneratorer ger jämnast resultat så. Text, siffror och etiketter sätts alltid i presentationen, aldrig i bilden.

**Lägg till detta stilblock sist i varje prompt (utom djurfotona i C):**

> Style: cinematic editorial 3D illustration, deep midnight-navy background (#070D17), cool teal light (#3DD6D0) as the main accent with one small warm amber highlight (#FFB547), soft volumetric light, subtle film grain, calm and premium, lots of negative space. No text, no letters, no numbers, no logos, no watermark, no UI elements.

Spara bilderna som PNG i `bilder/maskininlarning/` med filnamnen nedan och kör `python scripts/till-webp.py`. Originalbilderna ligger kvar tills vi bestämt att de ska bytas.

### A · Titelbild – scen 1 (`ny-titel.png`, 16:9)

> A single small glowing glass cube floating in darkness on the right third of the frame. Hundreds of tiny photographs of cats and dogs drift towards it from the left like a slow stream of particles, becoming smaller and brighter as they approach. Inside the cube, faint lines of light form a pattern. The left half of the image stays dark and empty for the title.

*Varför:* knyter titeln direkt till presentationens bärande bild – data som matas in i lådan.

### B · Lådan – scen 6, 7, 12 och 13 (`ny-lada.png`, 1:1, transparent bakgrund)

Den viktigaste bilden. Den används som algoritm i träningen och som tränad modell i testet, och den glöder i mallen när data matas in.

> A single cube-shaped machine learning model, front three-quarter view, centered, fully visible with even margins. Smoked dark glass with brushed metal edges. Inside, a dense lattice of fine teal light filaments and tiny nodes, brightest in the core, with one small amber spark at the center. A narrow intake slot on the left face. Product-render lighting, crisp edges, soft reflection underneath. Isolated on a transparent background (PNG with alpha), no floor, no shadow outside the cube.

*Tips:* klarar generatorn inte transparens, be om *“isolated on a pure black background”*. Jag kan frilägga bilden.

### C · Träning, test och tillämpning – scen 6, 7 och 12 (1:1, en bild per djur)

Korten i mallen har vit bakgrund, så en ljus och enhetlig studiomiljö ger en lugn serie. Generera bilderna en och en med samma grundprompt:

> Studio photograph of [ANIMAL], whole animal visible, sitting, eye level, centered with generous margin. Plain soft off-white seamless backdrop, soft diffused light from the left, gentle shadow, sharp focus on the eyes, natural fur. Square format. Consistent framing for a series. No props, no collar tags, no text.

| Fil | [ANIMAL] |
|---|---|
| `trana-1-katt.png` | a grey tabby cat |
| `trana-2-hund.png` | a golden retriever |
| `trana-3-katt.png` | a black cat with green eyes |
| `trana-4-hund.png` | a black-and-white border collie |
| `trana-5-katt.png` | a ginger cat |
| `trana-6-hund.png` | a brown dachshund |
| `trana-7-katt.png` | a white Persian cat |
| `test-1.png` | a fluffy beagle puppy |
| `test-2.png` | a brown tabby cat lying down |
| `test-3.png` | a small grey kitten |
| `test-4.png` | **a tiny fawn chihuahua with large upright pointed ears, sitting upright with its tail curled around its paws, its compact silhouette resembling a cat** |
| `nakenkatt.png` | a hairless Sphynx cat with large ears and wrinkled skin |

*Varför chihuahuan ser ut så:* modellens fel ska kännas begripligt. Stora spetsiga öron och en kattlik sittställning gör att klassen förstår varför modellen tar miste.

### D · Vad är maskininlärning? – scen 2 (`ny-vad-ar-ml.png`, 4:5)

> A pair of hands, made of soft teal light, sorting a scattered pile of small photographs on a dark table into two neat stacks. One photo is held mid-air between the stacks. The scene suggests learning a rule from many examples rather than following instructions.

### E · De tre typerna – scen 3 (`ny-tre-typer.png`, 3:1 bred banderoll)

> A wide panoramic strip divided into three seamless zones from left to right. Left: small glowing tiles, each with a tiny colored tag attached (learning from labeled examples). Center: untagged glowing points that drift together into three loose groups (finding structure without labels). Right: a small glowing marble choosing a path through a simple maze, with a faint amber glow at the exit (learning from reward). Same lighting across the whole strip.

### F · Övervakad inlärning – scen 4–5 (`ny-overvakad.png`, 4:5)

> A teacher-like figure seen from behind, silhouetted, holding up one photo card with a small colored tag while a glowing cube on the desk in front of them receives a stream of similarly tagged cards. Warm desk lamp as the amber accent, everything else in cool teal and navy.

### G · Gradientnedstigning – scen 18 (`ny-gradient.png`, 4:5)

> A lone hiker with a small amber lantern descending a misty valley at night, taking careful steps downhill. The fog is so thick that only the slope right at their feet is visible. The terrain is a smooth curved landscape with faint teal contour lines, and the lowest point of the valley glows softly in the distance.

*Varför:* modellen ser bara lutningen där den står och tar små steg nedåt mot det minsta felet.

### H · Närmsta granne – scen 25 (`ny-granne.png`, 4:5)

> Top-down view of a small night-time neighborhood. Houses have softly glowing roofs, some teal and some amber. One new house in the middle has an unlit roof. Faint circles of light spread from it to its three nearest neighbors.

### I · Oövervakad inlärning – scen 33 (`ny-oovervakad.png`, 4:5)

> Dozens of smooth pebbles, shells and glass beads without any labels on a dark surface. Without any hand touching them, they have drifted into three loose groups by shape and color. Soft teal light from above, one amber bead slightly apart from the groups.

### J · Valfri: Rekommendationssystem – scen 36 (`ny-rekommendation.png`, 16:9)

Originalet har ingen bild här. Om scenen behöver en:

> A long shelf of blank film and music covers in muted colors stretching into darkness. A few covers that are similar to one highlighted cover glow teal, as if recommended. Left half of the frame dark for text.

### K · Kapitelbilder – scen 4, 16, 27 och 39 (2:3 stående)

Kapitelbilderna fyller högerkanten på avsnittsbilden (760 × 1080 px) och tonar in i bakgrunden från vänster. Befintliga bilder går att använda tekniskt, men varje del öppnar redan med sin bild på nästa scen (övervakad, gradient, granne, oövervakad), så samma bild skulle synas två gånger i rad. Bandbilden *De tre typerna* har rätt motiv men för låg upplösning för en hel kant.

Låt i stället **lådan** bära serien: samma glaskub i fyra situationer. Bifoga `ny-lada.png` som referensbild så att kuben blir likadan i alla fyra.

**Gemensam början:**

> Vertical 2:3 composition. The same smoked-glass cube with brushed metal edges and fine teal light filaments inside as in the reference image, placed slightly below the center. The left edge of the image fades into pure darkness.

| Fil | Fortsättning |
|---|---|
| `ny-del-1.png` · Övervakad inlärning | A gentle stream of small photo cards, each with a tiny glowing colored tag, floats down from above into the cube's intake slot. The cube glows brighter where the cards enter. |
| `ny-del-2.png` · Linjär regression | Dozens of small glowing points hover in the dark around the cube like a scatter plot. A single straight beam of teal light shoots out of the cube and passes neatly through the middle of the points, with one amber point exactly on the line. |
| `ny-del-3.png` · Klassificering | Small objects enter the cube from above and leave below, sorted into two separate glowing trays, one teal and one amber. |
| `ny-del-4.png` · Oövervakad inlärning | The cube stands still while untagged pebbles and glass beads on the dark floor around it have drifted into three loose groups, each with a faint glow. No tags anywhere. |

Lägg till stilblocket sist. Lägg sedan in bilderna med `bild: bilder/maskininlarning/ny-del-N.webp` på avsnittsbilderna.

### L · Algoritmer – scen 15 (`ny-algoritmer.png`, 16:9)

Följer upp *Algoritm?* på scen 14: lådan öppnas och visar vad som finns inuti. Bifoga `ny-lada.png` som referens.

> The same glass cube as in the reference image, now opened like a box with its lid hovering above it. From the open top rise five small floating glowing symbols in a gentle arc: a small branching tree, a straight line through a few dots, a cluster of dots around one highlighted dot, a soft bell-shaped curve, and a smooth S-shaped curve. Soft teal light pours out of the cube; one symbol has a faint amber glow. The cube sits in the left half; the right part of the frame is calm and dark.

*Varför:* symbolerna motsvarar algoritmerna i listan i samma ordning: beslutsträd, linjär regression, kNN, Naive Bayes (sannolikhetskurva) och logistisk regression utan text i bilden.

### M · Linjär regression – scen 17 (`ny-linjar-regression.png`, 16:9)

> A dark landscape seen from slightly above, with dozens of small glowing points scattered across it like lanterns, rising gently from left to right. A single straight beam of teal light runs through the middle of the points, close to all of them but touching only a few. Thin faint vertical threads of light connect each point to the beam, showing the distance. One point near the beam glows amber.

*Varför:* de tunna trådarna är felen som modellen minimerar, samma idé som felstaplarna i husexemplet.

### Bilder som behålls

- **Orange-symbolen** på aktivitetsbilderna. Den är verktygets egen symbol och visar direkt vilket program eleverna ska öppna.
- **Diagram, matriser och tabeller** är ritade i SVG utifrån originalets data och ska inte ersättas av genererade bilder.

# Maskininlärning – regi och bildprompter

Manuset bygger på David Hedengrens *Maskininlärning.pptx* och följer originalet bild för bild. Rubriker och brödtext är originalets. Rubriker och begrepp har det svenska namnet först och det engelska inom parentes första gången, till exempel *Sant positiva, SP (true positive, TP)* och *Gradientnedstigning (gradient descent)*. Accuracy, precision och recall står på engelska. Därefter används bokens förkortningar: SP, SN, FP och FN.

## Klickregi

- **Scen 6 · Träning.** Sju märkta bilder ligger i en hög. Varje klick skickar nästa bild med etikett längs pilen in i *Algoritm*-lådan, som lyser starkare för varje exempel.
- **Scen 7 · Testning.** Fyra bilder utan etikett passerar den tränade modellen och landar i en svarslista. Stanna vid den sista: chihuahuan klassas som *Katt*. Låt klassen se felet innan matrisen visas.
- **Scen 8–10 · Matris och mått.** Ett begrepp per klick. Rutan i matrisen tänds, förklaringen fälls ut och tidigare begrepp tonas ned.
- **Scen 11 · Uträkning.** Accuracy, precision och recall räknas ut en rad i taget med kattmodellens matris i hörnet.
- **Scen 12 · Tillämpning.** Nakenkatten passerar modellen.
- **Scen 18–23 · Regression.** Gradientnedstigningen och husexemplet följer originalets steg.
- **Scen 26–27 · kNN.** Frågepunkten, sedan k = 1 och k = 3.
- **Scen 35–36 · K-means.** Tilldela och flytta växlar i nio klick tills inga punkter byter kluster. Klustringen är exakt uträknad.

## Från PowerPoint till SCEN

| SCEN | Mall | Innehåll |
|---|---|---|
| 1–3 | titel, text-bild, kort | Titel, *Vad är maskininlärning?*, de tre typerna |
| 4–5 | bild-och-forklaring | Övervakad inlärning: klassificering och regression, sedan träning, testning och tillämpning |
| 6–7 | inmatning (ny mall) | Träningsdata matas in i lådan; testbilder klassificeras |
| 8–10 | begrepp-i-bild (ny mall) | Klassificeringsmatris, kattmatris, utvärderingsmått |
| 11 | resonemang-i-bild | Uträkning av accuracy, precision och recall |
| 12–13 | inmatning, fri | Tillämpning med nakenkatten; *Algoritm?* |
| 14–23 | bild-och-forklaring, text-bild, formel | Algoritmer, linjär regression, gradientnedstigning, huspriser |
| 24 | bild-och-forklaring | Aktivitet: linjär regression i Orange |
| 25–29 | text-bild, resonemang-i-bild, bild-och-forklaring | Närmsta granne, kNN, Orange-aktivitet, Breast Cancer-matrisen |
| 30 | bild-och-forklaring | Aktivitet: rekommendationssystem med kNN |
| 31–32 | bild-och-forklaring, resonemang-i-bild | Logistisk regression |
| 33–37 | bild-och-forklaring, resonemang-med-logg | Oövervakad inlärning, k-means, Iris-aktiviteten |

## Att bestämma tillsammans

1. **Orange-matrisen (scen 29).** Rättad: med elakartad som positiv klass pekar SP på 223 och SN på 435. I originalet var de omkastade.
2. **Precision och recall (scen 10–11).** Recall har falskt negativa i nämnaren och precision är 2/3 ≈ 0,67.
3. **K-means (scen 36).** Klustringen är exakt uträknad från originalets 30 punkter och två startcentroider. Det krävs fyra flyttar innan inga punkter byter kluster (2, 8 och 4 byten), så scenen har nio klicksteg i stället för fem. De extra stegen återanvänder originalets formuleringar.
4. **Originalbilder som inte används:** bandbilden som kapitelmarkör, ljusbanorna bakom husexemplet, nätverksbilden på logistisk regression och kNN, originalets röda pilar (ersatta av mallarnas pilar).

## Nya bilder

De genererade bilderna ligger i `bilder/maskininlarning/` med prefixet `ny-`. Originalbilderna ligger kvar.

| Bild | Fil |
|---|---|
| 1 Titel (bildregi, hero) | ny-titel |
| 2 Vad är maskininlärning? | ny-vad-ar-ml |
| 3 De tre typerna (band) | ny-tre-typer |
| 4–5 Övervakad inlärning | ny-overvakad |
| 6, 7, 12, 13 Lådan | ny-lada |
| 6, 7, 12 Djurkort | ny-trana-1 … 7, ny-test-1 … 4, ny-nakenkatt (uppdelade ur ett rutnät) |
| 18 Gradient descent | ny-gradient |
| 25 Närmaste granne | ny-granne |
| 33 Oövervakad inlärning | ny-oovervakad |

Mallen *Bild och förklaring* ger nu breda fotografier en bildkolumn på upp till 740 px. Diagram (SVG) och bilder under 560 px behåller den gamla bredden, så andra presentationer påverkas inte.

## Bildprompter

Bilderna i utkastet är originalets. Prompterna nedan ger en sammanhållen serie som passar temat *natt* (mörk marinblå bakgrund, turkos accent, varm bärnstensfärgad detalj). Prompterna är på engelska eftersom de flesta bildgeneratorer ger jämnast resultat så. Text, siffror och etiketter sätts alltid i presentationen, aldrig i bilden.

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

### J · Valfri: Rekommendationssystem – scen 30 (`ny-rekommendation.png`, 16:9)

Originalet har ingen bild här. Om scenen behöver en:

> A long shelf of blank film and music covers in muted colors stretching into darkness. A few covers that are similar to one highlighted cover glow teal, as if recommended. Left half of the frame dark for text.

### Bilder som behålls

- **Orange-symbolen** på aktivitetsbilderna. Den är verktygets egen symbol och visar direkt vilket program eleverna ska öppna.
- **Diagram, matriser och tabeller** är ritade i SVG utifrån originalets data och ska inte ersättas av genererade bilder.

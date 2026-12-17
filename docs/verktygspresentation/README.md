# Kunskapsgymmet: elevversion och lärarversion

- **Elevversionen** har 43 scener och 75 framåtsteg från start till slut. Ursprungsversionen krävde 118 steg.
- **Lärarversionen** har 63 scener och tar cirka 11 minuter. Den avslutas med Uppgiftslabbet.

Den äldre gemensamma presentationen finns i Git (`1bc7e7d`).

## Visa eller redigera

- Elev: [fristående HTML](../../dist/kunskapsgymmet-elev.html) (4,1 MB) och [manus](../../presentationer/kunskapsgymmet-elev.md).
- Lärare: [fristående HTML](../../dist/kunskapsgymmet-larare.html) (cirka 17 MiB) och [manus](../../presentationer/kunskapsgymmet-larare.md).
- I SCEN-biblioteket: **Kollegial utveckling**.
- Både den vanliga webbappen och den inbakade appen `scen.html` är uppdaterade.

Högerpil går framåt ett klick i taget. Vänsterpil går tillbaka. **N** visar anteckningar, **P** öppnar talarvyn och **F** växlar helskärm. Låt filmerna spela klart innan nästa klick; de stannar på sista rutan. Vid bakåtsteg återställs filmen så att den kan visas igen.

## Arbetsmoment

| Elevversionen | Visar |
| --- | --- |
| 1–15 | Träna själv. Välj kurs och område, se hur nivån anpassas efter dina svar och jämför din lösning med en genomgång. |
| 16–25 | Nästa pass. Välj ett område själv eller låt tränaren föreslå ett pass. Utforska uppdragsboken, Min utveckling och topplistorna. |
| 26–32 | Hjälpmedel. Använd miniräknare och formelblad och be om återkoppling på en lösning. |
| 33–42 | Lärarens grupp. Gå med via sökning, länk eller klass. Se dina grupper och starta ett pass som läraren har delat med dig eller hela gruppen. |
| 43 | kunskapsgymmet.se med sloganen ”Träna på rätt saker. På rätt nivå.” |

**Vid visning** kan du låta eleverna läsa av diagrammet på bild 6 innan du går vidare. På bild 8 visas ledtråden utan extra textruta. På bild 9 startar nästa klick filmen med svarskontrollen. På bild 14 ser eleverna var typuppgiften finns i genomgången. Nästa bild visar hur de kan öva vidare på samma område. Med **O** kan du välja en bild direkt i översikten.

| Lärarversionen | Visar |
| --- | --- |
| 1–11 | Lärarprofil, grupp, länk, elever från klass och gruppinställningar |
| 12–21 | Skapa och dela träningspass till en elev, flera elever eller hela gruppen |
| 22–36 | Uppföljning: passresultat, Just nu, enskild elev och statistik per område |
| 37–41 | Förmågor per elev (matematik) |
| 42–45 | Fråga, Uppgiftslabbet: kurs och område |
| 46–51 | Skapa övningsblad: inställningar, förmågor, urval, förslag och färdigt blad |
| 52–63 | Dra uppgifter själv, redigera, dela, sparat material och avslutning |

Inspelningarna, en i elevversionen och två i lärarversionen, visar faktisk svarskontroll med XP-animation (cirka fyra sekunder), fyra separata drag till ett övningsblad (cirka tolv sekunder) och knappen Redigera som öppnar dokumentet (cirka tre sekunder). De är ljudlösa och startar på presentatörens klick.

Efter titeln följer en sammanhängande vandring från startsidan till lärarens pass. Visa först var kurserna ligger och följ sedan vägen via Fysik nivå 1 och Rörelse till s–t-diagram. Vid en ny vy kan du låta eleverna leta upp nästa knapp innan du visar markeringen med högerpil. Lärarversionen visar även knapptryckningar och återvägar som Klar och Avbryt.

Lärarpasset heter **Inför Prov v.50** och har datum 11 december 2026. Övningsbladet i Uppgiftslabbet heter fortfarande **Energi i vardagen**. Den personliga tränaren förklaras på scenerna och i talaranteckningarna: rekommenderat pass, valda kapitel och alternativen i Byt pass.

Elevexemplet är den befintliga uppgiften **3.242**, ett s–t-diagram där läget ökar från 4 m till 25 m under 6 s. Hastigheten är `(25 − 4) / (6 − 0) = 3,5 m/s`. Den befintliga ledtråden uppmärksammar att startläget inte är noll. Den fullständiga lösningen visar beräkningen och förklarar varför slutläget 25 m inte ska delas direkt med tiden.

Den första uppgiften startas direkt från områdeskortet **s–t-diagram**, utan att använda personlig tränare eller tilldelat pass. Genomgången **Läs ett läge–tid-diagram** följer på bild 14 som stöd för eleven. Den är den femte av sex i Rörelse (`fy1-grund-3-07`). Samma lutningsmetod förklaras med en annan graf, 8 m på 4 s. Knappen Träna det här visas som en möjlighet att fortsätta med samma metod; i demonstrationen stängs genomgången och vi går vidare till den personliga tränaren.

Det tilldelade passet **Inför Prov v.50** visas först i slutet av elevens fördjupning. Lärarversionen visar hur sådana pass skapas och följs upp. Övergången till Uppgiftslabbet är ett eget avsnitt som förklarar att verktyget här används för lärarens undervisningsmaterial och samarbete med kollegor.

Inget uppgifts- eller genomgångsinnehåll ersätts i appen. Fångsten använder bankens befintliga text, diagram, ledtråd och lösning. Eleven använder ledtråden före kontrollen; inspelningen visar appens faktiska belöning **+4 XP**, med total XP från 560 till 564. Topplistebilderna har tagits om med samma XP-läge.

## Bilder och demonstrationsdata

Underlaget är hela 16:9-webbläsarvyer, fotograferade vid 1600 × 900 med dubbel pixeltäthet. Inga urklippta detaljbilder används i den ombyggda presentationen. Kameran, ramen och nedtoningen utförs av SCEN under visningen. På långa sidor finns olika scrollpositioner; sidornas verkliga menyer och omgivning finns kvar. Inspelningarnas första rutor används som deras grundbilder.

Källor: Kunskapsgymmet den 2 december 2026, Uppgiftslabbet den 3 december 2026.

| Repository | Git HEAD vid fotograferingen |
| --- | --- |
| Kunskapsgymmet | `a114aab5524dfbccd413b319bef15ba06452da35`, vyer med länk och Hitta min lärare `2dec31e` (3 december) |
| Uppgiftslabbet | `6df3e94` |

Gränssnitten är verkliga lokala kopior. Konton, grupper, pass, topplistor och resultat är fiktiva demonstrationer. Inga riktiga elevuppgifter hämtas och inga inbjudningar skickas. Skärmbildsskripten serverar apparnas publika adresser från lokala kopior, blockerar Supabase och ersätter tjänsteanrop med lokala svar. Svarskontroll, XP-animation, dragning och öppning av dokumentet körs däremot av apparnas egna funktioner. Pekarmarkören i filmerna är ett presentationshjälpmedel ovanpå den verkliga pekarrörelsen.

Uppskattad behärskning, andel rätt, genomförande och XP förklaras som olika mått. Historiekortet är märkt under uppbyggnad. Delning visas för ett fiktivt godkänt lärarkonto. PDF- och Word-knapparna visas, men exportfunktionerna har inte testats i detta presentationsarbete.

Elevvalet är implementerat i Kunskapsgymmets riktiga formulär, medan databassvaren i fotograferingen är lokala fixtures. Samma sak gäller Just nu, Förmågor per elev och feedback på egen lösning. Funktionerna kräver Kunskapsgymmets SQL-filer, till exempel `sql/2026-12-02-formagor-grupp.sql`, och feedbacken måste vara påslagen. En Git-publicering av presentationen aktiverar inte databasfunktionen.

## Kamera och manus

Elevversionen använder temat `gymmet` med Kunskapsgymmets ljusblå bakgrund och blå accentfärg. På en titelbild används bilden som logotyp. Filen `bilder/verktygspresentation/kunskapsgymmet.png` är en kopia av `favicon-192x192.png` från Kunskapsgymmet.

I elevversionen börjar 30 av 41 skärmvyer med helbild. Övriga använder `direktfokus: ja` när vi återvänder till en bekant sida eller följer en ändring på samma sida. Med `textband: kompakt` ryms korta instruktioner vid sidan av markeringarna. De flesta scener har `maxzoom: 1.55`. Lärarversionen börjar med helbild och använder `maxzoom: 1.65`. Båda använder `återställ: nej`, så sista markeringen följs direkt av nästa scen.

Det återanvändbara läget är **Bildregi → Vandring: zoom och markering** (`bildläge: vandring`). Se [BILDREGI.md](../BILDREGI.md). Det fungerar även för kartor, diagram, dokument och andra bildmotiv. Målområdenas koordinater står i manuset och kan ändras oberoende av motor och bildfiler.

## Bygg om

Från SCEN-repot:

```sh
node scripts/scen.mjs kolla
node scripts/scen.mjs bygg
node scripts/scen.mjs exportera presentationer/kunskapsgymmet-elev.md
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/package.py kunskapsgymmet-elev --kompakt
```

Flaggan `--kompakt` kräver Pillow. Den skalar ned inbäddade WebP-bilder från bildvandringen till högst 2240 pixlars bredd och sparar dem med kvalitet 87 om de blir mindre. Filmen och bildfilerna i repot behåller sin ursprungliga kvalitet. En vanlig export från redigeraren använder originalbilderna.

För lärarversionen används `kunskapsgymmet-larare` utan flaggan `--kompakt`. Paketeringen bäddar in Instrument Sans för elevversionen och Familjen Grotesk och Hanken Grotesk för lärarversionen. Typsnitten kommer från Fontsource 5.3.0 och OFL-licenserna finns i den här mappen. Det steget behövs efter varje ny standardexport för att bevara externa typsnitt som inbäddade data.

Alla bilder och filmer görs med Node 22+ och en installerad webbläsare med en tillfällig profil.

**Viktigt:** policyn `UserDataDir` kan tvinga Chrome till användarens riktiga profil trots `--user-data-dir`. Det hände på lärarens dator den 2–3 december 2026 och skrev över lokal data. `cdp.mjs` startar därför aldrig en webbläsare som styrs av policyn. På Windows används Edge. Ta inte bort spärren.

```sh
node scripts/verktygspresentation/capture-kg.mjs ../kunskapsgymmet
node scripts/verktygspresentation/capture-ul.mjs ../Uppgiftslabbet
node scripts/verktygspresentation/granska.mjs kunskapsgymmet-elev <mapp för granskningsbilder>
```

Kör sedan `python scripts/till-webp.py`, som gör om de ändrade PNG-bilderna till förlustfri WebP. Lägg till `elev`, `ai`, `koppla`, `larare`, `grupp` eller `matte` för att bara ta om en del. De nya måtten hamnar i `regions.json` och förs in i manuset. `package.py` läser cachemappen ur miljövariabeln `SCEN_CACHE`; använd `PYTHONUTF8=1` på Windows.

De äldre Python-skripten behövs inte längre. De kräver Python Playwright, Chromium-wrappern `/workspace/.onboarding/bin/chromium-cloud`, systemets FFmpeg samt lokala HTTP-servrar: SCEN på 5173, Uppgiftslabbet på 8082 och Kunskapsgymmet på 8083. I denna miljö används systemets FFmpeg även av Playwright:

```sh
mkdir -p /workspace/.onboarding/playwright/ffmpeg-1011
ln -sf /usr/bin/ffmpeg /workspace/.onboarding/playwright/ffmpeg-1011/ffmpeg-linux
PLAYWRIGHT_BROWSERS_PATH=/workspace/.onboarding/playwright PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/capture-tour.py
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/capture-support.py
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/capture-recipients.py
PLAYWRIGHT_BROWSERS_PATH=/workspace/.onboarding/playwright PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/capture-learning-flow.py
```

Det skriver över underlaget i `bilder/verktygspresentation/vandring/`. `regions.json` innehåller uppmätta komponentpositioner som stöd för redigering av manuset. Uppdatera manusets målområden om appens layout ändras. Skriptet är anpassat för denna molnmiljös sökvägar och Playwright-version. Bibliotek och typsnitt hämtas från `cdn.jsdelivr.net` och cachas under `/workspace/.onboarding/cache`.

## Verifiering

Kontrollera hela den fristående elevversionen i webbläsaren. De 43 scenerna har tillsammans 76 visningslägen inklusive startbilden. Kontrollera att titeln och logotypen får plats utan bildnummer på första bilden. Kontrollera även att filmen på bild 9 startar på klick, går att spela till slutet och återställs när du backar till stillbilden.

Följande kontroller användes vid den tidigare granskningen.

```sh
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/review.py
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/check-camera.py
npm run kolla
npm run test:inlasning
npm run test:bildregi
npm run test:film
npm run test:bildsteg
```

Komplettera de automatiska kontrollerna med visuell granskning av målområdena.

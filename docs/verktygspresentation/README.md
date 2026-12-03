# Kunskapsgymmet: elevversion och lärarversion

Två presentationer sedan den 3 december 2026:

- **Elevversionen:** 47 scener, cirka 9 minuter.
- **Lärarversionen:** 63 scener, cirka 11 minuter, med Uppgiftslabbet i slutet.

Tidigare var de en gemensam presentation. Den finns kvar i Git (`1bc7e7d`). Presentationen börjar med hela webbläsarvyer. Kameran zoomar sedan mot en inramad del medan resten tonas ned. Efter sista fokussteget går nästa klick direkt till nästa vy, utan en extra återgång till helbild.

## Visa eller redigera

- Elev: [fristående HTML](../../dist/kunskapsgymmet-elev.html) (cirka 17 MiB) och [manus](../../presentationer/kunskapsgymmet-elev.md).
- Lärare: [fristående HTML](../../dist/kunskapsgymmet-larare.html) (cirka 17 MiB) och [manus](../../presentationer/kunskapsgymmet-larare.md).
- I SCEN-biblioteket: **Kollegial utveckling**.
- Både den vanliga webbappen och den inbakade appen `scen.html` är uppdaterade.

Högerpil går framåt ett klick i taget. Vänsterpil går tillbaka. **N** visar anteckningar, **P** öppnar talarvyn och **F** växlar helskärm. Låt filmerna spela klart innan nästa klick; de stannar på sista rutan. Vid bakåtsteg återställs filmen så att den kan visas igen.

## Arbetsmoment

| Elevversionen | Visar |
| --- | --- |
| 1–11 | Kurs → kapitel → område → uppgift, ledtråd, kontroll och lösning |
| 12–24 | Mer stöd: genomgång, personlig tränare, uppdragsbok och Min utveckling |
| 25–35 | Topplistor, miniräknare, formelblad och feedback på egen lösning |
| 36–46 | Koppla dig till din lärare: Hitta min lärare, lärarens länk eller klass. Därefter lärarens träningspass |
| 47 | Avslutning |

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

Varje byte av meny eller vy föregås av en markering av knappen i den föregående sidan. Även återvägar som Klar och Avbryt visas. Uppdragsbokens stängningssteg är borttaget enligt önskemål. Bytet från Kunskapsgymmet till Uppgiftslabbet anges uttryckligen.

Lärarpasset heter **Inför Prov v.50** och har datum 11 december 2026. Övningsbladet i Uppgiftslabbet heter fortfarande **Energi i vardagen**. Den personliga tränaren förklaras på scenerna och i talaranteckningarna: rekommenderat pass, valda kapitel och alternativen i Byt pass.

Elevexemplet är den befintliga uppgiften **3.242**, ett s–t-diagram där läget ökar från 4 m till 25 m under 6 s. Hastigheten är `(25 − 4) / (6 − 0) = 3,5 m/s`. Den befintliga ledtråden uppmärksammar att startläget inte är noll. Den fullständiga lösningen visar beräkningen och förklarar varför slutläget 25 m inte ska delas direkt med tiden.

Den första uppgiften startas direkt från områdeskortet **s–t-diagram**, utan att använda personlig tränare eller tilldelat pass. Genomgången **Läs ett läge–tid-diagram** kommer i nästa avsnitt som ett möjligt stöd för eleven. Den är den femte av sex i Rörelse (`fy1-grund-3-07`). Samma lutningsmetod förklaras med en annan graf, 8 m på 4 s. Knappen Träna det här visas som en möjlighet att fortsätta med samma metod; i demonstrationen stängs genomgången och vi går vidare till den personliga tränaren.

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

Presentationens bildvandringar använder `textband: kompakt` och `maxzoom: 1.65`. Rubriketiketten täcker en mindre del av sidan, överflödig ingresstext är borttagen och fokus behåller mer av sidans omgivning. Övriga presentationer behåller sina tidigare standardvärden.

Det återanvändbara läget är **Bildregi → Vandring: zoom och markering** (`bildläge: vandring`). Se [BILDREGI.md](../BILDREGI.md). Det fungerar även för kartor, diagram, dokument och andra bildmotiv. Målområdenas koordinater står i manuset och kan ändras oberoende av motor och bildfiler.

## Bygg om

Från SCEN-repot:

```sh
node scripts/scen.mjs kolla
node scripts/scen.mjs bygg
node scripts/scen.mjs exportera presentationer/kunskapsgymmet-elev.md
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/package.py kunskapsgymmet-elev
```

Gör samma sak med `kunskapsgymmet-larare`. Paketeringen bäddar in Familjen Grotesk och Hanken Grotesk från Fontsource 5.3.0, inklusive OFL-licenserna i denna mapp. Det steget behövs efter varje ny standardexport för att bevara externa typsnitt som inbäddade data.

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

Alla scener och visningslägen i båda versionerna är kontrollerade den 3 december 2026 i de fristående filerna vid 1920 × 1080 med `granska.mjs`: bilder laddas, filmer spelas till slutet, texter ryms, ramar håller sig på skärmen och inga JavaScript-fel registreras. Kontrollerna nedan kördes på oktoberversionen:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/review.py
PYTHONDONTWRITEBYTECODE=1 python3 scripts/verktygspresentation/check-camera.py
npm run kolla
npm run test:inlasning
npm run test:bildregi
npm run test:film
npm run test:bildsteg
```

Granskningsbilder och rapport finns under `/workspace/.onboarding/presentation-review/` utanför repot. Relevant automatisk verifiering kompletteras med visuell granskning av målområdena. Hela SCEN:s `npm test` har sedan tidigare ett känt fel i `scripts/check-editorial.cjs:9` (4 steg jämfört med förväntade 3), även beskrivet i `docs/BILDREGI.md`. Det felet har inte ändrats för detta arbete.

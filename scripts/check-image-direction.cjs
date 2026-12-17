const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const ROOT=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const { resolveServedPath } = require('./image-direction-qa-utils.cjs');
const ctx={window:{},console,structuredClone:global.structuredClone};ctx.window.window=ctx.window;
vm.runInNewContext(read('src/engine.js'),ctx);ctx.Scen=ctx.window.Scen;vm.runInNewContext(read('src/manus.js')+'\nwindow.__Manus=Manus;',ctx);
const {Scen}=ctx.window,Manus=ctx.window.__Manus;
assert(Scen.LAYOUTS.bildregi,'Bildregi ska vara registrerad som layout.');
assert.equal(typeof Scen.normalizeImageDirection,'function');
assert.equal(typeof Scen.imageBrief,'function');
const manuscript=`[bildregi]
rubrik: Blicken hittar sambandet
text: En bild kan regisseras utan att förlora sin helhet.
bild: ai10.jpg
bildläge: detalj
fokuspunkt: 64 42
beskärning: cover
startutsnitt: 50 50 1
slututsnitt: 62 44 1.16
säker-yta: 5 12 38 72
mörkning: 3 8 43 82 0.58
riktning: höger
hastighet: långsam
bild-id: hero-01
filnamn: ai10.jpg
scen: Bildregi pilot
syfte: Visa hur fokus kan vandra i en sammanhållen bild.
motiv: En robot i ett ljuslandskap.
komposition: Motiv till höger och negativ yta till vänster.
motivplacering: höger tredjedel
format: 16:9
undvik: text över ansiktet; aggressiv zoom
prompt: Cinematic wide frame with calm negative space.
  Keep the portal and the robot in the same visual world.
- port | Portalen | 24 | 32 | 18 | 24 | Här öppnas den visuella riktningen.
- robot | Rörelsen | 67 | 34 | 16 | 34 | Figuren bär scenens handling.
steg: ja
rörelse: auto`;
const parsed=Manus.parse(manuscript).slides[0];
assert.equal(parsed.layout,'bildregi');
assert.equal(parsed.imageDirection.mode,'detail');
assert.deepEqual(Array.from(parsed.imageDirection.focus),[64,42]);
assert.deepEqual(Array.from(parsed.imageDirection.safe),[5,12,38,72]);
assert.equal(parsed.imageBrief.id,'hero-01');
assert.equal(parsed.imageBrief.purpose,'Visa hur fokus kan vandra i en sammanhållen bild.');
const round=Manus.parse(Manus.stringify({title:'Bildregi',slides:[parsed]})).slides[0];
assert.equal(round.imageDirection.mode,'detail');
assert.deepEqual(Array.from(round.imageDirection.end),[62,44,1.16]);
assert.equal(round.imageBrief.prompt,'Cinematic wide frame with calm negative space.\nKeep the portal and the robot in the same visual world.');
const normalized=Scen.normalizeImageDirection(parsed);
assert.equal(normalized.mode,'detail');
assert.equal(normalized.details.length,2);
assert.equal(normalized.details[1].id,'robot');
assert.equal(normalized.crop,'cover');
const brief=Scen.imageBrief(parsed,{scene:'Fallback scene'});
assert.equal(brief.imageId,'hero-01');
assert.equal(brief.filename,'ai10.jpg');
assert.equal(brief.aspectRatio,'16:9');
assert.equal(brief.plannedMotion.direction,'right');
assert.equal(brief.detailAreas.length,2);
assert.equal(brief.prompt,'Cinematic wide frame with calm negative space.\nKeep the portal and the robot in the same visual world.');
assert.equal(Scen.imageBrief({layout:'statement',title:'Typografi'},{}),null,'Scener utan bild ska inte få en påtvingad bildbrief.');
assert.equal(resolveServedPath(ROOT,'/bilder/ai-agenter/ai01.jpg'),path.join(ROOT,'bilder','ai-agenter','ai01.jpg'));
assert.equal(resolveServedPath(ROOT,'/%2e%2e/'+path.basename(ROOT)+'-evil/secret.txt'),null,'QA-servern får inte godkänna en syskonkatalog med samma sökvägsprefix.');
assert.equal(resolveServedPath(ROOT,'/%2e%2e/secret.txt'),null,'QA-servern får inte tillåta traversal utanför repot.');
const deck={theme:{id:'scen'},slides:[]};
const make=(mode,details=[])=>({layout:'bildregi',title:'Test',text:'Kort förklaring',image:'img:test.jpg',steps:true,ba:'auto',items:details,imageDirection:{mode,focus:[50,50],crop:'cover',start:[50,50,1],end:[55,48,1.1],safe:[6,10,38,76],shade:[2,6,46,88,.55],direction:'right',speed:'slow'}});
const cases={
 hero:make('hero'),
 detail:make('detail',['a | Första detaljen | 28 | 38 | 18 | 24 | Förklaring A','b | Andra detaljen | 69 | 35 | 16 | 28 | Förklaring B']),
 spotlight:make('spotlight',['a | Nod A | 30 | 44 | 14 | 20 | Annotation A','b | Nod B | 72 | 40 | 16 | 24 | Annotation B']),
 guided:make('guided',['a | Välj kurs | 25 | 35 | 30 | 20 | Välj i översikten.','b | Svara | 70 | 60 | 22 | 30 | Skriv svaret här.']),
 reveal:make('reveal',['a | Vänster | 0 | 0 | 34 | 100 | Första ledtråden','b | Mitten | 33 | 0 | 34 | 100 | Sambandet','c | Höger | 66 | 0 | 34 | 100 | Helheten'])
};
for(const [mode,slide] of Object.entries(cases)){
 const html=Scen.renderSlide(slide,0,deck,x=>x);
 assert(html.includes('data-layout="bildregi"'));
 assert(html.includes(`data-image-mode="${mode}"`));
 assert(html.includes('data-image-stage'));
 assert(html.includes('--image-start-scale:'));
 if(mode==='hero') assert(!html.includes('data-dramaturgy-item'),'Hero ska använda kamerarörelse utan påtvingad focus/fade-sekvens.');
 else assert.equal((html.match(/data-dramaturgy-item/g)||[]).length,slide.items.length);
 if(['detail','spotlight','guided'].includes(mode)) assert(html.includes('data-dramaturgy-restore'),'Fokuslägen ska återvända till helheten med eget klick.');
 if(mode==='reveal') assert(!html.includes('data-dramaturgy-restore'),'Reveal ska landa i fullt avslöjad bild utan artificiellt restore-klick.');
}
const guided=Manus.parse('[bildregi]\nbild: test.png\nbildläge: vandring\nfilm: handling.mp4\nfilmsteg: gor\n- gor | Gör så här | 50 | 40 | 60 | 50 | Se vad som händer.').slides[0];
assert.equal(guided.imageDirection.mode,'guided');
assert.equal(Manus.parse(Manus.stringify({title:'Vandring',slides:[guided]})).slides[0].imageDirection.mode,'guided');
const tourHtml=Scen.renderSlide(guided,0,deck,x=>x);
assert(tourHtml.includes('ir-guided-frame'),'Vandring behöver en ram i kamerans koordinater.');
assert(tourHtml.includes('data-film-focus="gor"'),'Film ska följa det valda fokussteget.');
assert.equal((tourHtml.match(/data-step="/g)||[]).length,2,'Ett fokussteg och en återgång till helheten.');
assert.equal((Scen.renderSlide({...guided,steps:false},0,deck,x=>x).match(/data-step="/g)||[]).length,0);
console.log('OK: Bildregi-metadata, Image Brief, manus-roundtrip, vandring med film och fem dramaturgier.');

const direct=Manus.parse('[bildregi]\nbild: test.png\nbildläge: vandring\nåterställ: nej\n- knapp | Öppna | 50 | 40 | 20 | 10 | Nästa vy.').slides[0];
assert.equal(direct.imageDirection.restore,false);
const directRound=Manus.parse(Manus.stringify({title:'Direkt',slides:[direct]})).slides[0];
assert.equal(directRound.imageDirection.restore,false,'Nej ska bevaras när manuset sparas.');
const directHtml=Scen.renderSlide(directRound,0,deck,x=>x);
assert(!directHtml.includes('data-dramaturgy-restore'),'Direkt flöde får inte lägga till ett helbildsklick.');
assert.equal((directHtml.match(/data-step="/g)||[]).length,1,'Sista fokussteget följs av nästa scen.');
assert.equal(Scen.normalizeImageDirection({}).restore,true,'Befintliga presentationer behåller återgång som standard.');
console.log('OK: valfri återgång till helbild, manus-roundtrip och bevarat standardbeteende.');

const compact=Manus.parse('[bildregi]\nbild: test.png\nbildläge: vandring\ntextband: kompakt\nmaxzoom: 1,65\n- a | Område | 50 | 50 | 10 | 10 | Förklaring').slides[0];
assert.equal(compact.imageDirection.copy,'compact');
assert.equal(compact.imageDirection.maxZoom,1.65);
const compactRound=Manus.parse(Manus.stringify({title:'Test',slides:[compact]})).slides[0];
assert.equal(compactRound.imageDirection.copy,'compact');
assert.equal(compactRound.imageDirection.maxZoom,1.65);
assert.match(Scen.renderSlide(compact,0,deck),/data-guided-copy="compact" data-guided-maxzoom="1.65"/);
assert.equal(Scen.normalizeImageDirection({}).copy,'normal');
assert.equal(Scen.normalizeImageDirection({}).maxZoom,2.2);
assert.equal(Scen.normalizeImageDirection({imageDirection:{maxZoom:100}}).maxZoom,3);
assert.equal(Scen.normalizeImageDirection({imageDirection:{maxZoom:-1}}).maxZoom,1);
console.log('OK: kompakt textband, maxzoom, manus-roundtrip och bevarade standardvärden.');

const noBand=Manus.parse(`[bildregi]
bild: test.png
bildläge: vandring
textband: inget
direktfokus: ja
återställ: nej
- ledtrad | Ledtråd | 50 | 80 | 54 | 11`).slides[0];
const noBandRound=Manus.parse(Manus.stringify({title:'Ledtråd',slides:[noBand]})).slides[0];
assert.equal(noBandRound.imageDirection.copy,'none');
const noBandHtml=Scen.renderSlide(noBandRound,0,deck);
assert.match(noBandHtml,/data-guided-copy="none"/);
assert.match(noBandHtml,/data-dramaturgy-focus="0"/);
assert.doesNotMatch(noBandHtml,/data-step="/);

const chapterSlide=Manus.parse(`[bildregi]
etikett: Träna själv
bild: test.png
bildläge: vandring
textband: kapitel
återställ: nej
- a | Kurs | 25 | 30 | 20 | 10 | Välj kurs`).slides[0];
const chapterRound=Manus.parse(Manus.stringify({title:'Kapitel',slides:[chapterSlide]})).slides[0];
assert.equal(chapterRound.imageDirection.copy,'chapter');
const chapterHtml=Scen.renderSlide(chapterRound,0,deck);
assert.match(chapterHtml,/data-guided-copy="chapter"/);
assert.match(chapterHtml,/data-dramaturgy-state="overview"/);
assert.match(chapterHtml,/data-dramaturgy-focus="1"/);
assert.match(chapterHtml,/<span class="ir-chapter">Träna själv<\/span>/);

const firstFocus=Manus.parse(`[bildregi]
bild: test.png
bildläge: vandring
direktfokus: ja
återställ: nej
- a | Första | 25 | 30 | 20 | 10 | Direkt
- b | Andra | 65 | 40 | 20 | 10 | På klick`).slides[0];
const firstRound=Manus.parse(Manus.stringify({title:'Direktfokus',slides:[firstFocus]})).slides[0];
assert.equal(firstRound.imageDirection.startFocus,true);
const firstHtml=Scen.renderSlide(firstRound,0,deck);
assert.deepEqual([...firstHtml.matchAll(/data-dramaturgy-focus="(\d+)"/g)].map(m=>m[1]),['0','1']);
assert.deepEqual([...firstHtml.matchAll(/data-step="(\d+)"/g)].map(m=>m[1]),['1']);
assert.equal(Scen.dramaturgyPhase([0,1],NaN,0,false).focus,0);
const firstWithRestore=Scen.renderSlide({...firstRound,imageDirection:{...firstRound.imageDirection,restore:true}},0,deck);
assert.match(firstWithRestore,/data-dramaturgy-restore data-step="2"/);
const single=Scen.renderSlide({...firstRound,items:firstRound.items.slice(0,1)},0,deck);
assert.ok(!single.includes('data-step="'));
const filmFirst=Scen.renderSlide({...firstRound,video:'img:film.mp4',videoFocus:'a'},0,deck);
assert.ok(!filmFirst.includes('data-dramaturgy-focus="0"'),'Film på första markeringen måste invänta ett klick.');
assert.equal(Scen.normalizeImageDirection({}).startFocus,false);
console.log('OK: direktfokus, återgång, filmstart och standardläge.');

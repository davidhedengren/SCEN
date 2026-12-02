// Alla skärmbilder av Kunskapsgymmet i verktygspresentationen. Fiktiva konton och svar, inga anrop till Supabase.
// node scripts/verktygspresentation/capture-kg.mjs <mapp med Kunskapsgymmet> [del ...]   delar: elev koppla larare grupp matte
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { oppnaChrome, paus, W, H } from './cdp.mjs';

const HAR = dirname(fileURLToPath(import.meta.url)), UT = resolve(HAR, '../../bilder/verktygspresentation/vandring');
const [KG, ...delar] = process.argv.slice(2), vill = d => !delar.length || delar.includes(d);
const REG = join(UT, 'regions.json'), regioner = existsSync(REG) ? JSON.parse(readFileSync(REG, 'utf8')) : {};
const demo = readFileSync(join(HAR, 'kg-demo.js'), 'utf8').trim().replace(/;$/, '');
const chrome = await oppnaChrome();
const p = await chrome.sida({
  filer: { 'kunskapsgymmet.se': resolve(KG) },
  mock: u => u.includes('/rpc/kg_ai_status') ? { ok: true, aktiv: true, kvar_idag: 10, per_dag: 10, budget_slut: false } : undefined,
  tillat: /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\//,
  start: "localStorage.setItem('kunskapsgymmet-beta-info','2');localStorage.setItem('kunskapsgymmet-theme','light');",
});

async function bild(namn, val) {
  if (await p.js("!!document.querySelector('#cheer.show')")) throw Error('Firande täcker ' + namn);
  await p.vanta("!document.querySelector('.pt [aria-busy=true]')");
  await p.js('document.fonts.ready.then(()=>1)'); await paus(700);
  await p.bild(join(UT, namn + '.png'));
  const r = {};
  for (const [k, sel] of Object.entries(val)) {
    const b = await p.ruta(sel); if (!b) { console.log('  saknar', namn, k, sel); continue; }
    const x = Math.max(0, b[0] - 8), y = Math.max(0, b[1] - 8), x2 = Math.min(W, b[0] + b[2] + 8), y2 = Math.min(H, b[1] + b[3] + 8);
    if (x2 > x && y2 > y) r[k] = [(x + x2) / 2 / W, (y + y2) / 2 / H, (x2 - x) / W, (y2 - y) / H].map(v => Math.round(v * 1e4) / 100);
    else console.log('  utanför bild', namn, k);
  }
  regioner[namn] = r; writeFileSync(REG, JSON.stringify(regioner, null, 2)); console.log('BILD', namn);
}
// Gör en film av inspelade rutor med Chromes egen inspelare, så att inget annat program behövs.
async function spara(rutor, namn) {
  const s = await chrome.sida({ skala: 1 }), t0 = rutor[0].t;
  await s.js(`window.R=[];document.body.style.margin=0;document.body.innerHTML='<canvas width=${W} height=${H}></canvas>';1`);
  for (const r of rutor) await s.js(`(async()=>{const i=new Image();i.src='data:image/jpeg;base64,${r.data}';await i.decode();R.push([${r.t - t0},i])})()`);
  const data = await s.js(`(async()=>{const c=document.querySelector('canvas'),x=c.getContext('2d'),typ='video/mp4;codecs=avc1.640028';
    if(!MediaRecorder.isTypeSupported(typ))throw Error('mp4 stöds inte');
    const m=new MediaRecorder(c.captureStream(30),{mimeType:typ,videoBitsPerSecond:6e6}),d=[];m.ondataavailable=e=>d.push(e.data);
    const rita=i=>x.drawImage(i,0,0,${W},${H});rita(R[0][1]);m.start();const t0=performance.now(),slut=R.at(-1)[0]+.4;
    await new Promise(ok=>{const f=()=>{const t=(performance.now()-t0)/1000;rita(R.filter(r=>r[0]<=t).at(-1)?.[1]||R[0][1]);t<slut?requestAnimationFrame(f):ok()};f()});
    await new Promise(ok=>{m.onstop=ok;m.stop()});
    const b=new Uint8Array(await new Blob(d).arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)})()`);
  writeFileSync(join(UT, namn + '.mp4'), Buffer.from(data, 'base64'));
  await s.js(`document.querySelector('canvas').getContext('2d').drawImage(R[0][1],0,0,${W},${H})`); await s.bild(join(UT, namn + '.png'));
  await s.send('Page.close').catch(() => {}); await p.send('Page.bringToFront');
  console.log('FILM', namn, rutor.length, 'rutor', (rutor.at(-1).t - t0).toFixed(1), 's');
}
const ingetFirande = async () => {
  await paus(250);
  for (let i = 0; i < 4 && await p.js("!!document.querySelector('#cheer.show')"); i++) { await p.klicka('#cheer.show button'); await paus(500); }
};
const ladda = async () => {
  await p.ga('https://kunskapsgymmet.se/index.html'); await paus(400);
  await p.vanta('typeof larStartKlasser==="function"&&typeof renderMathInElement==="function"');
  await p.js(`(${demo})()`);
  await p.js("new Promise(r=>{const l=document.createElement('style');l.textContent='html{scroll-behavior:auto!important}';document.head.append(l);r()})");
};
const somElev = (tilldelad = false) => p.js(`(()=>{demo.assigned=${tilldelad};demo.medlem=${tilldelad};provLista=null;session={access_token:'local-demo-only',user:{id:'demo-student',user_metadata:{full_name:'Alva Berg'}}};
  arGruppLarare=false;arLarare=false;larProfil=null;arElevRoll=true;profile.xp=560;profile.attempts=28;profile.correct=21;profile.namn='Alva B';profile.visaTopplista=true;
  state.minKlass={id:41,namn:'NA26a'};markeraUppfylldaMedaljer();renderHome();})()`);
const stangModaler = () => p.js("document.querySelectorAll('.modal').forEach(e=>e.remove())");

if (vill('elev')) {
  await ladda(); await somElev(); await p.finns('#egna-kurser');
  await bild('kg-bas-start', { kurser: '#egna-kurser', ingang: '.hero-inloggad' });
  await p.mitt('#course-fy1'); await bild('kg-bas-kursval', { fysik: '#course-fy1', kurser: '#egna-kurser' });
  await p.klicka('#course-fy1 .kursoppna'); await p.finns('.chapter-head');
  await p.vanta("!document.querySelector('.pt [aria-busy=true]')");
  const kap = '.chapter-head::har=Rörelse';
  await p.js("window.__kap=[...document.querySelectorAll('.chapter-head')].find(e=>e.querySelector('.name')?.textContent.trim()==='Rörelse');__kap.dataset.demo='kap'");
  await p.mitt('[data-demo=kap]'); await bild('kg-bas-kapitel', { knapp: '[data-demo=kap]' });
  await p.klicka('[data-demo=kap]'); await paus(500);
  const kort = `[onclick="startCard('st_diagram')"]`;
  await p.mitt(kort); await bild('kg-bas-omrade', { knapp: kort, omraden: '.chapter.open:has([data-kap="3"])' });
  // En riktig uppgift ur banken, vald först så att exemplet blir detsamma varje gång.
  await p.js("window.__org=chooseTask;window.__forst=true;chooseTask=()=>{if(__forst){__forst=false;const t=availableTasks().find(t=>t.id==='3.242');if(!t)throw Error('3.242 saknas');return t}return __org()}");
  await p.klicka(kort); await p.finns('#kollaknapp'); await ingetFirande();
  await p.topp(); await bild('kg-st-uppgift', { uppgift: 'article.task', graf: 'article.task .fig svg', svar: '#ans-0', xp: '.xpmeter' });
  await p.mitt('#ledtradknapp'); await bild('kg-st-ledtrad-knapp', { knapp: '#ledtradknapp', graf: 'article.task .fig svg' });
  await p.klicka('#ledtradknapp'); await paus(1700);
  await p.mitt('#ledtrad-holder'); await bild('kg-st-ledtrad', { ledtrad: '#ledtrad-holder', graf: 'article.task .fig svg', svar: '#ans-0', kontrollera: '#kollaknapp' });
  // Film: svaret kontrolleras på riktigt och eleven får XP.
  await p.skriv('#ans-0', '3,5'); await paus(1200); await p.mitt('#ledtrad-holder');
  await p.js("document.body.style.paddingBottom='200px';scrollBy(0,130)"); await paus(500); // plats för återkopplingen i filmen
  const fore = await p.js('profile.xp'), film = await p.spelaIn();
  await paus(900); await p.klicka('#kollaknapp', true); await paus(3000);
  await spara(await film.stopp(), 'kg-st-svara-xp');
  await p.js("document.body.style.paddingBottom=''");
  console.log('XP', fore, await p.js('profile.xp'), await p.js("document.getElementById('answer-result')?.innerText.slice(0,60)"));
  await ingetFirande();
  await p.mitt('#answer-result'); await bild('kg-st-ratt', { aterkoppling: '#answer-result', xp: '.xpmeter', losning: 'button::text=Visa lösning', graf: 'article.task .fig svg', ai: 'button::har=Få feedback på din lösning' });
  await p.klicka('button::text=Visa lösning'); await p.finns('#solution-holder'); await paus(500);
  await p.mitt('#solution-holder'); await bild('kg-st-losning', { losning: '#solution-holder', graf: 'article.task .fig svg' });
  await p.topp(); await bild('kg-st-avsluta', { knapp: 'button::har=Avsluta' });
  await p.klicka('button::har=Avsluta'); await p.finns('.topppill'); await ingetFirande();
  // Valfritt stöd
  await p.mitt('.kap-kunskap[data-kap="3"]'); await bild('kg-st-genomgang-knapp', { knapp: '.kap-kunskap[data-kap="3"]' });
  await p.klicka('.kap-kunskap[data-kap="3"]'); await p.finns('#kunskapInnehall .gg-steg');
  await bild('kg-st-bladdra', { knapp: 'button[aria-label="Nästa genomgång"]', rubrik: '.typ-familj', position: '.typ-topnav' });
  let blad = 0;
  while (await p.js("document.querySelector('.typ-familj').innerText!=='Läs ett läge–tid-diagram'")) { if (++blad > 12) throw Error('Genomgången hittas inte'); await p.klicka('button[aria-label="Nästa genomgång"]'); }
  console.log('GENOMGÅNG efter', blad, 'klick,', await p.js("document.querySelector('.typ-topnav').innerText.replace(/\\s+/g,' ')"));
  await bild('kg-st-genomgang', { rubrik: '.typ-familj', graf: '.typ-block.fraga', princip: '.gg-ram' });
  await p.mitt('#kunskapInnehall .typ-block.losning'); await bild('kg-st-genomgang-losning', { steg: '.gg-lista', svar: '.gg-svar', komihag: '.gg-ruta.bar', trana: '.typ-nav .primary' });
  await p.js("document.querySelector('#kunskapsruta .modal-kort').scrollTop=0");
  await bild('kg-bas-stang-genomgang', { knapp: '#kunskapsruta button[aria-label="Stäng"]' });
  await p.klicka('#kunskapsruta button[aria-label="Stäng"]'); await p.topp(); await paus(300);
  await bild('kg-bas-tranare-knapp', { knapp: 'button[onclick="oppnaPt()"]', trana: '.pt' });
  await p.klicka('button[onclick="oppnaPt()"]');
  await bild('kg-kurs', { bok: '.ub-omslag', trana: '.pt', kurs: '.chead', byt: 'button::text=Byt pass', forslag: '.pt-msg', start: '.pt-act', fokus: '.pt-fokus' });
  await p.klicka('button::text=Byt pass'); await bild('kg-tranare-val', { val: '.pt-val', grund: 'button::har=Grundpass' });
  await p.klicka('button::har=Grundpass'); await bild('kg-tranare-bok', { bok: '.ub-omslag' });
  await p.klicka('[aria-label="Öppna uppdragsboken"],.ub-omslag'); await paus(900);
  await bild('kg-uppdragsbok', { bok: '.ub-volym', huvud: '.ub-vanster .ub-uppgift', uppdrag: '.ub-hoger', datum: '.ub-nav' });
  await p.klicka('[aria-label="Stäng uppdragsboken"]'); await p.topp();
  // Min utveckling
  await bild('kg-utveckling-knapp', { knapp: '.rankgo' });
  await p.klicka('.rankgo'); await paus(1500); await p.topp();
  await bild('kg-utveckling', { ring: '.mu-hero', steg: '.mu-legend', tillbaka: '.crumb', nasta: '.mu-block' });
  await p.klicka('.crumb'); await p.finns('.topppill'); await p.topp();
  await bild('kg-st-till-topplista', { knapp: '.topppill' });
  await p.js(`(()=>{hamtaTopplista=async()=>({plats:3,rader:[{namn:'Nora H',xp:860,totalxp:2960,uppgifter:28,medaljer:['xp1000']},{namn:'Amir D',xp:740,totalxp:2340,uppgifter:25,medaljer:['xp1000']},
    {namn:'Alva B',xp:profile.xp-300,totalxp:profile.xp,uppgifter:21,medaljer:[]},{namn:'Leo N',xp:240,totalxp:1540,uppgifter:19,medaljer:[]},{namn:'Mira E',xp:180,totalxp:1480,uppgifter:17,medaljer:[]}]});
    hamtaKlasstopplista=async()=>({summa:true,tak:null,minKlass:41,rader:[{id:41,namn:'NA26a',elever:24,aktiva:21,poang:12640},{id:42,namn:'TE26a',elever:22,aktiva:19,poang:11320},{id:43,namn:'NA26b',elever:25,aktiva:20,poang:10780}]});})()`);
  await p.klicka('.topppill'); await p.finns('.topprad'); await p.topp();
  await bild('kg-topplista', { period: '.flikar', lista: '.topplista', synlighet: '.toppnotis', vyer: '.toppvy', klasser: '[role="tab"]::text=Klasser' });
  await p.klicka('[role="tab"]::text=Klasser'); await p.finns('.klasslista');
  await bild('kg-klasstopp', { lista: '.klasslista', vyer: '.toppvy', period: '.flikar', hem: '.brand' });
  // Hjälpmedel i en matematikkurs
  await p.klicka('.brand'); await p.finns('#egna-kurser');
  await p.mitt('#course-ma2'); await bild('kg-matte-val', { knapp: '#course-ma2' });
  await p.klicka('#course-ma2 .kursoppna'); await p.finns('.pt'); await p.vanta("!document.querySelector('.pt [aria-busy=true]')"); await p.topp();
  if (await p.js("!__q('.pt-act .primary')")) await p.klicka('button[onclick="oppnaPt()"]');
  await bild('kg-matte-kurs', { start: '.pt-act .primary', kurs: '.chead' });
  await p.js("chooseTask=()=>availableTasks().find(t=>t['miniräknare']===true&&typeof [].concat(t.rättSvar)[0]==='number'&&expectedAnswersForTask(t).auto)||__org()");
  await p.klicka('.pt-act .primary'); await p.finns('[data-hjalp=formel]'); await ingetFirande();
  await p.mitt('[data-hjalp=raknare]'); await bild('kg-hjalpmedel', { raknare: '[data-hjalp=raknare]', formel: '[data-hjalp=formel]', uppgift: 'article.task' });
  await p.klicka('[data-hjalp=raknare]'); await p.finns('#hm-raknare'); await bild('kg-miniraknare', { raknare: '#hm-raknare', stang: 'button[aria-label="Stäng miniräknaren"]' });
  await p.klicka('button[aria-label="Stäng miniräknaren"]'); await bild('kg-formel-knapp', { knapp: '[data-hjalp=formel]' });
  await p.klicka('[data-hjalp=formel]'); await p.finns('#hp-sidor canvas'); await paus(2500);
  await bild('kg-formelblad', { blad: '#hm-formel', verktyg: '#hm-formel .hmf-topp' });
  // Feedback på egen lösning
  await ladda(); await somElev(); await p.finns('.aif-hemkort');
  await bild('kg-ai-knapp', { knapp: '.aif-hemkort' });
  await p.klicka('.aif-hemkort'); await p.finns('.aif-steg'); await p.topp();
  await bild('kg-ai', { uppgift: '.aif-steg:nth-of-type(1)', losning: '.aif-steg:nth-of-type(2)', hem: '.brand' });
}

if (vill('koppla')) {
  await ladda(); await somElev(); await p.finns('.provkod-rad'); await p.topp();
  await bild('kg-koppla-start', { kod: '.provkod-rad .lank', konto: '.konto' });
  await p.klicka('.provkod-rad .lank'); await p.skriv('#provkodfalt', 'DEMO26');
  await bild('kg-koppla-kod', { falt: '#provkodfalt', knapp: '#provkodruta .primary', skola: '#provkodruta .lank', ruta: '#provkodruta .modal-kort' });
  await p.js('window.__toast=toast;toast=(m,ms)=>__toast(m,60000)');
  await p.klicka('#provkodruta .primary'); await p.finns('.provkort'); await paus(500);
  await bild('kg-koppla-klar', { besked: '#toast', pass: '.provkort', start: '.provkort .primary' });
  await p.js("document.getElementById('toast').classList.remove('show')"); await paus(500);
  await somElev(); await p.finns('.provkod-rad'); await p.topp(); await p.klicka('.konto');
  await bild('kg-koppla-meny', { hitta: '.kontomeny button::text=Hitta min lärare', grupper: '.kontomeny button::text=Mina lärares grupper', kod: '.kontomeny button::text=Gå med med kod', skola: '.kontomeny button::text=Min skola' });
  await p.klicka('.kontomeny button::text=Hitta min lärare'); await p.finns('.hitta-rad');
  await bild('kg-koppla-skola', { sok: '#hitta-sok', skola: '.hitta-rad' });
  await p.klicka('.hitta-rad'); await p.finns('.hitta-larare');
  await bild('kg-koppla-larare', { larare: '.hitta-larare', knapp: '.hitta-larare .primary', klar: '#hittalarare .modal-fot .primary' });
  await stangModaler(); await p.js('demo.medlem=true;oppnaMinaGrupper();1'); await p.finns('.minagrupp');
  await bild('kg-koppla-grupper', { grupp: '.minagrupp', lamna: '.minagrupp .btn', text: '#minagrupper .modal-text' });
  await stangModaler(); await p.js('state.minKlass=null;oppnaKlassval(true);1'); await p.finns('#klassval .valgrid');
  await bild('kg-koppla-klass', { klasser: '#klassval .valgrid', klass: '#klassval .valruta', ny: '.nyklass' });
  await stangModaler(); await somElev(true); await p.finns('.provkort'); await p.topp();
  await bild('kg-bas-tilldelat', { pass: '.provkort', start: '.provkort .primary' });
  await p.klicka('.provkort .primary'); await p.finns('article.task'); await ingetFirande(); await p.topp();
  await bild('kg-pass-uppgift', { uppgift: 'article.task', pass: '.tag::har=Träningspass' });
}

if (vill('larare')) {
  await ladda(); await somElev(); await p.js('arElevRoll=false;profile.attempts=0;profile.nyheter={};larProfilHamtad=true;visaRollval();1'); await p.finns('#rollval .rollval-knapp');
  await bild('kg-lar-rollval', { larare: '[data-roll=larare]', elev: '[data-roll=elev]' });
  await p.js("session.user={id:'demo-teacher',user_metadata:{full_name:'Alex Lind'}};demo.groups.length=0");
  await p.klicka('[data-roll=larare]'); await p.finns('#larprofil-namn'); await p.js("document.getElementById('larprofil-namn').value='Alex Lind'"); await p.skriv('#larprofil-skola', 'Exempelgymnasiet'); await paus(500);
  await p.js("document.activeElement.blur()");
  await bild('kg-lar-profil', { falt: '#larprofilruta .provform', knapp: '#larprofilruta .primary' });
  await p.klicka('#larprofilruta .primary'); await p.finns('.larvalkommen'); await paus(400); await p.js("document.getElementById('toast').classList.remove('show')"); await p.topp();
  await bild('kg-lar-tom', { knapp: '.larvalkommen button::text=Skapa min första grupp' });
  await p.klicka('button::text=Skapa min första grupp'); await p.skriv('#lar-nyklass', 'Fysik · NA26a'); await p.js("document.getElementById('lar-nykurs').value='fy1'");
  await p.mitt('#lar-nygrupp-form');
  await bild('kg-lar-nygrupp', { namn: '#lar-nyklass', kurs: '#lar-nykurs', falt: '.larny', knapp: '#lar-skapa-klass' });
  await p.klicka('#lar-skapa-klass'); await p.finns('.provkodbox'); await paus(500); await p.js("document.getElementById('toast').classList.remove('show')"); await p.topp();
  await bild('kg-lar-kod', { kod: '.provkodbox', lagg: 'button::text=Lägg till / flytta elever' });
  await p.klicka('button::text=Lägg till / flytta elever'); await p.finns('#lar-importklass'); await p.js("(()=>{const s=document.getElementById('lar-importklass');s.value='41';larMarkeraKlass('41')})()");
  await p.js("document.getElementById('lar-importklass').scrollIntoView({block:'start',behavior:'instant'});scrollBy(0,-150)");
  await bild('kg-lar-elevval', { klass: '.larvalverktyg', lista: '.larelevval' });
  await p.mitt('#lar-elevval-spara'); await bild('kg-lar-elevval-spara', { status: '#larelevval-status', knapp: '#lar-elevval-spara' });
}

if (vill('grupp')) {
  await ladda(); await p.js('larTranaSjalv()'); await p.finns('#egna-kurser'); await p.topp();
  await bild('kg-min-undervisning', { knapp: 'button::text=Min undervisning', trana: 'button::text=Träna själv' });
  await p.klicka('button::text=Min undervisning'); await p.finns('.larkort');
  const ny = async () => { await p.js('larStartKlasser()'); await p.finns('.larkort'); await p.topp(); };
  const fys = '.larkort::har=Fysik · NA26a';
  await bild('kg-larare', { grupper: '.largrid', grupp: fys, skapa: 'button::text=Skapa grupp', matte: '.larkort::har=Matematik' });
  await p.klicka(fys); await p.finns('.larstat'); await p.topp();
  await bild('kg-grupp', { sammanfattning: '.larstat', skapa: 'button::text=Skapa träningspass', flikar: '.toppvy' });
  await p.klicka('.larinstallningar summary'); await p.topp();
  await bild('kg-lar-installningar', { synlig: '.larsynlig', kollega: 'button::text=Lägg till kollega', rubrik: '.larinstallningar summary', kurs: '.larinstallningar .larkursval' });
  await p.klicka('.larinstallningar summary'); await p.topp();
  await p.klicka('button::text=Skapa träningspass'); await p.finns('#prov-titel'); await p.skriv('#prov-titel', 'Inför Prov v.50');
  await p.js("provSkapa.titel='Inför Prov v.50';provSkapa.omraden=['arbete','rorelseenergi','effekt'];provSkapa.antal=15;provSkapa.datum='2026-12-11';provRitaSkapa()"); await p.topp();
  await bild('kg-skapa', { titel: '#prov-titel', mottagare: '#prov-mottagare', valj: '.prov-mottagarrad .btn', kurs: '.provform-rad' });
  const hela = '[data-prov-grupp="11"]', valj = '.prov-mottagarrad .btn::text=Välj elever';
  await p.klicka(hela); await p.mitt(valj); await bild('kg-elevval-knapp', { knapp: valj, hela: '.prov-mottagarrad label' });
  await p.klicka(valj); await p.klicka('[data-prov-elev="demo-0"]'); await p.mitt('#prov-mottagare');
  await bild('kg-elevval-en', { elev: '#prov-elever-11 label:first-child', lista: '#prov-elever-11', nasta: '#prov-elever-11 label:nth-child(2)', valda: '.prov-valda' });
  await p.klicka('[data-prov-elev="demo-1"]'); await p.mitt('#prov-mottagare'); await bild('kg-elevval-flera', { lista: '#prov-elever-11', valda: '.prov-valda', hela: '.prov-mottagarrad label' });
  await p.klicka(hela); await p.klicka('button::text=Dölj elever'); await p.mitt('#prov-mottagare');
  await bild('kg-elevval-hela', { mottagare: '#prov-mottagare', hela: '.prov-mottagarrad label' });
  await p.mitt('.provfalt:has(button[onclick^="provSkapa.alla"])');
  await bild('kg-omfattning', { omfattning: '.provfalt:has(button[onclick^="provSkapa.alla"])', nivaer: '.provfalt:has(button[onclick^="provVaxlaNiva"])' });
  const kap = `.provkap:has([onclick="provVaxlaOmrade('arbete')"])`;
  await p.mitt(kap); await bild('kg-innehall', { omraden: kap });
  await p.mitt('.provform button::text=Skapa träningspass'); await bild('kg-skapa-knapp', { knapp: '.provform button::text=Skapa träningspass' });
  await p.klicka('.provform button::text=Skapa träningspass'); await p.finns('.provklar'); await p.topp();
  await bild('kg-dela-pass', { dela: '.provklar', klar: 'button::text=Klar' });
  await p.klicka('button::text=Klar'); await p.mitt('[data-pass-id="91"] summary');
  await bild('kg-resultat-knapp', { knapp: '[data-pass-id="91"] summary' });
  await p.klicka('[data-pass-id="91"] summary'); await p.finns('.provres-topp'); await paus(400); await p.mitt('.provrad');
  await bild('kg-passstatistik', { resultat: '.provrad', omraden: '.provres', oversikt: '.provres-topp' });
  await p.mitt('.laralla summary'); await bild('kg-elever-knapp', { knapp: '.laralla summary' });
  await p.klicka('.laralla summary'); await p.js("document.querySelector('.laralla').scrollIntoView({block:'start',behavior:'instant'});scrollBy(0,-110)");
  await bild('kg-elevstatistik', { elever: '.laralla' });
  await p.topp(); await bild('kg-till-grupper', { knapp: 'button::text=Min undervisning' });
  // Just nu
  await ny(); await p.klicka(fys); await p.finns('.larstat'); await p.mitt('.toppvy');
  await bild('kg-justnu-knapp', { knapp: '.toppvy button::text=Just nu', flikar: '.toppvy' });
  await p.klicka('.toppvy button::text=Just nu'); await p.finns('.larlive-tabell'); await p.js("document.querySelector('.toppvy').scrollIntoView({block:'start',behavior:'instant'});scrollBy(0,-110)");
  await bild('kg-justnu', { rutor: '.larstat', tabell: '.larlive-tabell', rad: '.larlive-tabell tbody tr:nth-child(1)', rad2: '.larlive-tabell tbody tr:nth-child(2)', uppgifter: '.larlive-tabell th:nth-child(3)' });
  // Elever
  await bild('kg-elever-flik', { knapp: '.toppvy button::text=Elever' });
  await p.klicka('.toppvy button::text=Elever'); await p.finns('.lartabell'); const alva = `[onclick="larValjElev('demo-0')"]`;
  await p.mitt(alva); await bild('kg-valj-elev', { elev: alva, lista: '.lartabell' });
  await p.klicka(alva); await p.finns('.larkolumner'); await p.finns('.larformagor'); await paus(400); await p.mitt('#larkurs-0');
  await bild('kg-individ', { aktivitet: '.laraktivitet', svagt: '.larkolumner>div:first-child', starkt: '.larkolumner>div:last-child', alla: '.laralla summary', statistik: '.larstat' });
  await p.klicka('.laralla summary'); await p.mitt('.laralla');
  await bild('kg-individ-alla', { omraden: '.laralla', riktat: '.lar-elevpass', forklaring: '#larkurs-0 > div > p' });
  await p.topp(); await bild('kg-individ-tillbaka', { knapp: '.larbak' });
  await p.klicka('.larbak'); await p.finns('.lartabell'); await p.topp();
  await bild('kg-omraden-fran-elev', { knapp: 'button::text=Gruppens statistik per område' });
  await p.klicka('button::text=Gruppens statistik per område'); await p.finns('#laromr .provres'); await p.mitt('#largruppkropp');
  await bild('kg-omradesstatistik', { statistik: '#largruppkropp', staplar: '#laromr .provres', skapa: '#laromr .modal-fot .primary' });
}

if (vill('matte')) {
  await ladda(); await p.js('larStartKlasser()'); await p.finns('.larkort'); await p.topp();
  await bild('kg-formagor-grupp', { grupp: '.larkort::har=Matematik · NA26a' });
  await p.klicka('.larkort::har=Matematik · NA26a'); await p.finns('.larstat'); await p.mitt('.toppvy');
  await bild('kg-formagor-knapp', { knapp: '.toppvy button::text=Förmågor per elev' });
  await p.klicka('.toppvy button::text=Förmågor per elev'); await p.finns('.formtab'); await p.js("document.querySelector('.toppvy').scrollIntoView({block:'start',behavior:'instant'});scrollBy(0,-110)");
  await bild('kg-formagor', { kurs: '.larkursval', grupp: '#larform .provres', flik: '.toppvy button::text=Förmågor per elev' });
  await p.js("document.querySelector('.formtab').scrollIntoView({block:'start',behavior:'instant'});scrollBy(0,-150)");
  await bild('kg-formagor-tabell', { tabell: '.formtab', alva: '.formtab tbody tr:nth-child(1) button', rad: '.formtab tbody tr:nth-child(1)' });
  await p.klicka('.formtab tbody tr:nth-child(1) button'); await p.finns('.larformagor'); await paus(400); await p.mitt('.larformagor');
  await bild('kg-formagor-elev', { formagor: '.larformagor', sammanf: '.larformagor .lartext' });
}

console.log('JS-fel:', p.fel.length ? p.fel : 'inga');
await chrome.stang(); process.exit(p.fel.length ? 1 : 0);

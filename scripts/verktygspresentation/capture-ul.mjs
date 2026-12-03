// Alla skärmbilder och filmer av Uppgiftslabbet i lärarversionen. Fiktivt lärarkonto, inga anrop till Supabase.
// node scripts/verktygspresentation/capture-ul.mjs <mapp med Uppgiftslabbet>
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { oppnaChrome, paus, H } from './cdp.mjs';
import { fangst } from './fangst.mjs';

const HAR = dirname(fileURLToPath(import.meta.url)), UL = process.argv[2];
const demo = readFileSync(join(HAR, 'ul-demo.js'), 'utf8').trim().replace(/;$/, '');
const chrome = await oppnaChrome();
const p = await chrome.sida({
  filer: { 'uppgiftslabbet.se': resolve(UL) }, svaraJa: true,
  tillat: /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\//,
});
const { bild, spara } = fangst(chrome, p);
const ladda = async kurs => {
  await p.ga('https://uppgiftslabbet.se/index.html'); await paus(600);
  await p.vanta('typeof grindÖppna==="function"&&typeof renderMathInElement==="function"');
  await p.js(`(${demo})()`); await p.finns('.kurskort[data-kurs="fy1"]'); await paus(500);
  if (kurs) { await p.klicka(`.kurskort[data-kurs="${kurs}"]`); await p.vanta("typeof DB!=='undefined'&&DB?.bank?.length>0"); await p.finns('.kaprad'); await paus(500); }
};
const omr = '[data-omr="5:arbete"]';
const valjOmrade = async () => {
  if (!await p.js(`!!__q('${omr}')`)) await p.klicka(`.kapgrupp:has(${omr}) .kaprad`);
  await paus(300); await p.mitt(omr); await paus(300);
};
const tillMitten = sel => p.js(`(()=>{const e=__q(${JSON.stringify(sel)});e.scrollIntoView({block:'center',behavior:'instant'})})()`);

await ladda();
await bild('ul-kurser', { kurser: '.kurskort[data-kurs="fy1"]', skapa: '.kv-nav [data-skapa-blad]' });
await p.klicka('.kurskort[data-kurs="fy1"]'); await p.vanta("typeof DB!=='undefined'&&DB?.bank?.length>0"); await p.finns('.kaprad'); await paus(500);
await valjOmrade(); await bild('ul-valj-omrade', { knapp: omr });
await p.klicka(omr); await paus(600);

// Skapa övningsblad automatiskt
const skapa = '.top [data-skapa-blad]';
await bild('ul-skapa-knapp', { knapp: skapa });
await p.klicka(skapa); await p.finns('#bladverkstad[open]'); await paus(400);
await p.js("(()=>{const e=document.getElementById('bvAntal');e.value=8;e.dispatchEvent(new Event('input',{bubbles:true}));document.activeElement.blur()})()");
await p.klicka('.bv-profiler label:nth-of-type(3)');
await bild('ul-skapa-val', { falt: '.bv-fält', profil: '.bv-profiler', underlag: '#bvUnderlag', dra: '#bvDra' });
const anpassa = pa => p.js(`(()=>{document.querySelector('.bv-anpassa').open=${pa};for(const id of ['bvNivåval','bvDelval']){const e=document.getElementById(id);if(e.checked!==${pa})e.click()}})()`);
await anpassa(true); await paus(400);
await p.js("(()=>{const f=[...document.querySelectorAll('#bvFamiljer input[type=checkbox]')].slice(1,4);f.forEach(e=>{e.checked=true;e.dispatchEvent(new Event('input',{bubbles:true}))});[4,3,1].forEach((n,i)=>{const e=document.querySelectorAll('#bvNivåer input')[i];e.value=n;e.dispatchEvent(new Event('input',{bubbles:true}))})})()");
await p.js("document.querySelector('.bv-kropp').scrollTop=9999;verkstad.scrollTop=0"); await paus(500);
await bild('ul-skapa-anpassa', { langd: 'label:has(#bvLängd)', nivaer: '#bvNivåer', delar: '#bvDelar', dra: '#bvDra' });
await anpassa(false); await paus(300);
await p.klicka('#bvDra'); await p.finns('#bvLista li'); await paus(600);
console.log('FÖRSLAG', await p.js("document.getElementById('bvStatus').textContent"));
await p.klicka('[data-bv-lås="0"]'); await p.js("document.activeElement.blur();verkstad.scrollTop=0;(()=>{const k=document.querySelector('.bv-kropp');k.scrollTop+=document.getElementById('bvResultat').getBoundingClientRect().top-k.getBoundingClientRect().top-8})()"); await paus(300);
await bild('ul-skapa-forslag', { lista: '#bvLista', las: '[data-bv-lås="0"]', byt: '[data-bv-byt="1"]', nytt: '#bvDra', anvand: '#bvAnvänd' });
await p.klicka('#bvAnvänd'); await p.vanta("!document.getElementById('bladverkstad').open&&state.blad.length>=8"); await paus(800);
await bild('ul-skapa-blad', { blad: '#blad', redigera: '#oppnaLayout', borja: '#rensaAllt' });

// I matematik går det också att välja förmågor
await ladda('ma2'); await p.klicka(skapa); await p.finns('#bladverkstad[open]'); await paus(500); await p.js('document.activeElement.blur()');
await bild('ul-skapa-formagor', { formagor: '#bvFörmågor' });

// Dra uppgifterna själv
await p.js('localStorage.clear();sessionStorage.clear();1'); /* bara den tillfälliga profilen, se cdp.mjs */ await ladda('fy1'); await valjOmrade(); await p.klicka(omr); await paus(600);
console.log('BLAD', await p.js('state.blad.length'));
await bild('ul-bank', { omrade: omr, bank: '#lista', blad: '#blad', redigera: '#oppnaLayout' });
const ids = await p.js("[...document.querySelectorAll('#lista .kort')].slice(0,4).map(e=>e.dataset.id)");
let film = await p.spelaIn(); await paus(700);
for (const [i, id] of ids.entries()) {
  const kort = `#lista .kort[data-id="${id}"]`;
  await p.js(`__q(${JSON.stringify(kort)}).scrollIntoView({block:'nearest',behavior:'instant'})`); await paus(300);
  const k = await p.ruta(kort);
  // Släpp på en tom yta i bladet, annars blir uppgifterna a), b), c).
  const mal = await p.js(`(()=>{const b=document.getElementById('blad');b.scrollTop=b.scrollHeight;const r=b.getBoundingClientRect(),x=r.x+r.width/2;for(let y=Math.min(r.bottom,innerHeight)-6;y>r.top;y-=2){const e=document.elementFromPoint(x,y);if(e&&b.contains(e)&&!e.closest('.brad'))return [x,y]}return null})()`);
  if (!mal) throw Error('Ingen tom yta i bladet');
  await p.dra([k[0] + Math.min(70, k[2] / 3), Math.max(90, Math.min(H - 90, k[1] + 55))], mal);
  await p.vanta(`state.blad.length===${i + 1}`, 5000); await paus(600);
}
await p.js("document.getElementById('lista').closest('main').scrollTop=0"); await paus(500);
await spara(await film.stopp(), 'ul-dra-fyra');
await bild('ul-fyra', { blad: '#blad', redigera: '#oppnaLayout', dokument: '.bladtopp' });
film = await p.spelaIn(); await paus(600);
await p.klicka('#oppnaLayout', true); await p.finns('#layoutred'); await paus(2300);
await spara(await film.stopp(), 'ul-forhandsvisa');
await bild('ul-redigera', { meny: '.lr-bar', papper: '.lr-papper', dialog: '.lr-dialog', facit: '#lrFacit', klar: '#lrKlar' });
await p.klicka('#lrKlar'); await paus(500);
const penna = '[data-redigera-blad="1"]';
await p.js(`document.querySelector('${penna}').scrollIntoView({block:'center',behavior:'instant'})`);
const rp = await p.ruta(penna); if (rp) await p.mus('mouseMoved', rp[0] + rp[2] / 2, rp[1] + rp[3] / 2); await paus(300);
await bild('ul-penna', { knapp: penna });
await p.klicka(penna); await p.finns('.ru-dialog'); await paus(500);
await bild('ul-uppgiftsredigering', { dialog: '.ru-dialog', avbryt: '#ruAvbryt', text: '.ru-dialog textarea', figur: '.ru-dialog :has(> * #ruBildStorlek)' });
await p.klicka('#ruAvbryt'); await paus(400);
await p.js("Object.assign(DELNING,{id:'demo-energi',namn:'Energi i vardagen',roll:'agare',kurs:'fy1',medlemmar:2,aktiva:['Sara Ek'],fel:null,skickar:false,revision:2});delningRitaStatus()"); await paus(400);
await bild('ul-dela-knapp', { knapp: '#delaDokument' });
await p.klicka('#delaDokument'); await p.finns('.ul-kollega'); await paus(500);
await bild('ul-dela', { dialog: '#delamodal .sparmodal-kort', kollegor: '.ul-kollega', stang: '#delamodalStang' });
await p.klicka('#delamodalStang'); await paus(400);
const mina = '.top [data-topp-dokument="mina"]';
await bild('ul-mina-knapp', { knapp: mina });
await p.klicka(mina); await p.finns('[data-mina-oppna="demo-geometri"]'); await paus(500);
await bild('ul-bibliotek', { dialog: '#minamodal .sparmodal-kort' });

console.log('JS-fel:', p.fel.length ? p.fel : 'inga');
await chrome.stang(); process.exit(p.fel.length ? 1 : 0);

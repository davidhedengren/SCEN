// Skärmbilder med uppmätta komponenter och filmer, gemensamt för capture-kg.mjs och capture-ul.mjs.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { paus, W, H } from './cdp.mjs';

export function fangst(chrome, p) {
const UT = resolve(dirname(fileURLToPath(import.meta.url)), '../../bilder/verktygspresentation/vandring');
const REG = join(UT, 'regions.json'), regioner = existsSync(REG) ? JSON.parse(readFileSync(REG, 'utf8')) : {};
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
return { bild, spara };
}

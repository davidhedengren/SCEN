// Går igenom varje scen och klicksteg i en fristående export. node scripts/verktygspresentation/granska.mjs kunskapsgymmet-elev <utmapp>
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { oppnaChrome, paus } from './cdp.mjs';
const UT = resolve(process.argv[3]); mkdirSync(UT, { recursive: true });
const c = await oppnaChrome(), p = await c.sida({ filer: { 'scen.test': resolve('dist') }, bredd: 1920, hojd: 1080, skala: 1 });
await p.ga('http://scen.test/' + process.argv[2] + '.html');
await p.vanta('!!window.Scen&&!!document.getElementById("scen-data")', 60000);
await p.js(`(()=>{window.D=JSON.parse(document.getElementById('scen-data').textContent);window.P=Scen.player(document.getElementById('scen-root'),D,{mode:'present',images:D.images,speaker:true});})()`);
const n = await p.js('D.slides.length'), fel = []; let lagen = 0;
for (let i = 0; i < n; i++) {
  await p.js(`P.go(${i})`); await paus(1100); const steg = await p.js('P.steps()');
  for (let s = 0; s <= steg; s++) {
    if (s) { await p.js('P.next()'); await paus(1100); }
    const r = await p.js(`(async()=>{const s=document.querySelectorAll('.sc-deck > .slide')[${i}],f=[],v=s.querySelector('video');
      if(v&&v._wanted){const t=Date.now();while(!v.ended&&Date.now()-t<25000)await new Promise(r=>setTimeout(r,100));if(!v.ended||v.error||!v.videoWidth)f.push('film');}
      s.querySelectorAll('img').forEach(x=>{if(!x.complete||!x.naturalWidth)f.push('bild saknas '+x.alt)});
      s.querySelectorAll('.lyr-t').forEach(x=>{const l=x.closest('.lyr');if(x.scrollHeight>l.clientHeight+3||x.scrollWidth>l.clientWidth+3)f.push('text utanför: '+x.textContent)});
      if(s.dataset.imageMode==='guided'&&s.dataset.dramaturgyState==='focus'){const a=s.querySelector('.ir-guided-frame').getBoundingClientRect();
        if(a.x<-5||a.y<-5||a.right>1925||a.bottom>1085)f.push('ram utanför');
        const d=s.querySelector('.ir-detail.dramaturgy-current > div');if(!d||d.scrollWidth>d.clientWidth+2||d.scrollHeight>d.clientHeight+2)f.push('fokustext ryms inte');}
      return f})()`);
    lagen++; r.forEach(x => fel.push(`${i + 1}:${s} ${x}`));
    await p.bild(join(UT, `${String(i + 1).padStart(3, '0')}-${s}.png`));
  }
}
console.log(n, 'scener,', lagen, 'visningslägen. Fel:', fel.length ? fel : 'inga', 'JS-fel:', p.fel.length ? p.fel : 'inga');
await c.stang(); process.exit(0);

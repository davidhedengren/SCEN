#!/usr/bin/env node
/* Scen – kommandon för repot. Inga beroenden, bara Node 18+.
 *
 *   node scripts/scen.mjs bygg                         → scen.html (dubbelklicka) och dist/scen.html (för claude.ai)
 *   node scripts/scen.mjs exportera presentationer/x.md → dist/x.html (fristående presentation)
 *   node scripts/scen.mjs exportera-alla               → alla presentationer till dist/
 *   node scripts/scen.mjs index                        → uppdaterar presentationer/index.json och mallar/index.json
 *   node scripts/scen.mjs mallar                       → skriver docs/MALLAR.md från mallkatalogen
 *   node scripts/scen.mjs kolla                        → läser alla manus och rapporterar problem
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const wr = (p, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), s); };

// Ladda motorn och manusformatet i Node (samma kod som i webbläsaren)
globalThis.window = globalThis;
vm.runInThisContext(rd('src/engine.js'), { filename: 'engine.js' });
vm.runInThisContext(rd('src/manus.js') + '\n;globalThis.Manus = Manus;', { filename: 'manus.js' });
const { Scen, Manus } = globalThis;

const MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml', avif: 'image/avif', mp4: 'video/mp4', webm: 'video/webm' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = s => s.replace(/\.md$/i, '').replace(/^.*[\\/]/, '');

function readDeck(file) {
  const text = fs.readFileSync(path.resolve(ROOT, file), 'utf8');
  const p = Manus.parse(text);
  const deck = Manus.applyMeta({ title: slug(file), theme: {}, slides: p.slides, templates: {} }, p.meta);
  deck.theme = Object.assign({ id: 'scen', accent: 'auto', look: 'auto' }, deck.theme);
  return deck;
}
/* Manusen: filerna i presentationer/ och i undermappar ett steg ned, t.ex. exempelmallar/x.md. */
function deckFiles() {
  const dir = path.join(ROOT, 'presentationer'), out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith('.md')) out.push(e.name);
    else if (e.isDirectory()) fs.readdirSync(path.join(dir, e.name)).filter(f => f.endsWith('.md')).forEach(f => out.push(e.name + '/' + f));
  }
  return out.sort();
}
function loadRepoTemplates() {
  const out = {};
  const idx = path.join(ROOT, 'mallar/index.json');
  if (!fs.existsSync(idx)) return out;
  for (const f of JSON.parse(fs.readFileSync(idx, 'utf8'))) {
    try { const t = JSON.parse(rd('mallar/' + f)); if (t.id) out[t.id] = t; } catch (e) { console.warn('Kunde inte läsa mallar/' + f); }
  }
  return out;
}
function standalone(deck, student = false) {
  const images = {}, missing = [];
  for (const source of deck.slides.flatMap(s => Scen.imagesOf(s))) {
    const k = String(source || '').replace(/^img:/, '');
    if (!k || images[k] || /^(data:|https?:)/.test(k)) continue;
    const f = path.join(ROOT, k);
    if (fs.existsSync(f)) images[k] = `data:${MIME[k.split('.').pop().toLowerCase()] || 'application/octet-stream'};base64,` + fs.readFileSync(f).toString('base64');
    else missing.push(k);
  }
  const tpls = loadRepoTemplates();
  deck.slides.filter(s => s.layout === 'egen').forEach(s => { if (tpls[s.tpl]) deck.templates[s.tpl] = tpls[s.tpl]; else missing.push('mall ' + s.tpl); });
  const data = Scen.exportData(deck, images, student || !!deck.shareUrl);
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const fonts = Scen.fontUrl();
  const html = '<!doctype html>\n<html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="generator" content="Scen">' +
    `<title>${esc(deck.title)}</title>${Manus.shareHead(deck)}<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${fonts}">` +
    `<style id="scen-engine-css">${rd('src/engine.css')}</style><style>html,body{height:100%;margin:0;background:#000;overflow:hidden}#scen-root{position:fixed;inset:0}</style></head>` +
    `<body><div id="scen-root"></div><script type="application/json" id="scen-data">${json}</script><script id="scen-engine">${rd('src/engine.js')}</script>` +
    '<script>Scen.standalone(JSON.parse(document.getElementById("scen-data").textContent));</script></body></html>';
  return { html, missing };
}
const cmds = {
  bygg() {
    const index = rd('index.html').replace(/\b(src|href)="(src\/[^"?]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (_, attr, file) => {
      const version = createHash('sha256').update(rd(file)).digest('hex').slice(0, 12);
      return `${attr}="${file}?v=${version}"`;
    });
    let s = index;
    s = s.replace(/<link rel="stylesheet" href="src\/app\.css(?:\?v=[^"]*)?">/, () => `<style id="app-css">${rd('src/app.css')}</style>`);
    s = s.replace(/<link rel="stylesheet" id="scen-engine-css" href="src\/engine\.css(?:\?v=[^"]*)?">/, () => `<style id="scen-engine-css">${rd('src/engine.css')}</style>`);
    for (const f of ['engine', 'pptx', 'manus', 'cloud', 'app']) {
      const tag = new RegExp('<script' + (f === 'engine' ? ' id="scen-engine"' : '') + ' src="src/' + f + '\\.js(?:\\?v=[^"]*)?"></script>');
      const js = rd(`src/${f}.js`);
      if (/<\/script/i.test(js)) throw new Error(`src/${f}.js innehåller </script och kan inte bäddas in`);
      s = s.replace(tag, () => (f === 'engine' ? '<script id="scen-engine">' : '<script>') + js + '</script>');
    }
    wr('index.html', index);
    wr('dist/scen.html', s);
    console.log('dist/scen.html', Math.round(s.length / 1024) + ' kB. Den här filen kan publiceras som artefakt i claude.ai.');
    // Samma app med repots presentationer och mallar inbakade. Fungerar med dubbelklick, utan server.
    const md = deckFiles();
    const repo = md.map(fil => ({ fil, text: rd('presentationer/' + fil) }));
    const tpls = Object.values(loadRepoTemplates());
    const images = {};
    for (const entry of repo) for (const slide of Manus.parse(entry.text).slides) {
      for (const source of Scen.imagesOf(slide)) {
        const key=String(source||'').replace(/^img:/,'');
        if (!key || /^(data:|https?:)/.test(key) || images[key]) continue;
        const file=path.resolve(ROOT,key);
        if (file.startsWith(ROOT+path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) images[key]=`data:${MIME[key.split('.').pop().toLowerCase()] || 'application/octet-stream'};base64,${fs.readFileSync(file).toString('base64')}`;
      }
    }
    const bake = `<script>window.SCEN_IMAGES = ${JSON.stringify(images).replace(/</g, '\\u003c')};\nwindow.SCEN_REPO = ${JSON.stringify(repo).replace(/</g, '\\u003c')};\nwindow.SCEN_MALLAR = ${JSON.stringify(tpls).replace(/</g, '\\u003c')};</script>\n`;
    const local = s.replace('<script id="scen-engine">', () => bake + '<script id="scen-engine">');
    wr('scen.html', local);
    console.log('scen.html', Math.round(local.length / 1024) + ` kB med ${repo.length} presentationer inbakade. Dubbelklicka för att öppna.`);
  },
  'exportera-elev'(file) {
    if (!file) throw new Error('Ange ett manus.');
    const { html, missing } = standalone(readDeck(file), true);
    const out = 'dist/' + slug(file) + '-elev.html';
    wr(out, html); console.log(out);
    if (missing.length) console.warn('Saknas: ' + missing.join(', '));
  },
  exportera(file) {
    if (!file) return console.error('Ange ett manus, t.ex. presentationer/grafer-och-trad.md');
    const { html, missing } = standalone(readDeck(file));
    const out = 'dist/' + slug(file) + '.html';
    wr(out, html);
    console.log(out, Math.round(html.length / 1024) + ' kB');
    if (missing.length) console.warn('  Saknas: ' + missing.join(', '));
  },
  'exportera-alla'() { deckFiles().forEach(f => cmds.exportera('presentationer/' + f)); },
  index() {
    const md = deckFiles();
    wr('presentationer/index.json', JSON.stringify(md, null, 2) + '\n');
    const tp = fs.existsSync(path.join(ROOT, 'mallar')) ? fs.readdirSync(path.join(ROOT, 'mallar')).filter(f => f.endsWith('.json') && f !== 'index.json').sort() : [];
    wr('mallar/index.json', JSON.stringify(tp, null, 2) + '\n');
    console.log(`${md.length} presentationer, ${tp.length} egna mallar`);
  },
  mallar() {
    const cats = [...new Set(Manus.CATALOG.map(c => c.cat))];
    let out = '# Mallar\n\nGenererad av `node scripts/scen.mjs mallar` från `src/manus.js`. Ändra inte för hand.\n\n' +
      'Varje bild i ett manus börjar med mallens namn inom hakparentes. Samma katalog läser Claude när den planerar en presentation.\n\n' +
      '| Mall | Kategori | Syfte |\n|---|---|---|\n' + Manus.CATALOG.map(c => `| \`[${c.tag}]\` | ${c.cat} | ${c.syfte} |`).join('\n') + '\n';
    for (const cat of cats) {
      out += `\n## ${cat}\n`;
      for (const c of Manus.CATALOG.filter(x => x.cat === cat)) {
        out += `\n### \`[${c.tag}]\` ${c.name}\n\n${c.syfte}\n\n**Undvik när:** ${c.undvik}\n` + (c.from ? `\n*Efter Slidecraft-mallen \`${c.from}\` (MIT).*\n` : '') + '\n```\n' + c.ex + '\n```\n';
      }
    }
    const tpls = Object.values(loadRepoTemplates());
    if (tpls.length) out += '\n## Egna mallar i repot\n\n' + tpls.map(t => `- \`[egen: ${t.id}]\` **${t.name}**. ${t.desc || ''}`).join('\n') + '\n';
    out += '\n## Teman\n\n| Tema | Beskrivning |\n|---|---|\n' + Object.entries(Scen.THEMES).map(([id, t]) => `| \`${id}\` | ${t.desc} |`).join('\n') + '\n';
    wr('docs/MALLAR.md', out);
    console.log('docs/MALLAR.md', Manus.CATALOG.length, 'mallar');
  },
  kolla() {
    let bad = 0;
    for (const f of deckFiles()) {
      const d = readDeck('presentationer/' + f);
      const probs = [];
      d.slides.forEach((s, i) => {
        for (const k of Scen.imagesOf(s)) {
          if (k && !/^(data:|https?:)/.test(k) && !fs.existsSync(path.join(ROOT, k))) probs.push(`bild ${i + 1}: saknar ${k}`);
        }
      });
      console.log(`${probs.length ? '✗' : '✓'} ${f}: ${d.slides.length} bilder, tema ${d.theme.id}`);
      probs.forEach(p => console.log('    ' + p));
      bad += probs.length;
    }
    process.exitCode = bad ? 1 : 0;
  }
};
const [cmd, ...args] = process.argv.slice(2);
if (!cmds[cmd]) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^[\s\S]*?\*\s/, '').replace(/^ \* ?/gm, '')); process.exit(cmd ? 1 : 0); }
cmds[cmd](...args);

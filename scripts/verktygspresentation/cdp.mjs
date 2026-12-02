// Liten styrning av Chrome/Edge via DevTools-protokollet. Kräver bara Node 22+ och en installerad Chrome.
// Inga anrop går till Supabase eller till de publika sidorna: apparna serveras från en lokal mapp.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { tmpdir } from 'node:os';

export const W = 1600, H = 900;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.webmanifest': 'application/json', '.mp4': 'video/mp4', '.md': 'text/plain; charset=utf-8' };
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(existsSync);
export const paus = ms => new Promise(r => setTimeout(r, ms));

export async function oppnaChrome() {
  const profil = mkdtempSync(join(tmpdir(), 'scen-chrome-'));
  const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profil, '--no-first-run', '--hide-scrollbars',
    '--force-color-profile=srgb', '--lang=sv-SE', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = await new Promise((res, rej) => {
    let t = '';
    proc.stderr.on('data', d => { t += d; const m = t.match(/ws:\/\/\S+/); if (m) res(m[0]); });
    proc.on('exit', () => rej(Error('Chrome startade inte')));
  });
  const bas = 'http://' + new URL(ws).host;
  return {
    async sida(opt) { const t = await fetch(bas + '/json/new?about:blank', { method: 'PUT' }).then(r => r.json()); return skapaSida(t.webSocketDebuggerUrl, opt); },
    async stang() { proc.kill(); await paus(500); try { rmSync(profil, { recursive: true, force: true }); } catch { /* låst fil */ } },
  };
}

// Hittar element med CSS. "css::text=Exakt text" och "css::har=del av text" väljer på synlig text.
const HITTA = `window.__q = s => {
  const [css, val] = s.split(/::(?=text=|har=)/);
  let a = [...document.querySelectorAll(css)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  if (val) {
    const i = val.indexOf('='), typ = val.slice(0, i), t = val.slice(i + 1), n = e => e.textContent.replace(/\\s+/g, ' ').trim();
    a = a.filter(e => typ === 'text' ? n(e) === t : n(e).includes(t));
  }
  return a[0] || null;
};`;

// filer: { värdnamn: lokal mapp }, mock: url => JSON-svar eller undefined, tillat: RegExp för övriga adresser.
async function skapaSida(url, { filer = {}, mock = () => undefined, tillat = /^$/, bredd = W, hojd = H, skala = 2, start = '' }) {
  const ws = new WebSocket(url);
  await new Promise(r => { ws.onopen = r; });
  let nr = 0;
  const vantar = new Map(), lyssnare = {}, fel = [];
  const send = (method, params = {}) => new Promise((res, rej) => { const id = ++nr; vantar.set(id, { res, rej, method }); ws.send(JSON.stringify({ id, method, params })); });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const v = vantar.get(m.id); vantar.delete(m.id); if (m.error) v.rej(Error(v.method + ': ' + m.error.message)); else v.res(m.result); }
    else (lyssnare[m.method] || []).forEach(f => f(m.params));
  };
  const on = (n, f) => { (lyssnare[n] ||= []).push(f); };
  on('Runtime.exceptionThrown', p => fel.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text));
  on('Page.javascriptDialogOpening', () => send('Page.handleJavaScriptDialog', { accept: false }));
  on('Fetch.requestPaused', async p => {
    const svar = (kod, typ, body) => send('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: kod,
      responseHeaders: [{ name: 'Content-Type', value: typ }, { name: 'Access-Control-Allow-Origin', value: '*' }, { name: 'Access-Control-Allow-Headers', value: '*' }],
      body: Buffer.from(body).toString('base64') });
    try {
      const u = new URL(p.request.url), m = mock(p.request.url);
      if (m !== undefined) return await svar(200, 'application/json', JSON.stringify(m));
      if (filer[u.hostname]) {
        const f = join(filer[u.hostname], decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
        return existsSync(f) ? await svar(200, MIME[extname(f)] || 'application/octet-stream', readFileSync(f)) : await svar(404, 'text/plain', '');
      }
      if (tillat.test(p.request.url)) return await send('Fetch.continueRequest', { requestId: p.requestId });
      await send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'BlockedByClient' });
    } catch { /* sidan har bytts under tiden */ }
  });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Fetch.enable', { patterns: [{ urlPattern: 'http*' }] });
  await send('Emulation.setDeviceMetricsOverride', { width: bredd, height: hojd, deviceScaleFactor: skala, mobile: false });
  await send('Emulation.setTimezoneOverride', { timezoneId: 'Europe/Stockholm' });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: HITTA + start });
  const js = async uttryck => {
    const r = await send('Runtime.evaluate', { expression: uttryck, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n' + uttryck.slice(0, 200));
    return r.result.value;
  };
  const vanta = async (uttryck, ms = 20000) => {
    const t = Date.now();
    while (Date.now() - t < ms) { if (await js(uttryck).catch(() => false)) return; await paus(80); }
    throw Error('Väntade förgäves på: ' + uttryck);
  };
  const q = sel => `__q(${JSON.stringify(sel)})`;
  const finns = sel => vanta(`!!${q(sel)}`).catch(() => { throw Error('Saknas: ' + sel); });
  const ruta = sel => js(`(()=>{const e=${q(sel)};if(!e)return null;const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()`);
  const mus = (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...extra });
  return {
    send, on, js, vanta, finns, ruta, fel, mus,
    ga: u => send('Page.navigate', { url: u }),
    mitt: sel => js(`${q(sel)}.scrollIntoView({block:'center',behavior:'instant'})`),
    topp: () => js('scrollTo(0,0)'),
    klicka: async (sel, mjukt) => {
      await finns(sel);
      await js(`(()=>{const e=${q(sel)},r=e.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-10)e.scrollIntoView({block:'center',behavior:'instant'})})()`);
      await paus(80);
      const [x, y, w, h] = await ruta(sel), px = x + w / 2, py = y + h / 2;
      if (mjukt) for (let i = 1; i <= 25; i++) { await mus('mouseMoved', px + (25 - i) * 14, py - (25 - i) * 8); await paus(20); }
      await mus('mouseMoved', px, py);
      await mus('mousePressed', px, py, { button: 'left', clickCount: 1 });
      await mus('mouseReleased', px, py, { button: 'left', clickCount: 1 });
      await paus(250); if (!mjukt) await mus('mouseMoved', 3, 450);
    },
    // Spelar in sidan ruta för ruta. Ringen visar var pekaren är och tas bort efteråt.
    spelaIn: async () => {
      const rutor = []; let pa = true;
      await js(`(()=>{const c=document.createElement('div');c.id='demo-pekare';c.style.cssText='position:fixed;z-index:2147483647;width:22px;height:22px;border:3px solid #ed813f;border-radius:50%;background:#ffca8040;pointer-events:none;transform:translate(-50%,-50%);left:-50px;top:-50px';document.body.append(c);
        document.addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'},true)})()`);
      on('Page.screencastFrame', f => { if (pa) rutor.push({ data: f.data, t: f.metadata.timestamp }); send('Page.screencastFrameAck', { sessionId: f.sessionId }); });
      await send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
      await paus(200);
      return { stopp: async () => { pa = false; await send('Page.stopScreencast'); await js("document.getElementById('demo-pekare')?.remove()"); return rutor; } };
    },
    skriv: async (sel, text) => { await finns(sel); await js(`(()=>{const e=${q(sel)};e.focus();e.value='';})()`); await send('Input.insertText', { text }); },
    bild: async fil => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(fil, Buffer.from(r.data, 'base64')); },
  };
}
